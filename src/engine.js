/* Bearing Workbench — independent engineering calculation core. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Bearing=api;})(globalThis,function(){
'use strict';
const finite=(x,name,min=0,strict=true)=>{if(typeof x!=='number'||!Number.isFinite(x)||(strict?x<=min:x<min))throw new Error(name+' must be '+(strict?'greater than ':'at least ')+min+'.');return x};
const pos=(x,n)=>finite(x,n), nonneg=(x,n)=>finite(x,n,0,false);
const numeric=(obj,fields)=>fields.forEach(k=>pos(obj[k],k));
const checked=x=>{if(!Number.isFinite(x)||x<=0)throw new RangeError('Result outside supported numerical range.');return x};
function exponent(type){if(type==='ball')return 3;if(type==='roller')return 10/3;throw new Error('Choose ball or roller bearing.')}
function isStudTrackRoller(family){return /^\s*stud-type track roller\s*$/i.test(family);}
function isRacewayCombined(family){return /^Combined needle roller \/ axial (deep groove ball|cylindrical roller)$/i.test(family);}
// Only explicitly reviewed family labels may enter the single-exponent rating model.
const ballFamilies=new Set(['angular contact ball','angular contact spindle ball','angular contact thrust ball','deep groove ball','double row angular contact ball','double row deep groove ball','double-direction thrust ball','filling-slot ball','four-point contact ball','matched angular contact ball pair','self-aligning ball','stainless deep groove ball','thin-section ball','thin-section four-point contact ball','thrust ball']);
const rollerFamilies=new Set(['barrel roller','carb toroidal roller','crossed roller','cylindrical roller','cylindrical roller thrust','double row cylindrical roller','double row full complement cylindrical roller','double row tapered roller','four-row cylindrical roller','four-row tapered roller','full complement cylindrical roller','high-capacity cylindrical roller','long cylindrical roller','low friction cylindrical roller','matched tapered roller pair','multiple row full complement cylindrical roller','needle roller','spherical roller','spherical roller thrust','split cylindrical roller','split spherical roller','tapered roller','tapered roller (metric)','tapered roller thrust','toroidal roller','yoke-type track roller']);
function familyType(f){
 const label=String(f??'').trim().toLowerCase();
 return ballFamilies.has(label)?'ball':rollerFamilies.has(label)?'roller':null;
}
function equivalent({Fr,Fa,X,Y,X0,Y0,radialFloor=false}){const v={Fr,Fa,X,Y,X0,Y0};Object.entries(v).forEach(([k,x])=>nonneg(x,k));const P=X*Fr+Y*Fa,P0=X0*Fr+Y0*Fa;return {P:checked(P),P0:checked(radialFloor?Math.max(Fr,P0):P0)}}
// Keep ordinary arithmetic for normal ranges; recover representable outputs
// when an intermediate product or quotient leaves the normal range.
const normal=x=>Number.isFinite(x)&&x>=2.2250738585072014e-308;
const recover=(direct,logValue)=>checked(normal(direct)?direct:Math.exp(logValue));
function life(v){
 numeric(v,['C','C0','P','P0','rpm','target','safety','a1','aISO']);
 if(v.a1>1)throw Error('a₁ must not exceed 1 for reliability ≥90%.');
 const p=exponent(v.type),logRev=p*(Math.log(v.C)-Math.log(v.P));
 const millionRev=recover((v.C/v.P)**p,logRev);
 const logHours=Math.log(1e6/60)+logRev-Math.log(v.rpm);
 const numerator=1e6*millionRev,denominator=60*v.rpm;
 const hours=recover(normal(numerator)&&normal(denominator)&&normal(millionRev)?numerator/denominator:NaN,logHours);
 const intermediate=hours*v.a1;
 const modified=recover(normal(hours)&&normal(intermediate)?intermediate*v.aISO:NaN,logHours+Math.log(v.a1)+Math.log(v.aISO));
 const staticSafety=checked(v.C0/v.P0),requiredC0=checked(v.P0*v.safety);
 const targetTurns=v.target*60*v.rpm/1e6;
 const requiredC=recover(normal(targetTurns)?v.P*targetTurns**(1/p):NaN,Math.log(v.P)+(Math.log(v.target)+Math.log(v.rpm)+Math.log(60/1e6))/p);
 return {p,millionRev,hours,modified,staticSafety,requiredC,requiredC0,basicPass:hours>=v.target,staticPass:staticSafety>=v.safety};
}
function duty(rows,type){
 if(!Array.isArray(rows)||!rows.length)throw Error('Enter at least one duty segment.');
 const p=exponent(type);let totalHours=0,totalTurns=0,peakP0=0,maxP=0;const moving=[];
 for(const r of rows){
  pos(r.hours,'Segment duration');nonneg(r.rpm,'Segment speed');pos(r.P,'Equivalent dynamic load');pos(r.P0,'Equivalent static load');
  totalHours+=r.hours;peakP0=Math.max(peakP0,r.P0);
  if(r.rpm===0)continue;
  const rev=checked((r.rpm*r.hours)*60);totalTurns+=rev;maxP=Math.max(maxP,r.P);moving.push({rev,P:r.P});
 }
 checked(totalHours);checked(totalTurns);
 const meanRPM=checked((totalTurns/totalHours)/60);
 // Scale the weighted power sum to avoid overflow in P**p. For extremely
 // disparate loads or revolution counts, evaluate the sum in log space.
 let sum=0;for(const r of moving)sum+=(r.rev/totalTurns)*(r.P/maxP)**p;
 let equivalentP;
 if(sum>=1e-250){equivalentP=maxP*Math.min(1,sum)**(1/p);}
 else{
  const terms=moving.map(r=>Math.log(r.rev)-Math.log(totalTurns)+p*(Math.log(r.P)-Math.log(maxP)));
  const top=terms.reduce((a,b)=>Math.max(a,b),-Infinity);
  const logSum=top+Math.log(terms.reduce((a,b)=>a+Math.exp(b-top),0));
  equivalentP=Math.exp(Math.min(Math.log(maxP),Math.log(maxP)+logSum/p));
 }
 return {meanRPM,equivalentP:checked(equivalentP),peakP0,totalTurns,totalHours};
}
function frequency({rpm,z,element,pitch,angle}){numeric({rpm,z,element,pitch},['rpm','z','element','pitch']);if(!Number.isSafeInteger(z)||z<2)throw Error('Element count must be an integer ≥ 2.');if(element>=pitch)throw Error('Element diameter must be smaller than pitch diameter.');nonneg(angle,'Contact angle');if(angle>=90)throw Error('Contact angle must be below 90°.');
 const f=checked(rpm/60),ratio=element/pitch,k=ratio*Math.cos(angle*Math.PI/180),ftf=f*((1-k)/2);
 const bsf=recover((f/2)*(1-k)*(1+k)/ratio,Math.log(f)-Math.log(2)+Math.log1p(-k)+Math.log1p(k)+Math.log(pitch)-Math.log(element));
 const o={shaft:f,FTF:ftf,BPFO:z*ftf,BPFI:z*(f*((1+k)/2)),BSF:bsf,'2×BSF':2*bsf};Object.values(o).forEach(checked);return o;}
function frequencyHarmonics(v){
 if(!Number.isInteger(v.harmonics)||v.harmonics<1||v.harmonics>10)throw Error('Harmonics must be an integer from 1 to 10.');
 const fundamentals=frequency(v),rows=Object.entries(fundamentals).flatMap(([signature,hz])=>Array.from({length:v.harmonics},(_,i)=>({signature,harmonic:i+1,hz:checked(hz*(i+1)),order:checked((hz/fundamentals.shaft)*(i+1))})));
 return {fundamentals,rows};
}
function lubrication({visc,required,D,B,rpm}){numeric({visc,required,D,B,rpm},['visc','required','D','B','rpm']);return {kappa:checked(visc/required),grease:checked(0.005*D*B),surfaceSpeed:checked(Math.PI*D*rpm/60000)};}
// Source-linked, typical PDS properties; not a substitute for OEM approval.
// Each source is retained in the application and documentation.
const circulatingPDS='https://www.mobil.com/en-ba/industrial/pds/eu-xx-mobil-dte-oil-named-series';
const hydraulicPDS='https://www.mobil.com/en-ae/industrial/pds/gl-xx-mobil-dte-20-ultra-series';
const shellMarine='https://www.shell.com/content/dam/shell/assets/en/business-functions/business-customer/marine/documents/products/shell-marine-digital-pocket-book-2025.pdf';
const fuchsRange='https://www.fuchs.com/de/en/products/download-center/download/file/227953-industrial-lubricants-product-range/';
const kluberPDS='https://www.klueber.com/ecoma/files/Kl%C3%BCberoil_GEM_1_N_pt.pdf';
const oilFamily=(brand,family,mode,service,source,pairs)=>pairs.map(([grade,v100,suffix=grade,v40=grade,individualSource=source])=>[
 (brand==='Klüber'?family+'-'+suffix:brand+' '+family+' '+suffix),mode,'ISO VG '+grade,v40,v100,individualSource,false,brand,service
]);
const lubricantReferences=Object.freeze([
 ['Mobil DTE Light','circulating','ISO VG 32',31,5.5,circulatingPDS],
 ['Mobil DTE Medium','circulating','ISO VG 46',44.5,6.9,circulatingPDS],
 ['Mobil DTE Heavy Medium','circulating','ISO VG 68',65.1,8.7,circulatingPDS],
 ['Mobil DTE Heavy','circulating','ISO VG 100',95.1,10.9,circulatingPDS],
 ['Mobil DTE 21 Ultra','hydraulic','ISO VG 10',10.7,2.8,hydraulicPDS],
 ['Mobil DTE 22 Ultra','hydraulic','ISO VG 22',21.4,4.4,hydraulicPDS],
 ['Mobil DTE 24 Ultra','hydraulic','ISO VG 32',33.4,5.8,hydraulicPDS],
 ['Mobil DTE 25 Ultra','hydraulic','ISO VG 46',46.2,7.1,hydraulicPDS],
 ['Mobil DTE 26 Ultra','hydraulic','ISO VG 68',68.6,8.9,hydraulicPDS],
 ['Mobil DTE 27 Ultra','hydraulic','ISO VG 100',100.2,11.9,hydraulicPDS],
 ['SKF LGLT 2','grease','NLGI 2',17,3.8,'https://www.skf.com/ca/en/products/lubrication-management/lubricants/low-temperature-extremely-high-speed',false],
 ['SKF LGHP 2','grease','NLGI 2–3',96,10.5,'https://www.skf.com/mena/products/lubrication-management/lubricants/high-performance-high-temperature',false],
 ['SKF LGMT 2','grease','NLGI 2',110,10,'https://www.skf.com/mena/products/lubrication-management/lubricants/general-purpose-nlgi2',false],
 ['SKF LGMT 3','grease','NLGI 3',125,12,'https://cdn.skfmediahub.skf.com/api/public/0901d19680063467/pdf_preview_medium/12053_EN_LGMT_3_Product_data_sheet_2025_pdf_preview_medium.pdf#page=2',false],
 ['SKF LGEP 2','grease','NLGI 2 · EP',200,16,'https://www.skf.com/my/products/lubrication-management/lubricants/high-load-extreme-pressure',true]
,
 ...oilFamily('Shell','Morlina S2 B','circulating','Circulating oil','https://www.epc.shell.com/DocumentManagement/BlobDocumentDownload?DocId=76579238',[[32,5.5],[46,6.8],[68,8.8],[100,11.2],[150,15],[220,18.3],[320,25],[460,30]]),
 ...oilFamily('FUCHS','RENOLIN DTA','circulating','CL / HL',fuchsRange,[[10,2.6],[22,4.2],[32,5.4],[46,6.8],[68,8.7],[100,11.2]]),
 ...oilFamily('Shell','Turbo T','turbine','Turbine oil',shellMarine,[[32,5.45],[46,6.9],[68,8.95],[100,11.7]]),
 ...oilFamily('TotalEnergies','PRESLIA','turbine','Turbine oil','https://tr.totalenergies.com/kurumsal/endustriyel-cozumler/enerji/buhar-ve-gaz-turbinleri',[[32,5.48],[46,6.94],[68,9.01],[100,11.4]]),
 ...oilFamily('FUCHS','RENOLIN ETERNA','turbine','Turbine oil','',[[32,5.8,32,32,'https://www.fuchs.com/de/en/product/product/149187-RENOLIN-ETERNA-32/'],[46,7.6,46,46,'https://www.fuchs.com/de/en/product/product/149191-renolin-eterna-46/'],[68,9.5,68,68,'https://www.fuchs.com/de/en/product/product/149195-RENOLIN-ETERNA-68/']]),
 ...oilFamily('Castrol','Perfecto T','turbine','Turbine oil','https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/6D7FC71D2EF420A880258AFB003AB666/%24File/wepp-d48n2d.pdf',[[32,5.3],[46,6.7],[68,8.6]]),
 ...oilFamily('Shell','Tellus S3 M','hydraulic','HM / HLP',shellMarine,[[46,6.8]]),
 ...oilFamily('Shell','Tellus S2 VX','hydraulic-hv','HV',shellMarine,[[15,3.7],[22,4.8],[32,6.1],[46,7.9],[68,10.5],[100,14]]),
 ...oilFamily('TotalEnergies','EQUIVIS ZS','hydraulic-hv','HV','https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731ta7yezh9xuypgany/original%2Cdefault',[[15,3.7],[22,5.1],[32,6.5],[46,8.4],[68,11.2],[100,15.6]]),
 ...oilFamily('TotalEnergies','AZOLLA ZS','hydraulic','HM / HLP','https://dxm.content-center.totalenergies.com/api/wedia/dam/variation/xysh7dg731tah8uuurieyyotye/original%2Cdefault',[[10,2.7],[22,4.5],[32,5.7],[46,7.2],[68,9.3],[100,11.9],[150,15.3]]),
 ...oilFamily('FUCHS','RENOLIN B','hydraulic','HM / HLP','https://www.fuchs.com/es/en/product/product/22531-RENOLIN-B-Series/',[[10,2.6,3],[22,4.4,5],[32,5.5,10],[46,6.9,15],[68,8.8,20],[100,11.1,30],[150,14.5,40]]),
 ...oilFamily('Castrol','Hyspin AWS','hydraulic','HM / HLP','https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/7564DF67AB93692080257796002FD0F2/%24File/Hyspin%20AWS.pdf',[[22,4.25],[32,5.4],[46,6.65],[68,8.6]]),
 ...oilFamily('Shell','Omala S2 GX','gear','EP gear oil',shellMarine,[[68,8.7],[100,11.3],[150,14.8],[220,19],[320,24.2],[460,30.6],[680,42.1]]),
 ...oilFamily('FUCHS','RENOLIN CLP','gear','CLP',fuchsRange,[[68,8.7],[100,11.3],[150,14.5],[220,18.9],[320,24],[460,30.4],[680,40]]),
 ...oilFamily('Klüber','Klüberoil GEM 1','gear','CLP',kluberPDS,[[46,7,'46 N'],[68,9,'68 N'],[100,11,'100 N'],[150,15,'150 N'],[220,19,'220 N'],[320,25,'320 N'],[460,30,'460 N'],[680,37,'680 N'],[1000,48,'1000 N']])
].map(([name,mode,grade,v40,v100,source,explicitEP=false,manufacturer=name.split(' ')[0],service=mode==='circulating'?'Circulating / turbine oil':mode==='hydraulic'?'HM / HLP':'Bearing grease'])=>Object.freeze({name,mode,grade,v40,v100,source,explicitEP,manufacturer,service})));
const viscosityGrades=Object.freeze([2,3,5,7,10,15,22,32,46,68,100,150,220,320,460,680,1000,1500,2200,3200]);
function isoVGBand(v40){
 pos(v40,'Viscosity at 40 °C');
 // ISO VG bands are ±10% of nominal grade; do not round to a nearest grade.
 return viscosityGrades.find(g=>v40>=g*.9-1e-12*g&&v40<=g*1.1+1e-12*g)??null;
}
function referenceViscosity({d,D,rpm}){
 numeric({d,D,rpm},['d','D','rpm']);
 if(D<=d)throw Error('Outer diameter must exceed bore.');
 const dm=d/2+D/2;
 // Bounded to the published reference chart's diameter, speed and viscosity ranges.
 if(dm<10||dm>1000||rpm<2||rpm>100000)throw Error('Reference chart range exceeded. Enter a manufacturer reference viscosity instead.');
 const required=checked((rpm<1000?45000*rpm**(-.83):4500*rpm**(-.5))*dm**(-.5));
 if(required<3||required>1000)throw Error('Reference chart range exceeded. Enter a manufacturer reference viscosity instead.');
 return required;
}
function operatingViscosity({v40,v100,temperature,allowExtrapolation=false}){
 numeric({v40,v100},['v40','v100']);
 if(v100<2||v40>10000||v40<=v100)throw Error('Enter decreasing viscosity data: 2 ≤ ν100 < ν40 ≤ 10000 mm²/s.');
 if(!Number.isFinite(temperature)||temperature<(allowExtrapolation===true?20:40)||temperature>(allowExtrapolation===true?120:100))throw Error(allowExtrapolation===true?'Exploratory oil temperature range is 20–120 °C.':'Viscosity interpolation is limited to 40–100 °C.');
 if(temperature===40)return v40;
 if(temperature===100)return v100;
 // Simplified Walther relation, Z ≈ ν+0.7 for ν >= 2 mm²/s.
 // Linear fit in ln(ln(Z)) vs ln(T[K]); extrapolation only when explicitly enabled.
 const y40=Math.log(Math.log(v40+.7)),y100=Math.log(Math.log(v100+.7));
 const f=(Math.log(temperature+273.15)-Math.log(313.15))/(Math.log(373.15)-Math.log(313.15));
 const estimate=checked(Math.exp(Math.exp(y40+f*(y100-y40)))-.7);
 if(estimate<2||estimate>10000)throw new RangeError('Estimated viscosity outside model range.');
 return estimate;
}
function lubricantScreen({d,D,rpm,temperature,mode,referenceOverride=null,custom=null,allowExtrapolation=false}){
 numeric({d,D,rpm},['d','D','rpm']);
 if(D<=d)throw Error('Outer diameter must exceed bore.');
 if(!['circulating','turbine','hydraulic','hydraulic-hv','gear','grease','grease-ep'].includes(mode))throw Error('Choose the OEM lubricant category.');
 const extended=allowExtrapolation===true&&['circulating','turbine','hydraulic','hydraulic-hv'].includes(mode);
 if(!Number.isFinite(temperature)||temperature<(extended?20:40)||temperature>(extended?120:100))throw Error(extended?'Exploratory oil temperature range is 20–120 °C.':'Viscosity interpolation is limited to 40–100 °C.');
 const extrapolated=temperature<40||temperature>100;
 const dm=d/2+D/2,ndm=checked(rpm*dm);
 const required=referenceOverride===null?referenceViscosity({d,D,rpm}):pos(referenceOverride,'Manufacturer reference viscosity');
 const upper=checked(4*required),baseMode=mode==='grease-ep'?'grease':mode;
 let candidates=lubricantReferences.filter(r=>(r.mode===baseMode||(mode==='turbine'&&r.manufacturer==='Mobil'&&r.mode==='circulating'))&&(mode!=='grease-ep'||r.explicitEP));
 if(custom!==null){
  if(custom.confirmed!==true)throw Error('Confirm the custom product category from its datasheet.');
  const {v40,v100}=custom;
  operatingViscosity({v40,v100,temperature:40}); // validate the supplied pair, not an extrapolated value
  const vg=baseMode==='grease'?null:isoVGBand(v40);
  candidates=[...candidates,{name:'Custom datasheet entry',mode:baseMode,grade:baseMode==='grease'?'NLGI not assessed':vg===null?'Outside ISO VG bands':'ISO VG '+vg+' band',v40,v100,source:null,manufacturer:null,service:'Custom datasheet entry',explicitEP:mode==='grease-ep'}];
 }
 const rows=candidates.map(r=>{
  try{
   const viscosity=operatingViscosity({...r,temperature,allowExtrapolation:extended}),kappa=checked(viscosity/required);
   const within=kappa>=1&&kappa<=4;
   return {...r,viscosity,kappa,within,status:extrapolated?(kappa<1?'Estimated below target':kappa>4?'Estimated above target':'Estimated within target'):(kappa<1?'Below viscosity target':kappa>4?'Above viscosity target':'Within viscosity target')};
  }catch(e){if(!(e instanceof RangeError))throw e;return {...r,viscosity:null,kappa:null,within:false,status:'Outside numerical model range'};}
 }).sort((a,b)=>(a.kappa??Infinity)-(b.kappa??Infinity));
 return {dm,ndm,required,upper,extrapolated,referenceBasis:referenceOverride===null?'Estimated reference viscosity':'Manufacturer reference viscosity',rows,matches:extrapolated?[]:rows.filter(r=>r.within),indicativeMatches:extrapolated?rows.filter(r=>r.within):[]};
}
function validateSpeedMode(mode){if(!['grease','oil','general'].includes(mode))throw Error('Choose grease, oil or general speed limit.');}
function speedLimit(r,mode){validateSpeedMode(mode);return mode==='grease'?(r.grease??r.limiting):mode==='oil'?(r.oil??r.limiting):r.limiting;}
function speedWarning(r){return r.grease!=null&&r.oil!=null&&r.grease>r.oil?'Reported grease speed exceeds oil speed; confirm both limits with the manufacturer.':'';}
function screenDetailed(records,v){
 validateSpeedMode(v.mode);
 numeric(v,['d','maxD','maxB','P','P0','rpm','target','safety']);
 if(v.maxD<=v.d)throw Error('Maximum OD must exceed the bore.');
 const matches=[],excluded=[];
 for(const r of records){
  if(!(r.d===v.d&&r.D<=v.maxD&&r.B<=v.maxB&&(!v.family||r.family===v.family)&&(!v.brand||r.brand===v.brand)))continue;
  const type=familyType(r.family);if(!type)continue;
  const limit=speedLimit(r,v.mode),speedStatus=limit==null?'Unknown':v.rpm>limit?'Exceeds':'Within';
  if(speedStatus==='Exceeds'||(speedStatus==='Unknown'&&!v.allowUnknown))continue;
  let calc;
  try{calc=life({...v,C:r.C,C0:r.C0,type,a1:1,aISO:1});}
  catch(e){if(!(e instanceof RangeError))throw e;excluded.push({r,reason:e.message});continue;}
  if(calc.basicPass&&calc.staticPass)matches.push({r,...calc,limit,speedStatus});
 }
 return {matches:matches.sort((a,b)=>b.hours-a.hours),excluded};
}
// Preserve the array API without silently discarding out-of-range candidates.
function screen(records,v){const result=screenDetailed(records,v);if(result.excluded.length)throw new RangeError('Some candidates are outside the supported numerical range; use screenDetailed for partial results.');return result.matches;}
return {exponent,familyType,isStudTrackRoller,isRacewayCombined,equivalent,life,duty,frequency,frequencyHarmonics,lubrication,lubricantReferences,isoVGBand,referenceViscosity,operatingViscosity,lubricantScreen,screen,screenDetailed,speedLimit,speedWarning};
});
