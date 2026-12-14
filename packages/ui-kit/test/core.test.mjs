import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { logoSrc, shieldSrc, shieldTree, tokens, observeShield } from "../src/index.js";
const asset=(path)=>readFileSync(new URL("../assets/"+path,import.meta.url));
const decode=(image)=>Buffer.from(image.split(",")[1],"base64");

test("all 116 approved UI values preserved and namespaced",()=>{
 const {ui}=JSON.parse(asset("safir.json"));
 assert.equal(Object.keys(tokens.light).length,58);
 assert.equal(Object.keys(tokens.dark).length,58);
 assert.deepEqual(tokens,{light:ui.acik,dark:ui.koyu});
 const css=readFileSync(new URL("../src/tokens.css",import.meta.url),"utf8");
 for(const palette of [ui.acik,ui.koyu]) for(const [key,value] of Object.entries(palette)){
  assert.ok(css.includes("--kr-"+key.replace(/[A-Z]/g,v=>"-"+v.toLowerCase())+": "+value+";"));
 }
});
test("exact SVGs for 4 logos and 6 distinct shields",()=>{
 const hashes=new Set();
 for(const [theme,shade,surface] of [["light","Siyah","Acik"],["dark","Beyaz","Koyu"]]){
  for(const [kind,name] of [["wordmark","Yazi-Logosu"],["symbol","Sembol"]]){
   assert.deepEqual(decode(logoSrc({kind,theme})),asset(`logos/Kryptaren-${name}-${shade}.svg`));
  }
  for(const [kind,name] of [["green","Yesil"],["warning","Sari-Uyari"],["critical","Kirmizi-Kritik"]]){
   const svg=shieldSrc({kind,theme});hashes.add(svg);
   assert.deepEqual(decode(svg),asset(`shields/Kryptaren-${name}-${surface}.svg`));
  }
 }
 assert.equal(hashes.size,6);
});
test("motion settings and accessibility",()=>{
 assert.equal(shieldTree().props["data-kr-motion"],"none");
 assert.equal(shieldTree({motion:"spin",duration:-1}).props.style["--kr-shield-duration"],"0.3s");
 assert.equal(shieldTree({duration:30}).props.style["--kr-shield-duration"],"12s");
 assert.equal(shieldTree({kind:"warning"}).props["aria-label"],"Uyarı");
 assert.equal(shieldTree({label:""}).props["aria-hidden"],true);
});
test("animation responds to visibility, tab, motion setting and cleanup",()=>{
 let observe, disconnected=false;
 const doc = new EventTarget(), pref = new EventTarget();
 pref.matches=false;
 doc.hidden=false;
 doc.defaultView={matchMedia:()=>pref, IntersectionObserver:class{
   constructor(fn){observe=fn} observe(){} disconnect(){disconnected=true}
 }};
 const el={ownerDocument:doc,dataset:{krMotion:"spin"}};
 const stop=observeShield(el);
 assert.equal(el.dataset.krRunning,"false");
 observe([{isIntersecting:true,intersectionRatio:.8}]);
 assert.equal(el.dataset.krRunning,"true");
 doc.hidden=true;doc.dispatchEvent(new Event("visibilitychange"));
 assert.equal(el.dataset.krRunning,"false");
 doc.hidden=false;doc.dispatchEvent(new Event("visibilitychange"));
 pref.matches=true;pref.dispatchEvent(new Event("change"));
 assert.equal(el.dataset.krRunning,"false");
 stop();assert.equal(disconnected,true);
});

test("only spin constructs six enclosed 3D badge faces and rims",()=>{
 for(const kind of ["green","warning","critical"]) for(const theme of ["light","dark"]){
   for(const motion of ["spin","trace","glint","none"]){
    const rotor=shieldTree({kind,theme,motion}).children[0].children;
    const walls=rotor.filter(node=>node.props.className==="kr-metal-wall");
    assert.equal(walls.length,motion==="spin"?36:0);
    assert.equal(rotor.filter(node=>node.tag==="img").length,motion==="spin"?2:1);
    for(const edge of walls)assert.match(edge.props.style["--wall-a"],/^-?\d+\.\d+rad$/);
   }
 }
 const css=readFileSync(new URL("../src/shield-metal.css",import.meta.url),"utf8");
 assert.match(css,/--kr-metal-depth:14cqw/);
 assert.match(css,/rotateX\(90deg\)/);
 assert.match(css,/translateZ\(var\(--kr-metal-half\)\)/);
});
