#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';
import { join, resolve } from 'node:path';

const catalogPath = new URL('../data/free-apis.json', import.meta.url);
const args = process.argv.slice(2);

const colors = {
  reset: '\x1b[0m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  cyan: '\x1b[36m',
  yellow: '\x1b[33m',
  bold: '\x1b[1m',
};

const supportsColor = process.stdout.isTTY && !process.env.NO_COLOR;
const defaultTimeoutMs = 12000;

function colorize(value, color) {
  if (!supportsColor) return value;
  return `${colors[color]}${value}${colors.reset}`;
}

function print(value = '') {
  process.stdout.write(`${value}\n`);
}

function fail(message, code = 1) {
  process.stderr.write(`${colorize('Error:', 'yellow')} ${message}\n`);
  process.exit(code);
}

function normalize(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function slugify(value) {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'api';
}

function parseFlags(values) {
  const flags = new Map();
  const positional = [];

  for (let index = 0; index < values.length; index += 1) {
    const value = values[index];

    if (!value.startsWith('--')) {
      positional.push(value);
      continue;
    }

    const [rawName, inlineValue] = value.slice(2).split('=');
    if (!rawName) continue;

    if (inlineValue !== undefined) {
      flags.set(rawName, inlineValue);
      continue;
    }

    const nextValue = values[index + 1];
    if (nextValue && !nextValue.startsWith('--')) {
      flags.set(rawName, nextValue);
      index += 1;
      continue;
    }

    flags.set(rawName, true);
  }

  return { flags, positional };
}

async function loadApis() {
  const file = await readFile(catalogPath, 'utf8');
  return JSON.parse(file);
}

function getLimit(flags, fallback = 20) {
  const rawLimit = flags.get('limit');
  if (rawLimit === undefined) return fallback;

  const limit = Number.parseInt(String(rawLimit), 10);
  if (!Number.isFinite(limit) || limit <= 0) {
    fail('--limit must be a positive number');
  }

  return limit;
}

function getSearchText(api) {
  return normalize(`${api.name} ${api.type} ${api.auth} ${api.endpoint} ${api.bestFor}`);
}

function formatApi(api, index) {
  const number = String(index + 1).padStart(2, '0');
  return [
    `${colorize(number, 'dim')} ${colorize(api.name, 'bold')} ${colorize(`(${api.type})`, 'cyan')}`,
    `   auth: ${api.auth}`,
    `   endpoint: ${api.endpoint}`,
    `   best for: ${api.bestFor}`,
    `   docs: ${api.href}`,
  ].join('\n');
}

function printJson(value) {
  print(JSON.stringify(value, null, 2));
}

function printHelp() {
  print(`${colorize('Neatve CLI', 'bold')}

Usage:
  neatve install [all|number|range|api-name] [--fetch] [--output .] [--force]
  neatve init [directory] [--force]
  neatve apis list [--limit 20] [--type weather] [--json]
  neatve apis search <query> [--limit 10] [--json]
  neatve apis show <number|name|query> [--json]
  neatve apis fetch <number|name|query> [--save file]
  neatve apis random [--json]
  neatve <api-name> [--save file]

Examples:
  neatve install
  neatve install pokemon --fetch
  neatve install 10-25
  neatve apis fetch weather --save weather.json
  neatve pokemon

Install from npm:
  npm install -g neatve
`);
}

function printApisHelp() {
  print(`${colorize('Neatve API catalog', 'bold')}

Usage:
  neatve apis list [--limit 20] [--type weather] [--json]
  neatve apis search <query> [--limit 10] [--json]
  neatve apis show <number|name|query> [--json]
  neatve apis fetch <number|name|query> [--save file]
  neatve apis random [--json]
`);
}

function filterApis(apis, query) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return apis;

  return apis.filter((api) => getSearchText(api).includes(normalizedQuery));
}

function findApi(apis, selector) {
  const requested = String(selector ?? '').trim();
  if (!requested) return null;

  if (/^\d+$/.test(requested)) {
    const index = Number.parseInt(requested, 10) - 1;
    return apis[index] ?? null;
  }

  const normalizedRequested = normalize(requested);
  return apis.find((api) => normalize(api.name) === normalizedRequested)
    ?? apis.find((api) => slugify(api.name) === slugify(requested))
    ?? apis.find((api) => getSearchText(api).includes(normalizedRequested))
    ?? null;
}

function selectApisForInstall(apis, selector) {
  const rawSelector = String(selector ?? '').trim();
  if (!rawSelector || ['all', '*', '.'].includes(normalize(rawSelector))) {
    return { label: 'all', apis };
  }

  const rangeMatch = rawSelector.match(/^(\d+)\s*(?:-|\.\.)\s*(\d+)$/);
  if (rangeMatch) {
    const start = Number.parseInt(rangeMatch[1], 10);
    const end = Number.parseInt(rangeMatch[2], 10);
    const from = Math.min(start, end);
    const to = Math.max(start, end);
    return {
      label: `${from}-${to}`,
      apis: apis.slice(Math.max(from - 1, 0), Math.min(to, apis.length)),
    };
  }

  if (/^\d+$/.test(rawSelector)) {
    const count = Number.parseInt(rawSelector, 10);
    return { label: `first ${count}`, apis: apis.slice(0, Math.min(count, apis.length)) };
  }

  const matches = filterApis(apis, rawSelector);
  return { label: rawSelector, apis: matches };
}

async function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return (await rl.question(question)).trim();
  } finally {
    rl.close();
  }
}

function endpointNeedsSecret(api) {
  return /YOUR_|YOUR-|API_KEY|TOKEN|SECRET|ACCESS_KEY/i.test(api.endpoint)
    && !/DEMO_KEY/i.test(api.endpoint);
}

async function fetchApiJson(api, timeoutMs = defaultTimeoutMs) {
  if (endpointNeedsSecret(api)) {
    throw new Error(`${api.name} needs an API key before live fetch. Endpoint: ${api.endpoint}`);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(api.endpoint, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json, text/plain;q=0.9, */*;q=0.8',
        'User-Agent': 'neatve-cli/0.2.0 (+https://www.neatve.com/dev)',
      },
    });
    const contentType = response.headers.get('content-type') ?? 'unknown';
    const text = await response.text();

    if (!response.ok) {
      throw new Error(`${api.name} returned HTTP ${response.status}: ${text.slice(0, 180)}`);
    }

    try {
      return {
        api: api.name,
        endpoint: api.endpoint,
        status: response.status,
        contentType,
        data: JSON.parse(text),
      };
    } catch {
      return {
        api: api.name,
        endpoint: api.endpoint,
        status: response.status,
        contentType,
        data: text,
      };
    }
  } finally {
    clearTimeout(timeout);
  }
}

async function writeIfAllowed(path, content, force) {
  if (!force) {
    try {
      await readFile(path, 'utf8');
      fail(`${path} already exists. Re-run with --force to overwrite.`);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }

  await writeFile(path, content);
}

function createApisTs(selectedApis) {
  const catalog = JSON.stringify(selectedApis, null, 2);

  return [
    'export type NeatveApi = {',
    '  name: string;',
    '  type: string;',
    '  auth: string;',
    '  endpoint: string;',
    '  bestFor: string;',
    '  href: string;',
    '};',
    '',
    `export const neatveApis: NeatveApi[] = ${catalog};`,
    '',
    'export function findNeatveApi(query: string) {',
    '  const normalizedQuery = query.toLowerCase().trim();',
    '',
    '  return neatveApis.find((api) => api.name.toLowerCase() === normalizedQuery)',
    '    ?? neatveApis.find((api) => `${api.name} ${api.type} ${api.bestFor}`.toLowerCase().includes(normalizedQuery))',
    '    ?? null;',
    '}',
    '',
  ].join('\n');
}

function createClientTs() {
  return [
    "import type { NeatveApi } from './apis';",
    '',
    'export async function fetchNeatveApi(api: NeatveApi) {',
    '  const response = await fetch(api.endpoint, {',
    '    headers: {',
    "      Accept: 'application/json, text/plain;q=0.9, */*;q=0.8',",
    '    },',
    '  });',
    '',
    '  if (!response.ok) {',
    '    throw new Error(`${api.name} failed with HTTP ${response.status}`);',
    '  }',
    '',
    "  const contentType = response.headers.get('content-type') ?? '';",
    '',
    "  if (contentType.includes('application/json')) {",
    '    return response.json();',
    '  }',
    '',
    '  const text = await response.text();',
    '  try {',
    '    return JSON.parse(text);',
    '  } catch {',
    '    return text;',
    '  }',
    '}',
    '',
  ].join('\n');
}

function createInstallReadme(selectionLabel, selectedApis) {
  return `# Neatve API Pack\n\nGenerated by the Neatve CLI.\n\n## Selection\n\n- Selection: ${selectionLabel}\n- APIs installed: ${selectedApis.length}\n\n## Use\n\n\`\`\`ts\nimport { neatveApis } from './src/neatve/apis';\nimport { fetchNeatveApi } from './src/neatve/client';\n\nconst pokemon = neatveApis.find((api) => api.name === 'PokeAPI');\nif (pokemon) {\n  const data = await fetchNeatveApi(pokemon);\n  console.log(data);\n}\n\`\`\`\n\n## CLI\n\n\`\`\`bash\nneatve apis search weather\nneatve apis fetch pokemon --save pokemon.json\nneatve install 10-25 --fetch\n\`\`\`\n`;
}

async function installApis(values) {
  const { flags, positional } = parseFlags(values);
  const apis = await loadApis();
  let selector = positional.join(' ').trim();
  const outputDirectory = resolve(process.cwd(), String(flags.get('output') || flags.get('out') || '.'));
  const force = flags.has('force');
  let shouldFetch = flags.has('fetch');

  if (!selector && process.stdin.isTTY && !flags.has('yes')) {
    print(colorize('Neatve API installer', 'bold'));
    print('Choose what to install: Enter = all, 25 = first 25, 10-30 = range, pokemon/weather = search.');
    selector = await ask('API selection: ');
    const fetchAnswer = await ask('Fetch live JSON samples too? (y/N): ');
    shouldFetch = /^y(es)?$/i.test(fetchAnswer);
  }

  const selection = selectApisForInstall(apis, selector);
  if (selection.apis.length === 0) {
    fail(`No APIs matched "${selector}". Try: neatve apis search ${selector || 'weather'}`);
  }

  await mkdir(join(outputDirectory, 'src/neatve'), { recursive: true });

  const manifest = {
    createdBy: 'neatve',
    version: '0.2.0',
    selected: selection.label,
    count: selection.apis.length,
    generatedAt: new Date().toISOString(),
    apis: selection.apis,
  };

  const files = [
    {
      path: join(outputDirectory, 'neatve.apis.json'),
      content: `${JSON.stringify(manifest, null, 2)}\n`,
    },
    {
      path: join(outputDirectory, 'src/neatve/apis.ts'),
      content: createApisTs(selection.apis),
    },
    {
      path: join(outputDirectory, 'src/neatve/client.ts'),
      content: createClientTs(),
    },
    {
      path: join(outputDirectory, 'README.neatve.md'),
      content: createInstallReadme(selection.label, selection.apis),
    },
  ];

  for (const file of files) {
    await writeIfAllowed(file.path, file.content, force);
  }

  print(colorize(`Installed ${selection.apis.length} API definition${selection.apis.length === 1 ? '' : 's'} into ${outputDirectory}`, 'green'));
  files.forEach((file) => print(`  ${file.path}`));

  if (!shouldFetch) return;

  const rawSampleLimit = flags.get('sample-limit');
  const sampleLimit = rawSampleLimit === 'all'
    ? selection.apis.length
    : Number.parseInt(String(rawSampleLimit || Math.min(selection.apis.length, 10)), 10);
  const sampleApis = selection.apis.filter((api) => !endpointNeedsSecret(api)).slice(0, sampleLimit);
  const samplesDirectory = join(outputDirectory, 'neatve-api-samples');
  await mkdir(samplesDirectory, { recursive: true });

  let savedCount = 0;
  for (const api of sampleApis) {
    try {
      const result = await fetchApiJson(api, defaultTimeoutMs);
      const samplePath = join(samplesDirectory, `${slugify(api.name)}.json`);
      await writeFile(samplePath, `${JSON.stringify(result, null, 2)}\n`);
      savedCount += 1;
      print(`  sample: ${samplePath}`);
    } catch (error) {
      print(`${colorize('skip:', 'yellow')} ${api.name} (${error instanceof Error ? error.message : String(error)})`);
    }
  }

  print(colorize(`Saved ${savedCount} live JSON sample${savedCount === 1 ? '' : 's'}.`, 'green'));
}

async function listApis(values) {
  const { flags } = parseFlags(values);
  const apis = await loadApis();
  const typeFilter = flags.get('type');
  const limit = getLimit(flags, 20);
  const filteredApis = apis
    .filter((api) => {
      if (!typeFilter) return true;
      return normalize(api.type).includes(normalize(typeFilter));
    })
    .slice(0, limit);

  if (flags.has('json')) {
    printJson(filteredApis);
    return;
  }

  print(colorize(`Showing ${filteredApis.length} of ${apis.length} APIs`, 'green'));
  print('');
  filteredApis.forEach((api, index) => {
    print(formatApi(api, index));
    print('');
  });
}

async function searchApis(values) {
  const { flags, positional } = parseFlags(values);
  const query = positional.join(' ').trim();
  if (!query) fail('Provide a search query. Example: neatve apis search weather');

  const apis = await loadApis();
  const limit = getLimit(flags, 10);
  const matches = filterApis(apis, query).slice(0, limit);

  if (flags.has('json')) {
    printJson(matches);
    return;
  }

  if (matches.length === 0) {
    print(`No API matches for "${query}".`);
    return;
  }

  print(colorize(`Found ${matches.length} match${matches.length === 1 ? '' : 'es'} for "${query}"`, 'green'));
  print('');
  matches.forEach((api, index) => {
    print(formatApi(api, index));
    print('');
  });
}

async function showApi(values) {
  const { flags, positional } = parseFlags(values);
  const requestedName = positional.join(' ').trim();
  if (!requestedName) fail('Provide an API name or number. Example: neatve apis show PokeAPI');

  const apis = await loadApis();
  const api = findApi(apis, requestedName);
  if (!api) fail(`No API found for "${requestedName}"`);

  if (flags.has('json')) {
    printJson(api);
    return;
  }

  print(formatApi(api, apis.indexOf(api)));
}

async function randomApi(values) {
  const { flags } = parseFlags(values);
  const apis = await loadApis();
  const api = apis[Math.floor(Math.random() * apis.length)];

  if (flags.has('json')) {
    printJson(api);
    return;
  }

  print(formatApi(api, apis.indexOf(api)));
}

async function fetchApi(values) {
  const { flags, positional } = parseFlags(values);
  const requestedName = positional.join(' ').trim();
  if (!requestedName) fail('Provide an API name or number. Example: neatve apis fetch pokemon');

  const apis = await loadApis();
  const api = findApi(apis, requestedName);
  if (!api) fail(`No API found for "${requestedName}"`);

  const timeout = Number.parseInt(String(flags.get('timeout') || defaultTimeoutMs), 10);
  const result = await fetchApiJson(api, timeout);
  const saveTarget = flags.get('save');

  if (saveTarget) {
    const filePath = resolve(process.cwd(), saveTarget === true ? `${slugify(api.name)}.json` : String(saveTarget));
    await writeFile(filePath, `${JSON.stringify(result, null, 2)}\n`);
    print(colorize(`Saved ${api.name} JSON to ${filePath}`, 'green'));
    return;
  }

  printJson(result);
}

async function initProject(values) {
  const { flags, positional } = parseFlags(values);
  const targetDirectory = resolve(process.cwd(), positional[0] ?? '.');
  const force = flags.has('force');

  await mkdir(join(targetDirectory, 'src/neatve'), { recursive: true });

  const files = [
    {
      path: join(targetDirectory, 'neatve.config.json'),
      content: `${JSON.stringify({ product: 'neatve-product', apiCatalog: 'free', createdBy: 'neatve' }, null, 2)}\n`,
    },
    {
      path: join(targetDirectory, '.env.example'),
      content: 'NEATVE_API_BASE_URL=https://api.example.com\nNEATVE_API_KEY=\n',
    },
    {
      path: join(targetDirectory, 'src/neatve/apis.ts'),
      content: createApisTs((await loadApis()).slice(0, 2)),
    },
    {
      path: join(targetDirectory, 'src/neatve/client.ts'),
      content: createClientTs(),
    },
  ];

  for (const file of files) {
    await writeIfAllowed(file.path, file.content, force);
  }

  print(colorize('Neatve starter files created:', 'green'));
  files.forEach((file) => print(`  ${file.path}`));
}

async function handleApis(values) {
  const [command, ...rest] = values;

  if (!command || command === '--help' || command === '-h') {
    printApisHelp();
    return;
  }

  if (command === 'list') return listApis(rest);
  if (command === 'search') return searchApis(rest);
  if (command === 'show') return showApi(rest);
  if (command === 'fetch' || command === 'get' || command === 'json') return fetchApi(rest);
  if (command === 'random') return randomApi(rest);

  fail(`Unknown apis command "${command}"`);
}

async function main() {
  const [command, ...rest] = args;

  if (!command || command === '--help' || command === '-h') {
    printHelp();
    return;
  }

  if (command === '--version' || command === '-v') {
    const packageJsonPath = new URL('../package.json', import.meta.url);
    const packageJson = JSON.parse(await readFile(packageJsonPath, 'utf8'));
    print(packageJson.version);
    return;
  }

  if (command === 'install' || command === 'add') return installApis(rest);
  if (command === 'init') return initProject(rest);
  if (command === 'apis' || command === 'api') return handleApis(rest);

  const apis = await loadApis();
  const shortcut = findApi(apis, command);
  if (shortcut) return fetchApi([command, ...rest]);

  fail(`Unknown command "${command}". Try: neatve --help`);
}

main().catch((error) => {
  fail(error instanceof Error ? error.message : String(error));
});
