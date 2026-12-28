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
 const combined=C.importCSV(allRaw,'');assert.equal(combined.errors.length,0);assert.equal(combined.records.length,3936);
 const map=new Map(combined.records.map(r=>[C.key(r),r]));assert.equal(map.size,3936);
 const base=C.importCSV(skfRaw,'SKF').records;
 for(const r of base){const x=map.get(C.key(r));assert.ok(x);for(const field of ['code','family','d','D','B','C','C0','Pu','reference','limiting','mass','page','pdf_page','source'])assert.equal(x[field],r[field],r.code+' '+field);}
 const rows=C.parseCSV(allRaw);assert.equal(rows.filter(r=>r.status==='Catalog-derived').length,3911);assert.equal(rows.filter(r=>r.status==='Source-linked').length,25);
 const html=fs.readFileSync(require('path').join(root,'dist/BearingWorkbench.html'),'utf8');
 const vm=require('node:vm');const seedScript=html.match(/<script>(const SEED = .*?;\nconst ALTERNATE = .*?;)<\/script>/s);
 assert.ok(seedScript);const result=vm.runInNewContext(seedScript[1]+'\n;({seed:SEED,alt:ALTERNATE})');assert.equal(result.seed.length,3936);assert.equal(result.alt.length,4);
 assert.equal(result.alt.find(r=>r.code==='6205').mass,'0.125');assert.equal(map.get('skf|6205').mass,0.13);
 });
test('combined catalog CSV round trip and family-safe screening',()=>{
 const full=C.importCSV(fs.readFileSync(require('path').join(root,'dist/catalog.csv'),'utf8'),'').records;
 assert.equal(C.importCSV(C.csv(full),'').errors.length,0);
 const result=B.screen(full,{d:40,maxD:100,maxB:25,P:2,P0:2,rpm:1500,target:5000,safety:1.5,mode:'grease'});
 assert.ok(result.length>20);assert.ok(result.every(x=>x.speedStatus==='Within'&&x.r.d===40&&x.r.D<=100&&x.r.B<=25));
});
