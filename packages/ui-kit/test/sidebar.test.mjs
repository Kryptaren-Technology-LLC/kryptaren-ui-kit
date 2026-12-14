import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {internalHref,cleanGroups,sidebarVariants} from '../src/sidebar-model.js';
import {iconPaths} from '../src/icons.js';
import {tokens} from '../src/index.js';

test('original registry and five layouts',()=>{
 assert.equal(sidebarVariants.length,5);
 assert.equal(Object.keys(iconPaths).length,8);
 assert.equal(new Set(Object.values(iconPaths)).size,8);
 assert.ok(Object.values(iconPaths).every(d=>/^[Mm][0-9 .,+a-zA-Z-]+$/.test(d)));
});
test('graphite is default Safir canvas; accents are unchanged',()=>{
 assert.equal(tokens.dark.canvas,'#171819');
 assert.equal(tokens.light.canvas,'#F0F0EF');
 assert.equal(tokens.dark.action,'#8BB5FF');
 assert.equal(tokens.light.action,'#1254C0');
});
test('sidebar rejects nonlocal or executable URLs and searches Turkish text',()=>{
 for(const href of ['javascript:alert(1)','//bad.test','/\\bad.test','/\nfoo','data:text/html,x','https://bad.test','']) assert.equal(internalHref(href),null);
 assert.equal(internalHref('/operasyon?x=1'),'/operasyon?x=1');
 assert.equal(internalHref('#detay'),'#detay');
 const groups=[{title:'Test',items:[{label:'İş Kuyruğu',href:'/is',count:3},{label:'Yabancı',href:'//other.invalid'}]}];
 assert.deepEqual(cleanGroups(groups,'iş').map(g=>g.items.map(x=>x.label)),[['İş Kuyruğu']]);
 assert.equal(cleanGroups(groups,'').flatMap(x=>x.items).length,1);
});
test('CSS supports responsive menu, keyboard focus and no external imports',()=>{
 const css=readFileSync(new URL('../src/sidebar.css',import.meta.url),'utf8');
 assert.match(css,/max-width:56rem/);
 assert.match(css,/focus-visible/);
 assert.doesNotMatch(css,/https?:|@import/);
});
