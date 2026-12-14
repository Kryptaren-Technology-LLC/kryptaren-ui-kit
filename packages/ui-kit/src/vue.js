import { defineComponent as component, h, computed, ref, onBeforeUnmount, watch, useAttrs } from "vue";
import { logoSrc, shieldSrc, mountShield } from "./index.js";
import { themeAttrs } from "./theme.js";
import { iconPath } from "./icons.js";
import { sidebarVariants, cleanGroups } from "./sidebar-model.js";
import { optionValue, optionLabel, clamp } from "./forms.js";
import { badgeStyle } from "./badges.js";
import { clampGridValue } from "./layout.js";
import { normalizeCode, maskEmail, cooldownRemaining, monthGrid, localDate } from "./account.js";
import { safeInternalHref } from "./safe-url.js";
export { KryptarenAuthFlow, KryptarenMetricCard, KryptarenDatePicker, KryptarenAgenda } from "./account-vue.js";
export { KryptarenChart } from "./chart-vue.js";
export { KryptarenWizard, KryptarenHelper, KryptarenCookiePreferences, KryptarenLateral, KryptarenMegaMenu, KryptarenGlobalSearch } from "./navigation-vue.js";
export { KryptarenDataViewShell, KryptarenViewSwitcher, KryptarenViewToolbar, KryptarenDataGrid, KryptarenKanbanBoard, KryptarenKanbanCard, KryptarenRecordGallery, KryptarenRecordCard, KryptarenSchemaForm, KryptarenRecordCalendar, KryptarenRecordTimeline, KryptarenRecordDetailsPanel } from "./data-views-vue.js";
export { KryptarenIconEmojiPicker, KryptarenFlagPicker } from "./krypton-pickers-vue.js";
export const KryptarenFilterBar=component({name:"KryptarenFilterBar",props:{query:String,placeholder:{type:String,default:"Filtrele"},filters:{type:Array,default:()=>[]}},emits:["update:query","update:filter"],setup(p,{emit,slots}){return()=>h("form",{class:"kr-filter-bar",onSubmit:e=>e.preventDefault()},[h("input",{class:"kr-field__input",type:"search",value:p.query,placeholder:p.placeholder,"aria-label":p.placeholder,onInput:e=>emit("update:query",e.target.value)}),...p.filters.map(f=>h("select",{class:"kr-field__input",key:f.key,"aria-label":f.label,onChange:e=>emit("update:filter",{key:f.key,value:e.target.value})},(f.options||[]).map(o=>h("option",{value:optionValue(o),key:optionValue(o)},optionLabel(o))))),slots.default?.()])}});
export const KryptarenAdvancedTable=component({
 name:"KryptarenAdvancedTable",props:{columns:{type:Array,default:()=>[]},rows:{type:Array,default:()=>[]},loading:Boolean,caption:String,sortKey:String,sortDir:{type:String,default:"asc"},page:{type:Number,default:1},pageSize:{type:Number,default:10},total:Number},emits:["sort","update:page"],
 setup(p,{emit}){return()=>{const body=p.loading?[h("tr",[h("td",{colSpan:p.columns.length,class:"kr-data-state"},"Yükleniyor…")])]:!p.rows.length?[h("tr",[h("td",{colSpan:p.columns.length,class:"kr-data-state"},"Sonuç bulunamadı.")])]:p.rows.map((row,i)=>h("tr",{key:row.id??i},p.columns.map(c=>h("td",{key:c.key},String(row[c.key]??"")))));const header=h("thead",[h("tr",p.columns.map(c=>h("th",{scope:"col",key:c.key},h("button",{class:"kr-table-sort",type:"button",onClick:()=>emit("sort",c.key)},c.label||c.key,p.sortKey===c.key?(p.sortDir==="asc"?" ↑":" ↓"):null))))]);const table=h("table",{class:"kr-table"},[p.caption?h("caption",p.caption):null,header,h("tbody",body)]);const pages=Math.ceil((p.total||0)/p.pageSize);const pagination=p.total>p.pageSize?h("nav",{class:"kr-pagination","aria-label":"Sayfalama"},[h("button",{class:"kr-button",type:"button",disabled:p.page<=1,onClick:()=>emit("update:page",p.page-1)},"Önceki"),h("span",`${p.page} / ${pages}`),h("button",{class:"kr-button",type:"button",disabled:p.page>=pages,onClick:()=>emit("update:page",p.page+1)},"Sonraki")]):null;return h("div",{class:"kr-data-table"},[h("div",{class:"kr-table-wrap"},table),pagination]);}}
});
export const KryptarenTabs=component({name:"KryptarenTabs",props:{modelValue:String,items:{type:Array,default:()=>[]}},emits:["update:modelValue"],setup(p,{emit,slots}){return()=>h("div",{class:"kr-tabs"},[h("div",{class:"kr-tabs__list",role:"tablist"},p.items.map((item,i)=>{const id=optionValue(item);return h("button",{class:"kr-tabs__tab",type:"button",role:"tab","aria-selected":p.modelValue===id||(!p.modelValue&&!i),onClick:()=>emit("update:modelValue",id)},optionLabel(item))})),slots.default?.()])}});
export const KryptarenBreadcrumb=component({name:"KryptarenBreadcrumb",props:{items:{type:Array,default:()=>[]}},setup(p){return()=>h("nav",{class:"kr-breadcrumb","aria-label":"Breadcrumb"},p.items.map((item,i)=>{const href=safeInternalHref(item.href);return h("span",{key:i},[i?h("span",{ariaHidden:"true"},"/ "):null,href?h("a",{href},item.label):h("span",item.label)])}))}});
export const KryptarenDrawer=component({name:"KryptarenDrawer",props:{open:Boolean,title:String},emits:["close"],setup(p,{emit,slots}){return()=>p.open?h("div",{class:"kr-drawer-backdrop",onKeydown:e=>e.key==="Escape"&&emit("close")},[h("aside",{class:"kr-drawer",role:"dialog","aria-modal":"true","aria-label":p.title||"Panel"},[h("header",{class:"kr-drawer__header"},[h("h2",p.title),h("button",{class:"kr-button",type:"button",onClick:()=>emit("close")},"Kapat")]),h("div",{class:"kr-drawer__body"},slots.default?.())])]):null}});
export const KryptarenAlert=component({name:"KryptarenAlert",props:{tone:{type:String,default:"info"},title:String},setup(p,{slots}){return()=>h("div",{class:"kr-alert",role:p.tone==="danger"?"alert":"status","data-kr-tone":p.tone},[p.title?h("strong",p.title):null,slots.default?.()])}});
export const KryptarenNotification=component({name:"KryptarenNotification",props:{tone:{type:String,default:"info"},title:String},emits:["close"],setup(p,{emit,slots}){return()=>h("div",{class:"kr-notification",role:"status","data-kr-tone":p.tone},[h("div",[p.title?h("strong",p.title):null,slots.default?.()]),h("button",{type:"button",class:"kr-button",onClick:()=>emit("close")},"Kapat")])}});
export const KryptarenStepper=component({name:"KryptarenStepper",props:{steps:{type:Array,default:()=>[]},current:{type:Number,default:0}},setup(p){return()=>h("ol",{class:"kr-stepper"},p.steps.map((s,i)=>h("li",{class:i<p.current?"is-done":i===p.current?"is-current":"","aria-current":i===p.current?"step":undefined,key:i},[h("span",{class:"kr-stepper__index"},String(i+1)),h("span",s.label||s)])))}});
const layoutVars=p=>Object.fromEntries(Object.entries({'--kr-grid-span':clampGridValue(p.span),'--kr-grid-start':clampGridValue(p.start),'--kr-grid-span-md':clampGridValue(p.spanMd,8),'--kr-grid-start-md':clampGridValue(p.startMd,8),'--kr-grid-span-lg':clampGridValue(p.spanLg),'--kr-grid-start-lg':clampGridValue(p.startLg)}).filter(([,v])=>v!==undefined).map(([k,v])=>[k,String(v)]));
export const KryptarenGrid=component({name:"KryptarenGrid",props:{gap:{type:String,default:"1rem"},subgrid:Boolean},setup(p,{slots,attrs}){return()=>h("div",{...attrs,class:["kr-grid",attrs.class],"data-kr-subgrid":p.subgrid?"true":undefined,style:{...attrs.style,"--kr-grid-gap":p.gap}},slots.default?.())}});
export const KryptarenGridItem=component({name:"KryptarenGridItem",props:{span:[Number,String],start:[Number,String],spanMd:[Number,String],startMd:[Number,String],spanLg:[Number,String],startLg:[Number,String]},setup(p,{slots,attrs}){return()=>h("div",{...attrs,class:["kr-grid-item",attrs.class],style:{...attrs.style,...layoutVars(p)}},slots.default?.())}});
export const KryptarenContainer=component({name:"KryptarenContainer",props:{fluid:Boolean,dashboard:Boolean,readable:{type:Boolean,default:true}},setup(p,{slots,attrs}){return()=>h("div",{...attrs,class:["kr-container",attrs.class],"data-kr-fluid":p.fluid?"true":undefined,"data-kr-dashboard":p.dashboard?"true":undefined},slots.default?.())}});
export const KryptarenStack=component({name:"KryptarenStack",props:{gap:{type:String,default:"1rem"},align:{type:String,default:"stretch"}},setup(p,{slots,attrs}){return()=>h("div",{...attrs,class:["kr-stack",attrs.class],style:{...attrs.style,"--kr-stack-gap":p.gap,"--kr-stack-align":p.align}},slots.default?.())}});
export const KryptarenCluster=component({name:"KryptarenCluster",props:{gap:{type:String,default:".75rem"},align:{type:String,default:"center"}},setup(p,{slots,attrs}){return()=>h("div",{...attrs,class:["kr-cluster",attrs.class],style:{...attrs.style,"--kr-cluster-gap":p.gap,"--kr-cluster-align":p.align}},slots.default?.())}});
export const KryptarenDropdown=component({name:"KryptarenDropdown",props:{label:String},setup(p,{slots}){return()=>h("details",{class:"kr-dropdown"},[h("summary",{class:"kr-button kr-dropdown__summary"},p.label),h("div",{class:"kr-dropdown__panel"},slots.default?.())])}});
export const KryptarenModal=component({name:"KryptarenModal",props:{open:Boolean,title:String},emits:["close"],setup(p,{emit,slots}){return()=>p.open?h("div",{class:"kr-modal-backdrop",role:"presentation",onKeydown:e=>{if(e.key==="Escape")emit("close")}},[h("section",{class:"kr-modal",role:"dialog","aria-modal":"true","aria-label":p.title||"Dialog"},[h("header",{class:"kr-modal__header"},[h("h2",p.title),h("button",{class:"kr-button",type:"button",onClick:()=>emit("close")},"Kapat")]),h("div",{class:"kr-modal__body"},slots.default?.())])]):null}});
export const KryptarenTable=component({name:"KryptarenTable",props:{columns:{type:Array,default:()=>[]},rows:{type:Array,default:()=>[]},caption:String},setup(p){return()=>h("div",{class:"kr-table-wrap"},[h("table",{class:"kr-table"},[p.caption?h("caption",p.caption):null,h("thead",[h("tr",p.columns.map(c=>h("th",{scope:"col",key:c.key},c.label||c.key)))]),h("tbody",p.rows.map((row,i)=>h("tr",{key:row.id??i},p.columns.map(c=>h("td",{key:c.key},String(row[c.key]??""))))))])])}});

export const KryptarenIcon=component({
 name:"KryptarenIcon",inheritAttrs:false,props:{name:{type:String,required:true},size:{type:Number,default:16},strokeWidth:{type:Number,default:1.65},color:{type:String,default:"currentColor"},label:String,decorative:{type:Boolean,default:true}},
 setup(props){const attrs=useAttrs(); return ()=>{
  const d=iconPath(props.name); if(!d)return null;
  const labelled=Boolean(props.label)&&!props.decorative;
  return h("svg",{...attrs,viewBox:"0 0 24 24",width:props.size,height:props.size,fill:"none",stroke:props.color,"stroke-width":props.strokeWidth,
   "stroke-linecap":"round","stroke-linejoin":"round",focusable:"false",role:labelled?"img":undefined,
   "aria-label":labelled?props.label:undefined,"aria-hidden":labelled?undefined:"true"},[h("path",{d})]);
 }}
});
export const KryptarenSidebar=component({
 name:"KryptarenSidebar",props:{
  variant:{type:String,default:"simple",validator:v=>sidebarVariants.includes(v)},
  brand:{type:String,default:"Kryptaren"},label:{type:String,default:"Ana gezinme"},
  activePath:{type:String,default:""},groups:{type:Array,default:()=>[]},
  workspaces:{type:Array,default:()=>[]},activeWorkspace:{type:String,default:""},
  account:{type:Object,default:null},searchable:{type:Boolean,default:true}
 },emits:["navigate","update:activeWorkspace"],
 setup(props,{emit,slots}){
  const query=ref(""), mobile=ref(null), trigger=ref(null);
  const available=computed(()=>Array.isArray(props.workspaces)?props.workspaces.filter(x=>typeof x?.id==="string"&&typeof x?.label==="string"):[]);
  const workspace=computed(()=>available.value.find(x=>x.id===props.activeWorkspace)??available.value[0]);
  const groups=computed(()=>cleanGroups(props.variant==="dual-tier"&&workspace.value?.groups ? workspace.value.groups:props.groups,query.value));
  const showSearch=computed(()=>props.searchable&&props.variant!=="slim");
  watch(()=>props.activeWorkspace,()=>{query.value="";});
  function mark(link,event,inMobile){
   emit("navigate",link,event);
   if(inMobile && mobile.value?.open){mobile.value.open=false;trigger.value?.focus();}
  }
  function renderGroups(inMobile){
   const text=inMobile||props.variant!=="slim";
   return h("nav",{class:"kr-nav", "aria-label":props.label},groups.value.length?groups.value.map(group=>h("section",{
    class:"kr-nav-group",key:group.key
   },[
    (inMobile||props.variant==="headings")&&group.title?h("p",{class:"kr-nav-group-label"},group.title):null,
    h("ul",group.items.map(link=>h("li",{key:link.key},[h("a",{
      class:"kr-nav-link",href:link.href, "aria-label":text?undefined:link.label,
      title:text?undefined:link.label, "aria-current":link.href===props.activePath?"page":undefined,
      onClick:event=>mark(link,event,inMobile)
    },[link.icon?h(KryptarenIcon,{name:link.icon}):!text?h(KryptarenIcon,{name:"overview"}):null,
      text?h("span",{class:"kr-nav-text"},link.label):null,
      text&&link.count!==null?h("span",{class:"kr-nav-count"},String(link.count)):null])])))
   ])):h("p",{class:"kr-nav-empty",role:"status"},query.value?"Eşleşen menü öğesi yok.":"Bu alanda menü öğesi yok."));
  }
  function renderAccount(){
   if(slots.account)return h("div",{class:"kr-nav-tail"},slots.account());
   if(!props.account?.label)return null;
   return h("details",{class:"kr-nav-account kr-nav-tail"},[
    h("summary",props.account.label),
    props.account.detail?h("p",props.account.detail):null
   ]);
  }
  function field(){return h("label",{class:"kr-nav-search"},[
   h(KryptarenIcon,{name:"search",size:15}),
   h("input",{type:"search",value:query.value,placeholder:"Menüde ara","aria-label":"Menüde ara",onInput:e=>query.value=e.target.value})
  ]);}
  function workspaceButtons(){return available.value.map(w=>h("button",{key:w.id,type:"button",class:"kr-nav-workspace","aria-pressed":w.id===workspace.value?.id,
   title:w.label,"aria-label":w.label,onClick:()=>emit("update:activeWorkspace",w.id)},
   [h(KryptarenIcon,{name:w.icon||"workspace"})]));}
  return ()=>h("div",{class:"kr-sidebar","data-kr-sidebar":props.variant},[
    h("div",{class:"kr-sidebar-desktop"},[
      props.variant==="dual-tier"&&available.value.length?h("div",{class:"kr-nav-rail","aria-label":"Çalışma alanları",role:"group"},workspaceButtons()):null,
      h("div",{class:"kr-nav-panel"},[
       props.variant!=="slim"?h("div",{class:"kr-nav-brand"},workspace.value?.label||props.brand):null,
       showSearch.value?field():null,renderGroups(false),props.variant!=="slim"?renderAccount():null
      ])
    ]),
    h("details",{class:"kr-sidebar-mobile",ref:mobile,onKeydown:e=>{
      if(e.key==="Escape"&&mobile.value?.open){e.preventDefault();mobile.value.open=false;trigger.value?.focus();}
    }},[
      h("summary",{ref:trigger},[h(KryptarenIcon,{name:"menu",size:19}),h("span",props.brand),h("span",{class:"kr-nav-mobile-hint"},"Menü")]),
      props.variant==="dual-tier"&&available.value.length?h("div",{class:"kr-nav-mobile-workspaces",role:"group","aria-label":"Çalışma alanları"},workspaceButtons()):null,
      showSearch.value?field():null,renderGroups(true),renderAccount()
    ])
  ]);
 }
});
export const KryptarenAppShell=component({
 name:"KryptarenAppShell",props:{theme:{type:String,default:"dark",validator:v=>["light","dark","auto"].includes(v)},accent:Object},
 setup(props,{slots}){
  return ()=>h("div",{class:"kr-app-shell",...themeAttrs({mode:props.theme,accent:props.accent})},[
   h("a",{class:"kr-skip",href:"#kr-app-content"},"Ana içeriğe geç"),
   slots.navigation?h("div",{class:"kr-app-navigation"},slots.navigation()):null,
   h("div",{class:"kr-app-workspace"},[
     slots.header?h("header",{class:"kr-app-header"},slots.header()):null,
     h("main",{id:"kr-app-content",tabindex:"-1",class:"kr-app-main"},slots.default?.())
   ])
  ]);
 }
});
export const KryptarenBrandLogo=component({
 name:"KryptarenBrandLogo",props:{kind:String,theme:String,alt:String},setup:props=>()=>h("img",{src:logoSrc(props),alt:props.alt??(props.kind==="symbol"?"Kryptaren":"Kryptaren Technology LLC")})
});
export const KryptarenShield=component({
 name:"KryptarenShield",props:{kind:{type:String,default:"green"},theme:{type:String,default:"light"},motion:{type:String,default:"none"},duration:{type:Number,default:1},label:String,paused:Boolean},
 setup(props){
  const host=ref(null),ready=ref(false);
  const stop=watch(()=>[host.value,props.kind,props.theme,props.motion,props.duration,props.label,props.paused],([el],_,onCleanup)=>{
   if(!el)return;
   const shield=mountShield(el,props);ready.value=true;
   onCleanup(()=>shield.destroy());
  },{flush:"post"});
  onBeforeUnmount(stop);
  return ()=>h("span",{class:"kr-v-shield"},[
    !ready.value?h("img",{src:shieldSrc(props),width:96,alt:props.label??({warning:"Uyarı",critical:"Kritik",green:"Özel güvenlik kalkanı"}[props.kind]||"Kalkan")}):null,
    h("span",{ref:host})
  ]);
 }
});
export const KryptarenButton=component({name:"KryptarenButton",props:{variant:{type:String,default:"primary"},size:{type:String,default:"md"},disabled:Boolean,type:{type:String,default:"button"}},setup(props,{slots,attrs}){return()=>h("button",{...attrs,type:props.type,disabled:props.disabled,class:["kr-button",attrs.class],"data-kr-variant":props.variant,"data-kr-size":props.size},slots.default?.())}});
export const KryptarenBadge=component({name:"KryptarenBadge",props:{tone:{type:String,default:"neutral"},theme:{type:String,default:"light"},custom:Object},setup(props,{slots,attrs}){return()=>h("span",{...attrs,class:["kr-badge",attrs.class],"data-kr-tone":props.tone,"data-kr-theme":props.theme,"data-kr-custom":props.custom?"true":undefined,style:props.custom?badgeStyle(props.custom):undefined},slots.default?.())}});
export const KryptarenShieldBadge=component({name:"KryptarenShieldBadge",props:{kind:{type:String,default:"green"},theme:{type:String,default:"light"},motion:{type:String,default:"none"},label:{type:String,required:true},paused:Boolean},setup(p){return()=>h("span",{class:"kr-shield-badge"},[h(KryptarenShield,{kind:p.kind,theme:p.theme,motion:p.motion,paused:p.paused,label:p.label}),h("span",{class:"kr-shield-badge__label"},p.label)])}});
export const KryptarenInput=component({name:"KryptarenInput",inheritAttrs:false,props:{label:String,hint:String,modelValue:String},emits:["update:modelValue"],setup(props,{emit,attrs}){return()=>h("label",{class:"kr-field"},[props.label?h("span",props.label):null,h("input",{...attrs,class:["kr-field__input",attrs.class],value:props.modelValue,"aria-label":props.label||attrs["aria-label"],onInput:e=>emit("update:modelValue",e.target.value)}),props.hint?h("span",{class:"kr-field__hint"},props.hint):null])}});
const fieldWrap=(label,children,hint)=>h("label",{class:"kr-field"},[label?h("span",label):null,children,hint?h("span",{class:"kr-field__hint"},hint):null]);
export const KryptarenCheckbox=component({name:"KryptarenCheckbox",props:{modelValue:Boolean,label:String,disabled:Boolean},emits:["update:modelValue"],setup(p,{emit,attrs}){return()=>h("label",{class:"kr-choice"},[h("input",{...attrs,type:"checkbox",checked:p.modelValue,disabled:p.disabled,onChange:e=>emit("update:modelValue",e.target.checked)}),h("span",p.label)])}});
export const KryptarenSwitch=component({name:"KryptarenSwitch",props:{modelValue:Boolean,label:String,disabled:Boolean},emits:["update:modelValue"],setup(p,{emit}){return()=>h("label",{class:"kr-choice kr-switch"},[h("input",{type:"checkbox",role:"switch",checked:p.modelValue,disabled:p.disabled,onChange:e=>emit("update:modelValue",e.target.checked)}),h("span",p.label)])}});
export const KryptarenRadio=component({name:"KryptarenRadio",props:{modelValue:String,value:{type:String,required:true},label:String,name:String,disabled:Boolean},emits:["update:modelValue"],setup(p,{emit}){return()=>h("label",{class:"kr-choice"},[h("input",{type:"radio",name:p.name,value:p.value,checked:p.modelValue===p.value,disabled:p.disabled,onChange:e=>emit("update:modelValue",e.target.value)}),h("span",p.label||p.value)])}});
export const KryptarenRadioGroup=component({name:"KryptarenRadioGroup",props:{modelValue:String,options:{type:Array,default:()=>[]},label:String,name:String},emits:["update:modelValue"],setup(p,{emit}){return()=>h("fieldset",{class:"kr-choice-group"},[p.label?h("legend",p.label):null,...p.options.map(o=>h("label",{class:"kr-choice",key:optionValue(o)},[h("input",{type:"radio",name:p.name,value:optionValue(o),checked:p.modelValue===optionValue(o),onChange:e=>emit("update:modelValue",e.target.value)}),h("span",optionLabel(o))]))])}});
export const KryptarenButtonGroup=component({name:"KryptarenButtonGroup",props:{modelValue:String,options:{type:Array,default:()=>[]}},emits:["update:modelValue"],setup(p,{emit}){return()=>h("div",{class:"kr-button-group",role:"group"},p.options.map(o=>h("button",{type:"button",class:"kr-button",key:optionValue(o),"aria-pressed":p.modelValue===optionValue(o),"data-kr-variant":p.modelValue===optionValue(o)?"primary":"secondary",onClick:()=>emit("update:modelValue",optionValue(o))},optionLabel(o))))}});
export const KryptarenSelect=component({name:"KryptarenSelect",props:{modelValue:String,options:{type:Array,default:()=>[]},label:String,hint:String},emits:["update:modelValue"],setup(p,{emit,attrs}){return()=>fieldWrap(p.label,h("select",{...attrs,class:["kr-field__input",attrs.class],value:p.modelValue,onChange:e=>emit("update:modelValue",e.target.value)},p.options.map(o=>h("option",{value:optionValue(o),key:optionValue(o)},optionLabel(o)))),p.hint)}});
export const KryptarenMultiSelect=component({name:"KryptarenMultiSelect",props:{modelValue:{type:Array,default:()=>[]},options:{type:Array,default:()=>[]},label:String},emits:["update:modelValue"],setup(p,{emit}){return()=>h("fieldset",{class:"kr-choice-group"},[p.label?h("legend",p.label):null,...p.options.map(o=>{const v=optionValue(o);return h("label",{class:"kr-choice",key:v},[h("input",{type:"checkbox",checked:p.modelValue.includes(v),onChange:e=>emit("update:modelValue",e.target.checked?[...p.modelValue,v]:p.modelValue.filter(x=>x!==v))}),h("span",optionLabel(o))])})])}});
export const KryptarenTextarea=component({name:"KryptarenTextarea",props:{modelValue:String,label:String,hint:String},emits:["update:modelValue"],setup(p,{emit,attrs}){return()=>fieldWrap(p.label,h("textarea",{...attrs,class:["kr-field__input",attrs.class],value:p.modelValue,onInput:e=>emit("update:modelValue",e.target.value)}),p.hint)}});
export const KryptarenSlider=component({name:"KryptarenSlider",props:{modelValue:{type:Number,default:0},min:{type:Number,default:0},max:{type:Number,default:100},step:{type:Number,default:1},label:String},emits:["update:modelValue"],setup(p,{emit,attrs}){return()=>fieldWrap(p.label,h("input",{...attrs,type:"range",class:["kr-slider",attrs.class],min:p.min,max:p.max,step:p.step,value:clamp(p.modelValue,p.min,p.max),onInput:e=>emit("update:modelValue",Number(e.target.value))}))}});
export const KryptarenVerificationCode=component({name:"KryptarenVerificationCode",props:{modelValue:String,length:{type:Number,default:6},label:String},emits:["update:modelValue"],setup(p,{emit}){return()=>h("div",{class:"kr-code",role:"group","aria-label":p.label||"Verification code"},Array.from({length:p.length},(_,i)=>h("input",{class:"kr-code__input",inputmode:"numeric",maxlength:1,value:p.modelValue?.[i]||"",key:i,"aria-label":`${p.label||"Code"} ${i+1}`,onInput:e=>{const v=(p.modelValue||"").split("");v[i]=e.target.value.replace(/\\D/g,"");emit("update:modelValue",v.join("").slice(0,p.length));e.target.nextElementSibling?.focus()}})))}});
