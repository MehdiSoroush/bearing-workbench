'use strict';
const $=id=>document.getElementById(id);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=x=>x==null?'—':Number.isFinite(x)?(x!==0&&(Math.abs(x)<1e-5||Math.abs(x)>=1e9)?x.toExponential(4):Number(x.toPrecision(5)).toLocaleString('en-US',{maximumFractionDigits:6})):E(x);
const key=Catalog.key;
const built=SEED.map(r=>Catalog.validate(r,'',r.status));
const alternate=new Map(ALTERNATE.map(r=>[Catalog.key(r),Catalog.validate(r,'','Source-linked')]));
let imports=[],records=[],page=0,filtered=[],selected=null,lifeRecord=null,freqRows=null,storageOK=true,storageWarning='';
const storeKey='ms-bearing-workbench-v1';
try{const saved=JSON.parse(localStorage.getItem(storeKey)||'[]');const result=Catalog.restoreStored(built,saved);imports=result.added;if(result.invalid||result.skipped)storageWarning=' Initial recovery omitted '+result.invalid+' invalid and '+result.skipped+' duplicate saved records. Export recovered data before closing.';}catch(e){storageOK=false;storageWarning=' Saved imports could not be read; storage was not overwritten during startup.';}
function persist(){try{localStorage.setItem(storeKey,JSON.stringify(imports));storageOK=true;}catch(e){storageOK=false;}updateData();}
function download(name,content,type='text/csv'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([content],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);}
function simpleCSV(rs){const keys=Object.keys(rs[0]||{});return [keys.join(','),...rs.map(r=>keys.map(k=>'"'+String(r[k]??'').replace(/"/g,'""')+'"').join(','))].join('\r\n')}
const options=(a,first='All')=>'<option value="">'+E(first)+'</option>'+a.map(x=>'<option value="'+E(x)+'">'+E(x)+'</option>').join('');
const distinct=f=>[...new Set(records.map(r=>r[f]))].sort();
function setOptions(id,arr,label){const el=$(id),v=el.value;el.innerHTML=options(arr,label);if(arr.includes(v))el.value=v;}
function updateData(){records=[...built,...imports];$('recordCount').textContent=records.length.toLocaleString();$('brandCount').textContent=distinct('brand').length;$('familyCount').textContent=distinct('family').length;for(const id of ['brandFilter','s_brand'])setOptions(id,distinct('brand'),'All manufacturers');const families=distinct('family');
 setOptions('familyFilter',families,'All families');
 setOptions('s_family',families.filter(Bearing.familyType),'All eligible families');
 $('storageStatus').textContent=built.length.toLocaleString()+' bundled records · '+imports.length+' locally imported records · '+(storageOK?'Local storage available; browser storage settings may still clear data.':'Session only — browser storage failed or was unavailable. Export data before closing.')+storageWarning;$('dataOverview').innerHTML='<div class="metric-grid">'+distinct('brand').map(b=>metric(b,records.filter(r=>r.brand===b).length,'records')).join('')+'</div>';page=0;renderCatalog();invalidate('compareOut');invalidate('screenOut');}
function show(id){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('selected',x.dataset.view===id));const heading=document.querySelector('#'+id+' h1');$('crumb').textContent=heading.dataset.englishTitle||heading.textContent;window.scrollTo(0,0);}
document.querySelectorAll('[data-view]').forEach(x=>x.addEventListener('click',()=>show(x.dataset.view)));
document.querySelectorAll('[data-go]').forEach(x=>x.addEventListener('click',()=>show(x.dataset.go)));
$('print').onclick=()=>window.print();
function metric(label,v,unit=''){return '<div class="metric"><small>'+E(label)+'</small><strong>'+fmt(v)+(unit?' <small>'+E(unit)+'</small>':'')+'</strong></div>'}
function detailMetric(label,v,u=''){return '<div><small>'+E(label)+'</small><b>'+fmt(v)+(v!=null&&u?' <small>'+E(u)+'</small>':'')+'</b></div>'}
function fail(id,e){$(id).innerHTML='<p class="err" role="alert">'+E(e.message||e)+'</p>'}
function hasBore(r){return !Bearing.isStudTrackRoller(r.family)&&!Bearing.isRacewayCombined(r.family);}
function renderCatalog(){
 const q=$('search').value.toLowerCase().trim(),brand=$('brandFilter').value,fam=$('familyFilter').value,bore=$('boreFilter').value;
 filtered=records.filter(r=>(!q||(r.code+' '+r.brand).toLowerCase().includes(q))&&(!brand||r.brand===brand)&&(!fam||r.family===fam)&&(!bore||(hasBore(r)&&r.d===Number(bore))));
 const len=filtered.length,per=18;page=Math.max(0,Math.min(page,Math.ceil(len/per)-1));const current=filtered.slice(page*per,(page+1)*per);
 $('catalogRows').innerHTML=current.map((r,i)=>'<tr><td><button class="pick" data-index="'+i+'">'+E(r.code)+'</button></td><td><span class="tag">'+E(r.brand)+'</span></td><td>'+E(r.family)+'</td><td>'+dims(r)+'</td><td>'+fmt(r.C)+'</td><td>'+fmt(r.C0)+'</td><td><button class="quiet" data-index="'+i+'" aria-label="Inspect '+E(r.brand+' '+r.code)+'">View</button></td></tr>').join('')||'<tr><td colspan="7" class="empty">No records match these filters.</td></tr>';
 $('catalogRows').querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>inspect(current[Number(b.dataset.index)]));$('resultsCount').textContent=len?((page*per+1)+'–'+Math.min((page+1)*per,len)+' of '+len.toLocaleString()):'0 results';$('prev').disabled=page===0;$('next').disabled=(page+1)*per>=len;
 if(!selected||!filtered.some(r=>key(r)===key(selected)))inspect(current[0]||null);
}
function dims(r){return [r.d,r.D,r.B].map(fmt).join(' × ')}
function alternateInfo(r){const a=alternate.get(key(r));if(!a)return '';return '<div class="notice"><b>Alternate manufacturer product record</b><p class="source">Separate source edition: <a target="_blank" rel="noopener" href="'+E(a.url)+'">'+E(a.source)+'</a>. C = '+fmt(a.C)+' kN · C₀ = '+fmt(a.C0)+' kN · mass = '+fmt(a.mass)+' kg. Baseline values above are retained unchanged.</p></div>'}
function inspect(r){
 selected=r;
 if(!r){$('detail').innerHTML='<p class="empty">Select a bearing to inspect its data.</p>';return;}
 const canRate=Boolean(Bearing.familyType(r.family));
 const stud=Bearing.isStudTrackRoller(r.family);
 const plain=/spherical plain$/i.test(r.family);
 const oneWay=r.family==='One-way clutch';
 const raceway=Bearing.isRacewayCombined(r.family);
 const combined=raceway||r.family==='Combined needle roller / angular contact ball';
 const metrics=[
  [stud?'Stud diameter d':raceway?'Shaft raceway diameter Fw':'Bore d',r.d,'mm'],[raceway?'Housing fit D':'Outside D',r.D,'mm'],[stud?'Overall length B':raceway?'Overall width C':'Width B / T',r.B,'mm'],
  [combined?'Radial C':'Dynamic C',r.C,'kN'],[combined?'Radial C₀':'Static C₀',r.C0,'kN'],
  [combined?'Radial fatigue limit':'Fatigue limit',r.Pu,'kN'],['Limiting speed',r.limiting,'rpm'],
  ['Reference speed',r.reference,'rpm'],['Grease speed',r.grease,'rpm'],
  ['Oil speed',r.oil,'rpm'],['Mass',r.mass,'kg']
 ];
 const source=r.url?'<a target="_blank" rel="noopener" href="'+E(r.url)+'">'+E(r.source)+'</a>':E(r.source);
 const notice=plain?'Sliding-contact ratings require the manufacturer’s spherical plain bearing method.':
  stud?'Stud mounting requires its own fit and track-load checks.':raceway?'Evaluate the radial and axial components separately.':combined?'The radial roller and axial ball components require separate life calculations.':
  oneWay?'Use the manufacturer’s clutch selection method for torque, speed and service life.':
  'Life transfer requires a single bearing type (ball or roller).';
 $('detail').innerHTML='<div class="detail-brand">'+E(r.brand)+'</div><div class="detail-title">'+E(r.code)+'</div>'+
  '<p class="muted"><span class="localized-family">'+E(r.family)+'</span> · '+E(r.status)+'</p>'+
  '<div class="metric-list">'+metrics.map(x=>detailMetric(...x)).join('')+'</div>'+
  '<p class="source"><b>Source</b> '+source+(r.page?' · p. '+E(r.page):'')+
  (r.pdf_page?' (PDF p. '+E(r.pdf_page)+')':'')+(r.note?'<br>'+E(r.note):'')+'</p>'+
  alternateInfo(r)+(Bearing.speedWarning(r)?'<p class="notice">'+E(Bearing.speedWarning(r))+'</p>':'')+(canRate?'':'<p class="notice">'+notice+'</p>')+
  '<div class="actions"><button id="toLife" class="primary">Use in life</button>'+
  '<button id="toCompare" class="secondary">Compare dimensions</button>'+
  '<button id="toLube" class="secondary">Use dimensions</button></div>';
 $('toLife').disabled=!canRate;
 $('toCompare').disabled=!hasBore(r);
 $('toLube').disabled=!hasBore(r)||plain||oneWay;
 $('toLife').onclick=()=>useLife(r);
 $('toCompare').onclick=()=>{set('c_d',r.d);set('c_D',r.D);set('c_B',r.B);show('compare');compare();};
 $('toLube').onclick=()=>{set('g_D',r.D);set('g_B',r.B);$('lubeOut').innerHTML='';show('lube');};
}
['search','brandFilter','familyFilter','boreFilter'].forEach(id=>$(id).addEventListener('input',()=>{page=0;renderCatalog()}));$('prev').onclick=()=>{page--;renderCatalog()};$('next').onclick=()=>{page++;renderCatalog()};$('exportCatalog').onclick=()=>download('bearing-filtered.csv',Catalog.csv(filtered));$('exportAll').onclick=()=>download('bearing-workspace.csv',Catalog.csv(records));$('template').onclick=()=>download('bearing-import-template.csv',Catalog.fields.join(',')+'\r\n');
function fields(id,defs){$(id).innerHTML=defs.map(([key,label,val,opts])=>'<label>'+E(label)+(Array.isArray(opts)?'<select id="'+key+'">'+opts.map(([v,t])=>'<option value="'+E(v)+'"'+(v===val?' selected':'')+'>'+E(t)+'</option>').join('')+'</select>':'<input id="'+key+'" type="number" step="any" value="'+E(val)+'" required>')+'</label>').join('')}
function n(id){const el=$(id);if(!el.value.trim())throw Error('Complete '+el.parentElement.textContent.trim()+'.');const v=Number(el.value);if(!Number.isFinite(v))throw Error('Enter a finite value.');return v}
function set(id,val){$(id).value=val}
function obj(prefix,names){return Object.fromEntries(names.map(k=>[k,n(prefix+k)]));}
const types=[['ball','Ball bearing (p = 3)'],['roller','Roller bearing (p = 10/3)']];
const speedModes=[['grease','Grease (or general limit)'],['oil','Oil (or general limit)'],['general','General catalog limit only']];
fields('compareForm',[['c_d','Bore d (mm)',25],['c_D','Outer diameter D (mm)',52],['c_B','Width B/T (mm)',15]]);
function compare(){try{const v=obj('c_',['d','D','B']);if(v.d<=0||v.B<=0||v.D<=v.d)throw Error('Enter valid positive dimensions (D > d).');const found=records.filter(r=>hasBore(r)&&r.d===v.d&&r.D===v.D&&r.B===v.B);$('compareOut').innerHTML='<h3>'+found.length+' exact boundary matches</h3>'+resultTable(found,[['Brand',r=>E(r.brand)],['Designation',r=>E(r.code)],['Family',r=>E(r.family)],['C (kN)',r=>fmt(r.C)],['C₀ (kN)',r=>fmt(r.C0)],['Limit (rpm)',r=>fmt(r.limiting)],['Grease (rpm)',r=>fmt(r.grease)],['Oil (rpm)',r=>fmt(r.oil)],['Reference (rpm)',r=>fmt(r.reference)],['Variant / note',r=>E(r.note)],['Source',r=>r.url?'<a href="'+E(r.url)+'" target="_blank" rel="noopener">'+E(r.source)+'</a>':E(r.source)]]);}catch(e){fail('compareOut',e)}}
function resultTable(rows,cols){return '<div class="table-wrap"><table><thead><tr>'+cols.map(c=>'<th>'+E(c[0])+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+cols.map(c=>'<td>'+c[1](r)+'</td>').join('')+'</tr>').join('')+(!rows.length?'<tr><td colspan="'+cols.length+'" class="empty">No matching records.</td></tr>':'')+'</tbody></table></div>'}
$('runCompare').onclick=compare;
fields('lifeFields',[['l_type','Bearing type','ball',types],['l_mode','Lubrication speed basis','grease',speedModes],['l_C','Dynamic rating C (kN)',30],['l_C0','Static rating C₀ (kN)',20],['l_P','Equivalent dynamic P (kN)',5],['l_P0','Equivalent static P₀ (kN)',4],['l_rpm','Speed (rpm)',1500],['l_target','Target basic life (h)',10000],['l_safety','Minimum static safety',1.5],['l_a1','Reliability factor a₁',1],['l_aISO','Life adjustment aISO',1]]);
fields('eqFields',[['e_Fr','Radial load Fr (kN)',5],['e_Fa','Axial load Fa (kN)',0],['e_X','Dynamic factor X',1],['e_Y','Dynamic factor Y',0],['e_X0','Static factor X₀',1],['e_Y0','Static factor Y₀',0]]);
function useLife(r){const type=Bearing.familyType(r.family);if(!type){lifeRecord=null;$('lifeIdentity').textContent='Unsupported bearing family — enter manually.';show('life');return;}lifeRecord=r;set('l_type',type);set('l_C',r.C);set('l_C0',r.C0);$('lifeIdentity').textContent=r.brand+' '+r.code+' · catalog ratings copied; enter operating conditions and verify rating basis.';$('lifeOut').innerHTML='';clearChart('lifeChart');show('life')}
for(const id of ['l_C','l_C0','l_type'])$(id).addEventListener('input',()=>{lifeRecord=null;$('lifeIdentity').textContent='Manual ratings / bearing type';});
$('eqForm').onsubmit=e=>{e.preventDefault();try{const a=Bearing.equivalent({...obj('e_',['Fr','Fa','X','Y','X0','Y0']),radialFloor:$('radialFloor').checked});set('l_P',a.P);set('l_P0',a.P0);$('eqOut').innerHTML='<p class="okay">P = '+fmt(a.P)+' kN, P₀ = '+fmt(a.P0)+' kN transferred. Recalculate life.</p>';$('lifeOut').innerHTML='';clearChart('lifeChart');}catch(err){fail('eqOut',err)}};
function lifeResults(v,a){return '<div class="metric-grid">'+metric('Basic rating life L₁₀',a.hours,'h')+metric('Basic rating life',a.millionRev,'million rev')+metric('Modified rating life',a.modified,'h')+metric('Static safety s₀',a.staticSafety)+metric('Required C',a.requiredC,'kN')+metric('Required C₀',a.requiredC0,'kN')+'</div><p class="'+(a.basicPass?'okay':'warn')+'">Basic life: '+(a.basicPass?'meets':'below')+' target ('+fmt(v.target)+' h).</p><p class="'+(a.staticPass?'okay':'warn')+'">Static safety: '+(a.staticPass?'meets':'below')+' target ('+fmt(v.safety)+').</p>'}
function calcLife(){try{const v={...obj('l_',['C','C0','P','P0','rpm','target','safety','a1','aISO']),type:$('l_type').value};const a=Bearing.life(v);let speed='Manual case: no catalog speed check.';if(lifeRecord){const limit=Bearing.speedLimit(lifeRecord,$('l_mode').value);speed=limit==null?'Catalog speed limit unavailable for chosen basis.':v.rpm>limit?'Operating speed exceeds the reported limit ('+fmt(limit)+' rpm).':'Operating speed is within the reported limit ('+fmt(limit)+' rpm); verify thermal conditions.';if(lifeRecord.reference!=null&&v.rpm>lifeRecord.reference)speed+=' Above reference speed; assess heat balance.';const warning=Bearing.speedWarning(lifeRecord);if(warning)speed+=' '+warning;}$('lifeOut').innerHTML=lifeResults(v,a)+'<p class="note">'+E(speed)+'</p>';plotLife(v,a);}catch(e){fail('lifeOut',e);clearChart('lifeChart')}}
$('lifeForm').onsubmit=e=>{e.preventDefault();calcLife()};
function clearChart(id){const c=$(id);c.getContext('2d').clearRect(0,0,c.width,c.height)}
function axes(canvas,title,xlab,ylab,maxX,maxY,yfmt=fmt){const c=$(canvas),ctx=c.getContext('2d'),w=c.width,h=c.height,L=76,R=20,T=37,B=44;ctx.clearRect(0,0,w,h);ctx.fillStyle='#153b40';ctx.font='bold 14px Segoe UI, sans-serif';ctx.fillText(title,L,19);ctx.font='11px Segoe UI, sans-serif';ctx.strokeStyle='#d5e0df';ctx.fillStyle='#607478';
 for(let i=0;i<=4;i++){let y=T+(h-T-B)*i/4;ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(w-R,y);ctx.stroke();ctx.fillText(String(yfmt(maxY*(1-i/4))),4,y+4);let x=L+(w-L-R)*i/4;ctx.fillText(fmt(maxX*(i/4)),x-8,h-B+17);}
 ctx.fillText(xlab,w-135,h-5);ctx.fillText(ylab,4,T-7);return {ctx,X:x=>L+(w-L-R)*(x/maxX),Y:y=>h-B-(h-T-B)*(y/maxY)};}
function plotLife(v,a){let xMax=v.P*2,yMax=a.hours*0.5**(-a.p);if(!Number.isFinite(yMax)||!Number.isFinite(xMax)||v.P*.5===0){clearChart('lifeChart');return;}const {ctx,X,Y}=axes('lifeChart','Basic life vs. equivalent dynamic load','P (kN)','Hours',xMax,yMax);ctx.strokeStyle='#08796e';ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<=80;i++){const p=v.P*(.5+1.5*i/80),h=a.hours*(v.P/p)**a.p;i?ctx.lineTo(X(p),Y(h)):ctx.moveTo(X(p),Y(h))}ctx.stroke();ctx.fillStyle='#153b40';ctx.beginPath();ctx.arc(X(v.P),Y(a.hours),5,0,Math.PI*2);ctx.fill();}
fields('dutyForm',[['d_type','Bearing type','ball',types],['d_C','Dynamic rating C (kN)',30],['d_C0','Static rating C₀ (kN)',20],['d_target','Target basic elapsed life (h)',10000],['d_safety','Minimum static safety',1.5]]);
function addDuty(values=[1,1500,5,4]){const tr=document.createElement('tr');tr.innerHTML=values.map((v,i)=>'<td><input type="number" step="any" aria-label="'+['Duration','Speed','Dynamic load','Static load'][i]+'" value="'+E(v)+'"></td>').join('')+'<td><button class="quiet" aria-label="Remove segment">Remove</button></td>';tr.querySelector('button').onclick=()=>{tr.remove();$('dutyOut').innerHTML='';};$('dutyRows').appendChild(tr)}
addDuty([8,1500,5,4]);addDuty([2,2400,7,6]);$('addDuty').onclick=()=>{addDuty();$('dutyOut').innerHTML='';};
$('runDuty').onclick=()=>{try{const rows=[...$('dutyRows').querySelectorAll('tr')].map(tr=>{const values=[...tr.querySelectorAll('input')].map(x=>{if(!x.value.trim())throw Error('Complete all duty fields.');return Number(x.value)});return Object.fromEntries(['hours','rpm','P','P0'].map((k,i)=>[k,values[i]]))});const type=$('d_type').value,a=Bearing.duty(rows,type);const v={...obj('d_',['C','C0','target','safety']),type,P:a.equivalentP,P0:a.peakP0,rpm:a.meanRPM,a1:1,aISO:1};const l=Bearing.life(v);$('dutyOut').innerHTML='<div class="metric-grid">'+metric('Equivalent dynamic load',a.equivalentP,'kN')+metric('Peak static load',a.peakP0,'kN')+metric('Average speed',a.meanRPM,'rpm')+metric('Cycle duration',a.totalHours,'h')+'</div>'+lifeResults(v,l)+'<p class="note">Life is based on repeated identical duty profiles. Check maximum segment speed against the actual bearing limit separately.</p>';}catch(e){fail('dutyOut',e)}};
fields('screenFields',[['s_d','Bore d (mm)',25],['s_maxD','Maximum OD (mm)',65],['s_maxB','Maximum width (mm)',20],['s_P','Dynamic P (kN)',2],['s_P0','Static P₀ (kN)',2],['s_rpm','Speed (rpm)',1500],['s_target','Target basic life (h)',5000],['s_safety','Minimum static safety',1.5],['s_mode','Speed basis','grease',speedModes],['s_family','Family','',[['','All']]],['s_brand','Brand','',[['','All']]]]);
$('screenForm').onsubmit=e=>{e.preventDefault();try{const v={...obj('s_',['d','maxD','maxB','P','P0','rpm','target','safety']),mode:$('s_mode').value,family:$('s_family').value,brand:$('s_brand').value,allowUnknown:$('allowUnknown').checked};const {matches:found,excluded}=Bearing.screenDetailed(records,v),shown=found.slice(0,150);const exclusionNotice=excluded.length?'<p class="notice">'+excluded.length+' candidate(s) not evaluated: calculation outside supported numerical range. Review the input ratings and operating conditions. Examples: '+E(excluded.slice(0,5).map(a=>a.r.brand+' '+a.r.code).join(', '))+'</p>':'';$('screenOut').innerHTML='<h3>'+found.length+' screening matches'+(found.length>150?' (top 150 displayed)':'')+'</h3>'+exclusionNotice+resultTable(shown,[['Brand',a=>E(a.r.brand)],['Designation',a=>'<button class="pick" data-candidate="'+shown.indexOf(a)+'">'+E(a.r.code)+'</button>'],['Dimensions (mm)',a=>dims(a.r)],['L₁₀h',a=>fmt(a.hours)],['s₀',a=>fmt(a.staticSafety)],['Speed limit',a=>fmt(a.limit)],['Speed check',a=>E(a.speedStatus)+(Bearing.speedWarning(a.r)?'<br><span class="warn">'+E(Bearing.speedWarning(a.r))+'</span>':'')],['Data status',a=>E(a.r.status)]]);$('screenOut').querySelectorAll('[data-candidate]').forEach(b=>b.onclick=()=>useLife(shown[Number(b.dataset.candidate)].r));}catch(e){fail('screenOut',e)}};
fields('freqFields',[['f_rpm','Shaft speed (rpm)',1800],['f_z','Rolling elements per row',8],['f_element','Element diameter (mm)',8],['f_pitch','Pitch diameter (mm)',40],['f_angle','Contact angle (degrees)',0],['f_harmonics','Harmonics (1–10)',3]]);
$('freqForm').onsubmit=e=>{e.preventDefault();try{const v=obj('f_',['rpm','z','element','pitch','angle','harmonics']);const {fundamentals:a,rows}=Bearing.frequencyHarmonics(v);freqRows=rows;
 $('freqOut').innerHTML=resultTable(Object.entries(a),[['Signature',r=>E(r[0])],['Fundamental (Hz)',r=>fmt(r[1])],['Order ×',r=>fmt(r[1]/a.shaft)]])+'<p class="note">2 × BSF is a possible rolling-element defect impact frequency. Frequency agreement alone cannot diagnose a fault.</p>';const {ctx,X,Y}=axes('freqChart','Fundamentals & harmonics','Frequency (Hz)','Marker',Math.min(Number.MAX_VALUE,Math.max(...freqRows.map(r=>r.hz))*1.07),1,()=>'' );const colors=['#153b40','#b98735','#178275','#4177af','#996ba8','#b45648'];freqRows.forEach((r,i)=>{ctx.strokeStyle=colors[Math.floor(i/v.harmonics)%colors.length];ctx.lineWidth=r.harmonic===1?2.5:1.2;ctx.beginPath();ctx.moveTo(X(r.hz),Y(0));ctx.lineTo(X(r.hz),Y(1/r.harmonic));ctx.stroke();});$('exportFreq').disabled=false;
 }catch(e){fail('freqOut',e);freqRows=null;$('exportFreq').disabled=true;clearChart('freqChart')}};
$('exportFreq').onclick=()=>{if(freqRows)download('bearing-frequency-harmonics.csv',simpleCSV(freqRows))};
fields('lubeFields',[['g_visc','Operating viscosity (mm²/s)',20],['g_required','Required viscosity (mm²/s)',15],['g_D','Outside diameter D (mm)',52],['g_B','Width B (mm)',15],['g_rpm','Shaft speed (rpm)',1500]]);
$('lubeForm').onsubmit=e=>{e.preventDefault();try{const a=Bearing.lubrication(obj('g_',['visc','required','D','B','rpm']));$('lubeOut').innerHTML='<div class="metric-grid">'+metric('Viscosity ratio κ',a.kappa)+metric('Side-fed replenishment',a.grease,'g')+metric('OD circumferential speed (geometric)',a.surfaceSpeed,'m/s')+'</div><p class="note">κ compares oil viscosity at operating temperature to required viscosity. OD circumferential speed is a geometric index, not raceway or rolling-element speed. Review manufacturer speed factor and grease compatibility.</p>';}catch(e){fail('lubeOut',e)}};
$('import').onclick=async()=>{try{if(!$('confirmImport').checked)throw Error('Confirm authorized local use.');const file=$('file').files[0];if(!file)throw Error('Choose a CSV file.');if(file.size>20*1024*1024)throw Error('CSV exceeds 20 MB.');const r=Catalog.importCSV(await file.text(),$('importBrand').value.trim());const m=Catalog.merge(built,imports,r.records);imports.push(...m.added);persist();$('importOut').innerHTML='<p class="okay">'+m.added.length+' imported; '+m.skipped+' existing duplicates skipped; '+r.errors.length+' invalid rows omitted.</p>'+r.errors.slice(0,12).map(e=>'<p class="err">Row '+e.row+': '+E(e.message)+'</p>').join('')+(r.errors.length>12?'<p>Only first 12 errors shown.</p>':'');}catch(e){fail('importOut',e)}};
$('clearImports').onclick=()=>{if(imports.length&&confirm('Remove all locally imported records? Export first if needed.')){imports=[];selected=null;lifeRecord=null;$('lifeIdentity').textContent='Manual inputs · verify ratings';invalidate('lifeOut','lifeChart');persist();$('importOut').innerHTML='<p class="okay">Imported records removed.</p>';}};
// Invalidate dependent output when its inputs or underlying catalogue change.
function invalidate(out,chart){$(out).innerHTML='<p class="note">Inputs or catalogue changed. Recalculate to update results.</p>';if(chart)clearChart(chart);}
$('eqForm').addEventListener('input',()=>invalidate('eqOut'));
for(const id of ['l_P','l_P0'])$(id).addEventListener('input',()=>invalidate('eqOut'));
// Avoid stale calculation results when an input changes.
for(const [form,out,chart] of [['lifeForm','lifeOut','lifeChart'],['screenForm','screenOut',null],['freqForm','freqOut','freqChart'],['lubeForm','lubeOut',null]]){
 $(form).addEventListener('input',()=>{ $(out).innerHTML='<p class="note">Inputs changed. Recalculate to update results.</p>';if(chart)clearChart(chart);if(form==='freqForm'){freqRows=null;$('exportFreq').disabled=true;} });
}
for(const id of ['compareForm','dutyForm','dutyRows'])$(id).addEventListener('input',()=>{$(id==='compareForm'?'compareOut':'dutyOut').innerHTML='<p class="note">Inputs changed. Recalculate to update results.</p>';});
updateData();compare();calcLife();
