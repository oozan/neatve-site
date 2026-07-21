# neatve

Developer command line toolkit for Neatve product setup, animated API pack generation, and live JSON discovery. Works on Node 14+ for smoother installs.

## Install

```bash
npm install -g neatve
neatve --help
```

## Greatest-path DEVEX

```bash
neatve install
```

The installer now opens a full terminal menu:

- `0` Select all APIs appears at the top.
- Every API is listed with a number, category, and auth note.
- Press Enter, type `0`, or type `all` to install the full catalog.
- Type a menu number like `42` to install exactly API #42.
- Type `#42` or `api:42` to install exactly API #42 from scripts.
- Type `count:25` to install the first 25 APIs.
- Type `10-30` to install a range.
- Type a topic like `pokemon`, `weather`, `finance`, or `books` to search and install matching APIs.

## Animated Install

During install, Neatve shows small terminal animations while it scans APIs, curates the selected pack, writes files, and fetches live JSON samples.

```bash
neatve install pokemon --fetch
```

This writes API definitions plus a live JSON sample when the endpoint can be fetched without a private key.

## Fetch Live JSON

```bash
neatve pokemon
neatve apis fetch weather
neatve apis fetch pokemon --save pokemon.json
```

## Browse The Catalog

```bash
neatve apis list --limit 10
neatve apis search weather
neatve apis show "Open-Meteo Forecast"
neatve apis random
```

## Important npm note

Do not use `npm install -g neatve pokemon`. npm treats `pokemon` as a second npm package, not as an argument to Neatve. Use this instead:

```bash
npm install -g neatve
neatve install pokemon --fetch
```

## Publish A New Version

```bash
cd packages/cli
npm whoami
npm pack --dry-run
npm publish
```

## What Ships

- A dependency-free Node CLI.
- A local catalog of 150 free or free-tier APIs.
- Full terminal API picker with `0 Select all` at the top.
- Animated install stages for scanning, curating, writing, and fetching.
- Interactive project API-pack installation.
- Live JSON fetching with `neatve apis fetch` and shortcuts like `neatve pokemon`.
- A starter generator for product-room config and API helper files.
