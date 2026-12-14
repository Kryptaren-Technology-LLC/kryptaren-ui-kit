import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { themeAttrs,safirTheme,contrastRatio,applyTheme } from '../src/theme.js';
const base={light:{accent:safirTheme.light.action,onAccent:safirTheme.light.actionText,hover:safirTheme.light.actionHover},dark:{accent:safirTheme.dark.action,onAccent:safirTheme.dark.actionText,hover:safirTheme.dark.actionHover}};
test('same theme roles in framework-independent light, dark and auto modes',()=>{
 assert.equal(contrastRatio('#000000','#FFFFFF'),21);
 for(const mode of ['light','dark','auto'])assert.equal(themeAttrs({mode,accent:base})['data-kr-theme'],mode);
 assert.equal(themeAttrs().style,undefined);
 assert.equal(themeAttrs({accent:base}).style['--kr-project-d-accent'],'#8BB5FF');
});
test('low contrast, CSS payloads and changing protected roles fail closed',()=>{
 const make=fields=>({accent:{...base,light:{...base.light,...fields}}});
 assert.throws(()=>themeAttrs(make({accent:'#FAFAFA'})),RangeError);
 assert.throws(()=>themeAttrs(make({accent:'url(https://example.com)'})),TypeError);
 assert.throws(()=>themeAttrs(make({danger:'#ffffff'})),TypeError);
 assert.throws(()=>themeAttrs({accent:{light:base.light}}),TypeError);
 assert.throws(()=>themeAttrs({mode:'unapproved'}),TypeError);
 const css=readFileSync(new URL('../src/theme.css',import.meta.url),'utf8');
 assert.doesNotMatch(css,/--kr-(canvas|panel|sidebar|danger|success|warning):/);
});
test('DOM theme adapter writes only scoped values and restores previous settings',()=>{
 const attrs=new Map([['data-kr-theme','dark']]),css=new Map();
 const el={getAttribute:k=>attrs.get(k)??null,setAttribute:(k,v)=>attrs.set(k,v),removeAttribute:k=>attrs.delete(k),
  style:{getPropertyValue:k=>css.get(k)??'',getPropertyPriority:()=>'',setProperty:(k,v)=>css.set(k,v),removeProperty:k=>css.delete(k)}};
 const reset=applyTheme(el,{mode:'light',accent:base});
 assert.equal(attrs.get('data-kr-theme'),'light');assert.equal(css.size,8);
 reset();assert.equal(attrs.get('data-kr-theme'),'dark');assert.equal(css.size,0);
});
