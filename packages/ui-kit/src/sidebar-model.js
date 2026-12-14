export const sidebarVariants = Object.freeze(["simple","dual-tier","slim","dividers","headings"]);
export function internalHref(value){
 if(typeof value!=="string")return null;
 const s=value.trim();
 if(!s||s.length>2048||/[\\\x00-\x1f\x7f]/.test(s))return null;
 return (s.startsWith("/")&&!s.startsWith("//") || /^#[\w-]/.test(s))?s:null;
}
function key(value, index){return typeof value==="string"&&value ? value : String(index);}
export function cleanGroups(groups,query=""){
 const normalize = s=>s.normalize("NFKC").toLocaleLowerCase("tr");
 const term=normalize(query.trim());
 if(!Array.isArray(groups))return [];
 return groups.flatMap((group,i)=>{
  const items=(Array.isArray(group?.items)?group.items:[]).flatMap((link,j)=>{
   const href=internalHref(link?.href);
   if(!href||typeof link.label!=="string"||!link.label.trim()||term&&!normalize(link.label).includes(term))return [];
   return [{key:key(link.id,j),href,label:link.label,icon:link.icon,count:typeof link.count==="number"&&Number.isFinite(link.count)?link.count:null}];
  });
  return items.length?[{key:key(group.id,i),title:typeof group.title==="string"?group.title:"",items}]:[];
 });
}
