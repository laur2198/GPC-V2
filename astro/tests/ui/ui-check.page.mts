/**
 * UI check — what runs INSIDE the page (Biela, AI-2498). Managed by Biela: this file is rewritten when Biela ships a
 * newer version, unless it was edited here (then it is left alone).
 *
 * `inspectLayout` is handed to `page.evaluate`, so it must stay self-contained: no imports, no outside references, no
 * helpers defined elsewhere. It measures what a person would see as broken at the current viewport:
 *   - content wider than the screen (horizontal scroll, or cut off by an `overflow-x: hidden` body);
 *   - the header: an item sticking out of its bar, or two items on top of each other;
 *   - `data-ui="one-line"` elements that wrapped onto a second line;
 *   - text cut off by its box (hidden overflow), and truncated labels (ellipsis) in the header, navigation and buttons;
 *   - buttons and links smaller than the minimum tap target on narrow screens;
 *   - the page language (`<html lang>`).
 * `inflateText` makes every text longer, so the header and one-line checks can be run again on what a longer
 * translation would look like. `markProblems` outlines the elements a problem names, for the screenshot.
 */

export interface InspectOptions {
  width: number;
  /** Below this width buttons and links are checked for size. */
  tapCheckBelow: number;
  minTapTarget: number;
  /** Expected `<html lang>` prefix, or null to only require one. */
  lang: string | null;
  /**
   * The direction the page must be laid out in: true for a right-to-left language (Arabic, Hebrew, Persian, Urdu…),
   * false for a left-to-right one, null when the page's language is not known.
   */
  rtl: boolean | null;
  /** Only the header and one-line checks (the longer-text pass). */
  headerOnly: boolean;
}

export interface PageProblem {
  check: 'overflow' | 'header-overflow' | 'header-overlap' | 'one-line' | 'clipped' | 'truncated' | 'tap-target' | 'lang' | 'direction';
  message: string;
  /** A CSS selector for the element, to outline it and to name it in a fix. */
  selector?: string;
}

export function inspectLayout(opts: InspectOptions): PageProblem[] {
  const problems: PageProblem[] = [];
  const vw = document.documentElement.clientWidth;
  const MAX_PER_CHECK = 6;
  const counts: Record<string, number> = {};
  const add = (p: PageProblem) => {
    counts[p.check] = (counts[p.check] ?? 0) + 1;
    if (counts[p.check] <= MAX_PER_CHECK) problems.push(p);
  };

  const cssEscape = (s: string) => (window.CSS && CSS.escape ? CSS.escape(s) : s.replace(/[^a-zA-Z0-9_-]/g, '\\$&'));
  const selectorOf = (el: Element): string => {
    const parts: string[] = [];
    let cur: Element | null = el;
    while (cur && cur !== document.documentElement && parts.length < 5) {
      if (cur.id) { parts.unshift(`#${cssEscape(cur.id)}`); break; }
      const testid = cur.getAttribute('data-testid');
      if (testid) { parts.unshift(`[data-testid="${testid.replace(/"/g, '\\"')}"]`); break; }
      const parent: Element | null = cur.parentElement;
      let part = cur.tagName.toLowerCase();
      if (parent) {
        const same = Array.from(parent.children).filter((c) => c.tagName === cur!.tagName);
        if (same.length > 1) part += `:nth-of-type(${same.indexOf(cur) + 1})`;
      }
      parts.unshift(part);
      cur = parent;
    }
    return parts.join(' > ');
  };
  const nameOf = (el: Element): string => {
    const label = el.getAttribute('aria-label') || el.getAttribute('alt') || el.getAttribute('title');
    const text = (label || (el as HTMLElement).innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
    const tag = el.tagName.toLowerCase();
    return text ? `${tag} “${text.length > 48 ? `${text.slice(0, 47)}…` : text}”` : tag;
  };
  const hiddenByAncestor = (el: Element): boolean => {
    for (let cur: Element | null = el; cur; cur = cur.parentElement) {
      if (cur.getAttribute('aria-hidden') === 'true' || cur.hasAttribute('inert')) return true;
      const s = getComputedStyle(cur);
      if (s.display === 'none' || s.visibility === 'hidden' || s.visibility === 'collapse' || Number(s.opacity) === 0) return true;
    }
    return false;
  };
  const visible = (el: Element): boolean => {
    const r = el.getBoundingClientRect();
    return r.width > 0.5 && r.height > 0.5 && !hiddenByAncestor(el);
  };
  /** Screen-reader-only text (1×1 px, clipped): never a layout problem. */
  const srOnly = (el: Element): boolean => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return (r.width <= 1 || r.height <= 1) || (s.position === 'absolute' && (s.clip !== 'auto' && s.clip !== '' || s.clipPath !== 'none'));
  };
  const ownText = (el: Element): string =>
    Array.from(el.childNodes).filter((n) => n.nodeType === Node.TEXT_NODE).map((n) => n.textContent ?? '').join('').trim();
  const optedOut = (el: Element, what: string): boolean => {
    for (let cur: Element | null = el; cur; cur = cur.parentElement) {
      const v = cur.getAttribute('data-ui');
      if (v && v.split(/\s+/).includes(what)) return true;
    }
    return false;
  };
  /** Lines a text box takes: distinct tops of its text's line boxes. */
  const lineCount = (el: Element): number => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const tops: number[] = [];
    for (const r of Array.from(range.getClientRects())) {
      if (r.width < 1 || r.height < 1) continue;
      if (!tops.some((t) => Math.abs(t - r.top) < Math.max(3, r.height / 2))) tops.push(r.top);
    }
    return tops.length;
  };

  // ── The header ──────────────────────────────────────────────────────────────
  const header = Array.from(document.querySelectorAll('header, [role="banner"]'))
    .find((h) => visible(h) && h.getBoundingClientRect().top < 240) ?? null;
  if (header) {
    const bar = header.getBoundingClientRect();
    const ITEMS = 'a, button, input, select, img, svg, [role="button"], [data-ui]';
    const candidates = Array.from(header.querySelectorAll(ITEMS))
      .concat(Array.from(header.querySelectorAll('span, p, strong, em, small, div')).filter((e) => ownText(e).length > 0));
    // Only what sits in the bar itself: an open dropdown hangs below it on purpose.
    const items = Array.from(new Set(candidates)).filter((e) => {
      if (!visible(e) || srOnly(e)) return false;
      const r = e.getBoundingClientRect();
      return r.top < bar.bottom - 1 && r.bottom > bar.top + 1;
    });
    for (const e of items) {
      const r = e.getBoundingClientRect();
      const out = Math.max(r.right - Math.min(bar.right, vw), bar.left - r.left, 0);
      if (out > 1 && !items.some((o) => o !== e && o.contains(e) && o.getBoundingClientRect().right - Math.min(bar.right, vw) > 1)) {
        add({ check: 'header-overflow', message: `${nameOf(e)} sticks out of the header by ${Math.round(out)} px`, selector: selectorOf(e) });
      }
    }
    // Overlap: two items, neither inside the other, whose boxes cross by more than a sliver.
    const leaves = items.filter((e) => !items.some((o) => o !== e && e.contains(o) && !(o.tagName === 'svg' || o.tagName === 'IMG')));
    for (let i = 0; i < leaves.length; i += 1) {
      for (let j = i + 1; j < leaves.length; j += 1) {
        const a = leaves[i], b = leaves[j];
        if (a.contains(b) || b.contains(a)) continue;
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
        const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
        if (w > 2 && h > 2) {
          add({ check: 'header-overlap', message: `${nameOf(a)} and ${nameOf(b)} overlap in the header (${Math.round(w)}×${Math.round(h)} px)`, selector: selectorOf(a) });
        }
      }
    }
  }

  // ── One line ────────────────────────────────────────────────────────────────
  for (const el of Array.from(document.querySelectorAll('[data-ui~="one-line"]'))) {
    if (!visible(el) || srOnly(el)) continue;
    const lines = lineCount(el);
    if (lines > 1) add({ check: 'one-line', message: `${nameOf(el)} breaks over ${lines} lines (it is marked to stay on one line)`, selector: selectorOf(el) });
  }

  if (opts.headerOnly) return problems;

  // ── Language ────────────────────────────────────────────────────────────────
  const htmlLang = (document.documentElement.getAttribute('lang') || '').trim().toLowerCase();
  if (!htmlLang) add({ check: 'lang', message: 'the page has no language (<html lang> is empty)' });
  else if (opts.lang && !htmlLang.startsWith(opts.lang.toLowerCase())) {
    add({ check: 'lang', message: `the page says lang="${htmlLang}" but it is the ${opts.lang} page` });
  }
  // Direction: an Arabic, Hebrew, Persian or Urdu page reads right to left — its layout must too (dir="rtl"), and a
  // left-to-right language must not be mirrored.
  if (opts.rtl !== null) {
    const dir = getComputedStyle(document.body ?? document.documentElement).direction;
    if (opts.rtl && dir !== 'rtl') {
      add({ check: 'direction', message: `the ${opts.lang} page is laid out left to right; a right-to-left language needs dir="rtl" (on <html>)` });
    } else if (!opts.rtl && dir === 'rtl') {
      add({ check: 'direction', message: `the ${opts.lang} page is laid out right to left (dir="rtl"), but ${opts.lang} reads left to right` });
    }
  }

  // ── Wider than the screen ───────────────────────────────────────────────────
  const scrollW = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
  const sideways: Element[] = [];
  const scrollsOnItsOwn = (el: Element): boolean => {
    for (let cur = el.parentElement; cur && cur !== document.body && cur !== document.documentElement; cur = cur.parentElement) {
      const ox = getComputedStyle(cur).overflowX;
      if (ox === 'auto' || ox === 'scroll' || ox === 'hidden' || ox === 'clip') return true;
    }
    return false;
  };
  for (const el of Array.from(document.body ? document.body.querySelectorAll('*') : [])) {
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEMPLATE') continue;
    const leafish = ownText(el).length > 0 || /^(IMG|SVG|BUTTON|A|INPUT|SELECT|TEXTAREA|VIDEO|CANVAS|IFRAME|TABLE)$/.test(tag.toUpperCase());
    if (!leafish) continue;
    const r = el.getBoundingClientRect();
    // Partly on screen and sticking out past either edge: past the right in a left-to-right page, past the LEFT in a
    // right-to-left one (Arabic, Hebrew…). Fully off-screen is an off-canvas drawer, not a problem.
    const pastRight = r.left < vw - 1 && r.right > vw + 1;
    const pastLeft = r.right > 1 && r.left < -1;
    if ((pastRight || pastLeft) && r.width > 0 && !srOnly(el) && !hiddenByAncestor(el) && !scrollsOnItsOwn(el)) {
      if (!sideways.some((s) => s.contains(el))) sideways.push(el);
    }
  }
  if (scrollW > vw + 1 || sideways.length) {
    const where = (e: Element) => {
      const r = e.getBoundingClientRect();
      return r.left < -1 ? `starts ${Math.round(-r.left)} px before the left edge` : `ends at ${Math.round(r.right)} px`;
    };
    const what = sideways.slice(0, 3).map((e) => `${nameOf(e)} (${where(e)})`).join('; ');
    add({
      check: 'overflow',
      message: scrollW > vw + 1
        ? `the page is ${scrollW} px wide on a ${vw} px screen (sideways scroll)${what ? `: ${what}` : ''}`
        : `content runs past the edge of the ${vw} px screen and is cut off: ${what}`,
      selector: sideways[0] ? selectorOf(sideways[0]) : undefined,
    });
  }

  // ── Clipped and truncated text ──────────────────────────────────────────────
  const reportedText = new Set<Node>();
  const labelContext = (el: Element) => !!el.closest('header, nav, [role="banner"], [role="navigation"], button, [role="button"], a');
  for (const el of Array.from(document.body ? document.body.querySelectorAll('*') : [])) {
    const s = getComputedStyle(el);
    const hidesX = s.overflowX === 'hidden' || s.overflowX === 'clip';
    const hidesY = s.overflowY === 'hidden' || s.overflowY === 'clip';
    if (!hidesX && !hidesY) continue;
    if (!visible(el) || srOnly(el) || optedOut(el, 'may-truncate')) continue;
    const box = el.getBoundingClientRect();
    if (box.width <= 2 || box.height <= 2) continue;
    const intentional = s.textOverflow === 'ellipsis' || (s.webkitLineClamp && s.webkitLineClamp !== 'none');
    // Does any of its own visible text reach outside its box?
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let cut = false;
    let cutText = '';
    let cutNode: Node | null = null;
    let seen = 0;
    for (let n = walker.nextNode(); n && seen < 200 && !cut; n = walker.nextNode()) {
      if (!(n.textContent ?? '').trim()) continue;
      seen += 1;
      const parent = n.parentElement;
      if (!parent || reportedText.has(n) || hiddenByAncestor(parent) || srOnly(parent)) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      for (const r of Array.from(range.getClientRects())) {
        if (r.width < 1 || r.height < 1) continue;
        if ((hidesX && (r.right > box.right + 1 || r.left < box.left - 1)) || (hidesY && (r.bottom > box.bottom + 2 || r.top < box.top - 2))) {
          cut = true;
          cutNode = n;
          const t = (n.textContent ?? '').replace(/\s+/g, ' ').trim();
          cutText = t.length > 60 ? `${t.slice(0, 59)}…` : t;
          break;
        }
      }
    }
    if (!cut || !cutNode) continue;
    reportedText.add(cutNode);
    const holder = cutNode.parentElement ?? el;
    if (intentional) {
      if (labelContext(el)) add({ check: 'truncated', message: `${nameOf(el)} is cut short with “…” (a label in the header, navigation or a button)`, selector: selectorOf(el) });
    } else {
      // Name the text that is cut, and the box only when it is the text's own (a page wrapper says nothing).
      const own = (el as HTMLElement).innerText && (el as HTMLElement).innerText.replace(/\s+/g, ' ').trim().length <= 80;
      add({ check: 'clipped', message: `the text “${cutText}” is cut off${own ? ` by ${nameOf(el)}` : ' (it runs past the edge of the box around it)'}`, selector: selectorOf(holder) });
    }
  }

  // ── Tap targets ─────────────────────────────────────────────────────────────
  if (opts.width < opts.tapCheckBelow) {
    const small: string[] = [];
    let firstSmall: Element | null = null;
    for (const el of Array.from(document.querySelectorAll('a[href], button, input:not([type="hidden"]), select, textarea, [role="button"]'))) {
      if (!visible(el) || srOnly(el) || optedOut(el, 'small-target')) continue;
      const s = getComputedStyle(el);
      if (el.tagName === 'A' && s.display === 'inline') continue; // a link inside a sentence
      if (el.tagName === 'INPUT' && /^(checkbox|radio)$/.test((el as HTMLInputElement).type) && el.closest('label')) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight * 4) continue;
      if (r.height + 0.5 < opts.minTapTarget) {
        if (!firstSmall) firstSmall = el;
        if (small.length < 5) small.push(`${nameOf(el)} (${Math.round(r.width)}×${Math.round(r.height)})`);
        else small.push('');
      }
    }
    if (small.length) {
      const more = small.length > 5 ? ` and ${small.length - 5} more` : '';
      add({
        check: 'tap-target',
        message: `${small.length} button${small.length === 1 ? ' or link is' : 's or links are'} shorter than ${opts.minTapTarget} px: ${small.filter(Boolean).join(', ')}${more}`,
        selector: firstSmall ? selectorOf(firstSmall) : undefined,
      });
    }
  }

  return problems;
}

/** Makes every visible text about `factor` longer (repeats its own words), as a longer translation would. */
export function inflateText(factor: number): number {
  let changed = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      const p = n.parentElement;
      if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TEXTAREA|CODE|PRE)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
      return (n.textContent ?? '').trim().length >= 2 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });
  const nodes: Text[] = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n as Text);
  for (const n of nodes) {
    const text = n.textContent ?? '';
    const trimmed = text.trim();
    const extra = Math.max(1, Math.ceil(trimmed.length * factor));
    let add = '';
    while (add.length < extra) add += (add ? ' ' : '') + trimmed;
    add = add.slice(0, extra).trim();
    // One word grows as one word (no new break point); a phrase grows by more words.
    n.textContent = /\s/.test(trimmed) ? `${text.trimEnd()} ${add}` : `${text.trimEnd()}${add.replace(/\s+/g, '')}`;
    changed += 1;
  }
  return changed;
}

/** Outlines the elements the problems name, for the screenshot; returns how many it found. */
export function markProblems(selectors: string[]): number {
  let found = 0;
  const style = document.createElement('style');
  style.textContent = '[data-ui-check-mark]{outline:3px solid #ff2d55 !important;outline-offset:1px !important}';
  document.head.appendChild(style);
  for (const sel of selectors) {
    try {
      const el = document.querySelector(sel);
      if (el) { el.setAttribute('data-ui-check-mark', ''); found += 1; }
    } catch { /* not a valid selector here */ }
  }
  const first = selectors.map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
  if (first) (first as HTMLElement).scrollIntoView({ block: 'center', inline: 'nearest' });
  return found;
}

export interface MenuState {
  /** Section links in the header that are hidden at this width and not shown anywhere else in it. */
  hidden: string[];
  /** The button that should reveal them, as a selector; null when none was found. */
  button: string | null;
  buttonName: string;
}

/** Which header links this width hides, and the button that should show them. Self-contained (page.evaluate). */
export function menuState(): MenuState {
  const header = Array.from(document.querySelectorAll('header, [role="banner"]'))
    .find((h) => { const r = h.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < 240; }) ?? null;
  if (!header) return { hidden: [], button: null, buttonName: '' };
  const shown = (el: Element): boolean => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    for (let cur: Element | null = el; cur; cur = cur.parentElement) {
      const s = getComputedStyle(cur);
      if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
    }
    return true;
  };
  const inNav = Array.from(header.querySelectorAll('nav a[href], [role="navigation"] a[href]'));
  const links = inNav.length ? inNav : Array.from(header.querySelectorAll('a[href]'));
  const hrefOf = (a: Element) => a.getAttribute('href') ?? '';
  const visibleHrefs = new Set(Array.from(header.querySelectorAll('a[href]')).filter(shown).map(hrefOf));
  const hidden = [...new Set(links.filter((a) => !shown(a)).map(hrefOf))]
    .filter((h) => h && h !== '#' && !visibleHrefs.has(h));
  if (!hidden.length) return { hidden: [], button: null, buttonName: '' };

  const buttons = Array.from(header.querySelectorAll('button, [role="button"], a[aria-expanded], a[aria-controls]')).filter(shown);
  const label = (b: Element) => (b.getAttribute('aria-label') || (b as HTMLElement).innerText || '').replace(/\s+/g, ' ').trim();
  const pick = buttons.find((b) => b.hasAttribute('aria-expanded') || b.hasAttribute('aria-controls') || b.getAttribute('aria-haspopup'))
    ?? buttons.find((b) => /\b(menu|meniu|menü|menú|navigation|navigare|navigación)\b/i.test(label(b)))
    ?? buttons.find((b) => !label(b) && b.querySelector('svg'))
    ?? null;
  if (!pick) return { hidden, button: null, buttonName: '' };
  const mark = `ui-check-menu-${Math.random().toString(36).slice(2, 8)}`;
  pick.setAttribute('data-ui-check-menu', mark);
  return { hidden, button: `[data-ui-check-menu="${mark}"]`, buttonName: label(pick) || 'the menu button' };
}

/** For each href, how many visible links on the page have it. Self-contained (page.evaluate). */
export function visibleHrefCounts(hrefs: string[]): Record<string, number> {
  const shown = (el: Element): boolean => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    for (let cur: Element | null = el; cur; cur = cur.parentElement) {
      const s = getComputedStyle(cur);
      if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
    }
    return true;
  };
  const out: Record<string, number> = {};
  for (const h of hrefs) out[h] = 0;
  for (const a of Array.from(document.querySelectorAll('a[href]'))) {
    const h = a.getAttribute('href') ?? '';
    if (h in out && shown(a)) out[h] += 1;
  }
  return out;
}

/** Whether a framework (React, Vue, Svelte, Preact, Solid) or an onclick handles this element yet. Self-contained. */
export function hasHandler(selector: string): boolean {
  const el = document.querySelector(selector) as (HTMLElement & Record<string, unknown>) | null;
  if (!el) return false;
  if (el.onclick || el.getAttribute('onclick')) return true;
  return Object.keys(el).some((k) => /^(__react|__vue|__svelte|__preact|_\$|__k|\$\$)/.test(k));
}
