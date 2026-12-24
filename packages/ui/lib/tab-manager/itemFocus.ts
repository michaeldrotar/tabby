import type { TabManagerItem } from './TabManager'

export const getTabManagerFocusSelector = (
  item: TabManagerItem | null | undefined,
  windowPicker = false,
) =>
  windowPicker
    ? '[data-window-choice][aria-current="true"], [data-window-choice]'
    : !item
      ? '[data-window-picker-trigger]'
      : item.type === 'tab'
        ? `[data-tab-id="${item.id}"] [data-tab-option]`
        : item.type === 'group'
          ? `[data-group-id="${item.id}"] [data-group-option]`
          : `[data-nav-type="window"][data-nav-id="${item.id}"]`

/** Skips the inert copy of an item that is still animating out of its old place. */
export const findFocusTarget = (
  root: Element | null | undefined,
  selector: string,
) =>
  Array.from(root?.querySelectorAll<HTMLElement>(selector) ?? []).find(
    (candidate) => !candidate.closest('[inert]'),
  )
