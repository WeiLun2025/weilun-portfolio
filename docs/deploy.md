# 部署到 Vercel

網站是靜態網站（`nuxi generate` 產生 HTML），部署到 Vercel 後，每次推到正式分支就會自動重新部署。

## 部署前

1. 確認要部署的程式碼已經推到 GitHub 上的正式分支（建議 `main`）。
2. 本機可以先跑一次 `npm run generate`，沒有錯誤就代表 Vercel 上也能建置。

## 第一次設定（在 Vercel 網站上操作）

1. 到 <https://vercel.com> 用 GitHub 帳號登入。
2. 按 **Add New… → Project**，在清單中找到 `weilun-portfolio`，按 **Import**。
   - 如果清單裡沒有這個 repo，按 **Adjust GitHub App Permissions**，允許 Vercel 讀取它。
3. 在設定頁：
   - **Framework Preset**：選 **Nuxt.js**（通常會自動選好）。
   - **Build and Output Settings** → **Build Command**：打開 Override，填 `npm run generate`。
   - **Output Directory**：保持預設，不要改（Nuxt 在 Vercel 上建置時會自己輸出到 Vercel 需要的位置）。
   - **Install Command**：保持預設。
4. 按 **Deploy**，等一到兩分鐘，出現畫面預覽就完成了。

## 部署後的設定

1. **Node.js 版本**：Project → **Settings → Build and Deployment → Node.js Version** 選 **24.x**（與 `.nvmrc` 一致）。改了之後到 **Deployments** 對最新一次按 **Redeploy**。
2. **正式分支**：Settings → **Environments → Production** 確認 Branch 是你的正式分支（預設是 GitHub 上的預設分支 `main`）。其他分支的推送會產生預覽網址，不會影響正式網站。
3. **正式網址**：Project 首頁的 **Domains** 會顯示，例如 `weilun-portfolio.vercel.app`。

## 確認分享預覽

1. 打開正式網址，按右鍵 → **檢視網頁原始碼**，搜尋 `og:image`，內容應該是 `https://` 開頭的完整網址。
2. 到 Facebook Sharing Debugger（<https://developers.facebook.com/tools/debug/>）或 LinkedIn Post Inspector（<https://www.linkedin.com/post-inspector/>）貼上網址，應該看到標題、描述與預覽圖。

## 之後想換成自己的網域

在 Settings → **Domains** 加入網域並照畫面設定 DNS，然後在 Settings → **Environment Variables** 新增：

| Name | Value |
|---|---|
| `NUXT_PUBLIC_SITE_URL` | `https://你的網域` |

再 Redeploy 一次，分享預覽圖就會改用新網域。沒有設定時，會自動使用 Vercel 的正式網域。
