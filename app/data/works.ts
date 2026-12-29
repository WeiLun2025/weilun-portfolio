import type { Work, WorksCopy } from '~/types/portfolio'

export const worksCopy: WorksCopy = {
  lead: '前三個是在台灣知識庫的工作專案，Heli Coffee 是我幫朋友的咖啡店做的網站，蘆北開發模擬器是我為家鄉做的公共議題地圖，兩個都已上線。',
  liveStatus: '已上線',
  liveLinkLabel: '前往網站',
}

/** 依頁面上的順序排列：代表作、其他大卡、次要作品 */
export const works: Work[] = [
  {
    tier: 'featured',
    title: 'IELTS 線上模擬考平台',
    category: '工作專案',
    period: '2026/8 – 進行中',
    role: '獨立開發前後台',
    summary: '為美語補習班打造的雅思模擬考系統，包含學生作答前台和教師出題後台。AI 評分與口說出題由組長負責，其餘由我完成。',
    tags: ['Nuxt 4', 'Vue 3', 'Supabase', 'Tailwind CSS'],
    metrics: [
      { value: 24, label: '頁面' },
      { value: 28, label: '元件' },
      { value: 20, label: '支 API' },
    ],
    highlights: [
      { title: '完整考試介面', detail: '聽力 4 個 Part、閱讀 3 個 Part、寫作 2 個 Part，包含雙欄獨立捲動、行內填空、作答進度和倒數計時。' },
      { title: '題目編輯器', detail: '支援 5 種題型。筆記表格可以自由增減欄列，同一格內可以混合文字和填空。' },
      { title: '發布檢查與鎖定', detail: '發布前自動檢查聽力和閱讀是否各 40 題、寫作欄位是否完整，並列出缺漏；已發布的試卷會鎖定，避免學生作答中途題目被改動。' },
      { title: '編輯防呆', detail: '切換科目時保留未儲存內容，重新整理或離開頁面前會提醒。' },
      { title: '權限管理', detail: '學生、教師、管理者 3 種角色，以 Supabase Auth 加 RLS 控管；新帳號產生一次性臨時密碼，登入 10 小時後自動登出。' },
    ],
  },
  {
    tier: 'standard',
    title: '購課平台重構：Nuxt 2 → Nuxt 4',
    category: '工作專案',
    period: '2026/3 – 2026/8',
    role: '獨立負責',
    summary: '接手時沒有 API 文件，舊的 Git 紀錄也不完整。我先把舊系統跑起來弄懂，再整個升級到 Nuxt 4。',
    tags: ['Nuxt 4', 'Tailwind CSS v4', 'Docker', 'SSR'],
    metrics: [
      { value: 16, label: '頁面' },
      { value: 108, label: '元件' },
      { value: 33, label: '支 API' },
    ],
    highlights: [
      { title: '還原 API', detail: '用 Docker 架起舊專案，透過 Chrome DevTools 分析正式站的請求，以 Nuxt server routes 重建 33 支 API，並還原課程、組合、家教 3 種商品的購物車資料邏輯。' },
      { title: 'SSR 資料規範', detail: '統一使用 useAsyncData 取得資料並設定預設值，減少載入時的畫面異常。' },
      { title: '篩選狀態放進網址', detail: '分類、標籤和排序都由 URL Query 管理，網址和畫面永遠同步，可以直接分享篩選結果。' },
      { title: '共用元件', detail: '涵蓋首頁、課程、師資、購物車等 9 個模組，另外做了圖片 Fallback 和價格格式化工具。' },
    ],
  },
  {
    tier: 'standard',
    title: 'Heli Coffee 咖啡選品網站',
    category: '接案作品',
    period: '2026/1 – 2026/5',
    summary: '小型咖啡店的商品展示與線上訂購網站。店家可以直接在 Google Sheets 更新商品，不用學新工具。',
    tags: ['Nuxt 4', 'Pinia', 'Tailwind CSS', 'Google Apps Script', 'Cloudinary', 'Vercel'],
    liveUrl: 'https://heli-coffee.vercel.app/',
    highlights: [
      { title: '依店家規模設計流程', detail: '訂單量不大，所以不串金流。送出後由 GAS 把訂單寄到店家信箱，店家再電話確認，省下營運成本。' },
      { title: '常溫與冷藏分開下單', detail: '兩種商品的寄送方式不同，購物車會自動拆成兩張訂單，並在前端提醒和驗證。' },
      { title: '解決圖片載入問題', detail: 'Google Drive 圖片常載入失敗，我從執行紀錄找出是 Rate Limit，把圖片遷移到 Cloudinary 後就穩定了。' },
    ],
  },
  {
    tier: 'standard',
    title: '蘆北開發模擬器',
    category: '個人專案',
    period: '2026/11 – 2026/12',
    role: '獨立開發',
    summary: '為家鄉蘆洲的都市計畫爭議做的互動地圖。把公開的會議紀錄、簡報和新聞整理成兩種情境，讓居民比較果菜市場「遷入」和「不遷入」對日常生活的影響。',
    tags: ['JavaScript', 'Leaflet', 'OpenStreetMap', 'Node.js Test Runner', 'Vercel'],
    liveUrl: 'https://luzhou-map.vercel.app/',
    highlights: [
      { title: '事實與推演分開', detail: '每個地點分成「居民推演」、「已查證事實」（附來源連結）和「尚未確定」。新增事實前必須先登記來源，並用自動測試檢查資料有沒有缺漏。' },
      { title: '雙情境即時切換', detail: '切換情境 A、B 時，地圖彈窗留在原地只換內容，底部儀表板同步更新車流、用地、醫院時程等指標。' },
      { title: '手機與無障礙', detail: '用 dvh 處理手機網址列收合時的高度變化，並量測導覽列和儀表板高度，讓彈窗不被遮住；支援鍵盤操作和減少動態效果，情境用橘、藍區分，不用紅綠暗示好壞。' },
    ],
  },
  {
    tier: 'compact',
    title: 'CRM 系統核心模組',
    category: '工作專案',
    period: '2025/8 – 2026/2',
    summary: '參與第一階段建置，獨立開發功能、身分、帳號、單位 4 個管理介面，並做了可重複使用的表單和列表元件。完成 MVP 後整理程式碼交接給維護團隊。',
    tags: ['Vue 3', 'RESTful API', '共用元件'],
  },
  {
    tier: 'compact',
    title: 'WebP 圖片閱讀器',
    category: '個人練習',
    summary: '用 Electron 和 JavaScript 做的桌面應用程式，用來練習桌面開發、圖片處理和互動操作。',
    tags: ['Electron', 'JavaScript'],
  },
  {
    tier: 'compact',
    title: '微控制器警示燈',
    category: '產業新尖兵課程',
    period: '2023',
    summary: '用 MicroPython 控制的警示燈，是我第一個動手做的硬體專案，也是讓我決定轉往技術領域的起點。',
    tags: ['MicroPython', '嵌入式'],
  },
]
