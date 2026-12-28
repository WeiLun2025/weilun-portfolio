# WEILUN.DEV 設計系統（Master）

> 以 ui-ux-pro-max v2.15.0 產生骨架，色彩、字體、元件規格依 `docs/reference/index.html` 原型校正。
> 兩者衝突時以原型為準（見 CLAUDE.md）。
>
> 建置某一頁時，先看 `pages/<page>.md` 是否存在；有的話它的規則覆蓋本檔。
>
> Token 檔：`tokens.css`（CSS 變數，Tailwind v4 命名）、`tokens.json`（W3C DTCG）。兩者需手動保持一致。

---

## 風格方向

**深色科技風，但簡潔。** 深海軍藍底、單一冷青色訊號、細 HUD 格線。主視覺是一個「活的」雅思作答介面，呈現代表作。

- 關鍵字：dark、HUD、精準、克制、資訊密度適中
- 只有一個強調色（`accent`），不要再引入第二個彩色
- 細線（1px `line`）負責分區，不用陰影堆層次；唯一的光暈陰影在主控台

## 色彩

| 角色 | Hex | CSS 變數 | 原型 | 用途 |
|---|---|---|---|---|
| 背景 | `#07101c` | `--color-background` | `--bg` | 頁面底色 |
| 面板 | `#0c1828` | `--color-panel` | `--panel` | 卡片、主控台、技能 chip |
| 面板標題列 | `#0a1524` | `--color-panel-bar` | — | 主控台標題列 |
| 線條 | `#1b2c42` | `--color-line` | `--line` | 邊框、分隔線、hero 格線 |
| 骨架 | `#1a2a3f` | `--color-skeleton` | — | 主控台內文示意線 |
| 文字 | `#e7eef7` | `--color-ink` | `--ink` | 主要文字、標題 |
| 次要文字 | `#8ea3bb` | `--color-muted` | `--mute` | 說明、meta、標籤 |
| 強調 | `#5fe0e4` | `--color-accent` | `--sig` | 連結、主按鈕、數字、focus ring |
| 強調（深） | `#2a7f9e` | `--color-accent-strong` | `--sig2` | 精選卡邊框、角色徽章邊框 |
| 強調光暈 | `rgba(95,224,228,.14)` | `--color-accent-glow` | `--glow` | 徽章底、選取狀態 |
| 強調上文字 | `#05202a` | `--color-on-accent` | — | 主按鈕文字 |
| 上線 | `#4ade80` | `--color-live` | — | 「已上線」狀態點（唯一例外色） |

**對比度**（WCAG AA 4.5:1）：`ink`/`background` 16.3:1、`muted`/`background` 7.4:1、`muted`/`panel` 6.9:1、`accent`/`background` 12.1:1、`on-accent`/`accent` 10.6:1，皆通過。`muted` 不可再調暗。

## 字體

| 用途 | 字體 | 字重 |
|---|---|---|
| 標題、Logo、數字、計時器 | Chakra Petch（中文 fallback Noto Sans TC） | 500 / 600 / 700 |
| 內文 | Noto Sans TC | 400 / 500 / 700 |

```html
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet">
```

- 內文：`16px / 1.7`
- 標題：`line-height: 1.1`
- 區塊標題 h2：`clamp(28px, 4vw, 40px)`；hero h1：`clamp(40px, 6vw, 64px)`
- 數字（統計、計時器）用 `font-variant-numeric: tabular-nums`
- 段落寬度上限約 `62ch`

## 版面

| Token | 值 |
|---|---|
| 容器最大寬 | `1180px`，左右 padding `20px` |
| 區塊上下 padding | `88px`，區塊之間以 `1px line` 上邊框分隔 |
| 導覽列高度 | `60px`，sticky，`rgba(7,16,28,.86)` + `backdrop-filter: blur(10px)` |
| 錨點捲動 | `scroll-padding-top: 72px` |

**斷點**（原型實際使用）：`900px`（hero 改單欄）、`820px`（卡片、關於我改單欄）、`640px`（隱藏 Logo）、`480px`（主控台縮高）。
**最小支援寬度：360px**，不可出現水平捲動。grid 欄位一律用 `minmax(0, 1fr)` 防止撐破。

## 圓角

| Token | 值 | 用途 |
|---|---|---|
| `--radius-sm` | 4px | 標籤、技能 chip、角色徽章 |
| `--radius-md` | 6px | 按鈕、導覽連結 |
| `--radius-lg` | 10px | 卡片、主控台、群組框 |

## 元件規格

### 按鈕

- 共用：`min-height: 46px`、`padding: 0 20px`、`radius-md`、`font-weight: 500`、`16px`
- 主要：底 `accent`、字 `on-accent`
- 次要：透明底、字 `ink`、邊框 `line`；hover 邊框變 `accent`
- icon 18px，與文字間距 8px

### 卡片

- 底 `panel`、邊框 `line`、`radius-lg`、padding `28px`（≤820px 為 `22px`）
- 精選卡：邊框 `accent-strong`，背景加 `linear-gradient(135deg, rgba(95,224,228,.06), transparent 50%)`
- 清單符號：7px 菱形框（1.5px `accent` 邊框旋轉 45°）
- 不做 hover 位移或放大

### 標籤 / 技能 chip

- 標籤：`13px`、邊框 `line`、字 `muted`、`radius-sm`
- 技能 chip：底 `panel`、邊框 `line`、`15px`

### 群組框（技能、證照）

- 外框 `line` + `radius-lg` + `overflow: hidden`，內部格子以 `gap: 1px` 透出 `line` 色當分隔線

### 時間軸

- 1px `line` 直線；節點 15px 圓，目前節點填 `accent` 並加 `0 0 0 5px accent-glow`
- 日期用 Chakra Petch 600、`accent`

### 主控台（hero 主視覺）

- 底 `panel`、`radius-lg`、陰影 `0 0 0 1px rgba(95,224,228,.08), 0 30px 80px -30px rgba(95,224,228,.25)`
- 標題列底 `panel-bar`，計時器 Chakra Petch 600、`accent`、tabular-nums
- 左右兩欄各自捲動，高度 300px（≤480px 為 260px）

## 動態

- **全站只有一個主視覺動畫**：首頁主控台的倒數計時與填空打字。其他地方不加進場、捲動觸發或 hover 位移動畫。
- hover 只改顏色或邊框色。
- `prefers-reduced-motion: reduce`：關閉所有 animation / transition，`scroll-behavior: auto`，主控台直接顯示完成狀態。

## 無障礙

- focus：`outline: 2px solid accent; outline-offset: 3px`（`:focus-visible`），連結、按鈕、`summary` 都要有
- 可點擊區至少 44px 高
- 裝飾性 SVG 加 `aria-hidden="true"`；主控台用 `aria-label` 說明它是示意
- icon 用 SVG，不用 emoji

## 禁止事項

- ❌ 第二個彩色強調色、漸層按鈕、霓虹多色
- ❌ 淺色模式（本站只有深色）
- ❌ 主視覺以外的動畫（進場、parallax、scroll storytelling）
- ❌ hover 時 `transform` 位移或放大
- ❌ 卡片用陰影分層（以 `line` 邊框為準）
- ❌ emoji 當 icon
- ❌ 調暗 `muted` 導致對比不足

## 交付前檢查

- [ ] 色彩只用上方 token，沒有寫死其他 hex
- [ ] 標題、數字用 Chakra Petch；內文用 Noto Sans TC
- [ ] 鍵盤 Tab 走一遍，focus ring 都看得到
- [ ] 開啟 reduced motion，沒有任何動畫
- [ ] 360px、768px、1180px 寬度皆無水平捲動
- [ ] 主視覺以外沒有動畫
