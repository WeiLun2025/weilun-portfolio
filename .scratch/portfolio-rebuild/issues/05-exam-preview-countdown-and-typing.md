# 05: 作答介面示意（倒數與打字）

**What to build:** 作答介面示意的計時器從 59:59 每秒倒數，到 00:00 停住；第 1 題的填空以打字效果填入答案。開啟減少動態效果時，計時器停在 59:59，填空直接顯示答案。這是全站唯一的動畫。

**Blocked by:** 04 作答介面示意（靜態畫面與進度）

**Status:** ready-for-agent

- [ ] useCountdown：輸入起始秒數，輸出剩餘秒數與 mm:ss 字串（重用 04 的 formatClock）；到 0 停止；卸載時清除計時器；減少動態效果時不啟動
- [ ] useCountdown 測試（fake timers）：每秒遞減、格式正確、倒數到 0 後停止、卸載後不再遞減、減少動態效果時不倒數
- [ ] 打字效果以 CSS 動畫實作，減少動態效果時直接顯示答案
- [ ] 計時器使用 tabular-nums，且不放 aria-live（不被每秒朗讀）
- [ ] lint、typecheck、test 通過，跑過 /code-review
