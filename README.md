# OG Translator

A simple, responsive web app that translates **English ↔ OG** (pronounced *Oh-Gee*) — a made-up
language. Built with **Vite + React + Tailwind CSS**, deployable to **Vercel** as a static site.

## The OG language

For each word:

1. **Reverse** the spelling of the word.
2. If the word started with a **consonant**, add `og` to the end.
3. If the word started with a **vowel** (a, e, i, o, u), add `gog` to the end instead.

The first-letter capitalization is preserved, and spaces/punctuation pass through untouched.

| English | OG        |
| ------- | --------- |
| David   | Divadog   |
| Only    | Ylnogog   |

> Translating OG back to English works for ordinary words. OG is slightly ambiguous in rare cases,
> so a small number of words may not round-trip perfectly.

## Local development

```bash
npm install
npm run dev      # start the dev server (Vite prints the local URL)
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

Requires Node 18+.

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, **Add New → Project** and import the repo.
3. Vercel auto-detects Vite: **Build Command** `npm run build`, **Output Directory** `dist`.
   No extra configuration is needed.
4. Click **Deploy**.

Alternatively, with the [Vercel CLI](https://vercel.com/docs/cli): run `vercel` in this directory.

## Project structure

```
src/
  lib/translate.js   # the OG language engine (encode / decode / translate)
  App.jsx            # the UI (direction toggle, input/output, rules)
  main.jsx           # React entry point
  index.css          # Tailwind directives + fonts
```
