/**
 * X.com – Remove "For You" Tab
 *
 * Strategy (resilient to CSS/HTML changes):
 *  1. Never target CSS class names — they change daily.
 *  2. Target by role="tab" + text content matching (multi-language).
 *  3. Walk up to the nearest [role="presentation"] or direct tablist child
 *     so the whole tab slot disappears (no gap / layout shift).
 *  4. MutationObserver re-runs on every DOM mutation so it survives
 *     X.com's client-side SPA navigation and lazy renders.
 */

// All known translations / variants of "For You" used by X.com
const FOR_YOU_LABELS = new Set([
  "for you",
  "para ti",
  "für dich",
  "pour toi",
  "per te",
  "voor jou",
  "for dig",
  "för dig",
  "til deg",
  "sinulle",
  "для тебя",
  "为你",
  "為你",
  "おすすめ",
  "회원님을 위한 트윗",
  "لك",
  "برای شما",
  "आपके लिए",
]);

function isForYouText(text) {
  return FOR_YOU_LABELS.has(text.trim().toLowerCase());
}

/**
 * Given a tab element (role="tab"), find the best ancestor to hide
 * so the surrounding layout doesn't leave a gap.
 */
function getTabSlot(tabEl) {
  // Walk up at most 5 levels looking for role="presentation" or the
  // direct child of role="tablist"
  let node = tabEl;
  for (let i = 0; i < 5; i++) {
    const parent = node.parentElement;
    if (!parent) break;
    const parentRole = parent.getAttribute("role");
    if (parentRole === "tablist") {
      // node is the direct child of the tablist — hide it
      return node;
    }
    if (node.getAttribute("role") === "presentation") {
      return node;
    }
    node = parent;
  }
  // Fallback: hide the tab element itself
  return tabEl;
}

const HIDDEN_ATTR = "data-xfyr-hidden";

function removeForYouTab() {
  // Query all tab-role elements on the page
  const tabs = document.querySelectorAll('[role="tab"]');

  tabs.forEach((tab) => {
    // Skip if we already processed this one
    if (tab.hasAttribute(HIDDEN_ATTR)) return;

    // Collect all text inside the tab, stripping whitespace
    const text = tab.textContent || tab.innerText || "";
    if (!isForYouText(text)) return;

    const slot = getTabSlot(tab);
    slot.style.setProperty("display", "none", "important");
    // Mark so we don't redo work needlessly (but still allow re-checks
    // after X.com re-renders, which creates fresh DOM nodes)
    tab.setAttribute(HIDDEN_ATTR, "1");
  });
}

// --- MutationObserver: re-run on every DOM change ---
const observer = new MutationObserver(() => {
  removeForYouTab();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
});

// Initial run (for content already in DOM)
removeForYouTab();
