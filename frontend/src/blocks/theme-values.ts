import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  "AuthForm": {
    "error": "text-[12px] text-red-600",
    "field": "flex flex-col gap-[4px]",
    "form": "flex flex-col gap-[12px]",
    "input": "h-[38px] w-full px-[12px] text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:border-[var(--brand-accent)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-[14px] font-medium text-[var(--brand-fg-muted)]",
    "link": "text-[14px] text-[var(--brand-accent)] underline underline-offset-4 rounded-[4px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "notice": "text-[12px] text-[var(--brand-fg-muted)] mt-[8px]",
    "root": "w-full max-w-[480px] mx-auto my-[16px] bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[6px] p-[16px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "sso": "flex flex-col gap-[8px] pt-[12px] mt-[12px] border-t border-[var(--brand-border)]",
    "ssoButton": "h-[38px] w-full px-[16px] text-[14px] font-medium text-[var(--brand-fg)] bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:text-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "h-[38px] w-full px-[16px] text-[16px] font-medium text-[var(--brand-bg)] bg-[var(--brand-primary)] border border-[var(--brand-primary)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:bg-[var(--brand-accent)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "title": "text-[24px] font-semibold text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)] mb-[12px]"
  },
  "DataForm": {
    "actions": "flex items-center justify-end gap-[8px] pt-[12px] mt-[4px] border-t border-[var(--brand-border)]",
    "checkbox": "h-[16px] w-[16px] mr-[8px] align-middle accent-[var(--brand-accent)] bg-[var(--brand-bg)] border border-[var(--brand-border)] rounded-[4px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "error": "text-[12px] text-red-600",
    "field": "flex flex-col gap-[4px]",
    "input": "h-[38px] w-full px-[12px] text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:border-[var(--brand-accent)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-[14px] font-medium text-[var(--brand-fg-muted)]",
    "notice": "text-[12px] text-[var(--brand-fg-muted)]",
    "root": "w-full max-w-[1320px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[6px] p-[16px] flex flex-col gap-[12px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "select": "h-[38px] w-full px-[12px] text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:border-[var(--brand-accent)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "h-[38px] px-[16px] text-[14px] font-medium text-[var(--brand-bg)] bg-[var(--brand-primary)] border border-[var(--brand-primary)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:bg-[var(--brand-accent)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "textarea": "w-full min-h-[96px] p-[12px] text-[16px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:border-[var(--brand-accent)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
  },
  "DataList": {
    "action": "h-[32px] px-[12px] text-[14px] text-[var(--brand-fg)] bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-full transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:text-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "badge": "inline-flex items-center px-[8px] py-[1px] text-[12px] font-medium text-[var(--brand-bg)] bg-[var(--brand-accent)] rounded-full",
    "empty": "px-[16px] py-[16px] text-center text-[14px] text-[var(--brand-fg-muted)]",
    "error": "px-[16px] py-[12px] text-[14px] text-red-600",
    "image": "h-[40px] w-[40px] object-cover rounded-[6px] border border-[var(--brand-border)]",
    "item": "flex items-center gap-[12px] px-[16px] py-[12px] border-b border-[var(--brand-border)] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "itemMeta": "ml-auto text-[12px] text-[var(--brand-fg-muted)]",
    "itemSubtitle": "text-[14px] text-[var(--brand-fg-muted)]",
    "itemTitle": "text-[16px] font-medium text-[var(--brand-fg)] font-[family-name:var(--brand-font-heading)]",
    "list": "flex flex-col border-t border-[var(--brand-border)]",
    "root": "w-full max-w-[1320px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[6px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "search": "h-[38px] w-[calc(100%-32px)] mx-[16px] my-[16px] px-[12px] text-[14px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:border-[var(--brand-accent)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-[40px] mx-[16px] my-[8px] rounded-[6px] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none"
  },
  "DataTable": {
    "cell": "px-[12px] py-[12px] text-[14px] text-[var(--brand-fg)] align-middle",
    "empty": "px-[16px] py-[16px] text-center text-[14px] text-[var(--brand-fg-muted)]",
    "error": "px-[16px] py-[12px] text-[14px] text-red-600 border-b border-[var(--brand-border)]",
    "filter": "h-[38px] px-[12px] text-[14px] bg-[var(--brand-bg)] text-[var(--brand-fg)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:border-[var(--brand-accent)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "head": "bg-[var(--brand-bg)] border-b border-[var(--brand-border)]",
    "headCell": "px-[12px] py-[8px] text-left text-[12px] font-semibold text-[var(--brand-fg-muted)] font-[family-name:var(--brand-font-heading)]",
    "pageButton": "h-[32px] min-w-[32px] px-[8px] text-[14px] text-[var(--brand-fg)] bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:text-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "pagination": "flex items-center justify-end gap-[4px] p-[16px] border-t border-[var(--brand-border)]",
    "root": "w-full max-w-[1320px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-[6px] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)] text-[16px]",
    "row": "border-b border-[var(--brand-border)] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "search": "h-[38px] flex-1 min-w-[200px] px-[12px] text-[14px] bg-[var(--brand-bg)] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] border border-[var(--brand-border)] rounded-[6px] transition-colors duration-150 ease-in-out motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:border-[var(--brand-accent)] focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-[16px] my-[8px] w-full rounded-[4px] bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none",
    "table": "w-full border-collapse text-[14px]",
    "toolbar": "flex flex-wrap items-center gap-[8px] p-[16px] border-b border-[var(--brand-border)]"
  }
};
