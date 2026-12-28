# 10: 導覽列標示目前區塊

**What to build:** 捲動頁面時，導覽列中對應目前所在區塊的連結會亮起（與 hover 同樣式），並帶有 aria-current。

**Blocked by:** 06 精選作品、07 技術能力、08 經歷與關於我、09 聯絡與複製 Email

**Status:** ready-for-agent

- [ ] useActiveSection：輸入區塊 id 清單，輸出位於畫面中段的區塊 id；卸載時解除觀察
- [ ] useActiveSection 測試（模擬 IntersectionObserver）：進入畫面的區塊成為目前區塊、卸載時解除觀察
- [ ] 導覽連結依結果加上目前樣式與 aria-current
- [ ] lint、typecheck、test 通過，跑過 /code-review
