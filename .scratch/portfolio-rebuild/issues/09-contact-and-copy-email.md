# 09: 聯絡與複製 Email

**What to build:** 聯絡區塊顯示求職地區與遠端意願、Email（owen051202@gmail.com），以及「複製 Email」、「寄信」、「GitHub」三個按鈕。按複製後顯示「已複製 Email」；瀏覽器不允許時顯示「無法自動複製，請手動選取上方的 Email」，結果會被螢幕閱讀器讀出。

**Blocked by:** 03 頁首自我介紹與隱私檢查

**Status:** ready-for-agent

- [ ] useCopyToClipboard：提供複製動作與狀態（閒置、成功、失敗）
- [ ] useCopyToClipboard 測試：成功、被拒絕、剪貼簿 API 不存在三種情況
- [ ] 提示文字放在 aria-live="polite" 區域
- [ ] 寄信使用 mailto 連結；Email 與文案來自 profile 資料模組
- [x] CLAUDE.md 對外連結清單加入新 Email（已於 03 完成）
- [ ] lint、typecheck、test 通過，跑過 /code-review
