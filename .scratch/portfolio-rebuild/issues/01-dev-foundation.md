# 01: 開發基礎

**What to build:** 專案可以執行 lint、型別檢查與測試，並在每次 push 與 pull request 時由 GitHub Actions 自動跑這三項檢查。

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] 安裝 Vitest、@nuxt/test-utils、ESLint
- [x] 有 lint、typecheck、test 三個 npm script
- [x] unit 與 nuxt 兩個測試環境各有一個最小測試，且沒有測試時 test 會失敗
- [x] GitHub Actions 在 push 與 pull request 時跑三項檢查
- [x] README 有 CI 狀態徽章

## Comments

已於 commit 9365ac6、44cdecf、664bafa 完成，並跑過 /code-review。
