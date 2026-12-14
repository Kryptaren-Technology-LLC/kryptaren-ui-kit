"use client";
import { createElement as h, useEffect, useRef } from "react";
import { logoSrc, shieldSrc, observeShield, shieldTree } from "./index.js";
import { iconPath } from "./icons.js";
import { optionValue, optionLabel, clamp } from "./forms.js";
import { badgeStyle } from "./badges.js";
import { clampGridValue } from "./layout.js";
import { safeInternalHref } from "./safe-url.js";
export { AuthFlow, MetricCard, DatePicker, Agenda } from "./account-react.js";
export { Chart } from "./chart-react.js";
export { Wizard, Helper, CookiePreferences, Lateral, MegaMenu, GlobalSearch } from "./navigation-react.js";
export { DataViewShell, ViewSwitcher, ViewToolbar, DataGrid, KanbanBoard, KanbanCard, RecordGallery, RecordCard, SchemaForm, RecordCalendar, RecordTimeline, RecordDetailsPanel } from "./data-views-react.js";
export { IconEmojiPicker, FlagPicker } from "./kryptaren-pickers-react.js";
export function FilterBar({query="",placeholder="Filtrele",filters=[],onQueryChange,onFilterChange,children,...attributes}={}) { return h("form",{...attributes,className:"kr-filter-bar",onSubmit:e=>e.preventDefault()},h("input",{className:"kr-field__input",type:"search",value:query,placeholder,"aria-label":placeholder,onChange:e=>onQueryChange?.(e.target.value)}),filters.map(f=>h("select",{className:"kr-field__input",key:f.key,"aria-label":f.label,onChange:e=>onFilterChange?.({key:f.key,value:e.target.value})},(f.options||[]).map(o=>h("option",{key:optionValue(o),value:optionValue(o)},optionLabel(o))))),children); }
export function AdvancedTable({columns=[],rows=[],loading=false,caption,sortKey,sortDir="asc",onSort,page=1,pageSize=10,total=0,onPageChange,...attributes}={}) {
 const pages=Math.ceil(total/pageSize);
 const body=loading?h("tr",null,h("td",{colSpan:columns.length,className:"kr-data-state"},"Yükleniyor…")):!rows.length?h("tr",null,h("td",{colSpan:columns.length,className:"kr-data-state"},"Sonuç bulunamadı.")):rows.map((row,i)=>h("tr",{key:row.id??i},columns.map(c=>h("td",{key:c.key},String(row[c.key]??"")))));
 const headerCells=columns.map(c=>h("th",{key:c.key,scope:"col"},h("button",{className:"kr-table-sort",type:"button",onClick:()=>onSort?.(c.key)},c.label||c.key,sortKey===c.key?(sortDir==="asc"?" ↑":" ↓"):null)));
 const table=h("table",{className:"kr-table"},caption&&h("caption",null,caption),h("thead",null,h("tr",null,headerCells)),h("tbody",null,body));
 const pagination=pages>1&&h("nav",{className:"kr-pagination","aria-label":"Sayfalama"},h("button",{className:"kr-button",disabled:page<=1,onClick:()=>onPageChange?.(page-1)},"Önceki"),h("span",null,`${page} / ${pages}`),h("button",{className:"kr-button",disabled:page>=pages,onClick:()=>onPageChange?.(page+1)},"Sonraki"));
 return h("div",{...attributes,className:"kr-data-table"},h("div",{className:"kr-table-wrap"},table),pagination);
}
export function Tabs({items=[],value,onChange,children,...attributes}={}) { return h("div",{...attributes,className:"kr-tabs"},h("div",{className:"kr-tabs__list",role:"tablist"},items.map((item,i)=>{const id=optionValue(item);return h("button",{key:id,className:"kr-tabs__tab",type:"button",role:"tab","aria-selected":value===id||(!value&&!i),onClick:()=>onChange?.(id)},optionLabel(item));})),children); }
export function Breadcrumb({items=[],...attributes}={}) { return h("nav",{...attributes,className:"kr-breadcrumb","aria-label":"Breadcrumb"},items.map((item,i)=>{const href=safeInternalHref(item.href);return h("span",{key:i},i&&h("span",{"aria-hidden":"true"},"/ "),href?h("a",{href},item.label):item.label);})); }
export function Drawer({open,title,onClose,children,...attributes}={}) { return open?h("div",{...attributes,className:"kr-drawer-backdrop",onKeyDown:e=>e.key==="Escape"&&onClose?.()},h("aside",{className:"kr-drawer",role:"dialog","aria-modal":"true","aria-label":title||"Panel"},h("header",{className:"kr-drawer__header"},h("h2",null,title),h("button",{className:"kr-button",onClick:onClose},"Kapat")),h("div",{className:"kr-drawer__body"},children))):null; }
export function Alert({tone="info",title,children,...attributes}={}) { return h("div",{...attributes,className:"kr-alert","data-kr-tone":tone,role:tone==="danger"?"alert":"status"},title&&h("strong",null,title),children); }
export function Notification({tone="info",title,onClose,children,...attributes}={}) { return h("div",{...attributes,className:"kr-notification","data-kr-tone":tone,role:"status"},h("div",null,title&&h("strong",null,title),children),h("button",{className:"kr-button",onClick:onClose},"Kapat")); }
export function Stepper({steps=[],current=0,...attributes}={}) { return h("ol",{...attributes,className:"kr-stepper"},steps.map((s,i)=>h("li",{key:i,className:i<current?"is-done":i===current?"is-current":"","aria-current":i===current?"step":undefined},h("span",{className:"kr-stepper__index"},String(i+1)),h("span",null,s.label||s)))); }
const layoutVars=({span,start,spanMd,startMd,spanLg,startLg}={})=>Object.fromEntries(Object.entries({'--kr-grid-span':clampGridValue(span),'--kr-grid-start':clampGridValue(start),'--kr-grid-span-md':clampGridValue(spanMd,8),'--kr-grid-start-md':clampGridValue(startMd,8),'--kr-grid-span-lg':clampGridValue(spanLg),'--kr-grid-start-lg':clampGridValue(startLg)}).filter(([,v])=>v!==undefined).map(([k,v])=>[k,String(v)]));
export function Grid({gap="1rem",subgrid=false,children,...attributes}={}) { return h("div",{...attributes,className:["kr-grid",attributes.className].filter(Boolean).join(" "),"data-kr-subgrid":subgrid?"true":undefined,style:{...attributes.style,"--kr-grid-gap":gap}},children); }
export function GridItem({children,...props}={}) { return h("div",{...props,className:["kr-grid-item",props.className].filter(Boolean).join(" "),style:{...props.style,...layoutVars(props)}},children); }
export function Container({fluid=false,dashboard=false,children,...attributes}={}) { return h("div",{...attributes,className:["kr-container",attributes.className].filter(Boolean).join(" "),"data-kr-fluid":fluid?"true":undefined,"data-kr-dashboard":dashboard?"true":undefined},children); }
export function Stack({gap="1rem",align="stretch",children,...attributes}={}) { return h("div",{...attributes,className:["kr-stack",attributes.className].filter(Boolean).join(" "),style:{...attributes.style,"--kr-stack-gap":gap,"--kr-stack-align":align}},children); }
export function Cluster({gap=".75rem",align="center",children,...attributes}={}) { return h("div",{...attributes,className:["kr-cluster",attributes.className].filter(Boolean).join(" "),style:{...attributes.style,"--kr-cluster-gap":gap,"--kr-cluster-align":align}},children); }
export function Dropdown({label,children,...attributes}={}) { return h("details",{...attributes,className:"kr-dropdown"},h("summary",{className:"kr-button kr-dropdown__summary"},label),h("div",{className:"kr-dropdown__panel"},children)); }
export function Modal({open,title,onClose,children,...attributes}={}) { return open?h("div",{...attributes,className:"kr-modal-backdrop",role:"presentation",onKeyDown:e=>e.key==="Escape"&&onClose?.()},h("section",{className:"kr-modal",role:"dialog","aria-modal":"true","aria-label":title||"Dialog"},h("header",{className:"kr-modal__header"},h("h2",null,title),h("button",{className:"kr-button",type:"button",onClick:onClose},"Kapat")),h("div",{className:"kr-modal__body"},children))):null; }
export function Table({columns=[],rows=[],caption,...attributes}={}) { return h("div",{...attributes,className:"kr-table-wrap"},h("table",{className:"kr-table"},caption&&h("caption",null,caption),h("thead",null,h("tr",null,columns.map(c=>h("th",{key:c.key,scope:"col"},c.label||c.key)))),h("tbody",null,rows.map((row,i)=>h("tr",{key:row.id??i},columns.map(c=>h("td",{key:c.key},String(row[c.key]??"")))))))); }

export function Icon({name,size=16,strokeWidth=1.65,color="currentColor",label,decorative=true,...attributes}={}) {
  const d=iconPath(name); if(!d)return null;
  const labelled=Boolean(label)&&!decorative;
  return h("svg",{...attributes,viewBox:"0 0 24 24",width:size,height:size,fill:"none",stroke:color,
    strokeWidth,strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",
    role:labelled?"img":undefined,"aria-label":labelled?label:undefined,"aria-hidden":labelled?undefined:"true"},h("path",{d}));
}

function renderTree({tag,props,children},key,ref) {
  return h(tag,{...props,key,ref},...children.map((child,i)=>renderTree(child,i)));
}
export function Shield(props={}) {
  const ref=useRef(null);
  const {paused=false, motion="none"}=props;
  useEffect(()=>ref.current ? observeShield(ref.current,{paused}) : undefined,[paused,motion]);
  return renderTree(shieldTree(props),undefined,ref);
}
export function BrandLogo({kind="wordmark",theme="light",alt, ...attributes}={}) {
  return h("img",{
    ...attributes,
    src:logoSrc({kind,theme}),
    alt:alt ?? (kind==="symbol"?"Kryptaren":"Kryptaren Technology LLC")
  });
}
export function Button({variant="primary",size="md",children,...attributes}={}) { return h("button",{...attributes,className:["kr-button",attributes.className].filter(Boolean).join(" "),"data-kr-variant":variant,"data-kr-size":size},children); }
export function Badge({tone="neutral",theme="light",custom,children,...attributes}={}) { return h("span",{...attributes,className:["kr-badge",attributes.className].filter(Boolean).join(" "),"data-kr-tone":tone,"data-kr-theme":theme,"data-kr-custom":custom?"true":undefined,style:custom?badgeStyle(custom):undefined},children); }
export function ShieldBadge({kind="green",theme="light",motion="none",label,paused=false,...attributes}={}) { return h("span",{...attributes,className:["kr-shield-badge",attributes.className].filter(Boolean).join(" ")},h(Shield,{kind,theme,motion,label,paused}),h("span",{className:"kr-shield-badge__label"},label)); }
export function Input({label,hint,...attributes}={}) { return h("label",{className:"kr-field"},label&&h("span",null,label),h("input",{...attributes,className:["kr-field__input",attributes.className].filter(Boolean).join(" "),"aria-label":label||attributes["aria-label"]}),hint&&h("span",{className:"kr-field__hint"},hint)); }
export function Checkbox({label,checked,onChange,...attributes}={}) { return h("label",{className:"kr-choice"},h("input",{...attributes,type:"checkbox",checked,onChange:e=>onChange?.(e.target.checked)}),h("span",null,label)); }
export function Switch({label,checked,onChange,...attributes}={}) { return h(Checkbox,{...attributes,label,checked,onChange,role:"switch",className:"kr-switch"}); }
export function Radio({label,value,checked,onChange,...attributes}={}) { return h("label",{className:"kr-choice"},h("input",{...attributes,type:"radio",value,checked,onChange:e=>onChange?.(e.target.value)}),h("span",null,label||value)); }
export function RadioGroup({label,options=[],value,onChange,name,...attributes}={}) { return h("fieldset",{...attributes,className:"kr-choice-group"},label&&h("legend",null,label),options.map(o=>h(Radio,{key:optionValue(o),name,value:optionValue(o),label:optionLabel(o),checked:value===optionValue(o),onChange}))); }
export function ButtonGroup({options=[],value,onChange,...attributes}={}) { return h("div",{...attributes,className:"kr-button-group",role:"group"},options.map(o=>{const v=optionValue(o);return h("button",{type:"button",key:v,className:"kr-button","aria-pressed":value===v,"data-kr-variant":value===v?"primary":"secondary",onClick:()=>onChange?.(v)},optionLabel(o));})); }
export function Select({label,hint,options=[],value,onChange,...attributes}={}) { return h("label",{className:"kr-field"},label&&h("span",null,label),h("select",{...attributes,className:"kr-field__input",value,onChange:e=>onChange?.(e.target.value)},options.map(o=>h("option",{key:optionValue(o),value:optionValue(o)},optionLabel(o)))),hint&&h("span",{className:"kr-field__hint"},hint)); }
export function MultiSelect({label,options=[],value=[],onChange,...attributes}={}) { return h("fieldset",{...attributes,className:"kr-choice-group"},label&&h("legend",null,label),options.map(o=>{const v=optionValue(o);return h(Checkbox,{key:v,label:optionLabel(o),checked:value.includes(v),onChange:yes=>onChange?.(yes?[...value,v]:value.filter(x=>x!==v))});})); }
export function Textarea({label,hint,...attributes}={}) { return h("label",{className:"kr-field"},label&&h("span",null,label),h("textarea",{...attributes,className:"kr-field__input"}),hint&&h("span",{className:"kr-field__hint"},hint)); }
export function Slider({label,min=0,max=100,step=1,value=0,onChange,...attributes}={}) { return h("label",{className:"kr-field"},label&&h("span",null,label),h("input",{...attributes,type:"range",className:"kr-slider",min,max,step,value:clamp(value,min,max),onChange:e=>onChange?.(Number(e.target.value))})); }
export function VerificationCode({label="Verification code",length=6,value="",onChange,...attributes}={}) { return h("div",{...attributes,className:"kr-code",role:"group","aria-label":label},Array.from({length},(_,i)=>h("input",{key:i,className:"kr-code__input",inputMode:"numeric",maxLength:1,value:value[i]||"","aria-label":`${label} ${i+1}`,onChange:e=>{const v=value.split("");v[i]=e.target.value.replace(/\\D/g,"");onChange?.(v.join("").slice(0,length));}}))); }
