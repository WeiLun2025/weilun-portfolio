# 10: 導覽列標示目前區塊

**What to build:** 捲動頁面時，導覽列中對應目前所在區塊的連結會亮起（與 hover 同樣式），並帶有 aria-current。

**Blocked by:** 06 精選作品、07 技術能力、08 經歷與關於我、09 聯絡與複製 Email

**Status:** resolved

- [x] useActiveSection：輸入區塊 id 清單，輸出位於畫面中段的區塊 id；卸載時解除觀察
- [x] useActiveSection 測試（模擬 IntersectionObserver）：進入畫面的區塊成為目前區塊、卸載時解除觀察
- [x] 導覽連結依結果加上目前樣式與 aria-current
- [x] lint、typecheck、test 通過，跑過 /code-review

## Comments

- 觀察範圍 `-45% 0px -50% 0px` 與原型相同；只在區塊進入中段時更新，離開時不清空（與原型相同）。
- 目前樣式用 `aria-[current]:` 套用 `--nav-link-current-*` token，樣式直接綁在 aria-current 上，畫面與螢幕閱讀器的狀態不會不一致。aria-current 值為 `"true"`（設計系統 §7）。
- 測試用假的 IntersectionObserver；「離開中段不清空」單獨一則測試，並用故意改壞程式的方式確認它會失敗。
- 已知限制（與原型相同）：若最後的聯絡區塊太短、捲不進畫面中段，到頁底時導覽列會停在「關於我」。
