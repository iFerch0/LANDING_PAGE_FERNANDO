/**
 * Opens a URL in a new tab.
 *
 * This MUST be called synchronously from the originating click handler.
 * Deferring it behind an `await` or `setTimeout` breaks transient user
 * activation: Chrome tolerates a short window, but Safari blocks the popup
 * outright and the user sees a form that appears to do nothing.
 *
 * When the popup is blocked, `window.open` returns `null`. The caller-provided
 * `onBlocked` fallback runs instead, normally same-tab navigation so the user
 * still reaches the destination.
 *
 * Do not pass `noopener` in the features argument: with it, `window.open`
 * always returns `null`, which would make the success branch unreachable.
 * Clearing `win.opener` afterwards achieves the same isolation.
 */
export function openWhatsApp(url: string, onBlocked: (url: string) => void): void {
  const win = window.open(url, '_blank');
  if (win) {
    win.opener = null;
    return;
  }
  onBlocked(url);
}
