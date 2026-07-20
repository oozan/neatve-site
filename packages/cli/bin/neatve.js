#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDirectory = dirname(fileURLToPath(import.meta.url));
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
  neatve init [directory] [--force]
  neatve apis list [--limit 20] [--type weather] [--json]
  neatve apis search <query> [--limit 10] [--json]
  neatve apis show <name> [--json]
  neatve apis random [--json]

Examples:
  neatve init my-product-room
  neatve apis list --limit 5
  neatve apis search pokemon
  neatve apis show "Open-Meteo Forecast"

Publish source:
  packages/cli
`);
}

function printApisHelp() {
  print(`${colorize('Neatve API catalog', 'bold')}

Usage:
  neatve apis list [--limit 20] [--type weather] [--json]
  neatve apis search <query> [--limit 10] [--json]
  neatve apis show <name> [--json]
  neatve apis random [--json]
`);
}

async function listApis(values) {
  const { flags } = parseFlags(values);
  const apis = await loadApis();
  const typeFilter = flags.get('type');
  const limit = getLimit(flags, 20);
  const filteredApis = apis
    .filter((api) => {
      if (!typeFilter) return true;
      return api.type.toLowerCase().includes(String(typeFilter).toLowerCase());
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
  const lowerQuery = query.toLowerCase();
  const limit = getLimit(flags, 10);
  const matches = apis
    .filter((api) => {
      const searchable = `${api.name} ${api.type} ${api.auth} ${api.endpoint} ${api.bestFor}`.toLowerCase();
      return searchable.includes(lowerQuery);
    })
    .slice(0, limit);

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
  if (!requestedName) fail('Provide an API name. Example: neatve apis show PokeAPI');

  const apis = await loadApis();
  const lowerName = requestedName.toLowerCase();
  const api = apis.find((item) => item.name.toLowerCase() === lowerName)
    ?? apis.find((item) => item.name.toLowerCase().includes(lowerName));

  if (!api) fail(`No API found for "${requestedName}"`);

  if (flags.has('json')) {
    printJson(api);
    return;
  }

  print(formatApi(api, 0));
}

async function randomApi(values) {
  const { flags } = parseFlags(values);
  const apis = await loadApis();
  const api = apis[Math.floor(Math.random() * apis.length)];

  if (flags.has('json')) {
    printJson(api);
    return;
  }

  print(formatApi(api, 0));
}

async function initProject(values) {
  const { flags, positional } = parseFlags(values);
  const targetDirectory = resolve(process.cwd(), positional[0] ?? '.');
  const force = flags.has('force');

  await mkdir(join(targetDirectory, 'src/neatve'), { recursive: true });

  const files = [
    {
      path: join(targetDirectory, 'neatve.config.json'),
      content: `${JSON.stringify({ product: 'neatve-product', apiCatalog: 'free', createdBy: '@neatve/cli' }, null, 2)}\n`,
    },
    {
      path: join(targetDirectory, '.env.example'),
      content: 'NEATVE_API_BASE_URL=https://api.example.com\nNEATVE_API_KEY=\n',
    },
    {
      path: join(targetDirectory, 'src/neatve/apis.ts'),
      content: `export type NeatveApi = {\n  name: string;\n  endpoint: string;\n  auth: string;\n};\n\nexport const starterApis: NeatveApi[] = [\n  {\n    name: 'Open-Meteo Forecast',\n    endpoint: 'https://api.open-meteo.com/v1/forecast?latitude=60.17&longitude=24.94&current=temperature_2m',\n    auth: 'No key',\n  },\n  {\n    name: 'PokeAPI',\n    endpoint: 'https://pokeapi.co/api/v2/pokemon/pikachu',\n    auth: 'No key',\n  },\n];\n`,
    },
  ];

  for (const file of files) {
    if (!force) {
      try {
        await readFile(file.path, 'utf8');
        fail(`${file.path} already exists. Re-run with --force to overwrite.`);
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
    }

    await writeFile(file.path, file.content);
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

  if (command === 'init') return initProject(rest);
  if (command === 'apis') return handleApis(rest);

  fail(`Unknown command "${command}"`);
}

main().catch((error) => {
  fail(error instanceof Error ? error.message : String(error));
});
