# WEILUN.DEV 設計系統（Master）

> 以 ui-ux-pro-max（`ui-ux-pro-max` 產生骨架、`design-system` skill 建立三層 token 與元件狀態）產出。
> 色彩與字體沿用 `docs/reference/index.html` 原型，主色 `#5fe0e4` 不變；其餘數值（間距、字級、斷點）整理成系統化的 scale，**原型只是參考，不逐一照抄**。
>
> - Token 來源：`tokens.json`（三層：primitive → semantic → component）
> - CSS 變數：`tokens.css`，**由腳本產生，不要手改**：
>   `node <ui-ux-pro-max>/.claude/skills/design-system/scripts/generate-tokens.cjs --config design-system/weilun-dev/tokens.json -o design-system/weilun-dev/tokens.css`
> - 頁面專屬規則放 `pages/<page>.md`，存在時覆蓋本檔。

---

## 1. 風格方向

深色科技風，但簡潔。深海軍藍底、單一冷青色訊號、細 HUD 格線，主視覺是首頁「活的」雅思作答介面。

- 只有一個強調色（`accent`）；綠色 `live` 只用在「已上線」狀態點
- 用 1px `line` 分區，不用陰影堆層次；唯一的光暈陰影在作答介面示意
- 只有深色模式

## 2. 色彩

| 語意 token | 值 | 用途 |
|---|---|---|
| `--color-background` | `#07101c` | 頁面底色 |
| `--color-panel` | `#0c1828` | 卡片、作答介面示意、chip |
| `--color-panel-hover` | `#13233a` | 可點擊面板 hover |
| `--color-panel-bar` | `#0a1524` | 作答介面示意標題列 |
| `--color-skeleton` | `#1a2a3f` | 作答介面示意示意線 |
| `--color-line` | `#1b2c42` | 邊框、分隔線、格線 |
| `--color-line-strong` | `#2b4060` | 可點擊卡片 hover 邊框 |
| `--color-ink` | `#e7eef7` | 主要文字 |
| `--color-muted` | `#8ea3bb` | 次要文字 |
| `--color-disabled` | `#5b6f86` | 停用文字 |
| `--color-accent` | `#5fe0e4` | 連結、主按鈕、數字、focus ring |
| `--color-accent-hover` | `#8aeaed` | 強調 hover（變亮） |
| `--color-accent-active` | `#3fc9ce` | 強調按下（變暗） |
| `--color-accent-strong` | `#2a7f9e` | 精選卡邊框、徽章邊框 |
| `--color-accent-glow` | `rgba(95,224,228,.14)` | 徽章底、選取狀態底 |
| `--color-on-accent` | `#05202a` | 強調色上的文字 |
| `--color-live` | `#4ade80` | 已上線狀態點 |

**對比度（WCAG AA 4.5:1，已用腳本計算）**

| 組合 | 比值 |
|---|---|
| `ink` / `background` | 16.3:1 |
| `muted` / `background` | 7.4:1 |
| `muted` / `panel` | 6.9:1 |
| `accent` / `background` | 12.1:1 |
| `accent` / `panel` | 11.3:1 |
| `accent-hover` / `background` | 13.7:1 |
| `on-accent` / `accent` | 10.6:1 |
| `on-accent` / `accent-hover` | 12.1:1 |
| `on-accent` / `accent-active` | 8.4:1 |
| `disabled` / `line`（停用按鈕） | 2.7:1，WCAG 對停用元件不要求對比；靠文字與游標讓人知道不能按 |

## 3. 字體與字級

| 用途 | 字體 |
|---|---|
| 標題、Logo、數字、計時器、日期 | Chakra Petch 500/600/700（中文 fallback Noto Sans TC） |
| 內文 | Noto Sans TC 400/500/700 |

```html
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet">
```

**字級 scale**（rem，以 16px 為基準）

| Token | 值 | 用途 |
|---|---|---|
| `--text-caption` | 13px | 標籤、作答介面示意、圖說 |
| `--text-meta` | 14px | 卡片 meta、統計說明、證照說明 |
| `--text-ui` | 15px | 導覽連結、技能 chip、角色徽章 |
| `--text-body` | 16px | 內文、按鈕 |
| `--text-lead` | 18px | hero 介紹、英文名 |
| `--text-h4` | 20px | 小卡、時間軸、技能群組標題 |
| `--text-h3` | 22 → 28px（clamp） | 作品卡標題 |
| `--text-stat` | 34px | hero 統計數字 |
| `--text-h2` | 28 → 40px（clamp） | 區塊標題 |
| `--text-h1` | 40 → 64px（clamp） | hero 名字 |

**行高**：標題 `--leading-tight` 1.1、作答介面示意題目 `--leading-snug` 1.6、內文 `--leading-body` 1.7。
數字一律 `font-variant-numeric: tabular-nums`。段落最大寬 `--layout-measure` 62ch。

## 4. 間距

**基準 4px**。primitive `--primitive-space-{n}` = n × 4px（1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 22）。和 Tailwind v4 預設的 spacing（`p-4` = 16px）同一套倍數，元件裡可以直接用 Tailwind 的 spacing class。

| 語意 token | 值 | 用途 |
|---|---|---|
| `--spacing-inline` | 8px | icon 與文字、chip 之間 |
| `--spacing-stack` | 16px | 段落之間 |
| `--spacing-card-gap` | 20px | 卡片之間 |
| `--spacing-gutter` | 20px | 容器左右 padding |
| `--spacing-card-pad` / `-sm` | 28px / 20px | 卡片內距（< md 用 sm） |
| `--spacing-lead-gap` | 40px | 區塊說明與內容之間 |
| `--spacing-column-gap` | 48px | 兩欄版面欄距 |
| `--spacing-section` / `-sm` | 88px / 64px | 區塊上下（< md 用 sm） |

## 5. 圓角

`--radius-sm` 4px（標籤、chip、徽章）· `--radius-md` 6px（按鈕、導覽連結）· `--radius-lg` 10px（卡片、作答介面示意、群組框）· `--radius-full`（狀態點、時間軸節點）

## 6. RWD 斷點

採 mobile-first（`min-width`），名稱與 Tailwind v4 對齊。原型的 820px / 900px 收斂到 Tailwind 的 `md` / `lg`。

| 斷點 | 寬度 | 版面變化 |
|---|---|---|
| 基準 | 360px 起 | 全部單欄；Logo 隱藏，導覽列可橫向捲動 |
| `xs` | 480px | 作答介面示意高度 260 → 300px，顯示完整示意線 |
| `sm` | 640px | 導覽列顯示 Logo |
| `md` | 768px | 作品卡、關於我改兩欄；卡片內距與區塊間距改用大尺寸 |
| `lg` | 1024px | hero 改兩欄（文字 + 作答介面示意） |
| 容器 | 1180px | `--layout-container` 置中，左右 20px |

規則：grid 欄位一律 `minmax(0, 1fr)`；**360px 寬不可出現水平捲動**。

> `--breakpoint-*` 寫在 tokens.css 是給 Tailwind v4 `@theme` 用的；CSS 變數不能直接放進 `@media`。

## 7. 元件與狀態

**共通規則**
- 狀態優先順序：disabled > active > focus > hover > default
- 只有顏色、背景、邊框會過渡：`transition: color, background-color, border-color var(--motion-duration) var(--motion-easing)`
- hover 不做 `transform` 位移、放大或陰影變化
- focus 一律 `:focus-visible`：`outline: var(--focus-width) solid var(--color-ring); outline-offset: var(--focus-offset)`
- 停用：用 `disabled` 屬性（`<button>`）或 `aria-disabled="true"`（連結），`cursor: not-allowed`，不可聚焦的就不要出現在 Tab 順序

### 按鈕（`--button-*`）

高 46px、左右 20px、`radius-md`、`text-body`、字重 500。icon 18px，間距 8px。

| 狀態 | 主要按鈕 | 次要按鈕（ghost） |
|---|---|---|
| default | 底 `accent`、字 `on-accent` | 透明底、字 `ink`、邊框 `line` |
| hover | 底 `accent-hover` | 邊框 `accent` |
| active | 底 `accent-active` | 底 `panel`、邊框 `accent` |
| focus-visible | focus ring | focus ring |
| disabled | 底 `line`、字 `disabled`、無邊框 | 字 `disabled`、邊框 `line` |
| 完成回饋 | 「複製 Email」按鈕文字不變；結果（「已複製 Email」或失敗說明）顯示在按鈕下方的 `aria-live="polite"` 區域，字 `accent`、`text-meta`；不加動畫 | — |

連結按鈕（`<a>`）與一般按鈕（`<button>`）共用同一組樣式，寫在 `buttonClass()`。

### 聯絡區（`--contact-*`）

置中排列；區塊頂部疊 `--contact-glow` 光暈。Email 用 Chakra Petch 600、`--contact-email-size`（18 → 26px）、`break-all`，360px 寬不溢出。

### 卡片（`--card-*`）

| 狀態 | 樣式 |
|---|---|
| default | 底 `panel`、邊框 `line`、`radius-lg`、內距 `card-pad` |
| 精選 | 邊框 `accent-strong`，背景疊 `linear-gradient(135deg, rgba(95,224,228,.06), transparent 50%)` |
| hover（**僅整張可點擊時**） | 邊框 `line-strong`、底 `panel-hover` |
| focus-visible（可點擊時） | focus ring 畫在卡片外框 |
| disabled | 不適用 |

清單符號：7px 菱形框（1.5px `accent` 邊框旋轉 45°；`--card-bullet-size`、`--card-bullet-border`）。精選卡漸層是 `--card-featured-glow`。

- 作品成果數字：Chakra Petch 700、`--card-metric-size`（26px）、`accent`、tabular-nums。
- 已上線連結：`live` 綠點（`--card-live-dot-size` 8px + `--card-live-dot-ring`）＋「前往網站」文字與網址，點擊區至少 `--layout-tap-min`；meta 同時寫出「已上線」，不只靠綠點表達。

### 導覽連結（`--nav-link-*`）

| 狀態 | 樣式 |
|---|---|
| default | 字 `muted`、`text-ui`、內距 10px 12px、`radius-md` |
| hover | 字 `ink`、底 `panel` |
| 目前區塊 | 同 hover，並加 `aria-current="true"` |
| focus-visible | focus ring |

導覽列：sticky、高 60px、底 `rgba(7,16,28,.86)` + `backdrop-filter: blur(10px)`、下邊框 `line`。錨點捲動用 `scroll-padding-top: 72px`。

### 文字連結（`--link-*`）

default 字 `accent`；hover 字 `accent-hover` + 底線；focus-visible focus ring。外部連結加 `target="_blank" rel="noopener"`，並在文字或 `aria-label` 說明會開新分頁。

### 標籤與 chip

| 元件 | default | 選取 / 目前 |
|---|---|---|
| 標籤（`--tag-*`，不可點） | `text-caption`、字 `muted`、邊框 `line`、`radius-sm` | — |
| 技能 chip（`--chip-*`，不可點） | 底 `panel`、邊框 `line`、`text-ui` | — |
| 作答介面示意選項 | 邊框 `line` | 字與邊框 `accent`、底 `accent-glow` |

### 群組框（技能、證照）

外框 `line` + `radius-lg` + `overflow: hidden`，內部格子用 `gap: 1px` 透出 `line` 色當分隔線。群組標題 `text-h4`、`accent`、底色 `background`。內容格子：技能群組用 `background`；證照列用 `panel`，名稱 500、發證單位 `text-meta` `muted`。

### 說明框（`--callout-*`）

底 `panel`、左側 3px `accent` 邊線（`--callout-border-width`）、右側兩角 `radius-lg`。標題 `text-h4`、內文 `muted`。用於技術能力的「我怎麼和 AI 一起寫程式」。

### 時間軸

1px `line` 直線；節點 15px 圓、2px `line` 邊框；目前節點填 `accent` 並加 `0 0 0 5px accent-glow`。日期 Chakra Petch 600、`accent`。數值用 `--timeline-*` token。

- 日期用 `<time datetime="YYYY-MM">`，期間的開始與結束各一個；目前職位的結束寫「現在」，所以「目前」不只靠實心節點表達。

### 作答介面示意（hero 主視覺）

底 `panel`、`radius-lg`、陰影 `0 0 0 1px rgba(95,224,228,.08), 0 30px 80px -30px rgba(95,224,228,.25)`。標題列底 `panel-bar`；計時器 Chakra Petch 600、`accent`、tabular-nums。左右兩欄各自捲動。整塊是示意，用 `aria-label` 說明，內部不可聚焦。

- 尺寸一律用 `--exam-preview-*` component token。這是縮小版的考試畫面，選項（11px）、填空答案（12px）、進度題號（9px）刻意小於 §3 字級表，只用在這裡。
- 進度列：已作答格 底 `accent`、字 `on-accent`（10.6:1）；未作答格 邊框 `line`、字 `muted`。原型的 `accent-strong` 底配 `ink` 字只有 3.9:1，未採用。

## 8. 動態

- **全站只有一個主視覺動畫**：作答介面示意的倒數計時與填空打字。不加進場、捲動觸發、parallax 或 hover 位移。
- 狀態變化只用 §7 的 150ms 顏色過渡。
- 倒數：每秒減 1，到 00:00 停住（不像原型那樣重新開始）。
- 填空打字：延遲 `--exam-preview-typing-delay`（1.2s）後，在 `--exam-preview-typing-duration`（1.4s）內逐字展開，`steps()` 的步數等於答案字數。
- `prefers-reduced-motion: reduce`：關閉所有 animation / transition、`scroll-behavior: auto`；作答介面示意停止倒數、直接顯示填好的答案。

## 9. 禁止事項

- ❌ 第二個彩色強調色、漸層按鈕、霓虹多色
- ❌ 淺色模式
- ❌ 主視覺以外的動畫
- ❌ hover 時 `transform`、放大或陰影變化
- ❌ 卡片用陰影分層
- ❌ emoji 當 icon（用 SVG，裝飾性的加 `aria-hidden="true"`）
- ❌ 元件裡寫死 hex 或 px，一律用 token
- ❌ 調暗 `muted` 導致對比不足

## 10. 上線前無障礙檢查清單

**結構與語意**
- [ ] `<html lang="zh-Hant-TW">`，每頁有唯一且具描述性的 `<title>`
- [ ] 每頁只有一個 `<h1>`，標題層級不跳級（h1 → h2 → h3）
- [ ] 使用 landmark：`<header>`、`<nav aria-label="主要導覽">`、`<main>`、`<footer>`
- [ ] 第一個可聚焦元素是「跳到主要內容」連結，聚焦時才顯示
- [ ] 清單用 `<ul>` / `<ol>`，時間軸日期用 `<time datetime="…">`

**鍵盤**
- [ ] 只用 Tab / Shift+Tab / Enter / Space 就能操作全部功能
- [ ] Tab 順序與視覺順序一致，沒有鍵盤陷阱
- [ ] 每個可互動元素都有看得到的 focus ring（深色底上用 `accent`）
- [ ] 錨點跳轉後，目標標題沒有被 sticky 導覽列遮住

**色彩與文字**
- [ ] 文字對比 ≥ 4.5:1、大字與 UI 邊框 ≥ 3:1（見 §2）
- [ ] 不只用顏色傳達資訊（例如「已上線」有文字，不只有綠點）
- [ ] 瀏覽器放大到 200% 不破版、不被裁切
- [ ] 360px 寬沒有水平捲動

**圖片與媒體**
- [ ] 有意義的圖片有 `alt`；裝飾圖 `alt=""` 或 `aria-hidden="true"`
- [ ] 作答介面示意示意有 `aria-label`，計時器數字不會被螢幕閱讀器每秒朗讀（不放 `aria-live`）
- [ ] OG 圖與 favicon 存在

**互動與狀態**
- [ ] 按鈕用 `<button>`、跳頁用 `<a>`，不用 `<div>` 假裝
- [ ] 只有 icon 的按鈕或連結有 `aria-label`
- [ ] 「複製 Email」結果用 `aria-live="polite"` 宣告
- [ ] 外部連結說明會開新分頁
- [ ] 點擊區至少 44 × 44px

**動態**
- [ ] 開啟 `prefers-reduced-motion` 後沒有任何動畫，作答介面示意顯示完成狀態
- [ ] 沒有閃爍超過每秒 3 次的內容

**工具驗證**
- [ ] Lighthouse Accessibility ≥ 95
- [ ] axe DevTools 無 critical / serious 問題
- [ ] 用螢幕閱讀器（Windows NVDA 或 macOS VoiceOver）從頭聽一遍首頁
