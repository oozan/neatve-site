# neatve

Developer command line toolkit for Neatve product setup, API pack generation, and live JSON discovery.

## Install

```bash
npm install -g neatve
neatve --help
```

## Greatest-path DEVEX

```bash
neatve install
```

The installer asks what API data you want:

- Press Enter to install the full catalog.
- Type a number like `25` to install the first 25 APIs.
- Type a range like `10-30` to install that catalog slice.
- Type a name or topic like `pokemon`, `weather`, `finance`, or `books`.

## Target one API

```bash
neatve install pokemon --fetch
```

This writes API definitions plus a live JSON sample when the endpoint can be fetched without a private key.

## Fetch live JSON

```bash
neatve pokemon
neatve apis fetch weather
neatve apis fetch pokemon --save pokemon.json
```

## Browse the catalog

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

## Publish a new version

```bash
cd packages/cli
npm whoami
npm pack --dry-run
npm publish
```

## What ships

- A dependency-free Node CLI.
- A local catalog of 150 free or free-tier APIs.
- Interactive project API-pack installation.
- Live JSON fetching with `neatve apis fetch` and shortcuts like `neatve pokemon`.
- A starter generator for product-room config and API helper files.
