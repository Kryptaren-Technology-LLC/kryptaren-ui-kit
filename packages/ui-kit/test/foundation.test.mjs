import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCode, maskEmail, cooldownRemaining, monthGrid } from '../src/account.js';

test('account UI helpers are provider-independent and privacy-safe', () => {
 assert.equal(normalizeCode('1a 2-3', 6), '123');
 assert.equal(maskEmail('berkin@example.test'), 'b***@example.test');
 assert.equal(cooldownRemaining(Date.now() + 2100) >= 2, true);
 assert.equal(monthGrid(2026, 0).filter(Boolean).length, 31);
});
import { readFileSync } from 'node:fs';
import { badgeStyle, validateBadgeColor } from '../src/badges.js';
import { gridColumns, gridBreakpoints, clampGridValue } from '../src/layout.js';
import { chartTypes, chartSchemas, validateChartData } from '../src/charts.js';
import { buildChartGeometry } from '../src/chart-geometry.js';
import { viewKinds, normalizeRecords, recordId, countryFlags, emojiOptions } from '../src/data-contract.js';
import { flagCatalog } from '../src/pickers.js';
import { createHash } from 'node:crypto';
import { safeInternalHref } from '../src/safe-url.js';

test('data view contracts remain provider-independent and reusable', () => {
 assert.deepEqual(viewKinds, ['grid','kanban','gallery','form','calendar','timeline','details']);
 const records=normalizeRecords([{id:'a'},null,{key:2}]);
 assert.deepEqual(records.map((r,i)=>recordId(r,i)), ['a','2']);
 assert.ok(countryFlags.TR && emojiOptions.length >= 8);
});

test('local flag assets are licensed, hashed and used by picker metadata', () => {
 const manifest=JSON.parse(readFileSync(new URL('../assets/flags/manifest.json', import.meta.url),'utf8'));
 assert.equal(manifest.license,'MIT'); assert.equal(manifest.flags.length,11); assert.equal(flagCatalog.length,11);
 for(const item of manifest.flags){const bytes=readFileSync(new URL(`../assets/flags/${item.asset}`,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);assert.match(bytes.toString(),/<svg/);}
});
test('navigation URLs stay internal and reject control/protocol-relative input', () => {
 assert.equal(safeInternalHref('/docs'), '/docs'); assert.equal(safeInternalHref('#section'), '#section');
 for(const value of ['https://example.test','//example.test','javascript:alert(1)','/ok\n/bad']) assert.equal(safeInternalHref(value), null);
});

test('chart catalog validates every target type and rejects empty data', () => {
 assert.equal(chartTypes.length, 22);
 assert.equal(Object.keys(chartSchemas).length, 22);
 for (const type of chartTypes) { const fixture={points:[{label:'A',value:1,x:20,y:30,r:4},{label:'B',value:4,x:40,y:50,r:5}],series:[{name:'S',points:[1,4]}],bins:[{label:'A',value:1},{label:'B',value:4}],boxes:[{label:'A',min:0,q1:1,median:2,q3:3,max:4}],cells:[{x:'A',y:'B',value:1}],values:[{label:'A',value:1}],nodes:[{id:'A',label:'A',value:1}],steps:[{label:'A',value:1}],events:[{label:'A',date:'2026-01-01',value:1}],value:4,max:10,links:[{source:'A',target:'B',value:1}]}; assert.equal(validateChartData(type, fixture).ok, true); const first=buildChartGeometry(type,fixture); assert.ok(first.length>0, `${type} should emit SVG primitives`); const changed=buildChartGeometry(type,{...fixture,points:[{label:'A',value:9,x:90,y:80,r:9},{label:'B',value:2,x:10,y:20,r:3}],series:[{name:'S',points:[9,2]}],bins:[{label:'A',value:9},{label:'B',value:2}],boxes:[{label:'A',min:0,q1:2,median:5,q3:8,max:10}],cells:[{x:'A',y:'B',value:9}],values:[{label:'A',value:9}],nodes:[{id:'A',label:'A',value:9},{id:'B',label:'B',value:2}],steps:[{label:'A',value:9}],events:[{label:'A',date:'2026-01-01',value:9}],links:[{source:'A',target:'B',value:9}],value:9}); assert.notDeepEqual(changed,first,`${type} should respond to data changes`); }
 assert.equal(validateChartData('line', {}).ok, false);
});

test('chart geometry preserves numeric semantics for stacked, temporal and flow charts', () => {
  const stacked = buildChartGeometry('stacked-bar', { series: [{ points: [2, 4] }, { points: [3, 1] }] });
  const barsAtFirst = stacked.filter(x => x.kind === 'rect' && x.x === 0);
  assert.equal(barsAtFirst.length, 2);
  assert.ok(barsAtFirst[1].y < barsAtFirst[0].y, 'stacked bars must accumulate upward');
  const treemap = buildChartGeometry('treemap', { nodes: [{ value: 2 }, { value: 3 }, { value: 5 }] });
  assert.ok(Math.abs(treemap.reduce((sum, x) => sum + x.width, 0) - 90) < 0.001, 'treemap must normalize by total');
  const timeline = buildChartGeometry('timeline', { events: [{ date: '2026-01-01', value: 1 }, { date: '2026-02-01', value: 1 }] });
  assert.ok(timeline[2].cx > timeline[1].cx, 'timeline must position by date');
  const waterfall = buildChartGeometry('waterfall', { points: [{ value: 5 }, { value: -2 }, { value: 4 }] });
  assert.ok(waterfall.every(x => x.height >= 0));
  const sankey = buildChartGeometry('sankey', { nodes: [{ id: 'a' }, { id: 'b' }], links: [{ source: 'a', target: 'b', value: 7 }] });
  assert.match(sankey.find(x => x.kind === 'path').d, /M 22 .* 80/);
});

test('foundation styles use Kryptaren tokens and provide keyboard states', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  for (const selector of ['.kr-button', '.kr-badge', '.kr-field__input']) assert.match(css, new RegExp(`\\${selector}`));
  assert.match(css, /\.kr-button:focus-visible/);
  assert.match(css, /\.kr-field__input:focus-visible/);
  assert.doesNotMatch(css, /https?:|@import\s+url/);
  const foundation = css.slice(0, css.indexOf('.kr-display'));
  assert.doesNotMatch(foundation, /#[0-9a-f]{3,8}/i);
});

test('foundation exports exist in both framework entries', () => {
  const vue = readFileSync(new URL('../src/vue.js', import.meta.url), 'utf8');
  const react = readFileSync(new URL('../src/react.js', import.meta.url), 'utf8');
  for (const name of ['KryptarenButton', 'KryptarenBadge', 'KryptarenInput']) assert.match(vue, new RegExp(`export const ${name}`));
  for (const name of ['Button', 'Badge', 'Input']) assert.match(react, new RegExp(`export function ${name}`));
});

test('custom badge colors are constrained and readable in both themes', () => {
  const colors = { light: { background: '#DDEBFF', foreground: '#082A62' }, dark: { background: '#174A91', foreground: '#F5F9FF', border: '#8BB5FF' } };
  assert.deepEqual(validateBadgeColor(colors), colors);
  assert.equal(badgeStyle(colors)['--kr-badge-dark-border'], '#8BB5FF');
  assert.throws(() => validateBadgeColor({ light: { background: '#FFF', foreground: '#FFF' }, dark: colors.dark }), /#RRGGBB/);
});

test('responsive layout contract is centralized and RTL-safe', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  assert.deepEqual(gridColumns, { narrow: 4, medium: 8, wide: 12 });
  assert.deepEqual(gridBreakpoints, { narrow: '0px', medium: '48rem', wide: '64rem' });
  assert.equal(clampGridValue(20), 12);
  assert.equal(clampGridValue(0), 1);
  assert.match(css, /repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /repeat\(8,minmax\(0,1fr\)\)/);
  assert.match(css, /repeat\(12,minmax\(0,1fr\)\)/);
  assert.match(css, /padding-inline/);
  assert.match(css, /margin-inline:auto/);
  assert.match(css, /subgrid/);
  assert.match(css, /min-width:0/);
});

test('application component CSS exposes responsive interaction surfaces', () => {
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  for (const selector of ['.kr-filter-bar', '.kr-data-state', '.kr-pagination', '.kr-tabs__tab', '.kr-breadcrumb', '.kr-drawer', '.kr-alert', '.kr-notification', '.kr-stepper']) assert.match(css, new RegExp(`\\${selector}`));
  assert.match(css, /inset-inline-end/);
  assert.match(css, /border-inline-start/);
  assert.match(css, /overflow:auto/);
});
