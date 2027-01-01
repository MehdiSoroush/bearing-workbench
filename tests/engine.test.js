const test=require('node:test');
const assert=require('node:assert/strict');
const B=require('../src/engine'),C=require('../src/catalog'),fs=require('fs');
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8*Math.max(1,Math.abs(expected)), actual+' != '+expected);
const base={C:30,C0:20,P:5,P0:4,rpm:1500,type:'ball',a1:1,aISO:1,target:10000,safety:1.5};
test('basic rating life example',()=>{let x=B.life(base);near(x.millionRev,216);near(x.hours,2400);near(x.staticSafety,5);near(x.requiredC,5*900**(1/3));near(x.requiredC0,6);assert.equal(x.basicPass,false);assert.equal(x.staticPass,true)});
test('roller exponent and modified life',()=>{let x=B.life({...base,type:'roller',a1:.64,aISO:2});near(x.millionRev,6**(10/3));near(x.modified,x.hours*1.28)});
test('invalid inputs rejected',()=>{for(const k of ['C','C0','P','P0','rpm','target','safety','a1','aISO']){assert.throws(()=>B.life({...base,[k]:0}));assert.throws(()=>B.life({...base,[k]:NaN}));}assert.throws(()=>B.life({...base,a1:1.1}));assert.throws(()=>B.life({...base,type:'other'}))});
test('equivalent load and radial floor',()=>{near(B.equivalent({Fr:5,Fa:2,X:.6,Y:1.5,X0:.5,Y0:.4,radialFloor:true}).P,6);near(B.equivalent({Fr:5,Fa:2,X:.6,Y:1.5,X0:.5,Y0:.4,radialFloor:true}).P0,5)});
test('variable duty weighted by revolutions',()=>{const a=B.duty([{hours:8,rpm:1500,P:5,P0:4},{hours:2,rpm:2400,P:7,P0:6}],'ball');near(a.meanRPM,1680);near(a.equivalentP,((12000*125+4800*343)/16800)**(1/3));near(a.peakP0,6)});
test('constant duty reproduces constant case',()=>{const d=B.duty([{hours:1,rpm:1500,P:5,P0:4},{hours:7,rpm:1500,P:5,P0:4}],'ball');near(d.meanRPM,1500);near(d.equivalentP,5);near(B.life({...base,rpm:d.meanRPM,P:d.equivalentP}).hours,2400)});
test('stopped interval affects elapsed duty and static peak only',()=>{const d=B.duty([{hours:1,rpm:1500,P:5,P0:4},{hours:1,rpm:0,P:10,P0:10}],'ball');near(d.meanRPM,750);near(d.equivalentP,5);near(d.peakP0,10);assert.throws(()=>B.duty([{hours:1,rpm:0,P:5,P0:4}],'ball'))});
test('frequency identities and geometry checks',()=>{const x=B.frequency({rpm:1800,z:8,element:8,pitch:40,angle:0});near(x.shaft,30);near(x.FTF,12);near(x.BPFO,96);near(x.BPFI,144);near(x.BSF,72);near(x['2×BSF'],144);near(x.BPFO+x.BPFI,240);assert.throws(()=>B.frequency({rpm:1800,z:8,element:40,pitch:40,angle:0}))});
test('lubrication',()=>{const x=B.lubrication({visc:20,required:15,D:52,B:15,rpm:1500});near(x.kappa,20/15);near(x.grease,3.9);near(x.surfaceSpeed,Math.PI*52*1500/60000)});
const raw=fs.readFileSync(require('path').join(__dirname,'../data/seed.csv'),'utf8'),seed=C.importCSV(raw,'');
test('seed records schema and manufacturer presence',()=>{assert.equal(seed.errors.length,0);assert.equal(seed.records.length,29);assert.equal(new Set(seed.records.map(r=>r.brand)).size,8);assert.equal(seed.records.filter(r=>r.code==='6205').length,5);assert.ok(seed.records.every(r=>r.url.startsWith('https://')))});
test('selection respects geometry, static, fatigue and applicable speed',()=>{const p={d:25,maxD:65,maxB:20,P:2,P0:2,rpm:1500,target:5000,safety:1.5,mode:'grease'};let x=B.screen(seed.records,p);assert.ok(x.length>0);assert.ok(x.every(i=>i.r.d===25&&i.hours>=5000&&i.staticSafety>=1.5&&i.speedStatus==='Within'));x=B.screen(seed.records,{...p,rpm:100000,target:1});assert.equal(x.length,0)});
test('unknown limits never silently pass by default',()=>{const r={brand:'Test',code:'x',family:'Deep groove ball',d:25,D:52,B:15,C:100,C0:50};let v={d:25,maxD:60,maxB:20,P:2,P0:2,rpm:1500,target:5,safety:1.5,mode:'grease'};assert.equal(B.screen([r],v).length,0);assert.equal(B.screen([r],{...v,allowUnknown:true})[0].speedStatus,'Unknown')});
test('CSV quoting, provenance and rejecting unsafe URL',()=>{assert.deepEqual(C.parseCSV('a,b\r\n"hello, there","a""b"\r\n'),[{a:'hello, there',b:'a"b'}]);assert.throws(()=>C.parseCSV('a,b\n"open,b'));assert.throws(()=>C.validate({...seed.records[0],url:'javascript:alert(1)'}));assert.throws(()=>C.validate({...seed.records[0],D:10}));assert.match(C.csv([{...seed.records[0],code:'=1+1'}]),/"'=1\+1"/)});
test('legacy catalog format import and duplicate handling',()=>{const s='code,family,d,D,B,C,C0,Pu,reference,limiting,mass,page,source,pdf_page\nAB,Deep groove ball,25,52,15,12,8,,10000,15000,0.12,12,Example,13\n';let r=C.importCSV(s,'SKF');assert.equal(r.errors.length,0);assert.equal(r.records[0].brand,'SKF');assert.equal(r.records[0].reference,10000);assert.equal(r.records[0].Pu,null);assert.equal(C.merge(seed.records,[],r.records).added.length,1);assert.equal(C.merge(seed.records,r.records,r.records).skipped,1);assert.equal(C.importCSV(s,'').errors.length,1)});
test('CSV round trip source fields and numeric units',()=>{let r=C.importCSV(C.csv(seed.records),'');assert.equal(r.errors.length,0);for(let i=0;i<r.records.length;i++){assert.equal(r.records[i].code,seed.records[i].code);assert.equal(r.records[i].C,seed.records[i].C);assert.equal(r.records[i].url,seed.records[i].url)}});

const root=require('path').join(__dirname,'..');
const skfRaw=fs.readFileSync(require('path').join(root,'data/skf_17000_1.csv'),'utf8');
test('SKF catalog extraction matches its documented SHA-256',()=>{
 const bytes=fs.readFileSync(require('path').join(root,'data/skf_17000_1.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(bytes).digest('hex'),'02cf19811338630fe032e7886ea29e81e84a83b10df02a13821cbac323809d19');
});
test('bundled SKF source dataset has exact row count, unique identities and valid values',()=>{
 const parsed=C.importCSV(skfRaw,'SKF');assert.equal(parsed.errors.length,0);assert.equal(parsed.records.length,3911);
 assert.equal(new Set(parsed.records.map(C.key)).size,3911);assert.equal(new Set(parsed.records.map(r=>r.family)).size,13);
 assert.ok(parsed.records.every(r=>r.source==='SKF Rolling bearings 17000/1 EN'&&r.page&&r.pdf_page));
});
test('catalog build preserves source numerical fields except documented corrections and alternate editions',()=>{
 const cp=require('node:child_process');cp.execFileSync(process.env.PYTHON||'python',['build.py'],{cwd:root});
 const allRaw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'),'utf8');
 const combined=C.importCSV(allRaw,'');assert.equal(combined.errors.length,0);assert.equal(combined.records.length,45943);
 const map=new Map(combined.records.map(r=>[C.key(r),r]));assert.equal(map.size,45943);
 const base=C.importCSV(skfRaw,'SKF').records;
 for(const r of base){const x=map.get(C.key(r));assert.ok(x);for(const field of ['code','family','d','D','B','C','C0','Pu','reference','limiting','mass','page','pdf_page','source'])assert.equal(x[field],field==='d'&&['NJ 410','NU 410'].includes(r.code)?50:field==='mass'&&r.code==='C 5915-2CS5V/GEM9'?null:field==='mass'&&r.code==='22205 E'?0.174:field==='mass'&&r.code==='22205 EK'?0.171:r[field],r.code+' '+field);}
 const rows=C.parseCSV(allRaw);assert.equal(rows.filter(r=>r.status==='Catalog-derived').length,45918);assert.equal(rows.filter(r=>r.status==='Source-linked').length,25);
 assert.equal(new Set(rows.map(r=>r.family)).size,49);
 const counts={};
 for(const r of rows)counts[r.brand]=(counts[r.brand]||0)+1;
 assert.deepEqual(counts,{'JTEKT / Koyo':4135,NACHI:4026,SKF:3911,NTN:3627,FAG:3062,NSK:2492,Timken:2234,INA:854,URB:3615,RKB:4829,IKO:639,THK:195,ZKL:3352,NKE:3208,KRW:1880,LYC:3884});
 const byIdentity=new Map(rows.map(r=>[C.key(r),r]));
 for(const file of ['hr1','ntn','nsk','koyo_ball','koyo_roller','nachi','timken','rkb_ball','rkb_roller','rkb_heavy','iko','thk','zkl_ball','zkl_roller','nke_ball','nke_roller','krw','krw_cylindrical','lyc_ball','lyc_self_aligning','lyc_angular','lyc_tapered','lyc_multirow_tapered','lyc_cylindrical','lyc_flanged_double_row','lyc_four_row_cylindrical','lyc_needle','lyc_four_point','lyc_spherical','lyc_thrust_ball','lyc_thrust_ball_variants','lyc_thrust_cylindrical','lyc_thrust_tapered','lyc_thrust_spherical','lyc_track_roller','lyc_stud_track_roller','lyc_spherical_plain','lyc_thin_section','lyc_metric_double_row_tapered','lyc_inch_double_row_tapered','lyc_nnf','lyc_long_cylindrical','lyc_large_bore_angular','lyc_self_aligning_archived','lyc_one_way','lyc_self_aligning_online','ina_yoke_track_rollers','ina_stud_track_rollers','ina_axial_cylindrical_rollers','ina_combined_needle_rollers','ina_full_complement_yoke_rollers','urb_deep_groove','urb_self_aligning','urb_angular','urb_angular_pairs','urb_cylindrical','urb_cylindrical_166_171','urb_cylindrical_172_177','urb_cylindrical_178_183','urb_cylindrical_184_189','urb_cylindrical_190_195','urb_cylindrical_196_201','urb_cylindrical_202_207','urb_full_complement_208_213','urb_full_complement_214_219','urb_full_complement_220_225','urb_full_complement_226_231','urb_full_complement_232_237','urb_full_complement_238_243','urb_full_complement_244_249','urb_cylindrical_250_255','urb_cylindrical_256_261','urb_cylindrical_262_263','urb_tapered_290_293','urb_tapered_294_297','urb_tapered_298_299','urb_tapered_302_305','urb_tapered_306_309','urb_tapered_310_311','urb_spherical_320_323','urb_spherical_324_327','urb_spherical_328_331','urb_spherical_332_335','urb_spherical_336_339','urb_spherical_340_343','urb_spherical_344_347','urb_spherical_348_351','urb_spherical_352_355','urb_spherical_356_359','urb_spherical_360_363','urb_spherical_364_367','urb_spherical_368_371','urb_spherical_372_375','urb_spherical_376_379','urb_spherical_380_383','urb_spherical_384_391','urb_spherical_392_397','urb_thrust_ball_450_453','urb_thrust_ball_454_465','urb_thrust_466_495','urb_double_row_272_279','urb_thrust_audit_447_464_469']){
  const original=C.parseCSV(fs.readFileSync(require('path').join(root,'data',file+'.csv'),'utf8'));
  for(const row of original)assert.deepEqual(byIdentity.get(C.key(row)),row,C.key(row));
 }
 for(const r of seed.records.filter(r=>r.brand!=='SKF'))assert.deepEqual(map.get(C.key(r)),r);
 const html=fs.readFileSync(require('path').join(root,'dist/BearingWorkbench.html'),'utf8');
 const vm=require('node:vm');const seedScript=html.match(/<script>(const SEED = .*?;\nconst ALTERNATE = .*?;)<\/script>/s);
 assert.ok(seedScript);const result=vm.runInNewContext(seedScript[1]+'\n;({seed:SEED,alt:ALTERNATE})');assert.equal(result.seed.length,45943);assert.equal(result.alt.length,4);
 assert.equal(result.alt.find(r=>r.code==='6205').mass,'0.125');assert.equal(map.get(C.key({brand:'SKF',code:'6205'})).mass,0.13);
 });
test('SKF corrections retain identities, source and explanatory notes',()=>{
 const full=C.importCSV(fs.readFileSync(require('path').join(root,'dist/catalog.csv'),'utf8'),'').records;
 for(const code of ['NJ 410','NU 410']){const r=full.find(x=>x.brand==='SKF'&&x.code===code);assert.deepEqual([r.d,r.D,r.B],[50,130,31]);assert.match(r.note,/Bore corrected/);}
 const r=full.find(x=>x.brand==='SKF'&&x.code==='C 5915-2CS5V/GEM9');assert.equal(r.mass,null);assert.match(r.note,/Published mass 3.9 kg withheld/);
});
test('SKF 22205 E and EK mass updates are exact and edition-specific',()=>{
 const full=C.importCSV(fs.readFileSync(require('path').join(root,'dist/catalog.csv'),'utf8'),'').records;
 for(const [code,mass] of [['22205 E',0.174],['22205 EK',0.171]]){
  const r=full.find(x=>x.brand==='SKF'&&x.code===code);
  assert.deepEqual([r.d,r.D,r.B,r.mass],[25,52,18,mass]);assert.match(r.note,/other fields retain the 2018 edition/);
 }
});
test('combined catalog CSV round trip and family-safe screening',()=>{
 const full=C.importCSV(fs.readFileSync(require('path').join(root,'dist/catalog.csv'),'utf8'),'').records;
 assert.equal(C.importCSV(C.csv(full),'').errors.length,0);
 const result=B.screen(full,{d:40,maxD:100,maxB:25,P:2,P0:2,rpm:1500,target:5000,safety:1.5,mode:'grease'});
 assert.ok(result.length>20);assert.ok(result.every(x=>x.speedStatus==='Within'&&x.r.d===40&&x.r.D<=100&&x.r.B<=25));
});

const ntn = C.importCSV(fs.readFileSync(require('path').join(root,'data/ntn.csv'),'utf8'),'');
test('NTN section counts, provenance and unique designations',()=>{
 assert.deepEqual(ntn.errors,[]);
 const counts = {};
 for(const r of ntn.records){
  assert.equal(r.brand,'NTN');
  const section = r.source.slice(-2);
  assert.equal(r.url,'https://www.ntnglobal.com/en/products/catalog/pdf/2203E_b'+section+'.pdf#page='+r.pdf_page);
  counts[section]=(counts[section]||0)+1;
  if(section==='06') assert.deepEqual([r.grease,r.oil],[null,null]);
  else assert.ok(r.grease>0);
  if(r.oil) assert.ok(r.oil>=r.grease);
 }
 assert.deepEqual(counts,{'02':711,'04':192,'05':157,'06':1146,'07':882,'08':534});
 assert.equal(C.merge(seed.records,[],ntn.records).skipped,0);
});
test('NTN source examples preserve ratings, mounting widths and seal speeds',()=>{
 const map=new Map(ntn.records.map(r=>[r.code,r]));
 for(const [code,d,D,B,c,c0,g] of [
  ['6205LLU',25,52,15,15.5,7.85,8900],['6205ZZ',25,52,15,15.5,7.85,13000],
  ['7000',10,26,8,5.1,2.07,29000],['1200S',10,30,9,5.55,1.19,22000],
  ['NJ205EA',25,52,15,34.5,27.7,null],['4T-A4050/A4138',12.7,34.988,10.998,13.7,11.6,12000],
  ['22205EAKW33',25,52,18,57.3,46.1,10400]]){
   const r=map.get(code);
   assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease],[d,D,B,c,c0,g]);
 }
});

const nsk = C.importCSV(fs.readFileSync(require('path').join(root,'data/nsk.csv'),'utf8'),'');
const nskByCode = new Map(nsk.records.map(r=>[r.code,r]));
test('NSK catalog coverage and source integrity',()=>{
 assert.deepEqual(nsk.errors,[]);
 assert.equal(nskByCode.size,2488);
 const counts={};
 for(const r of nsk.records){
  assert.equal(r.brand,'NSK');
  counts[r.family]=(counts[r.family]||0)+1;
  assert.ok(r.url.endsWith(r.family==='Cylindrical roller'?'e1237d.pdf':'e1103c_partc.pdf'));
  if(r.oil && r.grease) assert.ok(r.oil>=r.grease);
 }
 assert.deepEqual(counts,{'Deep groove ball':820,'Angular contact ball':114,
  'Double row angular contact ball':62,'Four-point contact ball':51,'Self-aligning ball':156,
  'Spherical roller':494,'Tapered roller':292,'Tapered roller (metric)':292,'Cylindrical roller':207});
 assert.equal(C.merge(seed.records,[],nsk.records).skipped,0);
});
test('NSK source examples cover load conversion, seal variants and mounting widths',()=>{
 for(const [code,d,D,B,C,C0,g] of [
  ['6205ZZ',25,52,15,15.4,7.85,15000],['6205DDU',25,52,15,15.4,7.85,null],
  ['694ZZ',4,11,4,1.05,0.345,48000],['682ZZ',2,5,2.3,0.186,0.05,85000],
  ['7000A',10,26,8,5.9,2.6,24000],['5201BZZ',12,32,15.9,9.35,5.3,15000],
  ['QJ211',55,100,21,78,122,5300],['1200',10,30,9,6.15,1.19,22000],
  ['HR30205J',25,52,16.25,39.5,35,7100],['A4050/A4138',12.7,34.988,10.998,14.4,10.9,12000],
  ['22205CKE4',25,52,18,37.5,37,7100],['NU205EM',25,52,15,29.3,27.7,13000]]){
   const r=nskByCode.get(code);
   assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease],[d,D,B,C,C0,g],code);
 }
});
test('NSK EM configurations share the tabulated dimensions and ratings',()=>{
 const groups=nsk.records.filter(r=>/^NU\d+EM$/.test(r.code));
 assert.equal(groups.length,69);
 for(const r of groups){
  for(const prefix of ['NJ','NUP']){
   const other=nskByCode.get(prefix+r.code.slice(2));
   for(const k of ['d','D','B','C','C0','grease','oil']) assert.equal(other[k],r[k]);
  }
 }
});

const hr1Raw=fs.readFileSync(require('path').join(root,'data/hr1.csv'),'utf8');
const hr1=C.importCSV(hr1Raw,'');
const hr1ByCode=new Map(hr1.records.map(r=>[r.code,r]));
test('Schaeffler HR 1 coverage, edition, printed pages and source volumes',()=>{
 assert.deepEqual(hr1.errors,[]);
 const counts={};
 for(const r of C.parseCSV(hr1Raw)){
  assert.equal(r.source,'Schaeffler HR 1 (2006)');
  assert.equal(r.status,'Catalog-derived');
  assert.match(r.page,/^\d+$/);
  const page=Number(r.page);
  if(page>=196&&page<=494)assert.ok(r.url.endsWith('/INA%20Roller%20Bearings.pdf'));
  else{
   assert.ok(page>=502&&page<=688);
   assert.ok(r.url.endsWith('/obsshij-katalog-ina-chast-2.pdf'));
  }
  counts[r.brand]=(counts[r.brand]||0)+1;
 }
 assert.deepEqual(counts,{FAG:3059,INA:541});
 assert.equal(new Set(hr1.records.map(r=>r.family)).size,17);
 assert.equal(C.merge(seed.records,[],hr1.records).skipped,0);
});
test('HR 1 ball, roller and needle examples retain mounting widths and load ratings',()=>{
 for(const [code,d,D,B,C,C0,page] of [
  ['6205',25,52,15,14,7.8,202],['6205-2RSR',25,52,15,14,7.8,202],
  ['B71900-C-T-P4S',10,22,6,3,1.53,280],['NU205-E-TVP2',25,52,15,34.5,27.5,366],
  ['30205-A',25,52,16.25,32,34.5,476],['22205-E1',25,52,18,48,42.5,522],
  ['NKI5/16-TV',5,15,16,5.8,5.8,642],['NA4905',25,42,17,26.5,31.5,644],
  ['NA4905-2RSR',25,42,18,21.8,24.2,655],['NKIA5901',12,24,16,10.6,10.9,688]]){
   const r=hr1ByCode.get(code);
   assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,Number(r.page)],[d,D,B,C,C0,page],code);
 }
});
test('HR 1 reference speeds, limiting speeds and lubricant-specific speeds remain distinct',()=>{
 for(const [code,reference,limiting,grease,oil,mass] of [
  ['6205',14400,17000,null,null,0.129],['6205-2RSR',null,9000,null,null,0.133],
  ['B71900-C-T-P4S',null,null,70000,110000,0.009],
  ['NA4905',7900,14600,null,null,0.088],['NA4905-2RSR',null,null,6500,null,0.0895]]){
   const r=hr1ByCode.get(code);
   assert.deepEqual([r.reference,r.limiting,r.grease,r.oil,r.mass],[reference,limiting,grease,oil,mass]);
 }
 assert.equal(B.speedLimit(hr1ByCode.get('NA4905-2RSR'),'oil'),null);
});
test('Combined bearings require separate radial roller and axial ball life calculations',()=>{
 const combined=hr1.records.filter(r=>/^NKI[AB]/.test(r.code));
 assert.equal(combined.length,30);
 for(const r of combined){
  assert.match(r.note,/Axial C = [\d.]+ kN, axial C0 = [\d.]+ kN/);
  assert.match(r.note,r.code.startsWith('NKIA')?/^Single direction/:/^Double direction/);
  assert.match(r.note,/Axial fatigue load limit = [\d.]+ kN/);
  assert.equal(B.familyType(r.family),null);
  const v={d:r.d,maxD:r.D,maxB:r.B,P:1,P0:1,rpm:100,target:1,safety:1,mode:'grease',allowUnknown:true};
  assert.equal(B.screen([r],v).length,0);
  assert.equal(B.screen([{...r,family:'Needle roller'}],v).length,1);
 }
 assert.equal(B.familyType('Unspecified'),null);
 assert.equal(B.familyType('Angular contact spindle ball'),'ball');
 assert.equal(B.familyType('Needle roller'),'roller');
});

test('HR 1 mass exclusions remain explicit and plausible values survive normalization',()=>{
 const omitted=hr1.records.filter(r=>r.mass===null);
 assert.equal(omitted.length,18);
 assert.ok(omitted.every(r=>r.note.includes('Mass omitted pending verification.')));
 assert.equal(hr1ByCode.get('T7FC085').mass,null);
 for(const r of hr1.records.filter(r=>r.mass!==null)){
  const envelopeKg=Math.PI/4*(r.D**2-r.d**2)*r.B*7.85e-6;
  assert.ok(r.mass<=envelopeKg,r.code);
 }
});

const expansionFiles=[
 ['koyo_ball','JTEKT / Koyo',2199],
 ['koyo_roller','JTEKT / Koyo',1930],
 ['nachi','NACHI',4024],
 ['timken','Timken',2230]
];
const batches=expansionFiles.map(([file,brand,count])=>{
 const text=fs.readFileSync(require('path').join(root,'data',file+'.csv'),'utf8');
 return {file,brand,count,rows:C.parseCSV(text)};
});
const expansion=batches.flatMap(b=>b.rows.map(r=>C.validate(r,'',r.status)));
const byPart=new Map(expansion.map(r=>[C.key(r),r]));
function part(brand,code){
 const r=byPart.get(C.key({brand,code}));
 assert.ok(r,brand+' '+code);
 return r;
}
test('Koyo, NACHI and Timken catalog identities, page references and source status',()=>{
 assert.equal(byPart.size,10383);
 assert.equal(C.merge(seed.records,[],expansion).skipped,0);
 for(const {file,brand,count,rows} of batches){
  assert.equal(rows.length,count,file);
  for(const r of rows){
   assert.equal(r.brand,brand);
   assert.equal(r.status,'Catalog-derived');
   assert.ok(r.source && r.url.startsWith('https://'));
   if(file.startsWith('koyo')){
    assert.equal(r.family.includes('ball'),file==='koyo_ball');
    assert.match(r.page,/^B \d+–\d+$/);
    assert.ok(r.url.endsWith('/catbs004en_b.pdf'));
   }else if(file==='nachi'){
    assert.match(r.page,/^\d+–\d+$/);
    assert.equal(r.source,'NACHI B2100E-4');
   }else assert.match(r.page,/^\d+$/);
  }
 }
});
test('Timken ring pairs retain assembly width T and the one-million-revolution rating',()=>{
 const ts=expansion.filter(r=>r.brand==='Timken' && r.family==='Tapered roller');
 assert.equal(ts.length,999);
 for(const r of ts){
  assert.match(r.code,/^[A-Z0-9-]+\/[A-Z0-9-]+$/);
  assert.match(r.note,/C1/);
  assert.equal(B.speedLimit(r,'oil'),null);
 }
 const r=part('Timken','09067/09195');
 assert.deepEqual([r.d,r.D,r.B,r.C,r.C0],[19.05,49.225,18.034,42.8,40.5]);
 const wider=part('Timken','09078/09195');
 assert.deepEqual([wider.d,wider.D,wider.B,wider.C,wider.C0],[19.05,49.225,19.845,42.8,40.5]);
 const other=part('Timken','A2037/A2126');
 assert.deepEqual([other.d,other.D,other.B,other.C,other.C0],[9.525,31.991,10.008,10.8,9.23]);
});
test('Timken C0 and C1 columns are mapped by rating type and thermal speeds remain separate',()=>{
 for(const [code,c,c0] of [['NU219EMA',248,271],['NU2319EMA',525,593],['NNU4930MAW33',374,668],['NCF2922V',146,223]]){
  const r=part('Timken',code);
  assert.deepEqual([r.C,r.C0,r.limiting,r.grease,r.oil],[c,c0,null,null,null],code);
 }
 const r=part('Timken','22205');
 assert.deepEqual([r.C,r.C0,r.limiting,r.grease,r.oil],[50.6,43.1,17220,null,null]);
});
test('Shield, non-contact and contact seal speeds use the specified manufacturer column',()=>{
 for(const [brand,code,grease,oil] of [
  ['JTEKT / Koyo','6205 ZZ',13000,null],['JTEKT / Koyo','6205 2RD',12000,null],
  ['JTEKT / Koyo','6205 2RS',8400,null],['NACHI','6205',13000,16000],
  ['NACHI','6205-2NSE',9000,null],['Timken','6205-ZZ',null,null]
 ]){
  const r=part(brand,code);
  assert.deepEqual([r.grease,r.oil],[grease,oil],code);
 }
 const v={d:25,maxD:52,maxB:15,P:1,P0:1,rpm:10000,target:1,safety:1,mode:'grease'};
 const candidates=['6205 ZZ','6205 2RS'].map(s=>part('JTEKT / Koyo',s));
 assert.deepEqual(B.screen(candidates,v).map(x=>x.r.code),['6205 ZZ']);
 assert.equal(B.screen(candidates,{...v,mode:'oil'}).length,0);
});
test('NACHI and Koyo variants preserve manufacturer-specific ratings and mounting dimensions',()=>{
 for(const [brand,code,d,D,width,c,c0] of [
  ['NACHI','NU205',25,52,15,17.7,15.7],['NACHI','NU205EG',25,52,15,29.3,27.7],
  ['NACHI','H-E30205J',25,52,16.25,31.5,33.7],['NACHI','H-11590/H-11520',15.875,42.863,14.288,17.8,17.7],
  ['NACHI','22205EX',25,52,18,63,48],['JTEKT / Koyo','22205RZ',25,52,18,56.8,48.1],
  ['JTEKT / Koyo','NU205R',25,52,15,36.7,27.7],['JTEKT / Koyo','30205JR',25,52,16.25,39.3,33.7]
 ]){
  const r=part(brand,code);
  assert.deepEqual([r.d,r.D,r.B,r.C,r.C0],[d,D,width,c,c0],code);
 }
});
test('Matched DB, DF and DT records use complete pair dimensions and ratings',()=>{
 const pairs=expansion.filter(r=>r.family==='Matched angular contact ball pair');
 assert.equal(pairs.length,1215);
 for(const r of pairs){
  assert.match(r.code,/D[BFT]$/);
  const single=part(r.brand,r.code.slice(0,-2));
  assert.equal(single.family,'Angular contact ball');
  assert.deepEqual([r.d,r.D,r.B],[single.d,single.D,2*single.B],r.code);
  assert.ok(r.C>single.C && r.C0>single.C0);
 }
 for(const [brand,c,c0] of [['JTEKT / Koyo',31.2,19],['NACHI',26.3,20.5]]){
  const r=part(brand,'7205DB');
  assert.deepEqual([r.B,r.C,r.C0],[30,c,c0]);
 }
});
test('Catalog expansion respects speed classifications and the solid annulus mass check',()=>{
 for(const r of expansion){
  if(r.mass!==null)assert.ok(r.mass<=Math.PI/4*(r.D**2-r.d**2)*r.B*7.85e-6,r.code);
  if(r.grease && r.oil)assert.ok(r.grease<=r.oil,r.code);
  if(r.family==='Cylindrical roller')assert.deepEqual([r.limiting,r.grease,r.oil],[null,null,null]);
 }
 assert.equal(expansion.filter(r=>r.limiting || r.grease || r.oil).length,5660);
});

const radialFiles = [
 ['rkb_ball','RKB',1054], ['rkb_roller','RKB',2256], ['rkb_heavy','RKB',1519],
 ['iko','IKO',639], ['thk','THK',195]
];
const radial = radialFiles.map(([file,brand,count])=>{
 const raw = fs.readFileSync(require('path').join(root,'data',file+'.csv'),'utf8');
 return {brand,count,records:C.parseCSV(raw).map(row=>C.validate(row,'',row.status))};
});
const radialRows = radial.flatMap(batch=>batch.records);
function radialPart(brand,code){
 const row=radialRows.find(r=>r.brand===brand && r.code===code);
 assert.ok(row,brand+' '+code);
 return row;
}
test('RKB, IKO and THK source coverage and physical bounds',()=>{
 const hosts={RKB:'www.rkbbearings.com',IKO:'ikont.com',THK:'tech.thk.com'};
 assert.equal(new Set(radialRows.map(r=>C.key(r).replaceAll(' ',''))).size,5663);
 for(const {brand,count,records} of radial){
  assert.equal(records.length,count);
  for(const r of records){
   assert.equal(r.brand,brand);
   assert.equal(r.status,'Catalog-derived');
   assert.equal(new URL(r.url).hostname,hosts[brand]);
   assert.match(r.page,/^(?:[DJ]?\d+–[DJ]?\d+|A18-\d+)$/);
   assert.ok(!r.Pu || r.Pu<r.C0,r.code);
   assert.ok(!r.mass || r.mass<=Math.PI/4*(r.D**2-r.d**2)*r.B*7.85e-6,r.code);
  }
 }
 assert.equal(radialRows.filter(r=>r.limiting || r.grease || r.oil).length,3245);
});
test('RKB closure limits and reference speeds remain distinct',()=>{
 const r=radialPart('RKB','6205');
 assert.deepEqual([r.C,r.C0,r.reference,r.limiting],[14.8,7.8,28000,18000]);
 for(const code of ['6205 2RS','6205 ZZ','NNU 4920']){
  assert.equal(B.speedLimit(radialPart('RKB',code),'oil'),null);
 }
 assert.equal(radialPart('RKB','NNU 4920').reference,6700);
 assert.equal(radialPart('RKB','3200 ZZ').limiting,24000);
 assert.equal(radialPart('RKB','3200 2RS').limiting,17000);
});
test('RKB alternative designs and tapered assembly dimensions',()=>{
 for(const code of ['N 205','NJ 205','NUP 205']){
  const r=radialPart('RKB',code);
  assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.limiting,r.mass],[25,52,15,32.6,27.7,null,null]);
 }
 assert.equal(radialPart('RKB','NU 205').limiting,16800);
 const r=radialPart('RKB','TQO 330880');
 assert.deepEqual([r.d,r.D,r.B,r.C,r.C0],[127,182.562,158.75,779,1743]);
});
test('IKO needle bearings use inner ring bore, full width and lubricant-specific speeds',()=>{
 const needles=radialRows.filter(r=>r.brand==='IKO' && r.family==='Needle roller');
 assert.equal(needles.length,389);
 for(const r of needles){
  assert.match(r.note,/inner ring L/);
  assert.equal(Boolean(r.grease),r.code.endsWith('U'));
  assert.equal(Boolean(r.oil),!r.code.endsWith('U'));
 }
 for(const [code,...expected] of [
  ['NA 4905',25,42,17,23.7,30.7,null,13000],
  ['NA 4905UU',25,42,18,20.3,25.1,6500,null],
  ['TRI 254425',25,44,25.5,37.9,52.1,null,13000],
  ['BRI 61812',9.525,28.575,19.3,18.9,19.7,null,25000]
 ]){
  const r=radialPart('IKO',code);
  assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil],expected);
 }
});
test('IKO crossed roller construction determines the rating column',()=>{
 for(const [code,c,c0] of [
  ['CRBC 5013',10.7,12.6],['CRB 5013',14.2,18.4],
  ['CRBS 508',4.9,6.17],['CRBS 508 A UU',4.68,5.81],['CRBS 508 V UU',6.93,9.8]
 ]){
  const r=radialPart('IKO',code);
  assert.deepEqual([r.C,r.C0],[c,c0]);
 }
});
test('THK ring mass units and crossed roller screening with unknown speed',()=>{
 const thin=radialPart('THK','RAU 1005');
 assert.deepEqual([thin.d,thin.D,thin.B,thin.C,thin.C0,thin.mass],[10,21,5,1.12,0.809,0.009]);
 assert.equal(radialPart('THK','RU 42').mass,0.29);
 const rings=radialRows.filter(r=>r.family==='Crossed roller');
 assert.equal(rings.length,445);
 assert.ok(rings.every(r=>!r.limiting && !r.grease && !r.oil));
 const v={d:25,maxD:41,maxB:8,P:1,P0:1,rpm:100,target:1,safety:1,mode:'grease'};
 assert.equal(B.screen(rings,v).length,0);
 const rb=B.screen(rings,{...v,allowUnknown:true}).find(x=>x.r.brand==='THK' && x.r.code==='RB 2508');
 assert.equal(rb.speedStatus,'Unknown');
 near(rb.millionRev,3.63**(10/3));
});

// Restore only the documented historical SKF exceptions for legacy prefix hashes.
// All current field-level values are independently checked above.
function historicalPrefix(raw, length) {
 const original=raw.toString('utf8').replace(/^SKF,(?:NJ 410|NU 410),[^\r\n]+/gm, line=>line.replace(',50.0,130.0,31.0,',',110.0,130.0,31.0,').replace(' Bore corrected from 110 to 50 mm against SKF cylindrical roller table; see provenance.','')).replace(/^SKF,C 5915-2CS5V\/GEM9,[^\r\n]+/gm,line=>line.replace(',130.0,,,,SKF Rolling',',130.0,,,3.9,SKF Rolling').replace(' Published mass 3.9 kg withheld: exceeds the solid steel annular envelope; confirmation required.',''));
 const legacy=original.replace(/^SKF,22205 EK?,[^\r\n]+/gm,line=>line.replace(/,0\.17[14],SKF Rolling/,',0.26,SKF Rolling').replace(' Mass updated from 0.26 kg using the exact current SKF product page; other fields retain the 2018 edition. See provenance.',''));
 return Buffer.from(legacy,'utf8').subarray(0,length);
}
test('ZKL catalog additions preserve all 29,692 prior normalized records',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 const previous=historicalPrefix(raw, 7395095);
 assert.equal(require('node:crypto').createHash('sha256').update(previous).digest('hex'),"c1742a874654df5b22e828dfba99d1a9c648f05db2b5ba39cf95ab756b8ab3ff");
 const rows=C.parseCSV(raw.toString('utf8')).filter(r=>r.brand==='ZKL');
 assert.equal(rows.length,3352);
 assert.equal(new Set(rows.map(r=>C.key(r).replaceAll(' ',''))).size,3352);
 for(const row of rows){
  const r=C.validate(row,'',row.status);
  assert.equal(new URL(r.url).hostname,'www.zkl.cz');
  assert.match(r.page,/^\d+–\d+$/);
  assert.ok(!r.Pu || r.Pu<r.C0,r.code);
  assert.ok(!r.mass || r.mass<=Math.PI/4*(r.D**2-r.d**2)*r.B*7.85e-6,r.code);
  assert.equal(B.speedLimit(r,'grease'),null);
  assert.equal(B.speedLimit(r,'oil'),null);
 }
 assert.equal(rows.filter(r=>r.reference).length,2761);
});
test('ZKL representative source dimensions, rating columns and thermal speed basis',()=>{
 const rows=['zkl_ball','zkl_roller'].flatMap(file=>C.parseCSV(fs.readFileSync(require('path').join(root,'data',file+'.csv'),'utf8')).map(row=>C.validate(row,'',row.status)));
 const z=(code)=>rows.find(r=>r.code===code);
 for(const [code,...expected] of [
  ['6205',25,52,15,14.029,7.94,15000],
  ['6205-2RS',25,52,15,14.029,7.94,null],
  ['NU205',25,52,15,15.8,12.6,15000],
  ['NN3005',25,47,16,21.5,23.8,22000],
  ['NNSF5004CV',20,42,30,47,56,8300],
  ['22205EW33J',25,52,18,52,50.2,11000],
  ['22205EKW33J',25,52,18,52,50.2,11000],
  ['30202',15,35,11.75,15.2,14.6,15000],
  ['36032',160,240,145,799,1724,940],
  ['PLC512-40',280,500,260,2760,4890,null]
 ]){
  const r=z(code);assert.ok(r,code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.reference],expected,code);
 }
 for(const code of ['6316','7302B','7203B','6208','B7220AATB'])assert.equal(z(code),undefined);
 assert.ok(z('30202').note.includes('Overall mounting width T'));
 assert.ok(z('22205EKW33J').note.includes('Tapered bore'));
 assert.equal(B.screen(rows,{d:25,maxD:100,maxB:50,P:1,P0:1,rpm:100,target:1,safety:1,mode:'grease'}).length,0);
});

test('NKE additions preserve all 33,044 preceding normalized records',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 8666864)).digest('hex'),'34adfa4b9708e971d039fb78c3f06ed68638e67a6fdaccd2b638c87e9c641136');
 const rows=C.parseCSV(raw.toString('utf8')).filter(r=>r.brand==='NKE');
 assert.equal(rows.length,3208);
 assert.equal(new Set(rows.map(r=>C.key(r).replaceAll(' ',''))).size,3208);
 assert.equal(new Set(rows.map(r=>r.family)).size,11);
 assert.equal(rows.filter(r=>r.family.includes('ball')).length,1487);
 assert.equal(rows.filter(r=>r.grease).length,3168);
 assert.equal(rows.filter(r=>r.limiting).length,2526);
 assert.equal(rows.filter(r=>r.reference).length,2475);
 assert.equal(rows.filter(r=>r.mass).length,2856);
 for(const row of rows){
  const r=C.validate(row,'',row.status);
  assert.equal(new URL(r.url).hostname,'www.fersa.com');
  assert.equal(new URL(r.url).hash,'#page='+r.pdf_page);
  assert.match(r.page,/^\d+$/);
  assert.ok(!r.Pu || r.Pu<r.C0,r.code);
  assert.ok(!r.mass || r.mass<=Math.PI/4*(r.D**2-r.d**2)*r.B*7.85e-6,r.code);
  if(r.limiting){near(r.grease,.75*r.limiting);assert.equal(B.speedLimit(r,'oil'),r.limiting);}
  else assert.equal(B.speedLimit(r,'oil'),null);
 }
});
test('NKE source examples, paired mounting width and lubricant-specific screening',()=>{
 const rows=['nke_ball','nke_roller'].flatMap(file=>C.parseCSV(fs.readFileSync(require('path').join(root,'data',file+'.csv'),'utf8')).map(row=>C.validate(row,'',row.status)));
 const nke=(code)=>rows.find(r=>r.code===code);
 for(const [code,...expected] of [
  ['6205',25,52,15,14,7.9,14400,18000,13500,.125],
  ['6205-2RS2',25,52,15,14,7.9,null,null,9300,.125],
  ['7205-BECB-TVP',25,52,15,16.2,10.1,14000,17000,12750,.13],
  ['NU205-E-TVP3',25,52,15,29.5,28,11800,16000,12000,.14],
  ['NNF5005-2LS-V',25,47,30,43.3,59,null,null,null,.23],
  ['22205-E-W33',25,52,18,46,46,9500,17000,12750,.16],
  ['30202',15,35,11.75,15.2,14.6,12700,18000,13500,.06],
  ['31306-DF',30,72,41.5,79,97,5700,9500,7125,.86],
  ['K-47896/47820',95.25,146.05,33.338,176.1,292.9,null,4500,3375,1.9]
 ]){
  const r=nke(code);assert.ok(r,code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.reference,r.limiting,r.grease,r.mass],expected,code);
 }
 for(const code of ['24184-MB-W33','24184-K30-MB-W33','240/950-MB-W33','K-67391/67322','K-M349549/510','K-M249747/710','K-LL483448/418','K-L183448/410'])assert.equal(nke(code),undefined);
 assert.ok(nke('31306-DF').note.includes('2T'));
 assert.equal(nke('NU1005-E-MPA').mass,null);
 const p={d:25,maxD:52,maxB:15,P:.1,P0:.1,rpm:15000,target:1,safety:1};
 assert.equal(B.screen([nke('6205')],{...p,mode:'grease'}).length,0);
 assert.equal(B.screen([nke('6205')],{...p,mode:'oil'}).length,1);
 assert.equal(B.screen([nke('6205-2RS2')],{...p,rpm:1000,mode:'oil'}).length,0);
 assert.equal(B.screen([nke('6205-2RS2')],{...p,rpm:1000,mode:'grease'}).length,1);
});

test('KRW preserves the preceding catalog and maps seven product tables to the correct rating and speed fields', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 const previous = historicalPrefix(raw, 10087895);
 assert.equal(require('node:crypto').createHash('sha256').update(previous).digest('hex'),
  'f1d81323645aa3053a9abdcb129af7bcf27411d648745a2c66918e63cffffa6e');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/krw.csv'), 'utf8'));
 assert.equal(rows.filter(row => row.reference).length, 868);
 for (const row of rows) {
  assert.equal(Number(row.page) + 2, Number(row.pdf_page));
  assert.equal(row.url, 'https://bearingnet.eu/catalogs/catalog-krw.pdf#page=' + row.pdf_page);
  assert.ok(Number(row.limiting) > 0);
  assert.equal(row.grease, '');
  assert.equal(row.oil, '');
 }
 for (const [code, ...expected] of [
  ['61916MA', 25, 24, 0.9, 6300, 5500],
  ['71816MP', 14, 19, 0.3, 5600, null],
  ['QJ1016MPA', 56, 83, 4, 8800, 5400],
  ['NU1808M2', 7, 9, 1.2, 14880, null],
  ['NCF3008V', 56, 68, 10, 6000, 4300],
  ['20216MB', 139, 158, 22, 2120, null],
  ['22216EA.S.M', 208, 260, 37, 2900, 3500]
 ]) {
  const row = rows.find(record => record.code === code);
  const bearing = C.validate(row, '', row.status);
  assert.deepEqual([bearing.C, bearing.C0, bearing.Pu, bearing.limiting, bearing.reference], expected, code);
 }
});

test('KRW cylindrical tables preserve earlier records and distinguish lubricant limits from reference speed', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 10462705)).digest('hex'),
  'd3396319bddfd4a52a32844defa04da09b30c938cc55be94bad133982ca87ad5');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/krw_cylindrical.csv'), 'utf8'));
 assert.equal(rows.length, 443);
 assert.equal(rows.filter(row => row.grease && row.oil && !row.limiting && !row.reference && !row.Pu).length, 65);
 assert.equal(rows.filter(row => row.limiting && row.reference).length, 318);
 for (const row of rows) {
  assert.equal(Number(row.page) + 2, Number(row.pdf_page));
  assert.equal(row.url, 'https://bearingnet.eu/catalogs/catalog-krw.pdf#page=' + row.pdf_page);
 }
 const bearing = code => {
  const row = rows.find(item => item.code === code);
  return C.validate(row, '', row.status);
 };
 const inch = bearing('LRJ3.MPB');
 assert.deepEqual([inch.d, inch.D, inch.B, inch.C, inch.C0], [76.2, 146.05, 26.988, 139, 147]);
 assert.deepEqual([B.speedLimit(inch, 'grease'), B.speedLimit(inch, 'oil')], [4900, 6600]);
 for (const [code, ...values] of [
  ['NNU4920M', 'Double row cylindrical roller', 128, 253, 4810, null],
  ['NNC49 12V', 'Double row full complement cylindrical roller', 76, 123, 4480, 3160],
  ['NNU6908V', 'Multiple row full complement cylindrical roller', 82, 175, 2600, 4800]
 ]) {
  const row = bearing(code);
  assert.deepEqual([row.family, row.C, row.C0, B.speedLimit(row, 'oil'), row.reference], values);
 }
 assert.equal(rows.some(row => row.code === 'XLRJ4¼.MPB'), false);
 assert.equal(rows.filter(row => row.code.replaceAll(' ', '') === 'MRJA51/2E.M2').length, 1);
});

test('LYC coverage preserves the preceding catalog and separates grease and oil limits', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 10589074)).digest('hex'),
  '2b62f0dcc086493dca54188b575bb5267ca2756315df1558a27f93683140095c');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_ball.csv'), 'utf8'));
 for (const row of rows) {
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
  assert.equal(row.limiting, '');
  if (/2(?:Z|RS|RZ)/.test(row.code)) assert.equal(row.oil, '');
 }
 for (const [code, ...expected] of [
  ['6000E', 10, 26, 8, 4.58, 1.97, 30000, 36000],
  ['6202EN', 15, 35, 11, 7.8, 3.75, 19000, 24000],
  ['6200E-Z', 10, 30, 9, 6.6, 3.2, 24000, 30000],
  ['6200-RS', 10, 30, 9, 5.11, 2.39, 17000, null]
 ]) {
  const row = rows.find(item => item.code === code);
  const b = C.validate(row, '', row.status);
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
 }
});

test('LYC self-aligning bearings preserve the existing catalog and distinguish bore designs', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 10725430)).digest('hex'),
  'eefb2eeba4b7639d0e172f9d5c3782a826ad2baf8176f9022b8268e2ff70bea6');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_self_aligning.csv'), 'utf8'));
 assert.equal(rows.length, 554);
 assert.equal(rows.filter(row => row.family === 'Self-aligning ball').length, 16);
 assert.equal(rows.filter(row => row.note.startsWith('Tapered bore.')).length, 263);
 for (const row of rows) {
  const page = Number(row.pdf_page);
  assert.ok(page === 77 || (page >= 111 && page <= 120));
  assert.equal(Number(row.page), 2 * page - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + page);
 }
 for (const [codes, expected] of [
  [['1312', '1312K'], [60, 130, 31, 57.2, 26.5, 4050, 5000]],
  [['22205CA/W33', '22205CAK/W33'], [25, 52, 18, 36.1, 36.6, 8500, 11000]]
 ]) {
  for (const [index, code] of codes.entries()) {
   const row = rows.find(item => item.code === code);
   assert.ok(row.note.startsWith(index === 0 ? 'Cylindrical bore.' : 'Tapered bore.'));
   const b = C.validate(row, '', row.status);
   assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
  }
 }
});

test('LYC angular contact pair widths, assembly ratings and speed eligibility', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 10864424)).digest('hex'),
  '38d7dd08d11b084284eab67eb7b49a272450281f4bfe3616d3695d54b4e61aac');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_angular.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, C.validate(row, '', row.status)]));
 const pairs = [...byCode.values()].filter(b => b.family === 'Matched angular contact ball pair');
 assert.equal(byCode.size, 641);
 assert.equal(pairs.length, 450);
 for (const suffix of ['/DT', '/DB', '/DF']) assert.equal(pairs.filter(b => b.code.endsWith(suffix)).length, 150);
 for (const pair of pairs) {
  const single = byCode.get(pair.code.slice(0, -3));
  assert.deepEqual([pair.d, pair.D, pair.B], [single.d, single.D, 2 * single.B]);
  for (const mode of ['grease', 'oil']) {
   const limit = B.speedLimit(pair, mode);
   if (limit !== null) assert.ok(5 * limit <= 4 * single[mode], pair.code);
  }
 }
 assert.equal(pairs.filter(b => B.speedLimit(b, 'grease') === null).length, 9);
 assert.equal(pairs.filter(b => B.speedLimit(b, 'oil') === null).length, 3);
 const pair = byCode.get('7000C/DB');
 assert.deepEqual([pair.B, pair.C, pair.C0, pair.mass, pair.grease, pair.oil], [16, 7.99, 4.42, 0.036, 14000, 20000]);
});

test('LYC tapered roller assemblies preserve mounting width and lubricant-specific speeds', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11074070)).digest('hex'),
  'ae1653937527554d918e0cf876ba6db3510fa19b8e4b75908b8487d40264678f');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_tapered.csv'), 'utf8'));
 assert.equal(rows.length, 342);
 assert.equal(rows.filter(row => Number(row.pdf_page) >= 164).length, 75);
 assert.equal(rows.filter(row => !row.grease && !row.oil).length, 15);
 assert.ok(!rows.some(row => row.code === '30328'));
 for (const row of rows) {
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
 }
 for (const [code, ...expected] of [
  ['30205', 25, 52, 16.25, 33.7, 39.4, 7500, 10000],
  ['32211', 55, 100, 26.75, 107.5, 143.8, 3800, 5000],
  ['LM11749/LM11710', 17.46, 39.88, 13.84, 22.5, 22.5, 9000, 13000],
  ['99575/99100', 146.05, 254, 66.675, 530, 867, null, null]
 ]) {
  const row = rows.find(item => item.code === code);
  const b = C.validate(row, '', row.status);
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
 }
});

test('LYC multi-row tapered bearings use assembly widths and preserve unknown speeds', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11165793)).digest('hex'),
  '3504ca5cd74026db9353553e8dd2c7b2e57686d332431f215c0873f96271fc96');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_multirow_tapered.csv'), 'utf8'));
 assert.equal(rows.filter(row => row.family === 'Double row tapered roller').length, 45);
 assert.equal(rows.filter(row => row.family === 'Four-row tapered roller').length, 142);
 for (const row of rows) {
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
  const bearing = C.validate(row, '', row.status);
  for (const mode of ['grease', 'oil']) assert.equal(B.speedLimit(bearing, mode), null);
 }
 for (const [code, ...expected] of [
  ['31326/DF', 130, 280, 144, 1050, 1560],
  ['382028', 140, 210, 185, 604, 1095],
  ['M257149DW/M257110/M257110D', 304.8, 419.1, 269.875, 2500, 7180]
 ]) {
  const row = rows.find(item => item.code === code);
  const b = C.validate(row, '', row.status);
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0], expected, code);
 }
});

test('LYC single-row cylindrical bearings preserve bore groups, ratings and speed columns', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11219587)).digest('hex'),
  '06f8ce578cb36a9992b6220aca7145003de4cedbddcf685179769557cdbb9314');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_cylindrical.csv'), 'utf8'));
 assert.equal(rows.length, 432);
 for (const row of rows) {
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
  assert.ok(Number(row.grease) > 0 && Number(row.oil) > 0);
 }
 for (const [code, ...expected] of [
  ['N204', 20, 47, 14, 23.8, 23.9, 13000, 16000],
  ['NJ204M', 20, 47, 14, 25.1, 25.2, 13000, 16000],
  ['NF306E', 30, 72, 19, 51.2, 48, 9000, 11000],
  ['NU303M', 17, 47, 14, 19.2, 16.9, 14000, 17000]
 ]) {
  const row = rows.find(item => item.code === code);
  const b = C.validate(row, '', row.status);
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
 }
});

test('LYC NUP and double-row tables preserve the previous catalog and row classification', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11324815)).digest('hex'),
  'cd0be513ba08c5e14a0f282048a5f14771077b9723d19426be57dff2d4704c66');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_flanged_double_row.csv'), 'utf8'));
 assert.equal(rows.length, 147);
 for (const row of rows) {
  assert.equal(row.family, row.code.startsWith('NUP') ? 'Cylindrical roller' : 'Double row cylindrical roller');
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
 }
 for (const [code, ...expected] of [
  ['NUP205ETN1', 25, 52, 15, 30.6, 29.3, 11000, 14000],
  ['NN3010K', 50, 80, 23, 53, 73.2, 8000, 9400],
  ['NNU4936X3/W33', 180, 260, 84, 567, 1130, 2000, 2600]
 ]) {
  const row = rows.find(item => item.code === code);
  const b = C.validate(row, '', row.status);
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
 }
});

test('LYC four-row cylindrical bearings retain assembly dimensions and unknown speeds', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11360494)).digest('hex'),
  '757db169d405a3b54cd3815b9f11191c8cfc37119460e237f0db63b2c44964e6');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_four_row_cylindrical.csv'), 'utf8'));
 assert.equal(rows.length, 66);
 assert.ok(!rows.some(row => row.code === 'FCDP96130500'));
 for (const row of rows) {
  assert.equal(row.family, 'Four-row cylindrical roller');
  assert.equal(B.familyType(row.family), 'roller');
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
  const bearing = C.validate(row, '', row.status);
  for (const mode of ['grease', 'oil']) assert.equal(B.speedLimit(bearing, mode), null);
 }
 for (const [code, ...expected] of [
  ['FC182870', 90, 140, 70, 219, 423, 4.08],
  ['FCDP72102370/HC', 360, 510, 370, 4330, 11300, 234],
  ['FCDP190260850', 950, 1300, 850, 29000, 92000, 3523]
 ]) {
  const row = rows.find(item => item.code === code);
  const b = C.validate(row, '', row.status);
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, b.mass], expected, code);
 }
});

test('LYC needle roller bearings retain the inner-ring bore and lubricant-specific limits', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11376545)).digest('hex'),
  'b33f82f542d193aa33c91b5439498dfbef4ac95cb865b4bc577d24ec4946e290');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_needle.csv'), 'utf8'));
 assert.equal(rows.length, 33);
 assert.equal(rows.filter(row => row.note.startsWith('Double row')).length, 6);
 for (const row of rows) {
  assert.ok(row.code.startsWith('NA'));
  assert.equal(row.family, 'Needle roller');
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
 }
 for (const [code, ...expected] of [
  ['NA4901', 12, 24, 13, 10.1, 11.7, 15000, 23000],
  ['NA4852', 260, 320, 60, 375, 1160, 900, 1400],
  ['NA6905A', 25, 42, 30, 41.5, 63, 8500, 13000]
 ]) {
  const row = rows.find(item => item.code === code);
  const b = C.validate(row, '', row.status);
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
 }
});

test('LYC four-point contact tables preserve the catalog and the published speed order', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11384963)).digest('hex'),
  '4796332f97c1f37977f4314f1caa7e2d2658f347e207c91f856fd16bc5e9a7e7');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_four_point.csv'), 'utf8'));
 assert.equal(rows.length, 26);
 for (const row of rows) {
  assert.equal(row.family, 'Four-point contact ball');
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
 }
 for (const [code, ...expected] of [
  ['QJS306', 30, 72, 19, 38.5, 38, 6700, 9000],
  ['QJ234N2', 170, 310, 52, 382, 742, 2000, 1500],
  ['QJF1072', 360, 540, 82, 491, 900, 1000, 1300]
 ]) {
  const row = rows.find(item => item.code === code);
  const b = C.validate(row, '', row.status);
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
 }
});

test('LYC spherical roller variants retain bore type, split assembly width and speed availability', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11392026)).digest('hex'),
  '28150b613e74d13a4f0c00f8ba408acdec6a8228fc8abd072df98adeeabc31b2');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_spherical.csv'), 'utf8'));
 assert.equal(rows.length, 57);
 const split = rows.filter(row => row.family === 'Split spherical roller');
 assert.equal(split.length, 17);
 for (const row of split) {
  const bearing = C.validate(row, '', row.status);
  assert.equal(row.page, '235');
  for (const lubricant of ['grease', 'oil']) assert.equal(B.speedLimit(bearing, lubricant), null);
 }
 for (const [code, bore] of [['22206X1CN', 'Cylindrical'], ['22206X1CNK', 'Tapered']]) {
  const row = rows.find(item => item.code === code);
  assert.ok(row.note.startsWith(bore + ' bore.'));
  const bearing = C.validate(row, '', row.status);
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0,
   B.speedLimit(bearing, 'grease'), B.speedLimit(bearing, 'oil')], [30, 68, 20, 51.7, 55, 7400, 9400]);
 }
 for (const [code, width, rating, staticRating, mass] of [
  ['240/850D/W33', 660, 10700, 27800, 1944],
  ['240/850D-1/W33', 540, 9320, 27800, 1790],
  ['240/850D-5/W333X', 365, 10700, 26000, 1394]
 ]) {
  const bearing = C.validate(split.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0, bearing.mass],
   [850, 1220, width, rating, staticRating, mass], code);
 }
});

test('LYC thrust ball bearings preserve shaft bore, assembly height and axial ratings', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11406887)).digest('hex'),
  '7a50333edf295c5d5c8174f758a209fbe2f78e756dc5f41e46b1b2b806fb64cb');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_thrust_ball.csv'), 'utf8'));
 assert.equal(rows.length, 158);
 assert.ok(!rows.some(row => ['51230', '510/1080'].includes(row.code)));
 assert.equal(rows.filter(row => row.code === '51134').length, 1);
 for (const row of rows) {
  assert.equal(row.family, 'Thrust ball');
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.match(row.note, /Single-direction axial loads\. Flat back face\. Overall height H\./);
 }
 for (const [code, ...expected] of [
  ['51100', 10, 24, 9, 10, 13.3, 7000, 9500, 0.02],
  ['51134', 170, 215, 34, 137, 475, 1100, 1600, 3.3],
  ['517/3000V', 3000, 3250, 140, 1612, 29858, 53, 76, 1116]
 ]) {
  const bearing = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0,
   B.speedLimit(bearing, 'grease'), B.speedLimit(bearing, 'oil'), bearing.mass], expected, code);
 }
 const bearing = C.validate(rows.find(row => row.code === '51100'), '', 'Catalog-derived');
 const inputs = {d:10,maxD:24,maxB:9,P:2,P0:2,rpm:8000,target:1,safety:1.5,family:'Thrust ball'};
 assert.deepEqual(B.screen([bearing], {...inputs, mode:'oil'}).map(result => result.r.code), ['51100']);
 assert.equal(B.screen([bearing], {...inputs, mode:'grease'}).length, 0);
});

test('LYC double-direction and angular contact thrust bearings retain the assembly dimensions', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11453649)).digest('hex'),
  '640442c60686186ba4fe76c99c7fdd9c0224c3a7791b58206c590ba182831fff');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_thrust_ball_variants.csv'), 'utf8'));
 assert.equal(rows.length, 38);
 assert.equal(rows.filter(row => row.family === 'Double-direction thrust ball').length, 6);
 assert.equal(rows.filter(row => row.family === 'Angular contact thrust ball').length, 32);
 assert.equal(rows.filter(row => row.note.startsWith('Contact angle 45°')).length, 9);
 assert.equal(rows.filter(row => row.note.startsWith('Contact angle 60°')).length, 23);
 assert.ok(!rows.some(row => row.code === '9038980'));
 for (const row of rows) {
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.match(row.note, /Overall height H/);
  assert.ok(Number(row.grease) > 0 && Number(row.oil) > 0);
 }
 for (const [code, ...expected] of [
  ['527/950.8', 845, 1030, 120, 796, 4272, 260, 370, 144],
  ['527/950.8YB2', 845, 1030, 110, 796, 4272, 280, 400, 136],
  ['2327/1049/YA', 1049.5, 1250, 220, 1223, 9989, 99, 142, 408],
  ['569164/YB2', 330, 410, 45, 111, 607, 600, 900, 10.5],
  ['567284', 420, 580, 73, 330, 2010, 700, 980, 51]
 ]) {
  const bearing = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0,
   B.speedLimit(bearing, 'grease'), B.speedLimit(bearing, 'oil'), bearing.mass], expected, code);
 }
});

test('LYC cylindrical roller thrust records preserve fractional bores and unknown fields', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11466667)).digest('hex'),
  '4e9b06cbdcaeb1cfbb618df25c7169b084d80d47fc83183587803aba26722e79');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_thrust_cylindrical.csv'), 'utf8'));
 assert.equal(rows.length, 65);
 assert.ok(!rows.some(row => ['81184', '81724', '81757 DH'].includes(row.code)));
 assert.deepEqual(rows.filter(row => !row.grease && !row.oil).map(row => row.code), ['89324', '817/610M/P4YB5']);
 assert.deepEqual(rows.filter(row => !row.mass).map(row => row.code), ['872/1320']);
 for (const row of rows) {
  assert.equal(row.family, 'Cylindrical roller thrust');
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
 }
 for (const [code, ...expected] of [
  ['817/34.925', 34.925, 79, 15.875, 76.8, 316.8, 2500, 3400, 0.441],
  ['87430 X2', 150, 300, 35, 698, 4330, 840, 1100, 11.3],
  ['89324', 120, 210, 54, 555, 1876, null, null, 9.37],
  ['872/1320', 1320, 1700, 175, 10300, 105400, 67, 90, null]
 ]) {
  const bearing = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0,
   B.speedLimit(bearing, 'grease'), B.speedLimit(bearing, 'oil'), bearing.mass], expected, code);
 }
});

test('LYC tapered roller thrust bearings preserve assembly heights and confirmed mass', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11485026)).digest('hex'),
  '59444eea2ecbe77bf7a976a29e11c07ca297521c329e83d20858a9edf8d11fe1');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_thrust_tapered.csv'), 'utf8'));
 assert.equal(rows.length, 12);
 assert.ok(!rows.some(row => row.code === 'T135'));
 assert.deepEqual(rows.filter(row => !row.mass).map(row => row.code), ['99464M']);
 assert.ok(rows.every(row => row.family === 'Tapered roller thrust' && row.page === '399' &&
  row.pdf_page === '203' && Number(row.grease) > 0 && Number(row.oil) > 0));
 for (const [code, ...expected] of [
  ['91742', 210, 460, 122, 2870, 14450, 290, 390, 107],
  ['91742 DS', 210, 460, 150, 2870, 14450, 290, 390, 134],
  ['99464M', 320, 580, 155, 4260, 16400, 110, 160, null]
 ]) {
  const bearing = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0,
   B.speedLimit(bearing, 'grease'), B.speedLimit(bearing, 'oil'), bearing.mass], expected, code);
 }
});

test('LYC spherical roller thrust bearings use overall height and dynamic rating', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11488487)).digest('hex'),
  '57298f08943deaff008c5d044704e395a45dc8918d2827ae8b894dd6ed19e44c');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_thrust_spherical.csv'), 'utf8'));
 assert.equal(rows.length, 90);
 assert.ok(!rows.some(row => ['29428', '29238', '29292', '294/750', '294/800'].includes(row.code)));
 assert.deepEqual(rows.filter(row => !row.mass).map(row => row.code), ['9069480']);
 for (const row of rows) {
  assert.equal(row.family, 'Spherical roller thrust');
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  assert.ok(Number(row.grease) > 0 && Number(row.oil) > 0);
 }
 for (const [code, ...expected] of [
  ['29418', 90, 190, 60, 624, 1750, 1260, 1800, 7.78],
  ['29464', 320, 580, 155, 3910, 16180, 350, 500, 168],
  ['29464/P6', 320, 580, 170, 3910, 16180, 350, 500, 168],
  ['9069480', 400, 710, 185, 4820, 19060, 260, 380, null],
  ['292/1620', 1620, 1860, 150, 6150, 48400, 50, 70, 552]
 ]) {
  const bearing = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0,
   B.speedLimit(bearing, 'grease'), B.speedLimit(bearing, 'oil'), bearing.mass], expected, code);
 }
});

test('LYC yoke-type track rollers retain shared variant ratings and grease-only limits', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11513939)).digest('hex'),
  'f10ae2806b3399f2fdddd1f7271d6a096336df14c0c4bab7af4a31b5f503cdd8');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_track_roller.csv'), 'utf8'));
 assert.equal(rows.length, 14);
 for (const [code, ...expected] of [
  ['NUTR15', 15, 35, 19, 15, 16.8, 6500, 0.099],
  ['NUTR50', 50, 90, 32, 57, 81, 1300, 0.95]
 ]) {
  for (const variant of [code, code + 'X']) {
   const row = rows.find(item => item.code === variant);
   assert.equal(row.family, 'Yoke-type track roller');
   const b = C.validate(row, '', row.status);
   assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), b.mass], expected);
   assert.equal(B.speedLimit(b, 'oil'), null);
  }
 }
});

test('LYC stud-type track rollers are available without bore-based selection', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11518414)).digest('hex'),
  'fd0b6be51ec55334ebd4403fbd391c08c71425fcb96afc487358f1909ee766a2');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_stud_track_roller.csv'), 'utf8'));
 assert.equal(rows.length, 10);
 assert.ok(!rows.some(row => row.code.startsWith('NUKR40')));
 for (const [code, ...expected] of [
  ['NUKR35', 16, 35, 52, 15, 16.8, 6500, 0.164],
  ['NUKR90', 30, 90, 100, 79, 117, 1800, 1.96]
 ]) {
  for (const variant of [code, code + 'X']) {
   const row = rows.find(item => item.code === variant);
   const b = C.validate(row, '', row.status);
   assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), b.mass], expected);
   assert.equal(B.familyType(b.family), null);
   assert.deepEqual(B.screen([b], {d:b.d,maxD:b.D,maxB:b.B,P:1,P0:1,rpm:500,target:1,safety:1,mode:'grease'}), []);
  }
 }
});

test('LYC spherical plain bearings retain assembly heights and sliding-contact ratings', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11521727)).digest('hex'),
  'ddd70dbbeee20560d6eaed7eebbfd27002b3a4a068f905854dfb02c7513843d2');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_spherical_plain.csv'), 'utf8'));
 assert.equal(rows.length, 104);
 assert.equal(rows.filter(row => row.family === 'Spherical plain').length, 79);
 assert.equal(rows.filter(row => row.family === 'Angular contact spherical plain').length, 17);
 assert.equal(rows.filter(row => row.family === 'Thrust spherical plain').length, 8);
 assert.deepEqual(rows.filter(row => !row.mass).map(row => row.code), ['GACZ152S']);
 assert.ok(!rows.some(row => row.code === 'GEFZ25'));
 for (const [code, ...expected] of [
  ['GEFZ25S', 25.4, 44.45, 25.4, 49, 245],
  ['GEFZ25C', 25.4, 44.45, 25.4, 69.4, 173.5],
  ['GACZ19S', 19.05, 31.75, 11.18, 16, 83],
  ['GX20S', 20, 55, 20, 84, 425]
 ]) {
  const b = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0], expected, code);
  assert.equal(B.familyType(b.family), null);
  assert.equal(B.speedLimit(b, 'grease'), null);
  assert.equal(B.speedLimit(b, 'oil'), null);
  assert.deepEqual(B.screen([b], {d:b.d,maxD:b.D,maxB:b.B,P:1,P0:1,rpm:500,target:1,safety:1,mode:'grease',allowUnknown:true}), []);
 }
});

test('LYC thin-section designs retain exact bore, contact type and seal speed limits', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11550836)).digest('hex'),
  'a6f3c3f906c1bde58aec7f0a6d0559909126be012b52e1be9e0c7ad92fc38d58');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_thin_section.csv'), 'utf8'));
 assert.equal(rows.length, 58);
 assert.equal(rows.filter(row => row.family === 'Thin-section four-point contact ball').length, 10);
 assert.equal(rows.filter(row => !row.oil).length, 5);
 assert.ok(!rows.some(row => ['TD61100A', 'TD68508A', 'TD68608A', 'TDQJ1108A'].includes(row.code)));
 for (const [code, ...expected] of [
  ['TD61108A', 38.1, 47.625, 4.762, 2.8, 2.32, 9500, 15000],
  ['TDQJ1100A', 25.4, 34.925, 4.762, 2.55, 1.86, 10000, 13000],
  ['TFQJ5404-2RS-A', 107.95, 127, 12.7, 10.85, 13.4, 1300, null]
 ]) {
  const b = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
  assert.equal(B.familyType(b.family), 'ball');
 }
});

test('LYC metric double-row tapered assemblies retain widths and unknown speed limits', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11566183)).digest('hex'),
  'f8639fb3263bfd0085636f1d3f642dbc1c282a6c47d36013e8b6283f70feef86');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_metric_double_row_tapered.csv'), 'utf8'));
 assert.equal(rows.length, 123);
 assert.ok(!rows.some(row => ['352224/YA', '32023/DB', '351092'].includes(row.code)));
 for (const [code, ...expected] of [
  ['350606-2LS', 30, 60.03, 37, 61.5, 87.7],
  ['32011X2/DF', 55, 90, 52, 142, 220],
  ['352040 X2', 200, 310, 152, 1210, 2480],
  ['3519/1600', 1600, 2050, 450, 18700, 60200]
 ]) {
  const b = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.equal(b.family, 'Double row tapered roller');
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0], expected, code);
 }
 for (const row of rows) {
  assert.equal(Number(row.page), 2 * Number(row.pdf_page) - 7);
  const b = C.validate(row, '', row.status);
  for (const mode of ['grease', 'oil', 'general']) assert.equal(B.speedLimit(b, mode), null);
 }
});

test('LYC inch-series double-row assemblies retain paired designations and printed metric precision', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11600746)).digest('hex'),
  '44843d031c9190cd2c1e7d898b8a8b15314db6aa523a8ff7efbee1300b87270c');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_inch_double_row_tapered.csv'), 'utf8'));
 assert.equal(rows.length, 26);
 assert.equal(rows.filter(row => row.page === '339').length, 17);
 assert.equal(rows.filter(row => row.page === '341').length, 9);
 assert.ok(!rows.some(row => ['EE420800D/421450', 'EE72215/722186CD', 'HM259049/HM25910CD'].includes(row.code)));
 for (const [code, ...expected] of [
  ['NA759/752D', 88.9, 161.925, 104.775, 467, 778],
  ['HM926749/HM926710D', 127.792, 228.6, 84.138, 599, 1040],
  ['HM265049/HM265010D', 368.249, 523.875, 214.312, 2570, 4650],
  ['HM265049TDS/HM265010S', 368.3, 523.875, 185.738, 2450, 6730]
 ]) {
  const b = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.equal(b.family, 'Double row tapered roller');
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0], expected, code);
 }
 for (const row of rows) {
  const b = C.validate(row, '', row.status);
  for (const mode of ['grease', 'oil', 'general']) assert.equal(B.speedLimit(b, mode), null);
  assert.equal(row.url, 'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=' + row.pdf_page);
 }
});

test('LYC NNF assemblies use the larger published ring width and grease-only limits', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11608876)).digest('hex'),
  'b2996fa781b6e09cbe7413cb454b77945895571a169ba5d47d8a6a1fc5bab498');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_nnf.csv'), 'utf8'));
 assert.equal(rows.length, 8);
 assert.ok(!rows.some(row => row.code === 'NNF5017-2LSNRV' || row.code === 'NNF5018-2LSNRV'));
 for (const [code, ...expected] of [
  ['NNF5008-2LSNV', 40, 68, 38, 82.1, 121, 2000, 0.535],
  ['NNF5008DA.V.C4.S3', 40, 68, 38, 100, 142, 2000, 0.524],
  ['NNF5052-2LSNV/C9W33', 260, 400, 190, 2400, 4720, 330, 80.2]
 ]) {
  const b = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.equal(b.family, 'Double row full complement cylindrical roller');
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), b.mass], expected, code);
 }
 for (const row of rows) {
  const b = C.validate(row, '', row.status);
  const widths = row.note.match(/Printed ring widths B = (\d+) mm and C = (\d+) mm/);
  assert.equal(b.B, Math.max(Number(widths[1]), Number(widths[2])));
  assert.equal(B.speedLimit(b, 'oil'), null);
  assert.equal(B.speedLimit(b, 'general'), null);
 }
 const b = C.validate(rows[0], '', rows[0].status);
 const limits = {d:40,maxD:68,maxB:38,P:2,P0:2,rpm:1000,target:1,safety:1,mode:'grease'};
 assert.equal(B.screen([b], limits).length, 1);
 assert.equal(B.screen([b], {...limits, maxB:37}).length, 0);
 assert.equal(B.screen([b], {...limits, mode:'oil'}).length, 0);
});

test('LYC long cylindrical roller bearings retain the inner-ring envelope and variant ratings', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11611844)).digest('hex'),
  'bc372c56248da9630a6cc2824baa736d7583500237b08154aaf90aa239d8844f');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_long_cylindrical.csv'), 'utf8'));
 assert.equal(rows.length, 4);
 for (const [code, ...expected] of [
  ['NAOL612WB', 60, 120, 60, 161.4, 201.7, 5556, 7000],
  ['NAOL612WBJ', 60, 120, 60, 148.9, 186.2, 5556, 7000],
  ['NAOL612WBJW', 60, 120, 60, 161.4, 201.7, 5556, 7000],
  ['NAOL6/282WBJR', 282, 334, 118, 829.6, 1073, 1299, 1636]
 ]) {
  const b = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.equal(b.family, 'Long cylindrical roller');
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
 }
 const b = C.validate(rows.find(row => row.code === 'NAOL6/282WBJR'), '', 'Catalog-derived');
 const limits = {d:282,maxD:334,maxB:118,P:2,P0:2,rpm:1500,target:1,safety:1,mode:'oil'};
 assert.equal(B.screen([b], limits).length, 1);
 assert.equal(B.screen([b], {...limits, maxB:87}).length, 0);
 assert.equal(B.screen([b], {...limits, mode:'grease'}).length, 0);
});

test('LYC large-bore angular contact assemblies retain matched geometry and rating basis', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11613338)).digest('hex'),
  'f461a293d6153e914ee5e4e4f1e243975794c945cf9087c3fe2eb573e34f70ad');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_large_bore_angular.csv'), 'utf8'));
 assert.equal(rows.length, 6);
 assert.equal(rows.filter(row => row.family === 'Matched angular contact ball pair').length, 3);
 assert.ok(!rows.some(row => ['SN 70/1060MA YA', '70/1250 BMB', 'LY-7027/DT'].includes(row.code)));
 for (const [code, ...expected] of [
  ['SN718/1180', 1180, 1420, 106, 1100, 3560, 86, 107],
  ['S718/1180', 1180, 1420, 106, 1100, 3560, 110, 140],
  ['LY-7027', 540, 660, 108, 661, 1680, null, null],
  ['718/850AMB/DT', 850, 1030, 164, 1126, 3720, null, null],
  ['SN 718/1180 AC/DF', 1180, 1420, 212, 1786, 7420, null, null]
 ]) {
  const b = C.validate(rows.find(row => row.code === code), '', 'Catalog-derived');
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil')], expected, code);
 }
 const pair = C.validate(rows.find(row => row.code === 'SN 718/1180 AC/DF'), '', 'Catalog-derived');
 const input = {d:1180,maxD:1420,maxB:212,P:2,P0:2,rpm:50,target:1,safety:1,mode:'grease'};
 assert.equal(B.screen([pair], input).length, 0);
 assert.equal(B.screen([pair], {...input, allowUnknown:true})[0].speedStatus, 'Unknown');
});

test('LYC archived self-aligning ball bearings retain edition-specific ratings and variants', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11615451)).digest('hex'),
  'd97339f0e6a5b9de2b1117fa102422e3f3f2ebd7365baaba9a1f676b98618ab4');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_self_aligning_archived.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, row]));
 assert.equal(rows.length, 62);
 assert.equal(byCode.size, 62);
 assert.ok(!byCode.has('1206TN1'));
 assert.deepEqual(['D-3', 'D-4', 'D-5'].map(page => rows.filter(row => row.page === page).length), [28, 30, 4]);
 for (const row of rows) {
  const bearing = C.validate(row, '', 'Catalog-derived');
  assert.equal(bearing.family, 'Self-aligning ball');
  assert.equal(row.source, 'LYC Bearings General Catalogue, archived D-series edition');
  assert.match(row.url, /pioneerbearings\.com\/LYC%20General%20Catalog\.pdf#page=106$/);
  const tapered = row.code.endsWith('K');
  const counterpart = byCode.get(tapered ? row.code.slice(0, -1) : row.code + 'K');
  assert.ok(counterpart, row.code);
  const fields = ['page', 'd', 'D', 'B', 'C', 'C0', 'grease', 'oil', 'mass'];
  assert.deepEqual(fields.map(key => row[key]), fields.map(key => counterpart[key]), row.code);
  assert.match(row.note, tapered ? /^Tapered bore/ : /^Cylindrical bore/);
 }
 for (const [code, ...expected] of [
  ['1203K', 17, 40, 12, 7.93, 2.45, 12000, 16000, 0.076],
  ['2208', 40, 80, 23, 17.2, 9.45, 6300, 8000, 0.53],
  ['1309K', 45, 100, 25, 37.7, 16, 5000, 6300, 0.96],
  ['2212K', 60, 110, 28, 26.2, 16.8, 4500, 5600, 1.15]
 ]) {
  const b = C.validate(byCode.get(code), '', 'Catalog-derived');
  assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, B.speedLimit(b, 'grease'), B.speedLimit(b, 'oil'), b.mass], expected, code);
 }
});

test('LYC DX62 and DXN62 clutches preserve N-to-kN ratings and exact variants', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11632258)).digest('hex'),
  '4affee27f8154ee60f58f5c1963c9cb50adaec4ed1a9772a0d1b9716c32b189a');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_one_way.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, row]));
 assert.equal(rows.length, 24);
 assert.equal(byCode.size, 24);
 for (const [size, dxSeal, dxnSeal, d, D, width, Cn, C0n, torque, rpm] of [
  ['6203', 'RS', 'RS', 17, 40, 12, 6555, 3175, 40, 3700],
  ['6204', '2RS', '2RS', 20, 47, 14, 7325, 3870, 55, 3200],
  ['6205', 'RS', '2RS', 25, 52, 15, 7980, 4570, 93, 2800],
  ['6206', '2RS', 'RS', 30, 62, 16, 8450, 5290, 130, 2400],
  ['6207', 'RS', '2RS', 35, 72, 17, 9295, 6700, 202, 1900],
  ['6208', '2RS', '2RS', 40, 80, 18, 9295, 6700, 200, 1900]
 ]) {
  for (const code of ['DX'+size, 'DX'+size+'-'+dxSeal, 'DXN'+size, 'DXN'+size+'-'+dxnSeal]) {
   const row = byCode.get(code);
   assert.ok(row, code);
   const b = C.validate(row, '', 'Catalog-derived');
   assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, b.limiting], [d, D, width, Cn/1000, C0n/1000, rpm], code);
   assert.deepEqual([row.grease, row.oil, row.mass, row.pdf_page], ['', '', '', '217'], code);
   assert.strictEqual(row.note.includes('Published torque '+torque+' N·m.'), true);
   assert.equal(b.family, 'One-way clutch');
   assert.equal(B.familyType(b.family), null);
  }
 }
 const clutch = C.validate(byCode.get('DXN6203-RS'), '', 'Catalog-derived');
 const dims = {d:17,maxD:40,maxB:12,P:1,P0:1,rpm:1000,target:1,safety:1,mode:'general'};
 assert.equal(B.screen([clutch], dims).length, 0);
});

test('LYC 1206TN1 uses the exact online catalogue row', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11640209)).digest('hex'),
  '952186769d0cb26a7405975e7302f1a142e10c07fb0fb2c180f803286cf1368e');
 const [row] = C.parseCSV(fs.readFileSync(path.join(root, 'data/lyc_self_aligning_online.csv'), 'utf8'));
 const b = C.validate(row, '', 'Catalog-derived');
 assert.equal(b.code, '1206TN1');
 assert.equal(b.family, 'Self-aligning ball');
 assert.deepEqual([b.d, b.D, b.B, b.C, b.C0, b.grease, b.oil, b.mass], [30, 62, 16, 15.6, 5.85, 9000, 11701, null]);
 assert.equal(b.source, 'LYC online self-aligning ball bearing catalogue');
 assert.equal(b.url, 'https://www.lycbearing.com/products/self-aligning-ball-bearings/');
 assert.equal(row.pdf_page, '');
});

test('INA TPI 108 yoke rollers retain variant ratings and continuous grease speeds', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11640502)).digest('hex'),
  '2239f8946e65172134b205d95f195ced3f33264902a59a33ab99fb8f21e81dc1');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/ina_yoke_track_rollers.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, row]));
 assert.equal(rows.length, 45);
 assert.equal(byCode.size, 45);
 assert.equal(rows.filter(r => r.code.endsWith(' PP')).length, 26);
 assert.ok(!byCode.has('NATV 12'));
 for (const [code, ...values] of [
  ['NATR 8', 8, 24, 15, 5.5, 6.4, 0.81, 7500, 0.041],
  ['NATR 8 PP', 8, 24, 15, 5.5, 6.4, 0.81, 7500, 0.038],
  ['NATR 12', 12, 32, 15, 6.9, 8.8, 1.11, 4500, 0.071],
  ['NATV 12 PP', 12, 32, 15, 9.7, 15.4, 1.92, 1800, 0.069],
  ['NATV 50 PP', 50, 90, 32, 40.5, 93, 11.6, 550, 0.969]
 ]) {
  const bearing = C.validate(byCode.get(code), '', 'Catalog-derived');
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0, bearing.Pu, B.speedLimit(bearing, 'grease'), bearing.mass], values, code);
  assert.equal(B.speedLimit(bearing, 'oil'), null);
  assert.equal(B.speedLimit(bearing, 'general'), null);
  assert.equal(bearing.url, 'https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi108_gb_gb.pdf#page=11');
 }
});

test('INA TPI 108 stud rollers retain their assembly dimensions and collar variants', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11661620)).digest('hex'),
  '273244df2fd2094386f7be6eb386868048472e367fca6317aff2ea582371d117');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/ina_stud_track_rollers.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, row]));
 assert.equal(rows.length, 52);
 assert.equal(byCode.size, 52);
 assert.equal(rows.filter(row => row.code.startsWith('KRE ')).length, 14);
 assert.equal(rows.filter(row => row.code.endsWith(' SK')).length, 2);
 for (const [code, page, ...values] of [
  ['KR 16 PP', 12, 6, 16, 28, 3.15, 3.3, 0.41, 14000, 0.018],
  ['KRE 16 PP', 12, 6, 16, 28, 3.15, 3.3, 0.41, 14000, 0.020],
  ['KR 19 PP SK', 12, 8, 19, 32, 3.5, 3.9, 0.485, 11000, 0.029],
  ['KRE 72 PP', 14, 24, 72, 80, 28, 53, 6.7, 1900, 1.038],
  ['KRV 90 PP', 14, 30, 90, 100, 53, 130, 16.9, 850, 2.003]
 ]) {
  const row = byCode.get(code);
  const bearing = C.validate(row, '', row.status);
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0, bearing.Pu, B.speedLimit(bearing, 'grease'), bearing.mass], values, code);
  assert.equal(Number(row.page), page);
  assert.equal(Number(row.pdf_page), page + 2);
  assert.equal(bearing.url, 'https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi108_gb_gb.pdf#page=' + (page + 2));
  assert.equal(B.speedLimit(bearing, 'oil'), null);
  assert.equal(B.speedLimit(bearing, 'general'), null);
  assert.equal(B.familyType(bearing.family), null);
  assert.deepEqual(B.screen([bearing], {d:bearing.d,maxD:bearing.D,maxB:bearing.B,P:1,P0:1,rpm:500,target:1,safety:1,mode:'grease'}), []);
 }
 assert.match(byCode.get('KRE 72 PP').note, /28 mm diameter × 22 mm width with 1 mm eccentricity/);
 assert.match(byCode.get('KR 19 PP SK').note, /Relubrication unavailable/);
});

test('INA axial cylindrical roller assemblies retain axial ratings and lubricant-specific speeds', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11688481)).digest('hex'),
  '39688c8a2242f04c04887e04d87c9a450078cf7de46016dff2d1b04ac6611767');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/ina_axial_cylindrical_rollers.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, row]));
 assert.equal(rows.length, 106);
 assert.equal(byCode.size, 106);
 for (const [series, count] of [['811', 34], ['812', 29], ['893', 19], ['894', 24]]) {
  assert.equal(rows.filter(row => row.code.startsWith(series)).length, count);
 }
 for (const row of rows) {
  const bearing = C.validate(row, '', row.status);
  assert.equal(B.speedLimit(bearing, 'grease'), B.speedLimit(bearing, 'oil') / 4, row.code);
  assert.equal(B.speedLimit(bearing, 'general'), null);
  assert.equal(bearing.family, 'Cylindrical roller thrust');
  assert.equal(B.familyType(bearing.family), 'roller');
 }
 for (const [code, page, pdfPage, ...values] of [
  ['81102-TV', 766, 7, 15, 28, 9, 14.4, 28.5, 4, 6300, 3350, 13400, 0.024],
  ['81226-TV', 770, 11, 130, 190, 45, 480, 1520, 143, 710, 450, 1800, 3.98],
  ['89318-M', 768, 9, 90, 155, 39, 335, 1200, 108, 980, 587.5, 2350, 3.63],
  ['89464-M', 772, 13, 320, 580, 155, 5500, 19900, 1430, 185, 160, 640, 203]
 ]) {
  const row = byCode.get(code);
  const bearing = C.validate(row, '', row.status);
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0, bearing.Pu, bearing.reference, bearing.grease, bearing.oil, bearing.mass], values, code);
  assert.equal(Number(row.page), page);
  assert.equal(Number(row.pdf_page), pdfPage);
  assert.equal(bearing.url, 'https://handel.pro/content/catalog/acb0603d-3d4d-49a0-acd8-a4dd829d6936/EN/Axialcylindrica-1.pdf#page=' + pdfPage);
 }
});

test('INA NX, NKX and NKXR preserve separate component ratings and lubricant variants', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11735313)).digest('hex'),
  'bd2907d4642c1fc7688e086d267b8f8663d926d0b8363e764b62c60a1fc1dc96');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/ina_combined_needle_rollers.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, C.validate(row, '', row.status)]));
 assert.equal(rows.length, 62);
 assert.equal(byCode.size, 62);
 for (const [prefix, count] of [['NX', 18], ['NKX', 26], ['NKXR', 18]]) {
  assert.equal(rows.filter(row => row.code.replace(/\d.*/, '') === prefix).length, count);
 }
 for (const oil of [...byCode.values()].filter(row => row.oil != null)) {
  const grease = byCode.get(oil.code.replace(/^([A-Z]+\d+)/, '$1-Z'));
  assert.equal(B.speedLimit(grease, 'grease'), oil.oil * 0.6, grease.code);
  assert.equal(B.speedLimit(grease, 'oil'), null);
  assert.equal(B.speedLimit(oil, 'grease'), null);
  for (const bearing of [oil, grease]) {
   assert.equal(B.familyType(bearing.family), null);
   assert.equal(B.isRacewayCombined(bearing.family), true);
   assert.equal(B.speedLimit(bearing, 'general'), null);
  }
 }
 const nx = byCode.get('NX7-TV');
 assert.deepEqual([nx.d, nx.D, nx.B, nx.C, nx.C0, nx.Pu, nx.oil, nx.mass], [7, 14, 18, 3.25, 2.65, 0.41, 15000, 0.014]);
 const nkx = byCode.get('NKX25-Z');
 assert.deepEqual([nkx.d, nkx.D, nkx.B, nkx.C, nkx.C0, nkx.Pu, nkx.grease, nkx.mass], [25, 37, 30, 21.3, 30.5, 5.3, 3480, 0.132]);
 assert.match(nkx.note, /D2 max 43\.2 mm.*Ca 19\.6 kN, C0a 37\.5 kN, Cua 1\.79 kN/);
 const nkxr = byCode.get('NKXR15-Z');
 assert.deepEqual([nkxr.d, nkxr.D, nkxr.B, nkxr.reference, nkxr.grease, nkxr.mass], [15, 24, 23, 6500, 5520, 0.045]);
 assert.match(nkxr.note, /Ca 14\.4 kN, C0a 28\.5 kN, Cua 4 kN/);
 assert.equal(nkxr.url, 'https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=186');
 assert.deepEqual(B.screen([nkxr], {d:15,maxD:24,maxB:23,P:1,P0:1,rpm:500,target:1,safety:1,mode:'grease'}), []);
});

test('INA full-complement yoke rollers retain mounting widths and the radial rating basis', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11769313)).digest('hex'),
  'de2e8dd31a58148910c22a7ee49ce64cd4ebc0d468a96f2bcb62d68f11f27f0b');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/ina_full_complement_yoke_rollers.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, C.validate(row, '', row.status)]));
 assert.equal(rows.length, 47);
 assert.equal(byCode.size, 47);
 for (const [prefix, count] of [['NUTR',18],['PWTR',18],['NNTR',11]]) {
  assert.equal(rows.filter(row => row.code.startsWith(prefix)).length, count);
 }
 assert.ok(rows.every(row => !row.code.endsWith('-RR')));
 for (const [code, pdfPage, ...values] of [
  ['NUTR15', 366, 15, 35, 19, 15, 16.8, 2.22, 6500, 0.099],
  ['PWTR15-2RS', 366, 15, 35, 19, 11.6, 11.3, 1.78, 6000, 0.099],
  ['PWTR50110-2RS', 367, 50, 110, 32, 59, 82, 11, 1100, 1.69],
  ['NNTR130X310X146-2ZL', 365, 130, 310, 146, 1020, 1600, null, 240, 65.2]
 ]) {
  const bearing = byCode.get(code);
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0, bearing.Pu, B.speedLimit(bearing, 'grease'), bearing.mass], values, code);
  assert.equal(B.speedLimit(bearing, 'oil'), null);
  assert.equal(B.speedLimit(bearing, 'general'), null);
  assert.equal(bearing.url, 'https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=' + pdfPage);
 }
 assert.match(byCode.get('NUTR15').note, /Fr per 8\.6 kN and F0r per 16\.8 kN/);
 assert.match(byCode.get('NNTR130X310X146-2ZL').note, /crown radius 15,000 mm.*Outer ring width 144 mm/);
});

test('URB deep groove balls retain printed variants and lubricant-specific speeds', () => {
 const path = require('node:path');
 const raw = fs.readFileSync(path.join(root, 'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(historicalPrefix(raw, 11792529)).digest('hex'),
  '9eb9a94dcceaad2748fa64cb38a381f1ab4d088e12550b09d192ec3d40571ab7');
 const rows = C.parseCSV(fs.readFileSync(path.join(root, 'data/urb_deep_groove.csv'), 'utf8'));
 const byCode = new Map(rows.map(row => [row.code, C.validate(row, '', row.status)]));
 assert.equal(rows.length, 85);
 assert.equal(byCode.size, 85);
 for (const [prefix, count] of [['60',26],['62',30],['63',29]]) {
  assert.equal(rows.filter(row => row.code.startsWith(prefix)).length, count);
 }
 for (const [code, pdfPage, ...values] of [
  ['6202 TN', 94, 15, 35, 11, 7.65, 3.75, 19000, 24000, 0.046],
  ['6205', 96, 25, 52, 15, 14, 7.9, 12000, 15000, 0.142],
  ['6205 2ZR', 96, 25, 52, 15, 14, 7.9, 12000, null, 0.142],
  ['6205 2RSR', 96, 25, 52, 15, 14, 7.9, 8000, null, 0.142],
  ['6210 2RSR', 100, 50, 90, 20, 35.1, 23.2, 4500, null, 0.46]
 ]) {
  const bearing = byCode.get(code);
  assert.deepEqual([bearing.d, bearing.D, bearing.B, bearing.C, bearing.C0, B.speedLimit(bearing, 'grease'), B.speedLimit(bearing, 'oil'), bearing.mass], values, code);
  assert.equal(B.speedLimit(bearing, 'general'), null);
  assert.equal(bearing.url, 'https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=' + pdfPage);
 }
 assert.ok(!byCode.has('62210 2RSR'));
});

test('CSV import requires decimal notation and complete headers',()=>{
 const row=seed.records[0];
 for(const value of ['0x20','0b101','0o10','1,000','Infinity','NaN','1_000','5 kN'])assert.throws(()=>C.validate({...row,C:value}),/decimal numeric notation/);
 for(const [value,expected] of [['1e2',100],['.5',0.5],['+12.0',12],['12.',12]])assert.equal(C.validate({...row,C:value}).C,expected);
 for(const text of ['brand,code\n','code,family,d,D,B,C,C0,source,\n','code,code\n'])assert.throws(()=>C.importCSV(text,''));
 assert.throws(()=>C.validate({...row,brand:''},'  '),/brand is required/);
 for(const url of ['https://?','https://user:pass@example.com','https://example.com\\evil'])assert.throws(()=>C.validate({...row,url}),/valid HTTP/);
 assert.equal(C.validate({...row,url:'https://example.com/catalog.pdf#page=2'}).url,'https://example.com/catalog.pdf#page=2');
});
test('composite identities cannot collide at a delimiter',()=>{
 const row=seed.records[0],a={...row,brand:'A|B',code:'C'},b={...row,brand:'A',code:'B|C'};
 assert.notEqual(C.key(a),C.key(b));assert.equal(C.key({...a,brand:' a|b ',code:' c '}),C.key(a));
 const result=C.importCSV(C.csv([a,b]),'');assert.equal(result.errors.length,0);assert.equal(result.records.length,2);
});
test('unreviewed imported family labels are excluded from life screening',()=>{
 for(const family of ['Ball screw','Roller chain','Unknown ball bearing','Roller coupling','Combined needle roller / axial cylindrical roller','Stud-type track roller'])assert.equal(B.familyType(family),null);
 assert.equal(B.familyType(' Deep Groove Ball '),'ball');assert.equal(B.familyType('Cylindrical roller'),'roller');
 const records=C.importCSV(fs.readFileSync(require('path').join(root,'dist/catalog.csv'),'utf8'),'').records;
 // All bundled labels retain exactly the previous eligibility classification.
 for(const family of new Set(records.map(r=>r.family))){const ball=/ball/i.test(family),roller=/roller/i.test(family);const old=B.isStudTrackRoller(family)||B.isRacewayCombined(family)||ball===roller?null:ball?'ball':'roller';assert.equal(B.familyType(family),old,family);}
 const r={...seed.records[0],family:'Ball screw',d:25,D:52,B:15,C:100,C0:50,limiting:10000};
 assert.equal(B.screen([r],{d:25,maxD:65,maxB:20,P:2,P0:2,rpm:1500,target:1,safety:1.5,mode:'grease'}).length,0);
});


test('duty remains stable for extreme finite loads and stationary segments',()=>{
 const relative=(actual,expected)=>assert.ok(Math.abs(actual/expected-1)<1e-12,actual+' != '+expected);
 for(const type of ['ball','roller'])for(const scale of [1e-200,1,1e200]){
  const d=B.duty([{hours:1,rpm:100,P:scale,P0:2},{hours:2,rpm:100,P:2*scale,P0:3},{hours:1,rpm:0,P:1e300,P0:9}],type);
  const p=B.exponent(type);relative(d.equivalentP,scale*((1+2*2**p)/3)**(1/p));relative(d.meanRPM,75);assert.equal(d.peakP0,9);assert.equal(d.totalTurns,18000);assert.equal(d.totalHours,4);
 }
 const d=B.duty([{hours:1,rpm:1e-200,P:1e200,P0:1},{hours:1,rpm:1e100,P:1e-100,P0:1}],'ball');relative(d.equivalentP,1e100);
 assert.throws(()=>B.duty([{hours:1e300,rpm:1e300,P:1,P0:1}],'ball'),/numerical range/);
});
test('speed mode is explicit even for empty screening results',()=>{
 const r={grease:1000,oil:2000,limiting:3000};assert.equal(B.speedLimit(r,'grease'),1000);assert.equal(B.speedLimit(r,'oil'),2000);assert.equal(B.speedLimit(r,'general'),3000);
 for(const mode of [undefined,null,'','water','Grease']){assert.throws(()=>B.speedLimit(r,mode),/Choose grease/);assert.throws(()=>B.screen([],{d:25,maxD:60,maxB:20,P:2,P0:2,rpm:1500,target:5,safety:1.5,mode}),/Choose grease/);}
});


test('rating life recovers representable results after extreme intermediate arithmetic',()=>{
 const relative=(actual,expected)=>assert.ok(Math.abs(actual/expected-1)<1e-12,actual+' != '+expected);
 const x=B.life({...base,C:1e102,P:1,rpm:1e307,target:1e10,a1:1,aISO:1});
 relative(x.millionRev,1e306);relative(x.hours,1e5/60);relative(x.requiredC,Math.exp((Math.log(6)+312*Math.LN10)/3)); // target turns = 6e312
 const y=B.life({...base,C:1e-100,P:1,rpm:1e-300,target:1e-30,a1:1e-310,aISO:1e300});
 relative(y.hours,1e6/60);relative(y.modified,(1e6/60)*1e-10);relative(y.requiredC,Math.exp((Math.log(6)-335*Math.LN10)/3));
 const z=B.life({...base,C:1e-100,P:1,rpm:1e-20,target:1,a1:1e-100,aISO:1e300});
 relative(z.modified,(1e6/60)*1e-80);
 assert.throws(()=>B.life({...base,C:1e300,P:1}),RangeError);
});
test('detailed screening retains valid matches and reports numerical exclusions',()=>{
 const v={d:25,maxD:65,maxB:20,P:2,P0:2,rpm:1500,target:1,safety:1.5,mode:'grease'};
 const good={brand:'Test',code:'good',family:'Deep groove ball',d:25,D:52,B:15,C:100,C0:50,grease:10000};
 const extreme={...good,code:'extreme',C:1e300};
 const result=B.screenDetailed([extreme,good],v);
 assert.deepEqual(result.matches.map(x=>x.r.code),['good']);assert.deepEqual(result.excluded.map(x=>x.r.code),['extreme']);
 assert.match(result.excluded[0].reason,/numerical range/);assert.throws(()=>B.screen([extreme,good],v),RangeError);
 assert.throws(()=>B.screenDetailed([good],{...v,P:0}));assert.throws(()=>B.screenDetailed([{...good,C:0}],v));
 assert.equal(B.screenDetailed([{...extreme,grease:100}],v).excluded.length,0);
});
test('speed-order warnings preserve source limits and screen outcomes',()=>{
 const records=C.importCSV(fs.readFileSync(require('path').join(root,'dist/catalog.csv'),'utf8'),'').records;
 const flagged=records.filter(B.speedWarning);assert.equal(flagged.length,8);
 assert.deepEqual(flagged.map(r=>r.code).sort(),['618/710MA/C9','21313','306/22','NNU4148M','QJ234N2','NU10/600 M','NF310','NP5220 MNA'].sort());
 for(const r of flagged){assert.equal(B.speedLimit(r,'grease'),r.grease);assert.equal(B.speedLimit(r,'oil'),r.oil);assert.match(B.speedWarning(r),/confirm both limits/);}
 assert.equal(B.speedWarning({grease:100,oil:200}),'');assert.equal(B.speedWarning({grease:100,oil:null}),'');
});


test('diagnostic harmonics have finite values and dimensionless orders',()=>{
 const v={rpm:1800,z:8,element:8,pitch:40,angle:0,harmonics:10};
 const {fundamentals,rows}=B.frequencyHarmonics(v);assert.equal(rows.length,60);
 for(const r of rows){near(r.hz,fundamentals[r.signature]*r.harmonic);near(r.order,r.hz/fundamentals.shaft);}
 near(B.frequency({...v,element:8e307,pitch:1.6e308}).BSF,22.5);
 assert.throws(()=>B.frequency({...v,z:Number.MAX_SAFE_INTEGER+1}));
 assert.throws(()=>B.frequencyHarmonics({...v,rpm:1e308,z:100,harmonics:10}),RangeError);
 for(const harmonics of [0,11,1.5])assert.throws(()=>B.frequencyHarmonics({...v,harmonics}));
});
test('spreadsheet-safe CSV export preserves exact text on direct reimport',()=>{
 const a={...seed.records[0],brand:'=Test',code:'+001',note:'@note, "quoted"',source:'-source'},b={...a,code:"'+001",note:'ordinary'};
 const csv=C.csv([a,b]);assert.match(csv,/bw_escaped_fields/);assert.match(csv,/"'\+001"/);
 const result=C.importCSV(csv,'');assert.equal(result.errors.length,0);assert.deepEqual(result.records,[C.validate(a),C.validate(b)]);
 const forged=csv.replace('brand;code;source;note','C');assert.equal(C.importCSV(forged,'').errors.length,1);
 assert.ok(!C.csv(seed.records).split('\r\n')[0].includes('bw_escaped_fields'));
});
test('saved import recovery retains valid rows and reports invalid or duplicate records',()=>{
 const a={...seed.records[0],brand:'Test',code:'Saved'},bad={...a,code:'Bad',C:0};
 const result=C.restoreStored(seed.records,[a,bad,null,a,seed.records[0]]);
 assert.deepEqual(result.added,[C.validate(a)]);assert.equal(result.invalid,2);assert.equal(result.skipped,2);
 assert.throws(()=>C.restoreStored(seed.records,{}),/not an array/);
});


test('URB self-aligning ball catalogue extends the previous catalogue without changes',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,11819207)).digest('hex'),'f58b8bf70976688ce2ae2a46ea11278ffaa342a930847eb532882ffa0e703396');
 const rows=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_self_aligning.csv'),'utf8'),'').records;
 assert.equal(rows.length,183);assert.equal(new Set(rows.map(C.key)).size,183);
 for(const [page,count] of [['122',38],['123',41],['124',41],['125',41],['126',22]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['1300','122',10,35,11,7.2,1.6,20000,26000,null],['2207 RSR','123',35,72,23,15.8,5.15,5300,null,0.4],['2210 K2RSR','124',50,90,23,22.9,8.1,4000,null,0.59],['2315 KM','125',75,160,55,123,42.8,3400,4000,4.7],['2320 K','126',100,215,73,193,73.4,2400,3000,12.5]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'ball');
 }
 assert.match(byCode.get('1300').note,/withheld/);
});


test('URB angular contact catalogue preserves prior records and exact variants',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,11875610)).digest('hex'),'0cca4810936cfa9b7c5f0507ec8f05767b3daef293031cc3fd1bf7b65f2d8b9d');
 const rows=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_angular.csv'),'utf8'),'').records;
 assert.equal(rows.length,126);assert.equal(new Set(rows.map(C.key)).size,126);
 for(const page of ['142','143','144'])assert.equal(rows.filter(r=>r.page===page).length,42);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['7200B','142',10,30,9,4.95,2.5,19000,28000,0.031],['7309 BTN','143',45,100,25,36.1,26.2,6300,8500,0.813],['7309B','143',45,100,25,58.3,40.1,5600,7500,0.9],['7315BMAP6','144',75,160,37,125,97.3,3400,4500,3.3],['7322B','144',110,240,50,248,229,2000,3000,10.53]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'ball');
 }
});


test('URB angular contact singles and matched pairs preserve source dimensions and ratings',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,11920643)).digest('hex'),'276599bbb872a366fd7124fd4ddb6df1d17fed1b4899ea2b7f30bf31b00e2a02');
 const rows=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_angular_pairs.csv'),'utf8'),'').records;
 assert.equal(rows.length,177);assert.equal(new Set(rows.map(C.key)).size,177);
 for(const [page,count] of [['145',13],['146',38],['147',36],['148',40],['149',39],['150',11]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 assert.equal(rows.filter(r=>r.family==='Matched angular contact ball pair').length,164);
 for(const [code,page,...values] of [['7322BP5','145',110,240,50,248,229,2000,3000,10.53],['7202BDT','146',15,35,22,12,7.8,14000,20000,0.096],['7309BDF','147',45,100,50,94.4,80.2,4480,6000,1.803],['7314BP6DT','148',70,150,70,185,172,3400,4500,5.503],['71916CTAP4DT','149',80,110,32,55.1,69.2,4000,5300,0.736],['72840CMAP4DB','150',200,250,60,165,282,1400,2000,6.863]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'ball');
 }
 for(const code of ['7228BDT','7230BDB','7230BMDB','7330BMDF','7330BMP5DT','7306BQFC'])assert.ok(!byCode.has(code));
});


test('URB cylindrical roller catalogue preserves previous data and facing-page masses',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,11986705)).digest('hex'),'e8b3074fe36050c924fd0e4e8bdf05b691d9b6fe2b371042b55ffff2a133e2a3');
 const rows=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical.csv'),'utf8'),'').records;
 assert.equal(rows.length,99);assert.equal(new Set(rows.map(C.key)).size,99);
 for(const page of ['160','162','164'])assert.equal(rows.filter(r=>r.page===page).length,33);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NJ202 E','160',15,35,11,12.7,10.4,18000,22000,0.05],['NJ204 ETN','160',20,47,14,27.5,24.7,13000,16000,0.12],['NUP2304 EM','162',20,52,21,41.5,39,11000,14000,0.33],['NJ305 ETN','162',25,62,17,41.6,37.4,9500,12000,0.24],['NU2206 ETN','164',30,62,20,52,54,9500,12000,0.26],['NJ2306 EM','164',30,72,27,73.5,75,8500,10000,0.63]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/thrust collar not included/);
 }
 assert.ok(rows.every(r=>!r.code.startsWith('HJ')));
});


test('URB cylindrical roller continuation preserves prior data and exact variants',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12026729)).digest('hex'),'26f4c10dd84bc64d0b9620ac2f7c81425648233d4fb453038db0c0bebddaeb82');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_166_171.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,99);assert.equal(new Set(rows.map(C.key)).size,99);
 for(const page of ['166','168','170'])assert.equal(rows.filter(r=>r.page===page).length,33);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['N406 M','166',30,90,23,65,57.8,7000,8500,0.87],['NJ207 ETN','166',35,72,17,53,54,8500,10000,0.32],['NJ2208 ETN','168',40,80,23,73.6,79.6,7500,9000,0.51],['NUP2308 EM','168',40,90,33,112,120,6300,7500,1.27],['NU209 ETN','170',45,85,19,63.2,67,7000,8500,0.44],['NUP409 M','170',45,120,29,113,109,5000,6000,1.7]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/thrust collar not included/);
 }
 assert.ok(rows.every(r=>!r.code.startsWith('HJ')));
});


test('URB cylindrical roller pages 172–177 preserve prior data and variant-specific ratings',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12066512)).digest('hex'),'1a5d87966115d7a5533642719e77260c2cf87a98c8c78c1f0614283678dcf957');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_172_177.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,99);assert.equal(new Set(rows.map(C.key)).size,99);
 for(const page of ['172','174','176'])assert.equal(rows.filter(r=>r.page===page).length,33);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NJ210 ETN','172',50,90,20,64.4,72.2,6700,8000,0.51],['NUP310 EM','172',50,110,27,110,114,5300,6300,1.31],['NU311 ETN','174',55,120,29,143,150,5000,6000,1.5],['NJ1011 M','174',55,90,18,37.7,43.8,8000,9500,0.47],['NU2212 EM','176',60,110,28,129,153,5600,6700,1.27],['N213','176',65,120,23,108,120,5300,6300,1.06]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/thrust collar not included/);
 }
 assert.ok(rows.every(r=>!r.code.startsWith('HJ')));
});


test('URB cylindrical roller pages 178–183 preserve prior data and variant-specific ratings',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12106345)).digest('hex'),'80f2e425b81855f00449f9bc1a06fef03fdac5dba7b06e91061fbbbc0b84f0f0');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_178_183.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,99);assert.equal(new Set(rows.map(C.key)).size,99);
 for(const page of ['178','180','182'])assert.equal(rows.filter(r=>r.page===page).length,33);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NU213 EM6','178',65,120,23,108,120,5300,6300,1.19],['NJ313 EM','178',65,140,33,180,190,4300,5000,2.49],['NJ2314 EM6','180',70,150,50,275,325,3800,4500,4.53],['NU2214 EM','180',70,125,31,156,196,4800,5600,1.97],['NP1016 MB','182',80,125,16.5,68.2,85.2,5200,6200,1.05],['NU316 ETN','182',80,170,39,255,275,3600,4300,3.93]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/thrust collar not included/);
 }
 assert.ok(rows.every(r=>!r.code.startsWith('HJ')));
});


test('URB cylindrical roller pages 184–189 preserve prior data and variant-specific ratings',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12146308)).digest('hex'),'f64cb6b5d813f98ab84110f9cc44497022f36b4bf935cc9c29a8e2041c2ae9a7');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_184_189.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,99);assert.equal(new Set(rows.map(C.key)).size,99);
 for(const page of ['184','186','188'])assert.equal(rows.filter(r=>r.page===page).length,33);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NUP217 E','184',85,150,28,165,194,4300,5000,1.9],['NUP217 EM','184',85,150,28,165,114,4300,5000,2.23],['NU318 ETN','186',90,190,43,329,374,3200,3800,5.5],['NJ2318 EM','186',90,190,64,430,530,3200,3800,9.02],['NU2220 EM','188',100,180,46,335,440,3000,3800,5.23],['NJ2220 EM','188',100,180,46,335,440,3000,3600,5.23]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/thrust collar not included/);
 }
 assert.ok(rows.every(r=>!r.code.startsWith('HJ')));
});


test('URB cylindrical roller pages 190–195 preserve prior data and variant-specific ratings',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12186312)).digest('hex'),'569c67d44c2b5b0b5034258a95292da76e0350b4acb6eb398431c21143a4d358');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_190_195.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,99);assert.equal(new Set(rows.map(C.key)).size,99);
 for(const page of ['190','192','194'])assert.equal(rows.filter(r=>r.page===page).length,33);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NJ320 EM','190',100,215,47,380,425,3000,3600,8.61],['NJ321 EM','190',105,225,49,335,380,2600,3200,10.03],['NU224 EM6','192',120,215,40,335,415,2600,3200,6.4],['NJ2322 EM','192',110,240,80,630,800,2200,2800,19.4],['NUP424 M','194',120,310,72,673,770,1800,2200,31.3],['NUP326 EM6','194',130,280,58,570,670,2000,2600,20.15]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/thrust collar not included/);
 }
 assert.ok(rows.every(r=>!r.code.startsWith('HJ')));
});


test('URB cylindrical roller pages 196–201 preserve prior data and variant-specific ratings',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12226419)).digest('hex'),'d5c738d01bfd5266945816237af18c724b5bf7255f5745e20c78831fccae191e');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_196_201.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,99);assert.equal(new Set(rows.map(C.key)).size,99);
 for(const page of ['196','198','200'])assert.equal(rows.filter(r=>r.page===page).length,33);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NU2326 EM','196',130,280,93,915,1220,1900,2400,29.6],['NJ328 M','196',140,300,62,670,800,1900,2400,22.21],['NJ1032 M','198',160,240,38,245,355,2400,3000,6],['NJ332 EM','198',160,340,68,865,1060,1600,1900,32.1],['N334 EM','200',170,360,72,800,1020,1600,1900,38],['NU334 EM','200',170,360,72,928,1150,1600,1900,38],['NJ2238 M','200',190,340,92,854,1338,1600,1900,37.6]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/thrust collar not included/);
 }
 assert.ok(rows.every(r=>!r.code.startsWith('HJ')));
});


test('URB cylindrical roller pages 202–207 preserve prior data and variant-specific ratings',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12266666)).digest('hex'),'1054f3fdfec5e251264ea656bd0b4f38d32151b604d6d214ea5bc2e2371e7a70');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_202_207.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,71);assert.equal(new Set(rows.map(C.key)).size,71);
 for(const [page,count] of [['202',33],['204',33],['206',5]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NU2338 EM6','202',190,400,132,1789,1635,1400,1700,83.5],['NUP2338 EM6','202',190,400,132,1789,2628,1400,1700,85.8],['NJ340 M','202',200,420,80,1300,1695,1400,1700,57.5],['NU1080 M','204',400,600,90,1380,2368,950,1200,92.5],['NUP1080 M','204',400,600,90,1400,2368,950,1200,105.2],['NU10/600 M','206',600,870,118,2750,5050,580,480,240],['NU19/710 M','206',710,950,106,2080,4400,600,700,219]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/thrust collar not included/);
 }
 assert.ok(rows.every(r=>!r.code.startsWith('HJ')));
});


test('URB full complement cylindrical roller pages 208–213 retain source variants and withhold ambiguous optional fields',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12295678)).digest('hex'),'1bbfb480e00e776eeef9537f16c713fdc0661154ce99a33bca1b775e736c718b');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_full_complement_208_213.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,69);assert.equal(new Set(rows.map(C.key)).size,69);
 for(const page of ['208','210','212'])assert.equal(rows.filter(r=>r.page===page).length,23);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NC2904 V','208',20,37,11,16,18.5,4800,9000,0.06],['NCF3005 V','208',25,47,16,37.4,46.9,null,null,null],['NJ2305 VH','208',25,62,24,68.2,82.8,null,null,null],['NC3008 V','208',40,68,21,66,87.4,2400,4500,0.32],['NCF3008 V','208',40,68,21,65,86,2400,4500,0.3],['NCF2911V','210',55,80,16,42,60,1800,3800,0.27],['NCF2917 V','212',85,120,22,105,168,1100,2400,0.78],['NCF3017 V','212',85,130,34,195,295,1100,2200,1.55],['NJ2317 VH','212',85,180,60,482,695,900,1800,7.3]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');
 }
 assert.equal(rows.filter(r=>r.grease===null||r.oil===null||r.mass===null).length,2);
 for(const code of ['NCF3005 V','NJ2305 VH'])assert.match(byCode.get(code).note,/withheld pending exact variant confirmation/);
});


test('URB full complement cylindrical roller pages 214–219 preserve prior data and exclude conflicting dimensions',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12323825)).digest('hex'),'16e9698ab5d9ed1fe4e5e8da7cb43b4f2cd00bb3fa09cbcda2f7b14da4eeee7c');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_full_complement_214_219.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,68);assert.equal(new Set(rows.map(C.key)).size,68);
 for(const [page,count] of [['214',23],['216',23],['218',22]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));assert.equal(byCode.has('NJ2336 VH'),false);
 for(const [code,page,...values] of [['NC2918 V','214',90,125,22,105,172,1100,2400,0.9],['NJ2322 VH','214',110,240,80,830,1060,700,1400,17.7],['NC2932 V','216',160,220,36,297,524,630,1300,4],['NCF2932 V','216',160,220,36,297,524,630,1300,4.05],['NCF3032 V','218',160,240,60,580,970,600,1100,9.1],['NJ2338 VH','218',190,400,132,2080,2900,400,700,80]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');
 }
 for(const r of rows){assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);}
});


test('URB full complement cylindrical roller pages 220–225 preserve prior data and exact variants',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12351654)).digest('hex'),'de6f7f52110f658073f3444683f69e75df9c40f39650accf318fe19697ccde97');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_full_complement_220_225.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,69);assert.equal(new Set(rows.map(C.key)).size,69);
 for(const page of ['220','222','224'])assert.equal(rows.filter(r=>r.page===page).length,23);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NC1840 V','220',200,250,24,176,335,560,1100,3],['NJ2340 VH','220',200,420,138,2290,3680,320,600,91.6],['NC2972 V','222',360,480,72,1230,2580,280,530,36.8],['NCF2972 V','224',360,480,72,1230,2580,280,530,36.5],['NCF2884 V','224',420,520,60,945.6,2329,240,480,28.5],['NCF1896 V','224',480,600,56,935,1920,190,400,35.5]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);assert.equal(B.familyType(r.family),'roller');
 }
 for(const r of rows){assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);}
});


test('URB full complement cylindrical roller pages 226–231 preserve prior data and distinguish row configurations',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12379881)).digest('hex'),'caab95dd4640021e06d18b43007a44afe018e58ad361f0f9a6a814c61b0207cc');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_full_complement_226_231.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const [page,count] of [['226',10],['228',20],['230',20]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NCF2996 V','226',480,650,100,2290,4950,180,380,98],['NCF18/750 V','226',750,920,78,1760,4030,110,240,110],['NNCF5005 V','228',25,47,30,55,76.4,3800,7000,0.23],['NNC4912 V','228',60,85,25,76.5,134,1700,3400,0.48],['NNCF4912 V','228',60,85,25,76.5,134,1700,3400,0.46],['NNCL4912 V','228',60,85,25,76.5,134,1700,3400,0.46],['NNCF5026 V','230',130,200,95,704,1380,700,1500,11]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);
 }
 for(const r of rows){assert.equal(r.family,r.page==='226'?'Full complement cylindrical roller':'Double row full complement cylindrical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);}
});


test('URB double-row full complement cylindrical roller pages 232–237 preserve prior data and exact variants',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12400435)).digest('hex'),'df8291ecb1f407d74d37519e31189d5fd43a6e8495899e84052507d5a9d2136a');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_full_complement_232_237.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,60);assert.equal(new Set(rows.map(C.key)).size,60);
 for(const page of ['232','234','236'])assert.equal(rows.filter(r=>r.page===page).length,20);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NNC4928 V','232',140,190,50,265,576,700,1500,4.1],['NNCF4834 V','232',170,215,45,258,631,640,1300,4],['NNCL4834 V','234',170,215,45,258,631,640,1300,4],['NNC4840 V','234',200,250,50,315,799,550,1100,5.7],['NNCF4840 V','236',200,250,50,315,799,550,1100,5.8],['NNCF5048 V','236',240,360,160,1980,4050,450,800,56]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);
 }
 for(const r of rows){assert.equal(r.family,'Double row full complement cylindrical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);}
});

test('URB double-row full complement cylindrical roller pages 238–243 preserve prior data and exact variants',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12425102)).digest('hex'),'d5d77c628b6b597359b8114374534ec71a3dbd18e659bcda2304ba984c38387e');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_full_complement_238_243.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,60);assert.equal(new Set(rows.map(C.key)).size,60);
 for(const page of ['238','240','242'])assert.equal(rows.filter(r=>r.page===page).length,20);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NNC4852 V','238',260,320,60,521,1406,430,820,10.7],['NNCF4852 V','238',260,320,60,521,1406,430,820,10.8],['NNCF5060 V','240',300,460,218,3410,7180,320,600,130],['NNC4972 V','240',360,480,118,1690,4240,300,550,61],['NNCF4972 V','240',360,480,118,1690,4240,300,550,60.5],['NNCF5072 V','242',360,540,243,4290,9570,260,500,195],['NNCF4984 V','242',420,560,140,2235,6000,220,450,99]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);
 }
 assert.ok(!byCode.has('NNCL4972 V'));
 for(const r of rows){assert.equal(r.family,'Double row full complement cylindrical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);}
});

test('URB double-row full complement pages 244–249 preserve prior data and sealed speed basis',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12449864)).digest('hex'),'08394d70426522669272e46f3731230e0f04bf6423212edf3d709d38fa7891a8');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_full_complement_244_249.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,45);assert.equal(new Set(rows.map(C.key)).size,45);
 for(const [page,count] of [['244',19],['246',11],['248',15]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NNCL4984 V','244',420,560,140,2235,6000,220,450,99],['NNC4996 V','244',480,650,170,3270,8420,180,360,170],['NNCF4996 V','246',480,650,170,3270,8420,180,360,166],['NNCF48/530 V','246',530,650,118,2285,5285,180,340,87.2],['NNF5005 2RSRV','248',25,47,30,44.5,65.3,3000,null,0.23],['NNF5024 2RSRV','248',120,180,80,402,745,700,null,6.9]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);
 }
 for(const code of ['NNCF5092 V','NNC48/530 V','NNCL48/530 V','NNC49/530 V','NNCF49/530 V','NNCL49/530 V'])assert.ok(!byCode.has(code),code);
 for(const r of rows){assert.equal(r.family,'Double row full complement cylindrical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.ok(r.grease>0);if(r.page==='248')assert.equal(r.oil,null);else assert.ok(r.oil>=r.grease,r.code);}
});

test('URB cylindrical roller pages 250–255 preserve prior data, pair width and nonstandard variants',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12469084)).digest('hex'),'1d8d4af4a99392b5719abeada0505ed2133e781f2ca84bcd84b6a7e7dbc34eaf');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_250_255.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,91);assert.equal(new Set(rows.map(C.key)).size,91);
 for(const [page,count] of [['250',10],['252',14],['253',33],['254',17],['255',17]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NNF5048 2RSRV','250',240,360,160,1570,3310,340,null,57.5],['WJ+WJP110x215x76 TN','252',110,215,152,911,1438,2600,null,24.36],['WJ+WUJ110/215 M','252',110,215,146,773,1188,2600,null,26.1],['NF310','253',50,110,27,86.9,86.2,8500,6500,1.2],['NJ2214 EM/D125,5','254',70,125.5,31,156,196,4800,5600,2],['N5319 MBP5','254',95.25,133.35,19.05,60.9,83.7,3600,4300,0.85],['NP5220 MNA','255',100,215,47,310,354,2800,2400,8.67],['NU1022/B100 M','255',110,170,100,140,190,3600,4500,3.8]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);
 }
 for(const code of ['WJ+WJP118/240 TN','WJ+WJP119/240 TN','WJ+WJP128/240 TN','WJ+WJP129/240 TN','484416','MR-320-129'])assert.ok(!byCode.has(code),code);
 for(const r of rows){assert.equal(B.familyType(r.family),'roller');assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);if(r.code==='NF5306 NV'){assert.equal(r.grease,null);assert.equal(r.oil,null);assert.match(r.note,/Conflicting catalog entries/);continue;}assert.ok(r.grease>0);if(r.page==='250'||r.page==='252')assert.equal(r.oil,null);else if(['NF310','NP5220 MNA'].includes(r.code))assert.ok(B.speedWarning(r));else assert.ok(r.oil>=r.grease,r.code);}
 assert.equal(byCode.get('WJ+WJP110x215x76 TN').family,'Double row cylindrical roller');assert.match(byCode.get('WJ+WJP110x215x76 TN').note,/overall assembly width 2B = 152 mm/);
});

test('URB nonstandard cylindrical roller pages 256–261 and conflicting source speed limits',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12507151)).digest('hex'),'36860224a301de3dce86f5c12d34c9b86d4cc9037cea30f7d596781718cf328a');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_256_261.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,78);assert.equal(new Set(rows.map(C.key)).size,78);
 for(const [page,count] of [['256',21],['257',15],['258',25],['260',17]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['NU2038 EMC3ZS','256',190,290,60,616,561,1800,2200,14.8],['81N57127 W33','256',406.4,574.675,127,1907,3970,1000,1300,106.47],['N5806 NRP6F2','257',30,67,15,23.4,21.5,10000,12500,0.27],['482307 V','258',34.991,72,20.638,67.6,77.6,1900,4000,0.404],['NUP312 VH','258',60,130,31,175,194,1100,2400,2.147],['NUN5212 FC3','260',58,96,51.6,159,264,6400,8000,1.378],['2NUN5226 MW3','260',130,230,110,728,1159,2400,3000,20.2]]){
  const r=byCode.get(code);assert.deepEqual([r.d,r.D,r.B,r.C,r.C0,r.grease,r.oil,r.mass],values,code);assert.equal(r.page,page);assert.equal(r.pdf_page,page);
 }
 assert.equal(byCode.get('2NUN5226 MW3').family,'Four-row cylindrical roller');assert.equal(byCode.get('NUN5212 FC3').family,'Double row cylindrical roller');assert.match(byCode.get('NUN5212 FC3').note,/Outer ring width C = 43.6 mm/);
 for(const code of ['NF5306 NV','NUN5320 W33F2','969608','68RRT01'])assert.ok(!byCode.has(code),code);
 for(const r of rows){assert.equal(B.familyType(r.family),'roller');assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);if(r.page==='258'){assert.equal(r.family,'Full complement cylindrical roller');assert.match(r.note,/facing page 259/);}}
 const conflict=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_250_255.csv'),'utf8'),'').records.find(r=>r.code==='NF5306 NV');
 assert.deepEqual([conflict.d,conflict.D,conflict.B,conflict.C,conflict.C0,conflict.mass],[32,72,19,55.5,56.8,0.37]);assert.equal(B.speedLimit(conflict,'grease'),null);assert.equal(B.speedLimit(conflict,'oil'),null);assert.match(conflict.note,/8000\/9500.*1900\/4200/);
});

test('URB NUB and split cylindrical roller pages 262–263',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12537044)).digest('hex'),'abb34cb6a5093ea43631a6a47b79e335dcc7857e64d8cb164fefb9ab42e5e87d');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_cylindrical_262_263.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,25);assert.equal(new Set(rows.map(C.key)).size,25);
 assert.equal(rows.filter(r=>r.page==='262').length,20);assert.equal(rows.filter(r=>r.page==='263').length,5);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get('NUB2234 MC3')[k]),[170,310,116,784,1141,1700,2000,31.9]);
 assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get('NUBS5144 MA')[k]),[220,393.757,156,1156,1680,850,null,73.6]);
 for(const r of rows){assert.equal(r.family,'Cylindrical roller');assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.match(r.note,/outer ring width C/);if(r.page==='263'){assert.equal(r.oil,null);assert.ok(r.grease>0);assert.match(r.note,/split/);}}
 for(const code of ['493829 VC4NAS1','482916 VHS0'])assert.ok(!byCode.has(code));
});

test('URB single-row tapered roller pages 290–293',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12546572)).digest('hex'),'d0c3b23b054832d4bca1145fb96244b6c9ac510e9eb934d61bc39b9b945c58f8');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_tapered_290_293.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,80);assert.equal(new Set(rows.map(C.key)).size,80);
 for(const page of ['290','292'])assert.equal(rows.filter(r=>r.page===page).length,40);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['30202 A',15,35,11.75,14.8,13.2,11000,15000,0.05],['32006 XA',30,55,17,34,45.5,6700,9000,null],['32208 A',40,80,24.75,66.2,79.5,4800,6300,0.51],['33208',40,80,32,105,134,4800,6300,0.74],['31308 A',40,90,25.25,74.6,60.8,4000,5300,0.685],['32312 A',60,130,48.5,229,288,2600,3600,2.8]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Tapered roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/Overall mounting width T/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);if(r.code==='32006 XA'){assert.equal(r.mass,null);assert.match(r.note,/0.017 kg withheld/);}else assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB single-row tapered roller pages 294–297',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12575897)).digest('hex'),'8a8c83ed9cd102a02e020608ecf1fd565bfde1c04eb40ccf9597d028eac1c47f');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_tapered_294_297.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,80);assert.equal(new Set(rows.map(C.key)).size,80);
 for(const page of ['294','296'])assert.equal(rows.filter(r=>r.page===page).length,40);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['32013 XA',65,100,23,80.6,123,3400,4500,.62],['32215 A',75,130,33.25,157,205,2600,3600,null],['30217 A',85,150,30.5,167,206,2200,3200,2],['32217 A',85,150,38.5,213,283,2200,3200,2.5],['32321 A',105,225,81.5,405,815,1500,2000,14.5],['32024 XA',120,180,38,238,397,1700,2400,3.25]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Tapered roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/Overall mounting width T/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);if(r.code==='32215 A'){assert.equal(r.mass,null);assert.match(r.note,/2.62 kg withheld/);}else assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 assert.match(byCode.get('32321 A').note,/405 kN retained as printed/);
});

test('URB single-row tapered roller pages 298–299',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12605284)).digest('hex'),'191741b103b068f832c489b146bc03fa54e0db2304465e115f108236f7349df5');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_tapered_298_299.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,40);assert.equal(new Set(rows.map(C.key)).size,40);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['33024',120,180,48,310,560,1700,2400,4.55],['32326 A',130,280,98.75,947,1333,1100,1600,27.6],['32934 A',170,230,38,280,572,1400,1900,4.5],['T32040 X',200,310,70,716,1356,950,1400,19.5],['T32040 XP5',200,310,70,716,1356,950,1400,19.5],['32044 XA',220,340,76,850,1537,900,1300,25.5]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Tapered roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/Overall mounting width T/);assert.match(r.note,/facing page 299/);assert.equal(r.page,'298');assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);assert.ok(!r.code.endsWith(' AR'));}
});

test('URB inch-series tapered roller pages 302–305',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12619915)).digest('hex'),'2a13cd0f758d464242804663abf9e9ef97127d9fba4c89dad8a832adb789f11e');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_tapered_302_305.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,72);assert.equal(new Set(rows.map(C.key)).size,72);
 for(const page of ['302','304'])assert.equal(rows.filter(r=>r.page===page).length,36);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['A4044/A4138',11.112,34.988,10.998,12,11.85,11000,15000,.055],['09067/09195',19.05,49.225,18.034,31.1,33.1,7000,10000,.16],['LM12749/LM12711',21.987,45.974,15.494,25.2,27.7,7000,10000,.123],['LM501349/LM501314',41.275,73.431,21.43,58.4,74.2,5000,6600,.34],['LM501349/LM501310',41.275,73.431,19.559,48.6,64.3,4300,6000,.32],['55200 C/55437',50.8,111.125,30.162,118,161,3200,4200,1.34]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Tapered roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/Overall mounting width T/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 for(const code of ['07097/07204','07097/07196','365/362 R','28678/28622 R'])assert.ok(!byCode.has(code),code);
});

test('URB inch-series tapered roller pages 306–309',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12652535)).digest('hex'),'7ad1070ea1eef9f88bb0585a788026fbc7fd95505e45fb3ce5a1b43e2d6d7555');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_tapered_306_309.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,67);assert.equal(new Set(rows.map(C.key)).size,67);
 for(const [page,count] of [['306',36],['308',31]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['HM807049/HM807010',53.975,104.775,36.512,159,223,3600,4800,1.41],['567/563',73.025,127,36.512,161,226,2400,3400,null],['663/653',82.55,146.05,41.275,201,286,2200,3000,null],['749/742',85.025,150.089,44.45,294,417,2400,3300,3.21],['M224749/M224710',120.65,174.625,35.72,220,375,1700,2400,2.7],['74500/74850',127,215.9,47.625,308,523,1400,2000,6.97],['74550/74850',139.7,215.9,47.625,310,531,1400,2000,6.08]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Tapered roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/Overall mounting width T/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);if(['567/563','663/653'].includes(r.code)){assert.equal(r.mass,null);assert.match(r.note,/mass .* kg withheld/);}else assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 for(const code of ['72212/72487 R','3982/3920 R','594/592 R','42381/42587 R','780/772 R','74525/74850 R','74537/74850 R','74550/74850 R','795/792'])assert.ok(!byCode.has(code),code);
});

test('URB inch-series tapered roller pages 310–311',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12682912)).digest('hex'),'75bf0182cd382c1d8c54a46091e5b9f3aa2eba06f9cbdb2a2412fad22a93639d');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_tapered_310_311.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,7);assert.equal(new Set(rows.map(C.key)).size,7);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['46780/46720',158.75,225.425,41.275,305,541,1300,1800,5.35],['93825/93125',209.55,317.5,63.5,651,1098,950,1300,18.5],['8575/8520',234.95,327.025,52.388,468,934,850,1200,12.3]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Tapered roller');assert.equal(r.page,'310');assert.equal(r.pdf_page,'310');assert.match(r.note,/facing page 311/);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6);assert.ok(!r.code.endsWith(' R'));}
});

test('URB spherical roller pages 320–323',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12686081)).digest('hex'),'e9b493a855d2747780bab8823c3c1951b741c972b015bffe6e73b4154af8aaf9');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_320_323.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['320','322'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['22205 CW33',25,52,18,43,46,7500,10000,.182],['22208 CKW33',40,80,23,88,98,4800,6300,.52],['22208 MBKW33',40,80,23,78,87,4400,5800,.56],['22308 MAKC4F80W33',40,90,33,125,135,3800,5000,null],['22209 MB',45,85,23,77,87.5,4100,5500,null],['21309 MB',45,100,25,105,107,3600,4800,.94],['22309 CW33',45,100,36,165,190,3800,5000,1.33]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);if(['22308 MAKC4F80W33','22209 MB','22209 MBW33'].includes(r.code)){assert.equal(r.mass,null);assert.match(r.note,/mass .* kg withheld/);}else assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 for(const code of ['22308 CKW33','22308 CW33'])assert.match(byCode.get(code).note,/Published Y1 differs/);
});

test('URB spherical roller pages 324–327',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12708028)).digest('hex'),'6e95931489e3844ce51e0efc61e9d22217166485836568aa95b79879ac001a98');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_324_327.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['324','326'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['22309 MB',45,100,36,150,175,3400,4500,1.37],['22210 CKW33',50,90,23,100,120,4000,5300,.69],['22310 CYW33',50,110,40,190,202,3400,4500,1.81],['22310 MBW33',50,110,40,177,202,3000,4000,1.84],['22211 MBKW33',55,100,25,94,107,3600,4600,.88],['22311 MAC4W502',55,120,43,220,255,2800,3600,2.44]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 assert.match(byCode.get('22310 CYW33').note,/Published static rating 202 kN differs/);
});

test('URB spherical roller pages 328–331',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12729676)).digest('hex'),'06959ccc3b4748a6a5b292a89c43b99db6ab5fa5557eb47490b2ba7ca542ee7a');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_328_331.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['328','330'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['22311 MB',55,120,43,220,255,2800,3600,2.43],['22212 CKW33',60,110,28,145,175,3400,4500,1.25],['21312 MBK',60,130,31,151,152,2800,3800,2.13],['22312 MAC4F80W33',60,130,46,260,310,2600,3400,3.07],['22213 MBKW33',65,120,31,165,200,2800,3600,1.57],['22313 MAC4W502',65,140,48,280,330,2400,3200,3.51]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 332–335',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12751246)).digest('hex'),'7fcb71c2558a13a8754cb9f6a4c04775a8763f22d9910dd6d92ef492b4267966');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_332_335.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['332','334'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['22313 MAW502',65,140,48,280,330,2400,3200,3.51],['22214 CKW33',70,125,31,180,225,2800,3800,1.8],['22314 MBW7',70,150,51,340,420,2200,2800,4.53],['22215 CKW33',75,130,31,190,250,2800,3800,1.86],['22315 MAC4F80W33',75,160,55,380,475,1900,2600,5.57],['22216 MBW33',80,140,33,195,250,2200,3000,2.1],['21316 CW33',80,170,39,310,400,2200,3000,4.26]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 336–339',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12772815)).digest('hex'),'85495aff6f217771c41b1352995d641c3aa942025fb28aefb0bb803ae503b6d9');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_336_339.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['336','338'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['21316 CKW33',80,170,39,310,400,2200,3000,4.2],['22316 MAC4F80W33',80,170,58,410,500,1800,2400,6.95],['21317 MBKW33',85,180,41,233.4,244,2100,2600,5.1],['22317 CA',85,180,60,460,570,2200,2800,7.64],['22317 MBW33',85,180,60,406,507,1800,2400,7.17],['23218 MBKW33',90,160,52.4,340,485,1500,2000,4.23],['21318 CK',90,190,43,385,510,2200,2800,5.7]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 340–343',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12794328)).digest('hex'),'5553ffdc5a52736c1143d5febcfd22f3e81460ecdd704448975f0500f5855055');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_340_343.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['340','342'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['22318 C',90,190,64,570,730,1800,2400,8.68],['22219 CKW33',95,170,43,340,450,2200,2800,4.15],['21319 MBK',95,200,45,385,530,2000,2600,7.28],['22319 MAC4F80W33',95,200,67,570,740,1500,2000,10.7],['23120 CW33',100,165,52,347,534,2200,3000,5],['22220 MBKW33',100,180,46,340,455,2000,2600,5.2]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 344–347',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12815911)).digest('hex'),'d252a0de155c8e3d9e5d6ac06347127c017b8249870784c04ca6388dd33fd338');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_344_347.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['344','346'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['23220 C',100,180,60.3,495,720,1700,2200,7.34],['21320 MBK',100,215,47,425,580,1700,2200,8.84],['22320 MBW33',100,215,73,670,880,1400,1800,13.37],['23022 MBK',110,170,45,295,485,2000,2600,3.58],['24122 CAK30W33',110,180,69,466,771,1200,1600,6.77],['23222 MBW20',110,200,69.8,570,840,1200,1600,9.5]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 348–351',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12837488)).digest('hex'),'76c74108a7ee2619d96b35841501757897dda117def9d6559f1ac4c9bb9dbb2a');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_348_351.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['348','350'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['23222 MBW33',110,200,69.8,570,840,1200,1600,9.45],['22322 CKW33',110,240,80,870,1160,1400,1900,17.2],['23024 MBKW33',120,180,46,335,560,1800,2400,3.9],['24024 CAK30W33',120,180,60,430,770,1500,2000,5.3],['24124 MBK30W33',120,200,80,630,1050,1000,1300,10.04],['23224 C',120,215,76,730,1120,1300,1700,13.1]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 for(const code of ['22322 C','22322 CW33','22322 CK','22322 CKW33'])assert.match(byCode.get(code).note,/Published Y1, Y2 and Y0 differ/);
});

test('URB spherical roller pages 352–355',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12859468)).digest('hex'),'02b24527cdaae2316f336a156bd2e5e35d5897c01f262673f39902b19bd24b87');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_352_355.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['352','354'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['23224 MBK',120,215,76,670,1020,1100,1500,11.84],['22324 MAKC4F80W33',120,260,86,930,1230,1100,1500,23.4],['23026 CKW33',130,200,52,450,730,1800,2400,5.4],['24026 C',130,200,69,530,900,1200,1600,null],['24026 CW33',130,200,69,530,900,1200,1600,null],['24026 MBK30W33',130,200,69,530,900,1200,1600,7.78],['23126 C',130,210,64,590,940,1700,2200,9.7],['23226 MBW33',130,230,80,760,1170,1100,1500,14.95]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);if(['24026 C','24026 CW33'].includes(r.code)){assert.equal(r.mass,null);assert.match(r.note,/Mass not published/);}else assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 356–359',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12881234)).digest('hex'),'456ff78e102cee83430de7a122aa8a5a035a4a9d5d6a1afb267dc961de7c9fc3');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_356_359.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['356','358'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['23226 MBKW33',130,230,80,760,1170,1100,1500,14.5],['22326 MAC4F80W33',130,280,93,1080,1450,1100,1400,29.48],['23028 CKW33',140,210,53,475,820,1700,2200,6.96],['24028 MBK30W33',140,210,69,550,990,1100,1500,8.66],['24128 MBK30W33',140,225,85,740,1280,850,1100,12.64],['22228 CKW33',140,250,68,730,1080,1400,1900,13.97],['22328 MBW33',140,300,102,1240,1720,1000,1300,35.17]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 assert.match(byCode.get('22228 CKW33').note,/Published Y2 differs/);
});

test('URB spherical roller pages 360–363',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12903041)).digest('hex'),'0760bdcdf2bf32301887edd56609f34874e0eaa0212d01863bffbddc0e12084b');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_360_363.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['360','362'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['22328 MBKW33',140,300,102,1240,1720,1000,1300,34.37],['23328 MAC4F80W33',140,300,118,1200,1700,1100,1500,42.23],['23030 CKW33',150,225,56,520,900,1500,2000,8.32],['24130 MBW33',150,250,100,818,1357,800,1000,19.97],['22230 CKW33',150,270,73,880,1300,1400,1800,16.99],['23230 C',150,270,96,1090,1750,1100,1400,24.7],['22330 MAKC4F80W33',150,320,108,1400,1940,1000,1300,44.3],['23032 CK',160,240,60,610,1060,1400,1900,9.71]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 assert.match(byCode.get('24130 MBW33').note,/Published ratings and Y1 differ/);assert.match(byCode.get('23230 C').note,/Published Y1 = 2.1 differs/);
});

test('URB spherical roller pages 364–367',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12924927)).digest('hex'),'a46b2fc954964b1e99e8d5aa0ee1559e5267b419dba0fb9e6e64e47f5c81c4d2');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_364_367.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['364','366'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['23032 CKW33',160,240,60,610,1060,1400,1900,9.56],['24032 MBK30W33',160,240,80,650,1170,1000,1300,12.08],['24132 MBW33',160,270,109,940,1558,750,1100,25.38],['23232 C',160,290,104,1210,1900,1000,1400,32.7],['22232 CKW33',160,290,80,1040,1550,1300,1700,24.6],['22332 MAC4F80W33',160,340,114,1520,2160,900,1200,50.08],['23332 MAC4F80W33',160,340,136,1540,2200,1000,1400,61.85],['23034 CK',170,260,67,750,1270,1400,1800,13.95]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 368–371',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12946670)).digest('hex'),'3b66a5e446928f5d787e3a30676cfb879b927d212fbc74a09ed6f637910945f0');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_368_371.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['368','370'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['23034 CKW33',170,260,67,750,1270,1400,1800,13.78],['24034 MBK30W33',170,260,90,880,1610,1000,1300,16.65],['24134 MBK30W33',170,280,109,1029,1672,650,800,27.94],['23134 C',170,280,88,1280,2230,1300,1700,null],['23234 CAKW33',170,310,110,1460,2320,900,1200,36.1],['22234 MBK',170,310,86,1080,1610,null,null,29],['22334 MAC4F80W33',170,360,120,1690,2380,850,1100,59],['23936 MBW33',180,250,52,454,830,1300,1700,7.72]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');if(r.code==='22234 MBK'){assert.deepEqual([r.grease,r.oil],[null,null]);assert.match(r.note,/1300\/1100 rpm are withheld/);}else assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);if(r.code==='23134 C'){assert.equal(r.mass,null);assert.match(r.note,/Printed mass 27.3 kg withheld/);assert.match(r.note,/Published ratings differ/);}else assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 372–375',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12968665)).digest('hex'),'3f3724c6ffe947edd7ce476e35f66f18310c8f3c9cb1f33c8e9e4dca013711ed');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_372_375.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['372','374'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['24036 MBK30W33',180,280,100,900,1750,900,1200,22.42],['23036 CKW33',180,280,74,870,1500,1300,1700,18.13],['24136 CAK30W33',180,300,118,1400,2560,650,900,33.42],['23136 CKW33',180,300,96,1260,2110,1200,1600,29.38],['23236 MBW33',180,320,112,1420,2330,750,1000,39.81],['22336C',180,380,126,1960,2650,900,1200,72.5],['23938 MBK',190,260,52,465,900,1100,1500,8.2],['23038C',190,290,75,915,1530,1300,1700,16.08],['24038 MB',190,290,100,980,1810,850,1100,24.5]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 376–379',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,12990378)).digest('hex'),'804716129bb3e171e43b05e8cfa710b779070e0e7368e4a1381a0a31a095aecb');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_376_379.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['376','378'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['24038 MBK30',190,290,100,980,1810,850,1100,24],['24138 MBK30W33',190,320,128,1330,2320,650,850,41.4],['22238CK',190,340,92,1330,2040,1100,1400,36.8],['23238C',190,340,120,1750,2880,850,1100,52.4],['22338MB',190,400,132,1900,2700,750,1000,81.2],['24140 CK30W33',200,340,140,1700,3000,800,1000,52.5],['23144 MBKW33',220,370,120,1515,2509,1000,1300,52],['22344 CKW33',220,460,145,2380,3407,700,950,120],['23948 MBW33',240,320,60,600,1170,1000,1300,14]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 assert.match(byCode.get('24140 CK30W33').note,/Published e = .14 differs/);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 380–383',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,13012190)).digest('hex'),'b7cfdc90402dfc54b7710b6b2de5b51f5366ace101447f7ba701756fb0b65eb8');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_380_383.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,50);assert.equal(new Set(rows.map(C.key)).size,50);
 for(const page of ['380','382'])assert.equal(rows.filter(r=>r.page===page).length,25);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['23048 CW33',240,360,92,1160,2200,900,1100,34.5],['24148 MBK30W33',240,400,160,1987,3530,530,700,79.5],['23952 MBKW33',260,360,75,845,1604,850,1100,24],['22352 CKW33',260,540,165,3125,4560,600,800,187],['24156 MBW33',280,460,180,2635,4848,400,530,118],['22356 CW33',280,580,175,3530,5208,560,750,235],['24060 MBK30W33',300,460,160,2385,4702,560,759,97]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 assert.match(byCode.get('24060 MBK30W33').note,/Published oil speed limit 759 rpm retained/);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 384–391',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,13033991)).digest('hex'),'11702ebe85c58130d26e09d0b4ad9849b335aaf8a94aab47e7b958caef603899');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_spherical_384_391.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,99);assert.equal(new Set(rows.map(C.key)).size,99);
 for(const [page,count] of [['384',24],['386',25],['388',25],['390',25]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));assert.ok(!byCode.has('23698 CAW33'));
 for(const [code,...values] of [['24060 MBW33',300,460,160,2385,4702,560,759,97],['22264 CAKW33',320,580,150,2997,4740,null,null,180],['23968 CAKW33',340,440,90,1306,2691,630,850,null],['24068 CAK30W33',340,520,180,2912,5961,480,600,143],['23272 CAW33',360,650,232,4880,8490,430,560,347],['23176 CAW33',380,620,194,3890,7540,560,750,241],['24180 CAK30W33',400,650,250,5100,10400,380,480,312],['23288 CAW33',440,790,280,7100,13400,360,480,615],['24192 CAW33',460,760,300,7500,15600,320,400,582]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 assert.match(byCode.get('24060 MBW33').note,/Published oil speed limit 759 rpm retained/);
 for(const r of rows){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');if(r.code.startsWith('22264 ')){assert.deepEqual([r.grease,r.oil],[null,null]);assert.match(r.note,/630\/580 rpm are withheld/);}else assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.match(r.note,/reference only; not automatically applied/);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);if(r.code==='23968 CAKW33'){assert.equal(r.mass,null);assert.match(r.note,/Printed mass 47 kg withheld/);}else assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB spherical roller pages 392–397 and thrust ball pages 450–453',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,13077386)).digest('hex'),'b5f574e2fb79e3a9788155e74d83efb072a66e1f747147dff3f78eba24ab0a4b');
 const load=file=>{const r=C.importCSV(fs.readFileSync(require('path').join(root,'data/'+file+'.csv'),'utf8'),'');assert.equal(r.errors.length,0);return r.records;};
 const sphere=load('urb_spherical_392_397'),thrust=load('urb_thrust_ball_450_453'),rows=[...sphere,...thrust];
 assert.equal(sphere.length,73);assert.equal(thrust.length,38);assert.equal(new Set(rows.map(C.key)).size,111);
 for(const [page,count] of [['392',25],['394',25],['396',23],['450',19],['452',19]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['24192 CAK30W33',460,760,300,7500,15600,320,400,578],['239/500 CAKW33',500,670,128,2500,6090,480,630,124],['241/530 CAK30W33',530,870,335,9500,20000,280,360,830],['240/630 CAW33',630,920,290,8000,19000,260,340,660],['239/750 CAW33',750,1000,185,5200,12900,260,340,426],['51100',10,24,9,10,14,7000,9500,.02],['51406',30,70,28,72,125,2200,3200,.58],['51207',35,62,18,38.8,78.2,3000,4000,.22],['51411',55,120,48,180,360,1300,1800,2.91]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of sphere){assert.equal(r.family,'Spherical roller');assert.equal(B.familyType(r.family),'roller');assert.match(r.note,/reference only; not automatically applied/);}
 for(const r of thrust){assert.equal(r.family,'Thrust ball');assert.equal(B.familyType(r.family),'ball');assert.match(r.note,/axial ratings/);assert.match(r.note,/minimum axial load/);}
 for(const r of rows){assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB thrust ball pages 454–465',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,13125845)).digest('hex'),'372685ecb022f13a8949e5c893dc9aad5efcbb809abd12b149c9a6f56e3f04e2');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_thrust_ball_454_465.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,105);assert.equal(new Set(rows.map(C.key)).size,105);
 for(const [page,count] of [['454',20],['456',20],['458',20],['460',20],['462',9],['464',16]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));for(const code of ['52205','52207','52307'])assert.ok(!byCode.has(code));
 for(const [code,...values] of [['51112',60,85,17,37.9,98.6,2600,3600,.33],['51317',85,150,49,290,716,1200,1700,3.53],['51128',140,180,31,112,400,1300,1800,null],['51332M',160,270,87,479,1582,670,900,21.3],['511/560 M',560,670,85,630,4150,300,380,58],['52202',10,32,22,16.6,25,5000,6700,.08],['52208',30,68,36,46.9,98.3,2800,3800,null],['52410',40,110,78,156,310,1500,2000,3.43]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 assert.match(byCode.get('51317').note,/Published ratings differ/);
 const withheld=['51115','51116','51117','51118','51120','51122','51124','51126','51128','52208'];
 for(const r of rows){assert.equal(r.family,r.page==='464'?'Double-direction thrust ball':'Thrust ball');assert.equal(B.familyType(r.family),'ball');assert.match(r.note,/axial ratings/);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);if(withheld.includes(r.code)){assert.equal(r.mass,null);assert.match(r.note,/Printed mass .* withheld/);}else assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB thrust pages 466–469 and 490–495',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,13173752)).digest('hex'),'2d66568a7bb39be9534a61dba82b730c2727516413311e712fe4f60e6beb037b');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_thrust_466_495.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,93);assert.equal(new Set(rows.map(C.key)).size,93);
 for(const [page,count] of [['466',15],['468',16],['490',22],['492',22],['494',18]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));for(const code of ['52413','52214','52314','52414','52417','52418','52420'])assert.ok(!byCode.has(code));
 for(const [code,...values] of [['52211',45,90,45,69.4,159,2200,3200,1.1],['52416',65,170,120,270,620,950,1400,12.7],['52328 M',120,240,140,400,1220,750,1000,28.2],['81106',30,47,11,28,83,2600,6700,.06],['81232',160,225,51,465,1900,500,1400,6.52],['81276',380,520,112,2000,9500,200,560,73.3]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 for(const r of rows){const ball=Number(r.page)<490;assert.equal(r.family,ball?'Double-direction thrust ball':'Cylindrical roller thrust');assert.equal(B.familyType(r.family),ball?'ball':'roller');assert.match(r.note,/axial ratings/);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB double-row cylindrical roller pages 272–279',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,13221201)).digest('hex'),'8417dab3d0770f3560895d3d455a44a5a5845b0b21f0e96c585bb878453fcec6');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_double_row_272_279.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,102);assert.equal(new Set(rows.map(C.key)).size,102);
 for(const [page,count] of [['272',28],['274',28],['276',28],['278',18]])assert.equal(rows.filter(r=>r.page===page).length,count);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,...values] of [['NN3006 MW33',30,55,19,29,34,16000,19000,.12],['NN3018 KMW33',90,140,37,141,224,5600,6700,2.09],['NNU4920 KMW33',100,140,40,129,255,5300,6300,1.72],['NN3030 MW33',150,225,56,339,600,3400,4000,7.5],['NNU4936 KMW33',180,250,69,405,877,3000,3600,10.1],['NN3048 MW33',240,360,92,850,1560,2000,2600,31.9],['NNU4964 KMW33',320,440,118,1060,2550,1600,1900,52.6],['NN3064 MW33',320,480,121,1320,2600,1600,1900,76.8],['NNU4984 KMW33',420,560,140,1786,5067,1000,1200,92.1]])assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>byCode.get(code)[k]),values,code);
 assert.ok(!byCode.has('NNU4964 MW33'));assert.ok(!byCode.has('NN3064 KMW33'));
 for(const code of ['NN3048 MW33','NN3048 KMW33','NNU4964 KMW33'])assert.match(byCode.get(code).note,/Published ratings decrease/);
 for(const r of rows){assert.equal(r.family,'Double row cylindrical roller');assert.equal(B.familyType(r.family),'roller');assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.ok(r.note.includes('facing page '+(Number(r.page)+1)));assert.equal(r.pdf_page,r.page);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
});

test('URB double-direction thrust audit pages 447 and 464–469',()=>{
 const raw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'));
 assert.equal(require('node:crypto').createHash('sha256').update(raw.subarray(0,13265460)).digest('hex'),'1291f3bd7403456c8e23f23f8d2085c2f5445ce377984028b62b8d460794bcc3');
 const result=C.importCSV(fs.readFileSync(require('path').join(root,'data/urb_thrust_audit_447_464_469.csv'),'utf8'),'');const rows=result.records;
 assert.equal(result.errors.length,0);assert.equal(rows.length,9);assert.equal(new Set(rows.map(C.key)).size,9);
 const byCode=new Map(rows.map(r=>[r.code,r]));
 for(const [code,page,...values] of [['52207','464',30,62,34,40.7,83.8,3000,4000,.41],['52307','464',30,68,44,55.5,105,2600,3600,.68],['52413','466',50,140,101,216,450,1100,1600,7.18],['52214','466',55,105,47,73.6,189,1900,2800,1.47],['52314','466',55,125,72,148,339,1400,1900,3.66],['52414','466',55,150,107,236,500,1100,1600,8.76],['52417','466',65,180,128,290,680,900,1300,15.1],['52418','468',70,190,135,305,750,850,1200,17.8],['52420','468',80,210,150,365,965,750,1000,23.8]]){const r=byCode.get(code);assert.equal(r.page,page);assert.deepEqual(['d','D','B','C','C0','grease','oil','mass'].map(k=>r[k]),values,code);}
 for(const r of rows){assert.equal(r.family,'Double-direction thrust ball');assert.equal(B.familyType(r.family),'ball');assert.match(r.note,/mounting table p\. 447/);assert.match(r.note,/axial ratings/);assert.equal(r.pdf_page,r.page);assert.ok(r.grease>0&&r.oil>=r.grease,r.code);assert.ok(r.mass>0&&r.mass<Math.PI/4*(r.D*r.D-r.d*r.d)*r.B*7.85e-6,r.code);}
 assert.ok(!C.parseCSV(raw.toString('utf8')).some(r=>r.brand==='URB'&&r.code==='52205'));
});

test('reviewed catalogue preserves source archive and guards the 22 audit observations',()=>{
 const path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
 const archive=fs.readFileSync(path.join(root,'dist/catalog.csv'));
 assert.equal(crypto.createHash('sha256').update(archive).digest('hex'),'f341de3b3d3aa2898751fc7f63edde5d154a07412ec7011a68fbcd066fb9f3bc');
 const raw=C.parseCSV(archive.toString('utf8')),reviewed=C.parseCSV(fs.readFileSync(path.join(root,'dist/catalog_reviewed.csv'),'utf8'));
 assert.equal(raw.length,45943);assert.equal(reviewed.length,raw.length);
 let annotated=0,withheld=0;
 for(let i=0;i<raw.length;i++){
  const a=raw[i],b=reviewed[i];assert.equal(C.key(a),C.key(b));
  const mass=a.brand==='URB'&&a.code==='72830CMA',speed=a.brand==='LYC'&&a.code==='306/22';
  const fields=Object.keys(a).filter(k=>a[k]!==b[k]);
  if(fields.length){annotated++;assert.match(b.note,/Catalogue audit:/);}
  if(mass){assert.equal(b.mass,'');withheld++;assert.deepEqual(fields.sort(),['mass','note']);}
  else if(speed){assert.equal(b.grease,'');assert.equal(b.oil,'');withheld++;assert.deepEqual(fields.sort(),['grease','note','oil']);assert.equal(B.speedLimit(C.validate(b),'grease'),null);assert.equal(B.speedLimit(C.validate(b),'oil'),null);}
  else assert.ok(fields.length===0||(fields.length===1&&fields[0]==='note'),C.key(a));
 }
 assert.equal(annotated,22);assert.equal(withheld,2);
 const html=fs.readFileSync(path.join(root,'dist/BearingWorkbench.html'),'utf8');
 const match=html.match(/<script>(const SEED = .*?;\nconst ALTERNATE = .*?;)<\/script>/s);assert.ok(match);
 const embedded=vm.runInNewContext(match[1]+'\n;JSON.stringify(SEED)');assert.deepEqual(JSON.parse(embedded),reviewed);
});

test('lubricant reference viscosity: both speed branches, transition and bounded domain',()=>{
 const {referenceViscosity}=B;
 // Independent expressions using positive denominators.
 assert.ok(Math.abs(referenceViscosity({d:25,D:75,rpm:500})-45000/(500**.83*Math.sqrt(50)))<1e-12);
 assert.ok(Math.abs(referenceViscosity({d:25,D:75,rpm:1000})-4500/Math.sqrt(1000*50))<1e-12);
 assert.throws(()=>referenceViscosity({d:52,D:25,rpm:1500}),/exceed bore/);
 assert.throws(()=>referenceViscosity({d:2,D:5,rpm:1500}),/chart range/);
 assert.throws(()=>referenceViscosity({d:25,D:52,rpm:1}),/chart range/);
 assert.throws(()=>referenceViscosity({d:25,D:52,rpm:1e6}),/chart range/);
});
test('operating viscosity uses exact endpoints and bounded Walther interpolation',()=>{
 const {operatingViscosity}=B,v40=44.5,v100=6.9;
 assert.equal(operatingViscosity({v40,v100,temperature:40}),v40);
 assert.equal(operatingViscosity({v40,v100,temperature:100}),v100);
 // Independently evaluate base-10 Walther line rather than natural-log interpolation.
 const Y=x=>Math.log10(Math.log10(x+.7)),denom=Math.log10(373.15/313.15);
 const slope=(Y(v40)-Y(v100))/denom;
 const predicted=10**(10**(Y(v40)-slope*Math.log10(338.15/313.15)))-.7;
 assert.ok(Math.abs(operatingViscosity({v40,v100,temperature:65})-predicted)<1e-10);
 assert.ok(Math.abs(predicted-17.307715029010012)<1e-10);
 const vals=Array.from({length:61},(_,i)=>operatingViscosity({v40,v100,temperature:40+i}));
 assert.ok(vals.every((v,i)=>i===0||v<vals[i-1]));
 for(const p of [{v40,v100,temperature:39},{v40,v100,temperature:101},{v40,v100:1,temperature:65},{v40:5,v100,temperature:65},{v40,v100,temperature:NaN}]) assert.throws(()=>operatingViscosity(p));
});
test('ISO VG bands: no fictitious grade or nearest-grade rounding',()=>{
 assert.equal(B.isoVGBand(9),10);assert.equal(B.isoVGBand(11),10);assert.equal(B.isoVGBand(11.01),null);
 assert.equal(B.isoVGBand(41.4),46);assert.equal(B.isoVGBand(50.6),46);assert.equal(B.isoVGBand(55),null);
 assert.equal(B.isoVGBand(220),220);assert.throws(()=>B.isoVGBand(0));
});
test('source reference library contains the original 15 property pairs and 82 new products',()=>{
 assert.equal(B.lubricantReferences.length,97);
 const expected=[
 ['Mobil DTE Light',31,5.5],['Mobil DTE Medium',44.5,6.9],['Mobil DTE Heavy Medium',65.1,8.7],['Mobil DTE Heavy',95.1,10.9],
 ['Mobil DTE 21 Ultra',10.7,2.8],['Mobil DTE 22 Ultra',21.4,4.4],['Mobil DTE 24 Ultra',33.4,5.8],['Mobil DTE 25 Ultra',46.2,7.1],['Mobil DTE 26 Ultra',68.6,8.9],['Mobil DTE 27 Ultra',100.2,11.9],
 ['SKF LGLT 2',17,3.8],['SKF LGHP 2',96,10.5],['SKF LGMT 2',110,10],['SKF LGMT 3',125,12],['SKF LGEP 2',200,16]];
 assert.deepEqual(B.lubricantReferences.slice(0,15).map(x=>[x.name,x.v40,x.v100]),expected);
 assert.ok(B.lubricantReferences.every(x=>x.source.startsWith('https://')));
});
test('lubricant shortlist separates OEM categories and screens the 6205 example',()=>{
 const v={d:25,D:52,rpm:1500,temperature:65,mode:'circulating'};
 const a=B.lubricantScreen(v);
 assert.ok(Math.abs(a.required-18.725633517970778)<1e-12);
 assert.deepEqual([...new Set(a.matches.map(r=>r.grade))],['ISO VG 68','ISO VG 100','ISO VG 150','ISO VG 220']);
 assert.equal(new Set(a.matches.filter(r=>r.grade==='ISO VG 68').map(r=>r.manufacturer)).size,3);
 assert.equal(a.rows.length,18);
 for(const [mode,count] of [['hydraulic',25],['hydraulic-hv',12],['gear',23],['grease',5],['grease-ep',1]]){
  const r=B.lubricantScreen({...v,mode});
  assert.equal(r.rows.length,count);
  assert.ok(r.rows.every(x=>x.mode===(mode==='grease-ep'?'grease':mode)));
  if(mode==='grease-ep')assert.equal(r.rows[0].name,'SKF LGEP 2');
 }
 assert.throws(()=>B.lubricantScreen({...v,mode:'oil'}),/OEM lubricant category/);
});
test('manufacturer override, inclusive kappa boundaries and custom input guard',()=>{
 const v={d:25,D:52,rpm:1500,temperature:40,mode:'circulating'};
 for(const [ref,expected] of [[31,1],[31/4,4]]){
  const a=B.lubricantScreen({...v,referenceOverride:ref});
  assert.equal(a.referenceBasis,'Manufacturer reference viscosity');
  const mobil=a.rows.find(r=>r.name==='Mobil DTE Light');assert.equal(mobil.kappa,expected);
  assert.equal(mobil.status,'Within viscosity target');
 }
 assert.doesNotThrow(()=>B.lubricantScreen({...v,rpm:1,referenceOverride:31}));
 assert.throws(()=>B.lubricantScreen({...v,referenceOverride:0}));
 assert.throws(()=>B.lubricantScreen({...v,custom:{v40:46,v100:7,confirmed:false}}),/Confirm/);
 assert.throws(()=>B.lubricantScreen({...v,custom:{v40:46,v100:null,confirmed:true}}));
 const r=B.lubricantScreen({...v,custom:{v40:46,v100:7,confirmed:true}}).rows.find(x=>x.source===null);
 assert.equal(r.grade,'ISO VG 46 band');assert.equal(r.viscosity,46);
 const g=B.lubricantScreen({...v,mode:'grease',custom:{v40:100,v100:9,confirmed:true}}).rows.find(x=>x.source===null);
 assert.equal(g.grade,'NLGI not assessed');
 const no=B.lubricantScreen({...v,referenceOverride:500});
 assert.equal(no.matches.length,0);
});

test('oil reference identities, grades, and application classes remain traceable',()=>{
 const refs=B.lubricantReferences, oils=refs.filter(r=>r.mode!=='grease');
 assert.equal(new Set(refs.map(r=>r.name)).size,97);
 assert.deepEqual([...new Set(oils.map(x=>x.manufacturer))].sort(),['Castrol','FUCHS','Klüber','Mobil','Shell','TotalEnergies']);
 for(const r of oils){assert.equal(B.isoVGBand(r.v40),Number(r.grade.slice(7)));assert.ok(r.v100>=2&&r.v40>r.v100&&r.source.startsWith('https://'));}
 const v={d:25,D:52,rpm:1500,temperature:65,mode:'turbine'};
 const t=B.lubricantScreen(v);
 assert.equal(t.rows.length,18);assert.equal(new Set(t.rows.map(r=>r.manufacturer)).size,5);
 assert.equal(new Set(t.matches.filter(r=>r.grade==='ISO VG 68').map(r=>r.manufacturer)).size,5);
 assert.ok(t.rows.every(r=>r.mode==='turbine'||r.mode==='circulating'&&r.manufacturer==='Mobil'));
 const gear=B.lubricantScreen({...v,mode:'gear'});
 assert.equal(new Set(gear.rows.map(r=>r.manufacturer)).size,3);
 assert.ok(gear.rows.some(r=>r.name==='Klüberoil GEM 1-68 N'));
});
test('explicit exploratory oil temperature range separates estimates from normal matches',()=>{
 const v={d:25,D:52,rpm:1500,temperature:20,mode:'circulating',allowExtrapolation:true};
 for(const temperature of [20,39,101,120]){
  const a=B.lubricantScreen({...v,temperature});
  assert.equal(a.extrapolated,true);assert.equal(a.matches.length,0);
  assert.ok(a.rows.every(r=>r.status.startsWith('Estimated')||r.status==='Outside numerical model range'));
  assert.ok(a.rows.filter(r=>r.viscosity!==null).every(r=>r.viscosity>=2&&r.viscosity<=10000));
 }
 for(const temperature of [40,100]) assert.equal(B.lubricantScreen({...v,temperature}).extrapolated,false);
 for(const temperature of [19,121])assert.throws(()=>B.lubricantScreen({...v,temperature}));
 assert.throws(()=>B.lubricantScreen({...v,allowExtrapolation:false}));
 for(const mode of ['grease','grease-ep','gear'])assert.throws(()=>B.lubricantScreen({...v,mode}));
 const low=B.lubricantScreen({...v,temperature:120,mode:'hydraulic'});
 assert.ok(low.rows.some(r=>r.viscosity===null&&r.kappa===null));
 assert.ok(low.rows.some(r=>r.viscosity!==null));
 const hi=B.lubricantScreen({...v,custom:{v40:10000,v100:2,confirmed:true}});
 assert.equal(hi.rows.find(r=>r.source===null).status,'Outside numerical model range');
});
