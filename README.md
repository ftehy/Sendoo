# Sendoo

Marketing site for Sendoo (Odoo ERP implementation and customization).
React 18 + Vite. Arabic and English, dark and light. No runtime libraries beyond React.

## Run it

```
npm install
npm run dev
```

`npm run dev` opens http://localhost:5173.

## Build

```
npm run build
```

Output goes to `dist/`.

## Deploy on Vercel

Push the repo to GitHub and import it in Vercel. Vercel detects Vite on its own:
build command `npm run build`, output directory `dist`. No environment variables,
no settings to change.

## Layout

```
index.html            page shell, preloads, fallback content for no-JS
src/main.tsx          mounts the app
src/App.tsx           composes the sections, holds language and theme
src/content.ts        every string in both languages
src/style.css         all styles, one file, themed with CSS variables
src/components/       one file per section
src/hooks/            small shared behaviours
src/lib/store.ts      reads and writes the language and theme choice
public/hero/          hero video, webm and mp4, and the poster
```
