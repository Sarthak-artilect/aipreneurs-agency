// computeFacts: every number on the page comes from here, computed from steps, eta, status and updatedAt.
// Pure and server-side. It holds no wording of its own except the words v1 already used.
import { dateLabel, etaLabel, istDay } from './shared.js';

const DAY_MS = 864e5;
const WINDOW_MIN = 7, WINDOW_MAX = 14; // days on the axis. The minimum keeps one ETA from filling the chart with one day
const PAST_MAX = 6; // days before the build date the axis may show; older ETAs go to the left edge column
const PHONE_WIDTH = 358, DESKTOP_WIDTH = 1392; // content width at 390 and 1440
const DONE_COLUMN = 40, ROW_WIDTH = 326, TILE_GAP = 3;
const TILE_PHONE = 44, TILE_DESKTOP = 52, TILE_COMPACT = 24, TILE_FLOOR = 10, TILE_ROW_FLOOR = 24, CHART_HEIGHT = 420;

const HEALTH = ['On track', 'At risk', 'Off track']; // The owner's words, never derived (§5.4)

const ms = (iso) => Date.parse(`${iso}T00:00:00Z`);
const addDays = (iso, n) => new Date(ms(iso) + n * DAY_MS).toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((ms(b) - ms(a)) / DAY_MS);
const tally = (steps) => ({
  done: steps.filter((s) => s.state === 'done').length,
  now: steps.filter((s) => s.state === 'now').length,
  next: steps.filter((s) => s.state === 'next').length,
  total: steps.length,
});

export function parseEta(raw, owner = 'project') {
  const m = /^(week:)?(\d{4}-\d{2}-\d{2})$/.exec(raw ?? '');
  if (!m) throw new Error(`${owner} has an unreadable eta "${raw}"`);
  const week = Boolean(m[1]), start = m[2];
  return { raw, kind: week ? 'week' : 'day', start, end: week ? addDays(start, 6) : start, label: etaLabel(raw) };
}

// Same rules as rel() in the page script, which redoes this for the day the page is read. null means show the date.
export function relWord(raw, today) {
  const { kind, start } = parseEta(raw), n = daysBetween(today, start);
  if (kind === 'week') { if (n > 7) return null; if (n > 0) return 'Next week'; if (n > -7) return 'This week'; return 'Past ETA'; }
  if (n === 0) return 'Today'; if (n === 1) return 'Tomorrow'; if (n < 0) return 'Past ETA'; return null;
}

// Fit rule of DESIGN-DIRECTION §2. Mono makes this exact, so a word swap can never change the box.
export const fitSize = (word, width = PHONE_WIDTH) => Math.min(60, Math.floor((width - 64) / (0.6 * word.length)));

// Date on a chart: v1's label, plus the year when it is not the build year, so a 2030 ETA cannot read as this year.
const chartLabel = (eta, today) => (eta.start.slice(0, 4) === today.slice(0, 4) ? eta.label : `${eta.label} ${eta.start.slice(0, 4)}`);

function subline(p, steps) {
  const nowLabels = steps.filter((s) => s.state === 'now').map((s) => s.label);
  const nextLabel = steps.find((s) => s.state === 'next')?.label ?? null;
  if (p.status === 'done') return null;
  if (p.status === 'queued') return { kind: 'queued', labels: nextLabel ? [nextLabel] : [], more: 0 };
  if (nowLabels.length) return { kind: 'now', labels: nowLabels.slice(0, nowLabels.length > 2 ? 2 : nowLabels.length), more: nowLabels.length > 2 ? nowLabels.length - 2 : 0 };
  return nextLabel ? { kind: 'next', labels: [nextLabel], more: 0 } : null;
}

function buildRows(list, activity, today) {
  const rows = list.map((p, index) => {
    const eta = parseEta(p.eta, p.name), counts = tally(p.steps), open = p.status !== 'done';
    const steps = p.steps.map((s, i) => ({ i, key: `${p.id}.${i}`, label: s.label, state: s.state }));
    const late = open && eta.end < today;
    if (p.health && !HEALTH.includes(p.health)) throw new Error(`${p.name} has an unknown health "${p.health}"`);
    return {
      id: p.id, name: p.name, status: p.status, project: p, index, open, eta, counts, steps, late,
      daysPast: late ? daysBetween(eta.end, today) : 0,
      word: open ? relWord(p.eta, today) : null,
      dateLabel: chartLabel(eta, today),
      subline: subline(p, steps),
      lastActivity: activity?.projects?.[p.id]?.lastActivity ?? null,
      // Owner fields. Taken as written, never derived; absent stays null and its slot collapses (§5.4).
      health: p.health || null, waitingOn: p.waitingOn || null, etaReason: p.etaReason || null,
      fold: null,
    };
  });
  // Rows sort by ETA inside the viewer's own order, so late rows lead. Done work goes last.
  return rows.sort((a, b) => (b.open - a.open) || a.eta.start.localeCompare(b.eta.start) || a.index - b.index);
}

function buildNext(rows, open, today) {
  if (!rows.length) return { kind: 'none', word: null, eta: null, label: null, ids: [], fit: null };
  if (!open.length) return { kind: 'done', word: 'Done', eta: null, label: null, ids: [], fit: fitSize('Done') };
  const first = open.find((r) => r.eta.end >= today);
  if (!first) return { kind: 'past', word: 'Past ETA', eta: null, label: null, ids: [], fit: fitSize('Past ETA') };
  const word = first.word ?? first.dateLabel;
  return { kind: 'eta', word, eta: first.eta.raw, label: first.dateLabel, ids: open.filter((r) => r.eta.raw === first.eta.raw).map((r) => r.id), fit: fitSize(word) };
}

function buildAxis(open, today) {
  const earliest = open.reduce((m, r) => (r.eta.start < m ? r.eta.start : m), today);
  const floor = addDays(today, -PAST_MAX);
  const from = earliest < floor ? floor : earliest;
  const last = addDays(from, WINDOW_MAX - 1), least = addDays(from, WINDOW_MIN - 1);
  // ETAs past the window wait in the edge column, so they must not stretch the axis into empty days.
  const latest = open.filter((r) => r.eta.start <= last).reduce((m, r) => (r.eta.end > m ? r.eta.end : m), today);
  const to = latest > last ? last : latest < least ? least : latest;
  const days = Array.from({ length: daysBetween(from, to) + 1 }, (_, i) => {
    const iso = addDays(from, i);
    return { iso, col: i, label: dateLabel(iso).replace(/^\w+ /, ''), weekday: dateLabel(iso).split(' ')[0], isBuild: iso === today };
  });
  const place = (eta) => {
    if (eta.end < from) return { edge: 'before', col: -1, span: 1 };
    if (eta.start > to) return { edge: 'after', col: days.length, span: 1 };
    const a = eta.start < from ? from : eta.start, b = eta.end > to ? to : eta.end;
    return { edge: null, col: daysBetween(from, a), span: daysBetween(a, b) + 1 };
  };
  const seen = new Map();
  for (const r of open) if (!seen.has(r.eta.raw)) seen.set(r.eta.raw, r);
  const marks = [...seen.values()].map((r) => ({
    eta: r.eta.raw, kind: r.eta.kind, start: r.eta.start, end: r.eta.end, label: chartLabel(r.eta, today), ...place(r.eta),
    ids: open.filter((o) => o.eta.raw === r.eta.raw).map((o) => o.id),
  })).sort((a, b) => a.start.localeCompare(b.start));
  const edgeBefore = marks.some((m) => m.edge === 'before'), edgeAfter = marks.some((m) => m.edge === 'after');
  return { from, to, today, days, marks, edgeBefore, edgeAfter, cols: days.length + edgeBefore + edgeAfter, offset: edgeBefore ? 1 : 0, place };
}

// A step not yet done has to land by its project's ETA: that is all a stack claims. Steps have no dates of their own.
function buildStacks(rows, open, axis) {
  const tilesOf = (r, test) => r.steps.filter(test).map((s) => ({ key: s.key, pid: r.id, i: s.i, state: s.state }));
  const done = { count: 0, tiles: rows.flatMap((r) => tilesOf(r, (s) => s.state === 'done')) };
  done.count = done.tiles.length;

  const groups = new Map();
  for (const r of open) {
    const left = tilesOf(r, (s) => s.state !== 'done');
    if (!left.length) continue;
    const at = axis.place(r.eta), key = at.edge || r.eta.raw; // Everything past an edge shares that edge's one column
    if (!groups.has(key)) groups.set(key, { key, ...at, kind: at.edge ? 'edge' : r.eta.kind, start: r.eta.start, end: r.eta.end, labels: [], blocks: [], late: false });
    const g = groups.get(key);
    const label = axis.marks.find((m) => m.eta === r.eta.raw).label;
    if (!g.labels.includes(label)) g.labels.push(label);
    g.late ||= r.late;
    g.blocks.push({ pid: r.id, name: r.name, count: left.length, tiles: left, label });
  }
  const dates = [...groups.values()].sort((a, b) => a.start.localeCompare(b.start)).map((g) => ({
    ...g, label: g.labels.length > 1 ? `${g.labels[0]} – ${g.labels.at(-1)}` : g.labels[0], total: g.blocks.reduce((n, b) => n + b.count, 0), base: 0, gaps: 0,
  }));
  // A day inside a week band shares its columns, so the later one starts on top and no two tiles claim one slot.
  dates.forEach((d, i) => {
    if (d.edge) return;
    for (const e of dates.slice(0, i)) if (!e.edge && d.col < e.col + e.span && e.col < d.col + d.span) { d.base = Math.max(d.base, e.base + e.total); d.gaps = Math.max(d.gaps, e.gaps + e.blocks.length); }
  });
  const remaining = dates.reduce((n, d) => n + d.total, 0);
  const tallest = Math.max(0, ...dates.map((d) => d.base + d.total));
  return { done, dates, remaining, tallest, peak: Math.max(tallest, done.count) }; // peak sizes the tiles: the Done pile shares the chart
}

function buildTile(axis, stacks, rows) {
  const longest = Math.max(0, ...rows.map((r) => r.counts.total));
  const calendar = (width, cap) => {
    const dayWidth = (width - DONE_COLUMN) / axis.cols;
    const fit = stacks.peak ? CHART_HEIGHT / stacks.peak : Infinity;
    return { dayWidth: +dayWidth.toFixed(2), size: +Math.max(TILE_FLOOR, Math.min(dayWidth - 2, fit, cap)).toFixed(2) };
  };
  const row = longest > 7 ? Math.max(TILE_ROW_FLOOR, Math.floor((ROW_WIDTH - TILE_GAP * (longest - 1)) / longest)) : TILE_PHONE;
  return { row, compactRow: TILE_COMPACT, longest, phone: calendar(PHONE_WIDTH, TILE_PHONE), desktop: calendar(DESKTOP_WIDTH, TILE_DESKTOP) };
}

// Done cells out of cells, per column. A matrix is its own count: it never joins the step totals (§5.6).
function buildMatrices(rows) {
  const of = (cells) => ({ done: cells.filter((c) => c === 'done').length, total: cells.length });
  return rows.filter((r) => r.project.matrix).map((r) => {
    const m = r.project.matrix;
    return {
      id: r.id, name: r.name, title: m.title, columns: m.columns, columnNames: m.columnNames,
      rows: m.rows.map((b) => ({ name: b.name, link: b.link ?? null, cells: b.cells })),
      totals: m.columns.map((_, i) => of(m.rows.map((b) => b.cells[i]))),
    };
  });
}

// A row counts when its owner-written name is the viewer's, whole or first name. The label keeps his wording.
function buildWaiting(open, viewer) {
  const name = viewer?.name?.trim().toLowerCase();
  const hit = open.filter((r) => name && r.waitingOn && [name, name.split(/\s+/)[0]].includes(r.waitingOn.trim().toLowerCase()));
  return { count: hit.length, label: hit[0]?.waitingOn ?? null };
}

const densityOf = (n) => (n === 1 ? 'single' : n <= 6 ? 'full' : n <= 10 ? 'compact' : 'fold');

export function computeFacts(list, activity, buildDate, viewer) {
  const today = buildDate ?? istDay(activity?.updatedAt ?? new Date().toISOString());
  const rows = buildRows(list, activity, today);
  const open = rows.filter((r) => r.open);
  const density = densityOf(rows.length);
  for (const r of rows) r.fold = !r.open && open.length ? 'done' : density === 'fold' && r.status === 'queued' ? 'queued' : null;
  const lateRows = open.filter((r) => r.late);
  const all = tally(rows.flatMap((r) => r.steps));
  const axis = buildAxis(open, today);
  const stacks = buildStacks(rows, open, axis);
  return {
    today, rows, open, density,
    allDone: rows.length > 0 && !open.length,
    late: { count: lateRows.length, ids: lateRows.map((r) => r.id) },
    waiting: buildWaiting(open, viewer),
    matrices: buildMatrices(rows),
    next: buildNext(rows, open, today),
    totals: { ...all, projects: rows.length, active: rows.filter((r) => r.status === 'active').length, queued: rows.filter((r) => r.status === 'queued').length },
    stacks, axis, tile: buildTile(axis, stacks, rows),
  };
}
