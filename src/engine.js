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
return {exponent,familyType,isStudTrackRoller,isRacewayCombined,equivalent,life,duty,frequency,frequencyHarmonics,lubrication,screen,screenDetailed,speedLimit,speedWarning};
});
