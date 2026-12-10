# O‘rnatilgan tizimlar — taqdimot

12-ma’ruza uchun interaktiv taqdimot (React + Vite).

## Havola

Sayt manzili: **https://mutaljon.github.io/Embedded-Systems-Presentation/**

Repo: **https://github.com/Mutaljon/Embedded-Systems-Presentation**

GitHub Pages yoqilgandan keyin shu havola ishlaydi.

## GitHubga yuklash

1. Repo allaqachon bor: `Mutaljon/Embedded-Systems-Presentation`.
2. Shu papkada (remote allaqachon qo‘shilgan):

   ```bash
   git push -u origin main
   ```

3. Repo → **Settings → Pages → Source: GitHub Actions** ni tanlang.
4. Har `push`dan keyin sayt avtomatik yig‘iladi.

Lokal ishga tushirish: `npm install` → `npm run dev`.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
