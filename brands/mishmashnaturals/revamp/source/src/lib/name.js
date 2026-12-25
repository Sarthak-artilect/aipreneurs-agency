// The child's name (DESIGN-DIRECTION §7 "The name", §4.2 The Name Print). One store per tab: whatever the visitor types in
// any name field (the hero's name sheet, home 08, product 4 Into the Pouch) prints on every pouch on the page and shows in
// the bag line of every pouch item. Kept in sessionStorage only (never localStorage, never sent anywhere).
// Allowed: letters, spaces and hyphens, up to 12 characters (the preview's limit; the real limit: client, question 11).
// Events: name fields send `<page>_name_typed` ONCE per page view, with no value: the child's name never enters dataLayer.
// DOM-free at import (prerendered pages import it): storage is read lazily in the browser.
// Shopify port: assets/name.js + a line item property properties[Name] on the pouch set and the pouch.

export const NAME_MAX = 12;
export const NAME_PLACEHOLDER = "Your Kid's Name"; // printed on the live pouch photo (personalized-pouch-1)
const KEY = 'mm-child-name';
const BROWSER = typeof window !== 'undefined';

/** Letters (any script), spaces and hyphens; no leading space; single spaces; ≤ 12 characters. */
export function cleanName(v = '') {
  return String(v).replace(/[^\p{L} -]/gu, '').replace(/\s{2,}/g, ' ').replace(/^[\s-]+/, '').slice(0, NAME_MAX);
}

let name = null; // read on first use
const subs = new Set();
const read = () => {
  if (name !== null) return name;
  try { name = BROWSER ? cleanName(sessionStorage.getItem(KEY) || '') : ''; } catch { name = ''; }
  return name;
};

/** The typed name, or '' when none has been typed. */
export const getName = () => read();
/** What a pouch prints: the typed name, or the placeholder the brand prints ("Your Kid's Name"). */
export const printedName = () => read().trim() || NAME_PLACEHOLDER;

/** Store a name (cleaned) and tell every subscriber. Returns the stored value (the field should show it). */
export function setName(v) {
  const next = cleanName(v);
  if (next === read()) return next;
  const prev = name;
  name = next;
  try { next.trim() ? sessionStorage.setItem(KEY, next) : sessionStorage.removeItem(KEY); } catch {}
  subs.forEach((fn) => { try { fn(name, prev); } catch (e) { console.error('[name]', e); } });
  if (BROWSER) dispatchEvent(new CustomEvent('name:change', { detail: { hasName: !!name.trim() } })); // no value in the event either
  return name;
}

/** Call fn(name, previous) now (unless now: false) and on every change. Returns an unsubscribe function. */
export function subscribe(fn, { now = true } = {}) {
  subs.add(fn);
  if (now) fn(read(), null);
  return () => subs.delete(fn);
}

/** Wire an <input> as a name field: cleans as the visitor types, writes the store, and pushes `event` to dataLayer once
 *  per page view (no value). Keeps the field in step when another field changes the name. Returns an unbind function. */
const sent = new Set();
export function bindNameField(input, { event } = {}) {
  if (!input) return () => {};
  input.maxLength = NAME_MAX;
  input.setAttribute('autocomplete', 'off');
  input.setAttribute('autocapitalize', 'words');
  input.setAttribute('spellcheck', 'false');
  if (!input.value) input.value = read();
  const onInput = () => {
    const v = setName(input.value);
    if (input.value !== v) { const at = Math.min(input.selectionStart ?? v.length, v.length); input.value = v; input.setSelectionRange?.(at, at); }
    if (event && v.trim() && !sent.has(event)) { sent.add(event); (window.dataLayer = window.dataLayer || []).push({ event }); }
  };
  input.addEventListener('input', onInput);
  const off = subscribe((n) => { if (document.activeElement !== input && input.value !== n) input.value = n; }, { now: false });
  return () => { input.removeEventListener('input', onInput); off(); };
}
