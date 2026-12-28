<script setup lang="ts">
import type { ExamPreview } from '~/types/portfolio'

const props = defineProps<{ preview: ExamPreview }>()

const progress = computed(() => buildAnswerProgress(props.preview.totalQuestions, props.preview.questions))
// 全站唯一的動畫：倒數計時與下方的填空打字（設計系統 §8）
// 只取掛載時的 durationSeconds；之後 prop 變動不會重設倒數
const { formatted: clock } = useCountdown(props.preview.durationSeconds)

/**
 * 文章示意線的寬度（%），每個陣列是一個段落。純裝飾，不是內容資料。
 * 第一段之後的線在窄螢幕隱藏，讓作答介面示意縮高時版面不擠。
 */
const skeletonParagraphs = [
  [96, 88, 92, 70],
  [94, 85, 90, 60],
  [93, 89, 95, 52],
  [91, 84, 66],
]
</script>

<template>
  <figure class="m-0">
    <!-- role="img"：整塊是示意圖，螢幕閱讀器只讀 aria-label；捲動區加 tabindex="-1"，避免 Chrome 把它們放進 Tab 順序 -->
    <div
      role="img"
      :aria-label="preview.ariaLabel"
      class="overflow-hidden rounded-lg border border-line bg-panel text-caption shadow-(--exam-preview-shadow)"
    >
      <div class="flex items-center gap-3 border-b border-line bg-panel-bar px-3.5 py-2.5">
        <div class="flex gap-1.5">
          <span
            v-for="dot in 3"
            :key="dot"
            class="size-(--exam-preview-dot-size) rounded-full bg-line"
          />
        </div>
        <span class="flex-1 truncate text-muted">{{ preview.barTitle }}</span>
        <span class="font-heading text-ui font-semibold text-accent tabular-nums">{{ clock }}</span>
      </div>

      <div class="grid h-(--exam-preview-pane-height-sm) grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xs:h-(--exam-preview-pane-height)">
        <div
          tabindex="-1"
          class="thin-scrollbar overflow-y-auto p-4"
        >
          <p class="mb-2.5 font-semibold text-ink">
            {{ preview.passageTitle }}
          </p>
          <div
            v-for="(paragraph, paragraphIndex) in skeletonParagraphs"
            :key="paragraphIndex"
            :class="paragraphIndex > 0 ? 'mt-4 max-xs:hidden' : ''"
          >
            <div
              v-for="(width, lineIndex) in paragraph"
              :key="lineIndex"
              class="mb-2 h-(--exam-preview-skeleton-height) rounded-sm bg-skeleton"
              :style="{ width: `${width}%` }"
            />
          </div>
        </div>

        <div
          tabindex="-1"
          class="thin-scrollbar overflow-y-auto border-l border-line p-4"
        >
          <div
            v-for="question in preview.questions"
            :key="question.number"
            class="mb-3.5 leading-snug text-muted"
          >
            <b class="mr-1.5 font-heading text-ink">{{ question.number }}</b>
            <template v-if="question.kind === 'blank'">
              {{ question.before }}
              <span class="relative inline-block h-4 w-(--exam-preview-blank-width) border-b-(length:--exam-preview-blank-border) border-accent align-text-bottom">
                <span
                  v-if="isAnswered(question)"
                  class="exam-preview-typing absolute bottom-px left-0.5 overflow-hidden text-(length:--exam-preview-answer-size) whitespace-nowrap text-accent"
                  :style="{ '--exam-preview-typing-steps': question.answer?.length }"
                >{{ question.answer }}</span>
              </span>
              {{ question.after }}
            </template>
            <template v-else>
              {{ question.prompt }}
              <span class="mt-1.5 flex gap-1.5">
                <span
                  v-for="option in question.options"
                  :key="option"
                  class="rounded-sm border px-2 text-(length:--exam-preview-option-size)"
                  :class="option === question.answer ? 'border-accent bg-accent-glow text-accent' : 'border-line'"
                >{{ option }}</span>
              </span>
            </template>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap gap-1 border-t border-line px-3.5 py-2.5">
        <span
          v-for="item in progress"
          :key="item.number"
          class="inline-flex size-(--exam-preview-progress-cell) items-center justify-center rounded-sm border font-heading text-(length:--exam-preview-progress-size)"
          :class="item.answered ? 'border-accent bg-accent text-on-accent' : 'border-line text-muted'"
        >{{ item.number }}</span>
      </div>
    </div>
    <figcaption class="mt-3 text-right text-caption text-muted">
      {{ preview.caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
/* 填空打字：寬度從 0 逐字展開；減少動態效果時全域規則會關閉動畫，直接顯示答案 */
.exam-preview-typing {
  /* 寬度要明確（不能是 auto）才能從 0 動畫展開；扣掉左側的 0.5 間距 */
  width: calc(100% - var(--spacing) * 0.5);
  animation: exam-preview-typing var(--exam-preview-typing-duration) steps(var(--exam-preview-typing-steps)) var(--exam-preview-typing-delay) both;
}

@keyframes exam-preview-typing {
  from {
    width: 0;
  }
}

.thin-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: var(--color-line) transparent;
}
</style>
