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
test('authorized SKF source dataset has exact row count, unique identities and valid values',()=>{
 const parsed=C.importCSV(skfRaw,'SKF');assert.equal(parsed.errors.length,0);assert.equal(parsed.records.length,3911);
 assert.equal(new Set(parsed.records.map(C.key)).size,3911);assert.equal(new Set(parsed.records.map(r=>r.family)).size,13);
 assert.ok(parsed.records.every(r=>r.source==='SKF Rolling bearings 17000/1 EN'&&r.page&&r.pdf_page));
});
test('catalog build preserves all source numerical fields and alternate editions',()=>{
 const cp=require('node:child_process');cp.execFileSync(process.env.PYTHON||'python',['build.py'],{cwd:root});
 const allRaw=fs.readFileSync(require('path').join(root,'dist/catalog.csv'),'utf8');
 const combined=C.importCSV(allRaw,'');assert.equal(combined.errors.length,0);assert.equal(combined.records.length,10046);
 const map=new Map(combined.records.map(r=>[C.key(r),r]));assert.equal(map.size,10046);
 const base=C.importCSV(skfRaw,'SKF').records;
 for(const r of base){const x=map.get(C.key(r));assert.ok(x);for(const field of ['code','family','d','D','B','C','C0','Pu','reference','limiting','mass','page','pdf_page','source'])assert.equal(x[field],r[field],r.code+' '+field);}
 const rows=C.parseCSV(allRaw);assert.equal(rows.filter(r=>r.status==='Catalog-derived').length,10021);assert.equal(rows.filter(r=>r.status==='Source-linked').length,25);
 const html=fs.readFileSync(require('path').join(root,'dist/BearingWorkbench.html'),'utf8');
 const vm=require('node:vm');const seedScript=html.match(/<script>(const SEED = .*?;\nconst ALTERNATE = .*?;)<\/script>/s);
 assert.ok(seedScript);const result=vm.runInNewContext(seedScript[1]+'\n;({seed:SEED,alt:ALTERNATE})');assert.equal(result.seed.length,10046);assert.equal(result.alt.length,4);
 assert.equal(result.alt.find(r=>r.code==='6205').mass,'0.125');assert.equal(map.get('skf|6205').mass,0.13);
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
