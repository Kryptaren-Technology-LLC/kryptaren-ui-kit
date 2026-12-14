export const viewKinds=['grid','kanban','gallery','form','calendar','timeline','details'];
export const dataStates={loading:'loading',empty:'empty',error:'error',ready:'ready'};
export function normalizeRecords(records=[]){return Array.isArray(records)?records.filter(Boolean):[];}
export function recordId(record,index=0){return String(record?.id??record?.key??index);}
export const countryFlags={TR:'🇹🇷',US:'🇺🇸',GB:'🇬🇧',DE:'🇩🇪',FR:'🇫🇷',JP:'🇯🇵',BR:'🇧🇷',CA:'🇨🇦'};
export const emojiOptions=['😀','🚀','✅','⚠️','💡','📌','🎯','🔒','📊','🌐'];
