# neatve

Developer command line toolkit for Neatve product setup and free API discovery.

## Publish from this folder

```bash
cd packages/cli
npm whoami
npm pack --dry-run
npm publish
```

This unscoped package publishes under your npm account without creating an npm organization.

## Install after publish

```bash
npm install -g neatve
neatve --help
```

## Commands

```bash
neatve init my-product-room
neatve apis list --limit 10
neatve apis search weather
neatve apis show "Open-Meteo Forecast"
neatve apis random
```

## What ships

- A dependency-free Node CLI.
- A local catalog of 100 free or free-tier APIs.
- A starter generator for product-room config and API helper files.
