---
title: "How to fetch public API JSON from your terminal"
date: "2026-12-08"
excerpt: "Find an API, inspect its response and save a JSON sample before building your interface. A small walkthrough using PokeAPI and the Neatve CLI."
author: "Neatve"
tags: ["Developer tools", "Public APIs"]
draft: false
---

Before you build a screen around an API, look at one real response. You can check whether the fields you need exist, see which values are nested, and save a sample to work with while designing the interface.

This example uses PokeAPI, a public Pokémon data API, and the Neatve CLI. You need Node.js and npm installed, plus an internet connection for live requests.

## Install the CLI and find the source

Install the published package, then inspect the catalog entry:

```bash
npm install -g neatve@0.3.0
neatve apis show PokeAPI
```

The entry includes an endpoint, authentication notes and the provider's documentation. The version here is pinned so this walkthrough has a specific starting point.

For other project ideas, search the catalog by topic:

```bash
neatve apis search weather
```

Choose a source based on the data your project needs. A directory entry is a starting point; check the provider's current limits and terms before depending on it.

## Fetch and save one response

Run this in a folder where you keep project experiments:

```bash
neatve apis fetch pokemon --save pokemon.json
```

The command requests the matching API endpoint and saves its JSON response. Open `pokemon.json` in your editor. For this example, look at the Pokémon's `name`, `id` and `abilities` fields. Notice that an ability is a nested object rather than a single string.

Use a new filename for each sample you want to preserve: the save command writes to the supplied path. The response comes from the provider at request time, so its contents can change.

## Generate files for a TypeScript project

When you want helper files as well as a sample, run:

```bash
neatve install pokemon --fetch
```

This creates a catalog manifest, TypeScript API definitions, a small request helper, a local README and sample JSON in the current project folder. Review the generated files before using them in your app. Existing generated files are protected unless you explicitly use `--force`.

The generated definitions describe the API catalog entries. They do not replace validation of a provider's response data.

## If a request fails

Check the endpoint and authentication notes first. Some sources need an API key even when they offer a free tier. A provider can also be unavailable or rate-limit requests. Avoid repeatedly retrying a failing endpoint in a tight loop.

A request working in your terminal does not prove that a browser can call it directly: browser cross-origin restrictions are a separate consideration. Keep private API keys on the server, outside frontend code.

## Choose the next API for your project

The [Neatve developer guide](/dev) contains the full catalog, command reference and generated-file details. Start with one source and one useful screen. Add more data once the first interaction works.

For the provider's own documentation, see [PokeAPI](https://pokeapi.co/docs/v2).
