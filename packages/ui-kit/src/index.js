import { metalFacets } from "./shield-metal.js";
import { images } from "./generated.js";
export { tokens } from "./generated.js";

const logos = Object.freeze({wordmark:"Yazi-Logosu",symbol:"Sembol"});
const kinds = Object.freeze({green:"Yesil",warning:"Sari-Uyari",critical:"Kirmizi-Kritik"});
const labels = Object.freeze({green:"Özel güvenlik kalkanı",warning:"Uyarı",critical:"Kritik"});
export function logoSrc({kind="wordmark",theme="light"}={}) {
  return images[`Kryptaren-${Object.hasOwn(logos,kind)?logos[kind]:logos.wordmark}-${theme==="dark"?"Beyaz":"Siyah"}.svg`];
}
export function shieldSrc({kind="green",theme="light"}={}) {
  return images[`Kryptaren-${Object.hasOwn(kinds,kind)?kinds[kind]:kinds.green}-${theme==="dark"?"Koyu":"Acik"}.svg`];
}

// A small virtual tree shared by browser DOM and React SSR. No user HTML injection.
export function shieldTree({kind="green",theme="light",motion="none",duration=1,label,paused=false,className=""}={}) {
  const n = (tag, props={}, children=[]) => ({tag,props,children});
  const mode = ["spin","trace","glint"].includes(motion)?motion:"none";
  const href = shieldSrc({kind,theme});
  const seconds = typeof duration==="number"&&Number.isFinite(duration) ? Math.min(12,Math.max(.3,duration)) : 1;
  const text = label ?? (Object.hasOwn(labels,kind)?labels[kind]:labels.green);
  const image = (name) => n("img",{className:name,src:href,alt:"",width:200,height:205,draggable:false});
  const fx = mode === "trace" ? [n("svg",{className:"kr-shield__fx",viewBox:"0 0 200 205","aria-hidden":true},[
    n("path",{d:"M100 5 180 38V94C180 145 151 183 100 202C49 183 20 145 20 94V38Z",pathLength:1})
  ])] : mode === "glint" ? [n("span",{className:"kr-shield__glint","aria-hidden":true})] : [];
  return n("span",{
    className:`kr-shield ${mode==="spin"?"kr-metal-viewport":""} ${className}`.trim().replace(/ +/g," "), "data-metal-kind":kind,role:text?"img":undefined,"aria-label":text||undefined,
    "aria-hidden":text?undefined:true,"data-kr-motion":mode,"data-kr-running":"false",
    "data-kr-shield-theme":theme,style:{"--kr-shield-duration":seconds+"s"}
  },[n("span",{className:"kr-shield__rotor"},[...(mode==="spin"?metalFacets.map(style=>n("span",{className:"kr-metal-wall",style,"aria-hidden":true})):[]),
    image("kr-shield__front"+(mode==="spin"?" kr-metal-face-front":"")),
    ...(mode==="spin"?[image("kr-shield__back kr-metal-face-back")]:[])]),...fx]);
}

function toDOM(doc, {tag,props,children}, svg=false) {
  svg ||= tag==="svg";
  const el=svg ? doc.createElementNS("http://www.w3.org/2000/svg",tag) : doc.createElement(tag);
  for (const [key,value] of Object.entries(props)) {
    if (value==null) continue;
    if (key==="style") for (const [name,val] of Object.entries(value)) el.style.setProperty(name,val);
    else el.setAttribute(key==="className"?"class":key,String(value));
  }
  el.append(...children.map(child=>toDOM(doc,child,svg)));
  return el;
}

export function observeShield(element,{paused=false}={}) {
  const doc=element.ownerDocument, w=doc.defaultView;
  if (!w || element.dataset.krMotion==="none") return ()=>{};
  const preference=w.matchMedia?.("(prefers-reduced-motion: reduce)");
  let visible=false, active=true;
  const update=()=>{if(active) element.dataset.krRunning=String(!paused&&visible&&!doc.hidden&&!preference?.matches);};
  const observer=typeof w.IntersectionObserver==="function" ? new w.IntersectionObserver(([entry])=>{
    visible=Boolean(entry?.isIntersecting&&entry.intersectionRatio>=.15);
    update();
  },{threshold:[0,.15]}) : null;
  observer?.observe(element);
  doc.addEventListener("visibilitychange",update);
  preference?.addEventListener?.("change",update);
  update();
  return ()=>{active=false;observer?.disconnect();doc.removeEventListener("visibilitychange",update);preference?.removeEventListener?.("change",update);element.dataset.krRunning="false";};
}
export function mountShield(host,options={}) {
  const element=toDOM(host.ownerDocument,shieldTree(options));
  host.append(element);
  const stop=observeShield(element,options);
  return {element, destroy(){stop();element.remove();}};
}
