# 09: 聯絡與複製 Email

**What to build:** 聯絡區塊顯示求職地區與遠端意願、Email（owen051202@gmail.com），以及「複製 Email」、「寄信」、「GitHub」三個按鈕。按複製後顯示「已複製 Email」；瀏覽器不允許時顯示「無法自動複製，請手動選取上方的 Email」，結果會被螢幕閱讀器讀出。

**Blocked by:** 03 頁首自我介紹與隱私檢查

**Status:** resolved

- [x] useCopyToClipboard：提供複製動作與狀態（閒置、成功、失敗）
- [x] useCopyToClipboard 測試：成功、被拒絕、剪貼簿 API 不存在三種情況
- [x] 提示文字放在 aria-live="polite" 區域
- [x] 寄信使用 mailto 連結；Email 與文案來自 profile 資料模組
- [x] CLAUDE.md 對外連結清單加入新 Email（已於 03 完成）
- [x] lint、typecheck、test 通過，跑過 /code-review

## Comments

- 複製結果顯示在按鈕下方的 aria-live 區域，按鈕文字不變（與 spec、原型一致）。設計系統 §7 原本寫「按鈕文字改為『已複製』約 2 秒」，已改成這個做法。
- 結果不會自動清除：連按兩次時文字相同，螢幕閱讀器可能不會再讀一次。原型也是如此，spec 沒有要求重設。
- 新增 `UiButton`（`<button>`），與 `UiButtonLink` 共用 `buttonClass()` 樣式。
- 按鈕文字放進 `profile.ctaLabels`（copyEmail、mail），結果提示放在 `profile.contact.copyMessages`。
- 新增 `--contact-glow`、`--contact-email-size` token。
- 五個區塊都完成，app.vue 移除了「尚未實作區塊放空外框」的過渡寫法。
