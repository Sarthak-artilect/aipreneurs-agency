// Gate numbers for the PM layer: one place for sell-probe.js (measures a built page) and pm-check.js (checks the plan
// before anything is built). The numbers live in library/pm/gates.json: a default per page type, then per category.
// A brand's plan (design/SELL-PLAN.json → gates) may tighten a number on its own; loosening one needs the senior's answer.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

// Used only when library/pm/gates.json is missing, so the tools still run on an old brand folder.
export const FALLBACK = {
  home: { firstProductMaxScreens: 2, minCardsFirst3Screens: 4, maxScreensToFourProducts: 3, maxLeadInScreens: 1, maxLengthScreens: 14, maxNoSellStretchScreens: 2, maxPinnedScreens: 1, maxPinnedBeforeProductsScreens: 0, headlineByMs: 1500, maxNeverPainted: 0, maxLateShare: 0.25 },
  collection: { firstProductMaxScreens: 1, minCardsFirst3Screens: 4, maxLeadInScreens: 0.5, maxNoSellStretchScreens: 1.5, maxPinnedScreens: 0, headlineByMs: 1500, maxNeverPainted: 0, maxLateShare: 0.25 },
  product: { buyInFirstScreen: true, priceInFirstScreen: true, maxPinnedScreens: 0, headlineByMs: 1500, maxNeverPainted: 0 },
  landing: { actionInFirstScreen: true, maxLengthScreens: 12, maxNoSellStretchScreens: 3, maxPinnedScreens: 1, headlineByMs: 1500 },
};

export function loadGates() {
  for (const p of [path.resolve('library/pm/gates.json'), path.join(here, '../../library/pm/gates.json')]) {
    if (existsSync(p)) return { ...JSON.parse(readFileSync(p, 'utf8')), file: p };
  }
  return { default: FALLBACK, categories: {}, file: null };
}

// default for the page type → the store type's numbers (single-hero, small-range, mid-catalogue, wide-catalogue,
// landing) → the category's numbers → the category's numbers for that store type → the brand plan's own overrides.
export function gatesFor(G, category, type, overrides = {}, storeType = null) {
  const clean = (o) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => !k.startsWith('_') && k !== 'storeTypes'));
  const cat = (G.categories || {})[category] || {};
  return {
    ...(FALLBACK[type] || {}),
    ...clean((G.default || {})[type]),
    ...clean(((G.storeTypes || {})[storeType] || {})[type]),
    ...clean(cat[type]),
    ...clean(((cat.storeTypes || {})[storeType] || {})[type]),
    ...clean(overrides[type]),
  };
}

// Is `value` a looser limit than `base`? "min…" numbers get stricter as they rise, every other number as it falls, and
// a true flag is stricter than false. null switches a gate off, which is the loosest setting of all.
export function looser(key, value, base) {
  if (base == null) return false;
  if (value == null) return true;
  if (typeof base === 'boolean') return base === true && value === false;
  return /^min/.test(key) ? value < base : value > base;
}

// The brand's plan, when there is one: its category and its gate overrides.
export function readPlan(slug) {
  const f = path.resolve(`clients/${slug}/design/SELL-PLAN.json`);
  if (!existsSync(f)) return null;
  try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; }
}

// Turn a sell-probe measurement into pass/fail lines for one page. Used by sell-probe.js on a fresh run and by
// sell-compare.js on saved runs, so a changed gate number re-judges old measurements without re-measuring.
export function judge(m, type, g, action = '') {
  const checks = [];
  // soft = a guide: reported, never a reason to fail a page. Page length is one: the stores that sell best in a category
  // run from 5 to 19 screens, and the owner's accepted reference is long. What they share is what the visitor meets early.
  const add = (id, ok, text, value = null, limit = null, soft = false) => checks.push({ id, ok: !!ok, text, value, limit, ...(soft ? { soft: true } : {}) });
  const sec = (ms) => (ms / 1000).toFixed(1);
  if (g.headlineByMs != null) add('first second', m.readyMs != null && m.readyMs <= g.headlineByMs, m.readyMs == null ? `${m.intro.headlineMs == null ? 'no readable headline' : 'no button'} in the first 6 s` : `headline and a button readable at ${sec(m.readyMs)} s (limit ${sec(g.headlineByMs)} s): "${m.intro.headline}"`, m.readyMs, g.headlineByMs);
  if (type === 'landing') {
    if (g.actionInFirstScreen) add('the action in the first screen', m.firstScreen.buy && !m.firstScreen.buyCovered, m.firstScreen.buy ? `"${m.firstScreen.buy.text}" at ${m.firstScreen.buy.top} px` : m.firstBuy ? `the first "${m.firstBuy.text}" button is ${m.firstBuy.screens} screens down` : `no button matching "${action}" found`);
    if (g.maxLengthScreens != null) add('page length', m.lengthScreens <= g.maxLengthScreens, `${m.lengthScreens} phone screens long (guide ${g.maxLengthScreens}; a guide, not a gate)`, m.lengthScreens, g.maxLengthScreens, true);
    if (g.maxNoSellStretchScreens != null) add('longest stretch without the action', m.longestNoSell.screens <= g.maxNoSellStretchScreens, m.longestNoSell.screens ? `${m.longestNoSell.screens} screens with no action button (screens ${m.longestNoSell.from} to ${m.longestNoSell.to}; limit ${g.maxNoSellStretchScreens})${m.longestNoSell.bar ? `; sticky bar "${m.longestNoSell.bar}"` : ''}` : 'the action is on every screen', m.longestNoSell.screens, g.maxNoSellStretchScreens);
  } else if (type === 'product') {
    if (g.priceInFirstScreen) add('price in the first screen', m.firstScreen.price, m.firstScreen.price ? `price ${m.firstScreen.price.text} at ${m.firstScreen.price.top} px` : 'no price inside the first 844 px');
    if (g.buyInFirstScreen) add('buy button in the first screen', m.firstScreen.buy && !m.firstScreen.buyCovered, m.firstScreen.buy ? `"${m.firstScreen.buy.text}" at ${m.firstScreen.buy.top} px${m.firstScreen.buyCovered ? ', but something covers it' : ''}` : m.firstBuy ? `first buy button ${m.firstBuy.screens} screens down` : 'no buy button found', m.firstBuy ? m.firstBuy.screens : null, 1);
  } else {
    if (g.firstProductMaxScreens != null) add('first product', m.firstProduct && m.firstProduct.screens <= g.firstProductMaxScreens, m.firstProduct ? `first product with a price ("${m.firstProduct.name}", ${m.firstProduct.price}) ${m.firstProduct.screens} screens down (limit ${g.firstProductMaxScreens})` : 'no product with a picture and a price anywhere on the page', m.firstProduct ? m.firstProduct.screens : null, g.firstProductMaxScreens);
    if (g.minCardsFirst3Screens != null) add('products in the first 3 screens', m.cards.first3 >= g.minCardsFirst3Screens, `${m.cards.first3} products in the first 3 screens (need ${g.minCardsFirst3Screens}); ${m.cards.total} on the whole page, ${m.cards.withQuickAdd} with quick add`, m.cards.first3, g.minCardsFirst3Screens);
    if (g.maxScreensToFourProducts != null) add('a choice of products', m.choice.fourth != null && m.choice.fourth <= g.maxScreensToFourProducts, m.choice.fourth != null ? `4th different product ${m.choice.fourth} screens down (limit ${g.maxScreensToFourProducts}); 2nd at ${m.choice.second}` : `fewer than 4 products on the page (${m.cards.total})`, m.choice.fourth, g.maxScreensToFourProducts);
    if (g.maxLengthScreens != null) add('page length', m.lengthScreens <= g.maxLengthScreens, `${m.lengthScreens} phone screens long (guide ${g.maxLengthScreens}; a guide, not a gate)`, m.lengthScreens, g.maxLengthScreens, true);
    if (g.maxNoSellStretchScreens != null) add('longest stretch with nothing to buy', m.longestNoSell.screens <= g.maxNoSellStretchScreens, m.longestNoSell.screens ? `${m.longestNoSell.screens} screens with no product, no buy button and no sticky buy bar (screens ${m.longestNoSell.from} to ${m.longestNoSell.to}; limit ${g.maxNoSellStretchScreens})${m.longestNoSell.shopButtons ? '; a shop button is there' : ''}${m.longestNoSell.bar ? `; sticky bar "${m.longestNoSell.bar}" is navigation, not a buy button` : ''}` : `something to buy on every screen${m.longestNoSellInFlow && m.longestNoSellInFlow.screens > g.maxNoSellStretchScreens ? ` (for ${m.longestNoSellInFlow.screens} screens only through the sticky buy bar)` : ''}`, m.longestNoSell.screens, g.maxNoSellStretchScreens);
  }
  if (g.maxPinnedBeforeProductsScreens != null && type !== 'product') add('scroll pinned before the products', m.pinnedBeforeProductsScreens <= g.maxPinnedBeforeProductsScreens, `${m.pinnedBeforeProductsScreens} screens of scroll held before the visitor has met a second product or a buy button (limit ${g.maxPinnedBeforeProductsScreens})`, m.pinnedBeforeProductsScreens, g.maxPinnedBeforeProductsScreens);
  if (g.maxPinnedScreens != null) add('scroll pinned', m.pinnedScreens <= g.maxPinnedScreens, `${m.pinnedScreens} screens of scroll where the screen does not move on (limit ${g.maxPinnedScreens})`, m.pinnedScreens, g.maxPinnedScreens);
  if (g.maxNeverPainted != null && m.images.judged) add('product pictures arrive', m.images.never <= g.maxNeverPainted, m.images.never ? `${m.images.never} of ${m.images.judged} product pictures still blank 1.5 s after reaching the screen: ${m.images.neverList.join('; ')}` : `${m.images.judged} product pictures painted (${m.images.late} late)`, m.images.never, g.maxNeverPainted);
  // A guide for now (soft): pictures of swipe-rail cards kept hidden until the swipe. Candidate gate once measured on more brands.
  if (m.images.railSeen) add('rail pictures ready before the swipe', !m.images.railHidden, m.images.railHidden ? `${m.images.railHidden} of ${m.images.railSeen} cards waiting in a swipe rail have their picture hidden until they are swiped in (a guide, not a gate yet)` : `${m.images.railSeen} rail cards beside the screen already show their pictures`, m.images.railHidden, 0, true);
  if (g.maxLateShare != null && m.images.judged >= 4) add('product pictures on time', m.images.late / m.images.judged <= g.maxLateShare, `${m.images.late} of ${m.images.judged} product pictures needed more than half a second on screen`, Math.round(100 * m.images.late / m.images.judged) / 100, g.maxLateShare);
  return checks;
}
