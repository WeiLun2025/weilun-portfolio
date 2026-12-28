# WEILUN.DEV

[![CI](https://github.com/WeiLun2025/weilun-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/WeiLun2025/weilun-portfolio/actions/workflows/ci.yml)

翁偉倫的個人作品集網站。

## 技術棧

Nuxt 4 · Vue 3 · TypeScript · Tailwind CSS v4 · Vitest · 部署於 Vercel（SSG）

## 開發

需要 Node.js 24（見 `.nvmrc`；`engines` 也接受 22.21 以上）。

```bash
npm install
npm run dev        # 開發伺服器 http://localhost:3000
npm run lint       # ESLint
npm run typecheck  # vue-tsc 型別檢查
npm run test       # Vitest（test/unit、test/nuxt）
npm run generate   # 產生靜態網站
```

## 專案結構

- `app/`：頁面、元件、composable、資料（`app/data/*.ts`）
- `test/unit/`：純邏輯測試；`test/nuxt/`：需要 Nuxt 環境的測試
- `design-system/`：設計系統與 design tokens
- `docs/reference/`：設計原型
