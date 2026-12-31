/* Bearing Workbench — independent engineering calculation core. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Bearing=api;})(globalThis,function(){
'use strict';
const finite=(x,name,min=0,strict=true)=>{if(typeof x!=='number'||!Number.isFinite(x)||(strict?x<=min:x<min))throw new Error(name+' must be '+(strict?'greater than ':'at least ')+min+'.');return x};
const pos=(x,n)=>finite(x,n), nonneg=(x,n)=>finite(x,n,0,false);
const numeric=(obj,fields)=>fields.forEach(k=>pos(obj[k],k));
const checked=x=>{if(!Number.isFinite(x)||x<=0)throw new Error('Result outside supported numerical range.');return x};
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
function life(v){numeric(v,['C','C0','P','P0','rpm','target','safety','a1','aISO']);if(v.a1>1)throw Error('a₁ must not exceed 1 for reliability ≥90%.');const p=exponent(v.type);const millionRev=checked((v.C/v.P)**p),hours=checked(1e6*millionRev/(60*v.rpm)),modified=checked(hours*v.a1*v.aISO),staticSafety=checked(v.C0/v.P0),requiredC=checked(v.P*(v.target*60*v.rpm/1e6)**(1/p)),requiredC0=checked(v.P0*v.safety);return {p,millionRev,hours,modified,staticSafety,requiredC,requiredC0,basicPass:hours>=v.target,staticPass:staticSafety>=v.safety};}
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
function frequency({rpm,z,element,pitch,angle}){numeric({rpm,z,element,pitch},['rpm','z','element','pitch']);if(!Number.isInteger(z)||z<2)throw Error('Element count must be an integer ≥ 2.');if(element>=pitch)throw Error('Element diameter must be smaller than pitch diameter.');nonneg(angle,'Contact angle');if(angle>=90)throw Error('Contact angle must be below 90°.');
 const f=rpm/60,k=element/pitch*Math.cos(angle*Math.PI/180),ftf=f*(1-k)/2,bsf=f*pitch/(2*element)*(1-k*k);const o={shaft:f,FTF:ftf,BPFO:z*ftf,BPFI:z*f*(1+k)/2,BSF:bsf,'2×BSF':2*bsf};Object.values(o).forEach(checked);return o;}
function lubrication({visc,required,D,B,rpm}){numeric({visc,required,D,B,rpm},['visc','required','D','B','rpm']);return {kappa:checked(visc/required),grease:checked(0.005*D*B),surfaceSpeed:checked(Math.PI*D*rpm/60000)};}
function validateSpeedMode(mode){if(!['grease','oil','general'].includes(mode))throw Error('Choose grease, oil or general speed limit.');}
function speedLimit(r,mode){validateSpeedMode(mode);return mode==='grease'?(r.grease??r.limiting):mode==='oil'?(r.oil??r.limiting):r.limiting;}
function screen(records,v){
 validateSpeedMode(v.mode);
 numeric(v,['d','maxD','maxB','P','P0','rpm','target','safety']);
 if(v.maxD<=v.d)throw Error('Maximum OD must exceed the bore.');
 return records.filter(r=>r.d===v.d&&r.D<=v.maxD&&r.B<=v.maxB&&(!v.family||r.family===v.family)&&(!v.brand||r.brand===v.brand)).map(r=>{
  let type=familyType(r.family);if(!type)return null;
  let calc=life({...v,C:r.C,C0:r.C0,type,a1:1,aISO:1});const limit=speedLimit(r,v.mode);return {r,...calc,limit,speedStatus:limit==null?'Unknown':v.rpm>limit?'Exceeds':'Within'};}).filter(Boolean).filter(a=>a.basicPass&&a.staticPass&&a.speedStatus!=='Exceeds'&&(v.allowUnknown||a.speedStatus!=='Unknown')).sort((a,b)=>b.hours-a.hours);
}
return {exponent,familyType,isStudTrackRoller,isRacewayCombined,equivalent,life,duty,frequency,lubrication,screen,speedLimit};
});
