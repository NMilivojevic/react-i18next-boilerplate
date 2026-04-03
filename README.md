# react-i18next-boilerplate

React + TypeScript i18next boilerplate — namespaces, interpolation, pluralization, and language detection with localStorage persistence.

![English](./preview-en.png)
![French](./preview-fr.png)

## Features

- **Namespaces** — content split across `common` and `home` namespaces
- **Interpolation** — variable substitution with `Trans` component supporting HTML tags
- **Pluralization** — singular/plural forms across all languages
- **Language detection** — auto-detects browser language, persists selection to `localStorage`
- **TypeScript key typing** — translation keys are fully typed via `i18next.d.ts`

## Languages

English, French, German

## Stack

- React 18 + TypeScript
- [i18next](https://www.i18next.com/) + [react-i18next](https://react.i18next.com/)
- [i18next-browser-languagedetector](https://github.com/i18next/i18next-browser-languageDetector)
- Vite

## Getting started

```bash
npm install
npm run dev
```

## Structure

```
src/
├── i18n/
│   ├── index.ts               # i18next config
│   ├── i18next.d.ts           # TypeScript key declarations
│   └── locales/
│       ├── en/
│       │   ├── common.json    # nav, shared labels
│       │   └── home.json      # page content
│       ├── fr/
│       └── de/
├── components/
│   └── LanguageSwitcher.tsx
└── App.tsx
```
