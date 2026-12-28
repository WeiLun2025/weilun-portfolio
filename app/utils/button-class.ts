/** 設計系統 §7 按鈕：primary 是主要動作，ghost 是次要動作 */
export type ButtonVariant = 'primary' | 'ghost'

const base = 'inline-flex min-h-(--button-height) cursor-pointer items-center gap-2 rounded-(--button-radius) border px-(--button-padding-x) text-body font-medium no-underline transition-state'

const variants: Record<ButtonVariant, string> = {
  primary: 'border-(--button-primary-bg) bg-(--button-primary-bg) text-(--button-primary-fg) hover:border-(--button-primary-hover-bg) hover:bg-(--button-primary-hover-bg) active:border-(--button-primary-active-bg) active:bg-(--button-primary-active-bg)',
  ghost: 'border-(--button-ghost-border) bg-transparent text-(--button-ghost-fg) hover:border-(--button-ghost-hover-border) active:border-(--button-ghost-hover-border) active:bg-(--button-ghost-active-bg)',
}

/** 連結按鈕（UiButtonLink）與一般按鈕（UiButton）共用同一組樣式 */
export function buttonClass(variant: ButtonVariant): string {
  return `${base} ${variants[variant]}`
}
