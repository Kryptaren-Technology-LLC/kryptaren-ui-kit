import { tokens } from "./generated.js";
const keys=Object.freeze(["accent","onAccent","hover","pressed"]);
const hex=/^#[0-9a-f]{6}$/i;
const modes=Object.freeze(["light","dark","auto"]);
export const safirTheme=Object.freeze({light:tokens.light,dark:tokens.dark});
function luminance(color){
 if(typeof color!=="string"||!hex.test(color))throw new TypeError("Expected a #RRGGBB color");
 const linear=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
 return linear[0]*.2126+linear[1]*.7152+linear[2]*.0722;
}
export function contrastRatio(a,b){
 const x=luminance(a),y=luminance(b);
 return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
function addMode(input,mode,output){
 if(!input||typeof input!=="object")throw new TypeError("Both light and dark accent settings are required");
 if(Object.keys(input).some(k=>!keys.includes(k)))throw new TypeError("Only accent, onAccent, hover and pressed may be changed");
 const accent=input.accent,on=input.onAccent,hover=input.hover??accent,pressed=input.pressed??accent;
 for(const v of [accent,on,hover,pressed])if(typeof v!=="string"||!hex.test(v))throw new TypeError("Accent values must be #RRGGBB");
 for(const v of [accent,hover,pressed])if(contrastRatio(v,on)<4.5)throw new RangeError("Button text must reach 4.5:1 in "+mode);
 for(const surface of [tokens[mode].canvas,tokens[mode].panel,tokens[mode].sidebar,tokens[mode].input]){
  if(contrastRatio(accent,surface)<4.5)throw new RangeError("Accent links must reach 4.5:1 on "+mode+" surfaces");
  if(contrastRatio(hover,surface)<4.5)throw new RangeError("Hovered links must reach 4.5:1 on "+mode+" surfaces");
 }
 const p=mode==="light"?"l":"d";
 Object.assign(output,{["--kr-project-"+p+"-accent"]:accent,["--kr-project-"+p+"-on"]:on,["--kr-project-"+p+"-hover"]:hover,["--kr-project-"+p+"-pressed"]:pressed});
}
export function themeAttrs({mode="auto",accent}={}){
 if(!modes.includes(mode))throw new TypeError("Theme must be light, dark or auto");
 if(accent===undefined)return {"data-kr-theme":mode};
 if(!accent||typeof accent!=="object"||Object.keys(accent).some(key=>key!=="light"&&key!=="dark")){
  throw new TypeError("Project accents accept light and dark overrides only");
 }
 const style={};addMode(accent.light,"light",style);addMode(accent.dark,"dark",style);
 return {"data-kr-theme":mode,"data-kr-project-accent":"true",style};
}
// Works for ordinary DOM without Vue/React. A caller decides persistence explicitly.
export function applyTheme(element,options={}){
 const attrs=themeAttrs(options);
 const save=new Map();
 for(const key of ["data-kr-theme","data-kr-project-accent"]){
  save.set(key,element.getAttribute(key));
  if(attrs[key]===undefined)element.removeAttribute(key);else element.setAttribute(key,attrs[key]);
 }
 const previous=Object.fromEntries(Object.entries(attrs.style??{}).map(([key,value])=>{
  const original=[element.style.getPropertyValue(key),element.style.getPropertyPriority(key)];
  element.style.setProperty(key,value);return [key,original];
 }));
 return ()=>{
  for(const [key,value] of save){
   if(value===null)element.removeAttribute(key);else element.setAttribute(key,value);
  }
  for(const [key,[value,priority]] of Object.entries(previous)){
   if(value)element.style.setProperty(key,value,priority);else element.style.removeProperty(key);
  }
 };
}
