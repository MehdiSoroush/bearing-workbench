/* CSV schema, strict validation, provenance, deduplication. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Catalog=api;})(globalThis,function(){
'use strict';
const fields=['brand','code','family','d','D','B','C','C0','Pu','reference','limiting','grease','oil','mass','source','url','page','pdf_page','note','status'];
const num=['d','D','B','C','C0','Pu','reference','limiting','grease','oil','mass'];
function parseCSV(input,required=[]){
 const text=input.replace(/^\uFEFF/,'');const rows=[];let row=[],cell='',quoted=false,closed=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'&&text[i+1]==='"'){cell+='"';i++;}else if(c==='"'){quoted=false;closed=true;}else cell+=c;continue;}
 if(c==='"'){if(cell||closed)throw Error('Unexpected quote in CSV.');quoted=true;}else if(c===','){row.push(cell);cell='';closed=false;}else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(s=>s.trim()))rows.push(row);row=[];cell='';closed=false;}else{if(closed)throw Error('Unexpected character after quoted field.');cell+=c;}}
 if(quoted)throw Error('Unclosed quote in CSV.');row.push(cell);if(row.some(s=>s.trim()))rows.push(row);if(!rows.length)throw Error('CSV is empty.');const headers=rows.shift().map(x=>x.trim());if(headers.some(h=>!h))throw Error('Blank CSV header.');if(new Set(headers).size!==headers.length)throw Error('Duplicate CSV headers.');const missing=required.filter(h=>!headers.includes(h));if(missing.length)throw Error('Missing required CSV columns: '+missing.join(', ')+'.');return rows.map((r,i)=>{if(r.length!==headers.length)throw Error('Row '+(i+2)+' has wrong column count.');return Object.fromEntries(headers.map((h,j)=>[h,r[j]]))});
}
const key=r=>JSON.stringify([r.brand.trim().toLowerCase(),r.code.trim().toLowerCase().replace(/\s+/g,' ')]);
function validate(input,defaultBrand='',status='Imported'){
 let r={};for(const k of fields)r[k]=String(input[k]??'').trim();r.brand=r.brand||String(defaultBrand??'').trim();r.status=status;
 for(const k of ['brand','code','family','source'])if(!r[k])throw Error(k+' is required.');
 for(const k of num){const raw=r[k];if(raw!==''&&!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw))throw Error(k+' must use decimal numeric notation.');r[k]=raw===''?null:Number(raw);if(r[k]!=null&&(!Number.isFinite(r[k])||r[k]<(k==='Pu'?0:Number.MIN_VALUE)))throw Error(k+' must be a positive finite number (Pu may be zero).');}
 for(const k of ['d','D','B','C','C0'])if(r[k]==null)throw Error(k+' is required.');if(r.D<=r.d)throw Error('D must exceed d.');
 if(r.url){try{if(!/^https?:\/\/[^\s]+$/i.test(r.url)||r.url.includes('\\'))throw Error();const u=new URL(r.url);if(!u.hostname||u.username||u.password)throw Error();}catch(e){throw Error('Source URL must be a valid HTTP(S) URL without credentials.');}}
 return r;
}
function importCSV(text,brand){const raw=parseCSV(text,['code','family','d','D','B','C','C0','source']),records=[],errors=[],seen=new Set();for(let i=0;i<raw.length;i++){try{let r=validate(raw[i],brand);if(seen.has(key(r)))throw Error('Duplicate brand and code in file.');seen.add(key(r));records.push(r);}catch(e){errors.push({row:i+2,message:e.message});}}return {records,errors};}
function merge(built,existing,incoming){const map=new Map([...built,...existing].map(r=>[key(r),r])),added=[];let skipped=0;for(const r of incoming){if(map.has(key(r))){skipped++;continue;}map.set(key(r),r);added.push(r);}return {added,skipped};}
function csv(rows){const esc=x=>{let s=String(x??'');if(typeof x==='string'&&/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};return [fields.join(','),...rows.map(r=>fields.map(k=>esc(r[k])).join(','))].join('\r\n');}
return {fields,key,parseCSV,validate,importCSV,merge,csv};
});
