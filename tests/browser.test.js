const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const C=require('../src/catalog');const fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.BEARING_CHROMIUM_PATH?{executablePath:process.env.BEARING_CHROMIUM_PATH}:{})});
 try{
 const page=await b.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(pathToFileURL(path.resolve('dist/BearingWorkbench.html')).href);
 assert.equal(await page.locator('#recordCount').innerText(),'45,943');
 assert.equal(await page.locator('#brandCount').innerText(),'16');
 assert.equal(await page.locator('#nav .nav-group').count(),4);
 assert.equal(await page.locator('#nav button[aria-current=page]').getAttribute('data-view'),'catalog');
 await page.locator('#search').fill('6205');
 await page.locator('#catalogRows .pick').first().click();
 assert.equal(await page.locator('#catalogRows tr.is-selected').count(),1);
 assert.equal(await page.locator('#catalogRows tr.is-selected .pick').getAttribute('aria-pressed'),'true');
 await page.locator('#clearFilters').click();
 assert.equal(await page.locator('#search').inputValue(),'');
 assert.match(await page.locator('#resultsCount').innerText(),/45,943/);
 assert.deepEqual(await page.locator('#catalogRows .row-number').allTextContents(),Array.from({length:18},(_,i)=>String(i+1)));
 await page.locator('#next').click();
 assert.deepEqual(await page.locator('#catalogRows .row-number').allTextContents(),Array.from({length:18},(_,i)=>String(i+19)));
 await page.emulateMedia({media:'print'});
 assert.ok(await page.locator('#catalogRows .pick').first().isVisible());
 assert.ok(await page.locator('#resultsCount').isVisible());
 await page.emulateMedia({media:'screen'});
 await page.locator('#clearFilters').click();
 assert.equal(await page.locator('#catalogRows .row-number').first().innerText(),'1');
 await page.locator('[data-view="life"]').click();
 assert.equal(await page.locator('#nav button[aria-current=page]').getAttribute('data-view'),'life');
 await page.locator('[data-view="catalog"]').click();
 await page.setViewportSize({width:390,height:844});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
 assert.equal(await page.locator('.detail').evaluate(e=>getComputedStyle(e).position),'static');
 await page.setViewportSize({width:1440,height:1000});
 assert.equal(await page.locator('.detail').evaluate(e=>getComputedStyle(e).position),'sticky');
 // Locale switching preserves canonical filter values and input state.
 assert.deepEqual(await page.locator('#language option').evaluateAll(o=>o.map(x=>x.value)),['en','fa','fr','de','es','zh-CN']);
 await page.locator('#familyFilter').selectOption('Tapered roller');
 await page.locator('#search').fill('320');
 for(const [lang,title] of [['fa','جستجوی کاتالوگ'],['fr','Explorateur de catalogue'],['de','Katalogsuche'],['es','Explorador de catálogos'],['zh-CN','目录查询'],['en','Catalog explorer']]){
  await page.locator('#language').selectOption(lang);
  assert.equal(await page.locator('html').getAttribute('lang'),lang);
  assert.equal(await page.locator('html').getAttribute('dir'),lang==='fa'?'rtl':'ltr');
  assert.equal(await page.locator('#catalog h1').innerText(),title);
  assert.equal(await page.locator('#familyFilter').inputValue(),'Tapered roller');
  assert.equal(await page.locator('#search').inputValue(),'320');
  assert.equal(await page.locator('#recordCount').innerText(),'45,943');
  const familyOptions=await page.locator('#familyFilter option').evaluateAll(options=>options.filter(x=>x.value).map(x=>[x.value,x.textContent]));
  assert.equal(familyOptions.length,49);
  assert.ok(familyOptions.every(([value,label])=>lang==='en'?label===value:label!==value));
  const screenOptions=await page.locator('#s_family option').evaluateAll(options=>options.filter(x=>x.value).map(x=>[x.value,x.textContent]));
  assert.ok(screenOptions.every(([value,label])=>lang==='en'?label===value:label!==value));
 }
 await page.locator('#language').selectOption('fa');
 await page.locator('[data-view="life"]').click();
 assert.equal(await page.locator('#crumb').innerText(),'عمر نامی و بار');
 await page.locator('[data-view="diagnostics"]').click();
 assert.equal(await page.locator('#diagnostics h1').innerText(),'فرکانس های خرابی');
 assert.equal(await page.locator('#crumb').innerText(),'فرکانس های خرابی');
 await page.locator('[data-view="about"]').click();
 assert.match(await page.locator('#scopeText').innerText(),/پژوهش/);
 assert.match(await page.locator('#scopeWarning').innerText(),/نسخه پیش‌نمایش مهندسی/);
 for(const lang of ['fr','de','es','zh-CN','en']){
  await page.locator('#language').selectOption(lang);
  const english=(await page.locator('#scopeText').innerText()).startsWith('Bearing Workbench is independently implemented');
  assert.equal(english,lang==='en');
 }
 await page.locator('[data-view="catalog"]').click();

 await page.locator('#language').selectOption('fr');
 await page.reload();assert.equal(await page.locator('#language').inputValue(),'fr');
 assert.equal(await page.locator('#catalog h1').innerText(),'Explorateur de catalogue');
 await page.locator('#language').selectOption('en');
 await page.locator('[data-view="catalog"]').click();
 await page.locator('#familyFilter').selectOption('');
 await page.locator('#search').fill('');
 const records=C.importCSV(fs.readFileSync('dist/catalog.csv','utf8'),'').records;
 const matches=records.filter(r=>r.d===25&&r.D===52&&r.B===15).length;
 assert.equal(await page.locator('#familyCount').innerText(),'49');
 for(const [brand,code,source] of [
  ['JTEKT / Koyo','6205 2RS','BS004EN'],
  ['RKB','6205 2RS','RKB Bearing Catalogue'],
  ['ZKL','30202','ZKL Rolling Bearings'],
  ['LYC','DXN6206-RS','LYC Bearings General Catalogue 2016'],
  ['URB','6205 2RSR','URB General Rolling Bearings v.15_2019'],
  ['URB','2210 K2RSR','URB General Rolling Bearings v.15_2019'],
  ['URB','7309 BTN','URB General Rolling Bearings v.15_2019'],
  ['URB','7202BDT','URB General Rolling Bearings v.15_2019'],
  ['URB','NU2206 ETN','URB General Rolling Bearings v.15_2019'],
  ['URB','NJ2208 ETN','URB General Rolling Bearings v.15_2019'],
  ['URB','NU311 ETN','URB General Rolling Bearings v.15_2019'],
  ['URB','NP1016 MB','URB General Rolling Bearings v.15_2019'],
  ['URB','NUP217 EM','URB General Rolling Bearings v.15_2019'],
  ['URB','NUP424 M','URB General Rolling Bearings v.15_2019'],
  ['URB','N334 EM','URB General Rolling Bearings v.15_2019'],
  ['URB','NU10/600 M','URB General Rolling Bearings v.15_2019'],
  ['URB','NCF3008 V','URB General Rolling Bearings v.15_2019'],
  ['URB','NJ2338 VH','URB General Rolling Bearings v.15_2019'],
  ['URB','NCF2884 V','URB General Rolling Bearings v.15_2019'],
  ['URB','NNCF5026 V','URB General Rolling Bearings v.15_2019'],
  ['URB','NNCF5048 V','URB General Rolling Bearings v.15_2019'],
  ['URB','NNF5005 2RSRV','URB General Rolling Bearings v.15_2019'],
  ['URB','WJ+WJP110x215x76 TN','URB General Rolling Bearings v.15_2019'],
  ['URB','NF310','URB General Rolling Bearings v.15_2019'],
  ['INA','PWTR15-2RS','Schaeffler HR 1 (2006), full-complement yoke track rollers'],
  ['INA','NKXR15-Z','Schaeffler HR 1 (2006), combined needle roller bearings'],
  ['INA','81226-TV','Schaeffler HR 1 (2006), axial cylindrical roller bearings'],
  ['INA','KRE 72 PP','INA Needle track rollers with axial guidance, TPI 108 (2000)'],
  ['INA','NATV 12 PP','INA Needle track rollers with axial guidance, TPI 108 (2000)'],
  ['LYC','1206TN1','LYC online self-aligning ball bearing catalogue'],
  ['LYC','1203K','LYC Bearings General Catalogue, archived D-series edition'],
  ['LYC','SN 718/1180 AC/DF','LYC Bearings General Catalogue 2016'],
  ['LYC','NAOL6/282WBJR','LYC Bearings General Catalogue 2016'],
  ['LYC','NNF5008-2LSNV','LYC Bearings General Catalogue 2016'],
  ['LYC','HM265049TDS/HM265010S','LYC Bearings General Catalogue 2016'],
  ['LYC','32011X2/DF','LYC Bearings General Catalogue 2016'],
  ['LYC','TFQJ5404-2RS-A','LYC Bearings General Catalogue 2016'],
  ['LYC','GACZ19S','LYC Bearings General Catalogue 2016'],
  ['LYC','NUKR35X','LYC Bearings General Catalogue 2016'],
  ['LYC','NUTR50X','LYC Bearings General Catalogue 2016'],
  ['LYC','29464/P6','LYC Bearings General Catalogue 2016'],
  ['LYC','91742 DS','LYC Bearings General Catalogue 2016'],
  ['LYC','817/34.925','LYC Bearings General Catalogue 2016'],
  ['LYC','527/950.8YB2','LYC Bearings General Catalogue 2016'],
  ['LYC','567284','LYC Bearings General Catalogue 2016'],
  ['LYC','51100','LYC Bearings General Catalogue 2016'],
  ['LYC','240/850D-1/W33','LYC Bearings General Catalogue 2016'],
  ['LYC','QJ234N2','LYC Bearings General Catalogue 2016'],
  ['LYC','NA6905A','LYC Bearings General Catalogue 2016'],
  ['LYC','FC182870','LYC Bearings General Catalogue 2016'],
  ['LYC','NN3010K','LYC Bearings General Catalogue 2016'],
  ['LYC','NJ204M','LYC Bearings General Catalogue 2016'],
  ['LYC','382028','LYC Bearings General Catalogue 2016'],
  ['LYC','LM11749/LM11710','LYC Bearings General Catalogue 2016'],
  ['LYC','7000C/DB','LYC Bearings General Catalogue 2016'],
  ['LYC','22205CAK/W33','LYC Bearings General Catalogue 2016'],
  ['LYC','6200-RS','LYC Bearings General Catalogue 2016'],
  ['KRW','NNU6908V','KRW Bearings Delivery Programme 2006'],
  ['KRW','NU1808M2','KRW Bearings Delivery Programme 2006'],
  ['NKE','6205-2RS2','NKE General Catalogue 2018/10'],
  ['IKO','NA 4905UU','IKO Needle Roller Bearings'],
  ['IKO','CRBS 508 A UU','IKO Crossed Roller Bearings'],
  ['THK','RB 2508','THK Cross-Roller Ring'],
  ['NACHI','7205DB','B2100E-4'],
  ['Timken','09067/09195','Timken Tapered Roller Bearing Catalog'],
  ['Timken','NU219EMA','Timken Cylindrical Roller Bearing Catalog']
 ]){
  await page.locator('#brandFilter').selectOption(brand);
  await page.locator('#search').fill(code);
  await page.locator('#catalogRows').getByRole('button',{name:code,exact:true}).click();
  assert.ok((await page.locator('#detail').innerText()).includes(source));
  if(code==='527/950.8YB2') assert.match(await page.locator('#detail').innerText(),/Housing washer bore d2 = 950\.8 mm/);
  if(code==='567284') assert.match(await page.locator('#detail').innerText(),/Contact angle 45°/);
  if(code==='QJ234N2'){
   assert.match(await page.locator('#detail').innerText(),/Reported grease speed exceeds oil speed/);
   await page.locator('#toLife').click();await page.locator('#lifeForm button').click();
   assert.match(await page.locator('#lifeOut').innerText(),/confirm both limits with the manufacturer/);
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='WJ+WJP110x215x76 TN'){
   assert.match(await page.locator('#detail').innerText(),/overall assembly width 2B = 152 mm/);await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'911');assert.equal(await page.locator('#l_C0').inputValue(),'1438');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NF310'){assert.match(await page.locator('#detail').innerText(),/Reported grease speed exceeds oil speed/);}
  if(code==='NNF5005 2RSRV'){
   assert.match(await page.locator('#detail').innerText(),/oil limit not published/);await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'44.5');assert.equal(await page.locator('#l_C0').inputValue(),'65.3');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NNCF5048 V'){
   assert.match(await page.locator('#detail').innerText(),/Double row full complement cylindrical roller/);await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'1980');assert.equal(await page.locator('#l_C0').inputValue(),'4050');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NNCF5026 V'){
   assert.match(await page.locator('#detail').innerText(),/Double row full complement cylindrical roller/);await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'704');assert.equal(await page.locator('#l_C0').inputValue(),'1380');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NCF2884 V'){
   assert.match(await page.locator('#detail').innerText(),/Full complement cylindrical roller/);await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'945.6');assert.equal(await page.locator('#l_C0').inputValue(),'2329');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NJ2338 VH'){
   assert.match(await page.locator('#detail').innerText(),/Full complement cylindrical roller/);await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'2080');assert.equal(await page.locator('#l_C0').inputValue(),'2900');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NCF3008 V'){
   assert.match(await page.locator('#detail').innerText(),/Full complement cylindrical roller/);await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'65');assert.equal(await page.locator('#l_C0').inputValue(),'86');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NU10/600 M'){
   assert.match(await page.locator('#detail').innerText(),/confirm before use/);await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'2750');assert.equal(await page.locator('#l_C0').inputValue(),'5050');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='N334 EM'){
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'800');assert.equal(await page.locator('#l_C0').inputValue(),'1020');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NUP424 M'){
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'673');assert.equal(await page.locator('#l_C0').inputValue(),'770');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NUP217 EM'){
   assert.match(await page.locator('#detail').innerText(),/114 kN/);
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_C0').inputValue(),'114');await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NP1016 MB'){
   assert.match(await page.locator('#detail').innerText(),/Cylindrical roller/);
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_type').inputValue(),'roller');assert.equal(await page.locator('#l_C').inputValue(),'68.2');assert.equal(await page.locator('#l_C0').inputValue(),'85.2');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NU311 ETN'){
   assert.match(await page.locator('#detail').innerText(),/Cylindrical roller/);
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_type').inputValue(),'roller');assert.equal(await page.locator('#l_C').inputValue(),'143');assert.equal(await page.locator('#l_C0').inputValue(),'150');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NJ2208 ETN'){
   assert.match(await page.locator('#detail').innerText(),/Cylindrical roller/);
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_type').inputValue(),'roller');assert.equal(await page.locator('#l_C').inputValue(),'73.6');assert.equal(await page.locator('#l_C0').inputValue(),'79.6');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NU2206 ETN'){
   assert.match(await page.locator('#detail').innerText(),/Cylindrical roller/);
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_type').inputValue(),'roller');assert.equal(await page.locator('#l_C').inputValue(),'52');assert.equal(await page.locator('#l_C0').inputValue(),'54');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='7202BDT'){
   assert.match(await page.locator('#detail').innerText(),/Matched angular contact ball pair/);
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'12');assert.equal(await page.locator('#l_C0').inputValue(),'7.8');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='7309 BTN'){
   assert.match(await page.locator('#detail').innerText(),/Angular contact ball/);
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_C').inputValue(),'36.1');assert.equal(await page.locator('#l_C0').inputValue(),'26.2');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='2210 K2RSR'){
   assert.match(await page.locator('#detail').innerText(),/Self-aligning ball/);
   await page.locator('#toLife').click();assert.equal(await page.locator('#l_type').inputValue(),'ball');assert.equal(await page.locator('#l_C').inputValue(),'22.9');assert.equal(await page.locator('#l_C0').inputValue(),'8.1');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='6205 2RSR'&&brand==='URB'){
   assert.match(await page.locator('#detail').innerText(),/Contact seals on both sides/);
   assert.equal(await page.locator('#detail a[href*="urbgroup.com"]').getAttribute('href'),'https://www.urbgroup.com/wp-content/uploads/2024/11/urb-catalog.pdf#page=96');
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'ball');
   assert.equal(await page.locator('#l_C').inputValue(),'14');
   assert.equal(await page.locator('#l_C0').inputValue(),'7.9');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='PWTR15-2RS'){
   assert.match(await page.locator('#detail').innerText(),/Protected lip seals on both sides.*Outer ring width 18 mm/);
   assert.equal(await page.locator('#detail a[href*="mir-podshipnikov.info"]').getAttribute('href'),'https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=366');
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'roller');
   assert.equal(await page.locator('#l_C').inputValue(),'11.6');
   assert.equal(await page.locator('#l_C0').inputValue(),'11.3');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NKXR15-Z'){
   const detail=await page.locator('#detail').innerText();
   assert.match(detail,/Shaft raceway diameter Fw/);
   assert.match(detail,/Ca 14\.4 kN, C0a 28\.5 kN, Cua 4 kN/);
   assert.equal(await page.locator('#detail a[href*="mir-podshipnikov.info"]').getAttribute('href'),'https://mir-podshipnikov.info/upload/pdf/schaeffler/obsshij-katalog-ina-chast-2.pdf#page=186');
   for(const id of ['toLife','toCompare','toLube']) assert.ok(await page.locator('#'+id).isDisabled());
   await page.locator('#boreFilter').fill('15');
   assert.equal(await page.locator('#catalogRows').getByRole('button',{name:code,exact:true}).count(),0);
   await page.locator('#boreFilter').fill('');
  }
  if(code==='81226-TV'){
   assert.match(await page.locator('#detail').innerText(),/Overall height T/);
   assert.equal(await page.locator('#detail a[href*="handel.pro"]').getAttribute('href'),'https://handel.pro/content/catalog/acb0603d-3d4d-49a0-acd8-a4dd829d6936/EN/Axialcylindrica-1.pdf#page=11');
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'roller');
   assert.equal(await page.locator('#l_C').inputValue(),'480');
   assert.equal(await page.locator('#l_C0').inputValue(),'1520');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='817/34.925'){
   assert.match(await page.locator('#detail').innerText(),/Overall height H/);
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'roller');
   assert.equal(await page.locator('#l_C').inputValue(),'76.8');
   assert.equal(await page.locator('#l_C0').inputValue(),'316.8');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='DXN6206-RS'){
   const detail=await page.locator('#detail').innerText();
   assert.match(detail,/One-way clutch/);
   assert.match(detail,/8\.45/);
   assert.match(detail,/5\.29/);
   assert.match(detail,/Published torque 130 N·m/);
   assert.match(detail,/manufacturer’s clutch selection method/);
   assert.equal(await page.locator('#detail a[href*="bearingfactory.es"]').getAttribute('href'),'https://bearingfactory.es/products/LYC-Catalogue.pdf#page=217');
   assert.equal(await page.locator('#toLife').isDisabled(),true);
   assert.equal(await page.locator('#toLube').isDisabled(),true);
   assert.ok(!(await page.locator('#s_family option').allTextContents()).includes('One-way clutch'));
   await page.locator('#toCompare').click();
   assert.match(await page.locator('#compareOut').innerText(),/DXN6206-RS/);
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NATV 12 PP'){
   assert.match(await page.locator('#detail').innerText(),/Outer ring width 14 mm/);
   assert.equal(await page.locator('#detail a[href*="schaeffler.com"]').getAttribute('href'),'https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/tpi/downloads_8/tpi108_gb_gb.pdf#page=11');
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'roller');
   assert.equal(await page.locator('#l_C').inputValue(),'9.7');
   assert.equal(await page.locator('#l_C0').inputValue(),'15.4');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='1206TN1'){
   assert.equal(await page.locator('#detail a[href*="lycbearing.com"]').getAttribute('href'),'https://www.lycbearing.com/products/self-aligning-ball-bearings/');
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'ball');
   assert.equal(await page.locator('#l_C').inputValue(),'15.6');
   assert.equal(await page.locator('#l_C0').inputValue(),'5.85');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='1203K'){
   assert.match(await page.locator('#detail').innerText(),/Tapered bore.*printed page D-3/);
   assert.equal(await page.locator('#detail a[href*="pioneerbearings.com"]').getAttribute('href'),'https://pioneerbearings.com/LYC%20General%20Catalog.pdf#page=106');
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'ball');
   assert.equal(await page.locator('#l_C').inputValue(),'7.93');
   assert.equal(await page.locator('#l_C0').inputValue(),'2.45');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='SN 718/1180 AC/DF'){
   assert.match(await page.locator('#detail').innerText(),/Face-to-face pair. Overall width 2B/);
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'ball');
   assert.equal(await page.locator('#l_C').inputValue(),'1786');
   assert.equal(await page.locator('#l_C0').inputValue(),'7420');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NAOL6/282WBJR'){
   assert.match(await page.locator('#detail').innerText(),/outer ring width B = 87 mm and inner ring width b = 118 mm/);
   await page.locator('#toCompare').click();
   assert.equal(await page.locator('#c_B').inputValue(),'118');
   assert.match(await page.locator('#compareOut').innerText(),/NAOL6/);
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NNF5008-2LSNV'){
   assert.match(await page.locator('#detail').innerText(),/Printed ring widths B = 37 mm and C = 38 mm/);
   await page.locator('#toCompare').click();
   assert.equal(await page.locator('#c_B').inputValue(),'38');
   assert.match(await page.locator('#compareOut').innerText(),/NNF5008-2LSNV/);
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='HM265049TDS/HM265010S'){
   assert.match(await page.locator('#detail').innerText(),/Inch-series double-row assembly/);
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'roller');
   assert.equal(await page.locator('#l_C').inputValue(),'2450');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='32011X2/DF'){
   assert.match(await page.locator('#detail').innerText(),/Outer ring width 43 mm/);
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'roller');
   assert.equal(await page.locator('#l_C').inputValue(),'142');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='TFQJ5404-2RS-A'){
   const detail = await page.locator('#detail').innerText();
   assert.match(detail,/Thin-section four-point contact ball/);
   assert.match(detail,/Metric bore checked against 4-1\/4 in\./);
   assert.ok(await page.locator('#toLife').isEnabled());
  }
  if(code==='GACZ19S'){
   const detail = await page.locator('#detail').innerText();
   assert.match(detail,/Approximate tilt angle 6°/);
   assert.match(detail,/Sliding-contact ratings/);
   assert.ok(await page.locator('#toLife').isDisabled());
   assert.ok(await page.locator('#toLube').isDisabled());
   await page.locator('#toCompare').click();
   assert.match(await page.locator('#compareOut').innerText(),/GACZ19S/);
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='KRE 72 PP'){
   assert.match(await page.locator('#detail').innerText(),/28 mm diameter × 22 mm width with 1 mm eccentricity/);
   assert.ok((await page.locator('#detail a[href*="schaeffler.com"]').getAttribute('href')).endsWith('#page=16'));
  }
  if(code==='NUKR35X'||code==='KRE 72 PP'){
   assert.match(await page.locator('#detail').innerText(),/Stud diameter d/);
   assert.match(await page.locator('#detail').innerText(),/Overall length B/);
   for(const id of ['toLife','toCompare','toLube']) assert.ok(await page.locator('#'+id).isDisabled());
   await page.locator('#boreFilter').fill(code==='KRE 72 PP'?'24':'16');
   assert.equal(await page.locator('#catalogRows').getByRole('button',{name:code,exact:true}).count(),0);
   await page.locator('#boreFilter').fill('');
  }
  if(code==='51100'){
   assert.match(await page.locator('#detail').innerText(),/Single-direction axial loads/);
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'ball');
   assert.equal(await page.locator('#l_C').inputValue(),'10');
   assert.equal(await page.locator('#l_C0').inputValue(),'13.3');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='RB 2508'){
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'roller');
   assert.equal(await page.locator('#l_C').inputValue(),'3.63');
   assert.equal(await page.locator('#l_C0').inputValue(),'3.83');
   await page.locator('[data-view="catalog"]').click();
  }
  if(code==='NU219EMA'){
   await page.locator('#toLife').click();
   assert.equal(await page.locator('#l_type').inputValue(),'roller');
   assert.equal(await page.locator('#l_C').inputValue(),'248');
   assert.equal(await page.locator('#l_C0').inputValue(),'271');
   await page.locator('[data-view="catalog"]').click();
  }
 }
 const mixed='Combined needle roller / angular contact ball';
 assert.ok((await page.locator('#familyFilter option').allTextContents()).includes(mixed));
 assert.ok(!(await page.locator('#s_family option').allTextContents()).includes(mixed));
 for(const [brand,code,combined] of [['FAG','6205-2RSR',false],['INA','NKIA5901',true],['INA','NA4905',false]]){
  await page.locator('#brandFilter').selectOption(brand);
  await page.locator('#search').fill(code);
  await page.locator('#catalogRows').getByRole('button',{name:code,exact:true}).click();
  const detail=await page.locator('#detail').innerText();
  assert.match(detail,/HR 1 \(2006\)/);
  assert.equal(await page.locator('#toLife').isDisabled(),combined);
  if(combined){
   assert.match(detail,/Axial C = 2\.7 kN/);
   assert.match(detail,/separate life calculations/);
   await page.locator('#toCompare').click();
   assert.match(await page.locator('#compareOut').innerText(),/NKIA5901/);
   await page.locator('[data-view="catalog"]').click();
  }
 }
 await page.locator('#brandFilter').selectOption('NSK');
 await page.locator('#search').fill('NU205EM');
 await page.locator('#catalogRows').getByRole('button',{name:'NU205EM',exact:true}).click();
 assert.match(await page.locator('#detail').innerText(),/E1237d/);
 await page.locator('#brandFilter').selectOption('NTN');
 await page.locator('#search').fill('6205LLU');
 await page.locator('#catalogRows').getByRole('button',{name:'6205LLU',exact:true}).click();
 assert.match(await page.locator('#detail').innerText(),/2203E/);
 await page.locator('#brandFilter').selectOption('SKF');
 await page.locator('#search').fill('6205');
 await page.locator('#catalogRows').getByRole('button',{name:'6205',exact:true}).click();
 assert.match(await page.locator('#detail').innerText(),/Alternate manufacturer product record/);
 await page.locator('#toCompare').click();assert.match(await page.locator('#compareOut').innerText(),new RegExp(matches+' exact boundary matches'));
 assert.equal(await page.locator('#compareOut tbody tr').first().locator('td').first().innerText(),'1');
 await page.locator('#language').selectOption('fa');
 const notes = await page.locator('#compareOut .localized-note').evaluateAll(nodes=>nodes.map(n=>[n.title,n.textContent]));
 assert.ok(notes.some(([source,label])=>source==='2018 catalog extraction; confirm current product data.'&&source!==label));
 await page.locator('#language').selectOption('en');
 assert.ok(await page.locator('#compareOut .localized-note').evaluateAll(nodes=>nodes.every(n=>n.title===n.textContent)));
 await page.locator('[data-view="catalog"]').click();await page.locator('#toLife').click();await page.locator('#lifeForm button').click();assert.match(await page.locator('#lifeOut').innerText(),/Basic rating life/);
 assert.equal(await page.locator('#lifeChart path').count(),1);
 assert.equal(await page.locator('#lifeChart circle').count(),1);
 assert.equal(await page.locator('#lifeChart').evaluate(e=>e.namespaceURI),'http://www.w3.org/2000/svg');
 await page.locator('[data-view="duty"]').click();await page.locator('#runDuty').click();assert.match(await page.locator('#dutyOut').innerText(),/Equivalent dynamic load/);
 await page.locator('[data-view="selection"]').click();await page.locator('#screenForm button').click();assert.match(await page.locator('#screenOut').innerText(),/screening matches/);
 await page.locator('[data-view="diagnostics"]').click();await page.locator('#freqForm button').click();assert.match(await page.locator('#freqOut').innerText(),/BPFO/);
 assert.equal(await page.locator('#exportFreq').isEnabled(),true);
 assert.equal(await page.locator('#freqOut .signature-swatch').count(),6);
 assert.equal(await page.locator('#freqChart g').count(),18);
 assert.match(await page.locator('#freqChartHelp').innerText(),/not represent vibration amplitude/);
 // BPFI and 2×BSF coincide at 144 Hz for the example geometry, but use separate lanes.
 const coincident=await page.locator('#freqChart g').evaluateAll(groups=>groups.filter(g=>g.querySelector('title').textContent.includes('1× · 144 Hz')).map(g=>[g.querySelector('line').getAttribute('x1'),g.querySelector('line').getAttribute('y1')]));
 assert.equal(coincident.length,2);assert.equal(coincident[0][0],coincident[1][0]);assert.notEqual(coincident[0][1],coincident[1][1]);
 await page.locator('#f_rpm').fill('1e308');await page.locator('#f_z').fill('100');await page.locator('#f_harmonics').fill('10');
 await page.locator('#freqForm button').click();assert.match(await page.locator('#freqOut').innerText(),/numerical range/);assert.ok(await page.locator('#exportFreq').isDisabled());
 await page.locator('#f_rpm').fill('1800');await page.locator('#f_z').fill('8');await page.locator('#f_harmonics').fill('3');await page.locator('#freqForm button').click();assert.ok(await page.locator('#exportFreq').isEnabled());
 await page.locator('[data-view="lube"]').click();await page.locator('#lubeForm button').click();assert.match(await page.locator('#lubeOut').innerText(),/3.9/);
 await page.locator('#lubeScreenForm button').click();
 assert.equal(await page.locator('#lubeScreenOut tbody tr').count(),18);
 assert.match(await page.locator('.lube-shortlist').innerText(),/ISO VG 68.*ISO VG 100/);
 await page.locator('#ls_mode').selectOption('hydraulic');
 assert.match(await page.locator('#lubeScreenOut').innerText(),/Recalculate/);
 await page.locator('#lubeScreenForm button').click();
 assert.equal(await page.locator('#lubeScreenOut tbody tr').count(),25);
 await page.locator('#ls_mode').selectOption('turbine');
 await page.locator('#lubeScreenForm button').click();
 assert.equal(await page.locator('#lubeScreenOut tbody tr').count(),18);
 assert.match(await page.locator('.lube-shortlist').innerText(),/Castrol.*FUCHS.*Mobil.*Shell.*TotalEnergies/);
 await page.locator('#ls_extrapolate').check();
 await page.locator('#ls_temperature').fill('120');
 await page.locator('#lubeScreenForm button').click();
 assert.match(await page.locator('#lubeScreenOut').innerText(),/Exploratory extrapolation/);
 assert.doesNotMatch(await page.locator('#lubeScreenOut').innerText(),/Within viscosity target/);
 await page.locator('#ls_mode').selectOption('gear');
 assert.ok(await page.locator('#ls_extrapolate').isDisabled());
 await page.locator('#ls_temperature').fill('65');
 await page.locator('#lubeScreenForm button').click();
 assert.equal(await page.locator('#lubeScreenOut tbody tr').count(),23);
 assert.match(await page.locator('#lubeScreenOut tbody').innerText(),/Klüberoil GEM 1-68 N/);
 await page.locator('#ls_mode').selectOption('grease-ep');
 await page.locator('#lubeScreenForm button').click();
 assert.equal(await page.locator('#lubeScreenOut tbody tr').count(),1);
 assert.match(await page.locator('#lubeScreenOut tbody').innerText(),/SKF LGEP 2/);
 await page.locator('#ls_mode').selectOption('circulating');
 await page.locator('#ls_custom40').fill('46');
 await page.locator('#ls_custom100').fill('7');
 await page.locator('#lubeScreenForm button').click();
 assert.match(await page.locator('#lubeScreenOut').innerText(),/Confirm the custom/);
 await page.locator('#ls_confirm').check();
 await page.locator('#lubeScreenForm button').click();
 assert.equal(await page.locator('#lubeScreenOut tbody tr').count(),19);
 assert.match(await page.locator('#lubeScreenOut tbody').innerText(),/User entry — unverified/);
 await page.locator('#language').selectOption('fa');
 assert.match(await page.locator('#lubricantScreenPanel h2').innerText(),/غربالگری روانکارهای پیشنهادی/);
 assert.equal(await page.locator('#ls_mode').inputValue(),'circulating');
 await page.locator('#language').selectOption('en');
 await page.locator('#ls_custom40').fill('');await page.locator('#ls_custom100').fill('');await page.locator('#ls_confirm').uncheck();
 await page.locator('#lubeScreenForm button').click();

 // Regression: changing equivalent-load factors invalidates the transfer message.
 await page.locator('[data-view="life"]').click();
 await page.locator('#eqForm button').click();
 assert.match(await page.locator('#eqOut').innerText(),/transferred/);
 await page.locator('#e_Fr').fill('6');
 assert.match(await page.locator('#eqOut').innerText(),/Recalculate/);
 await page.locator('#eqForm button').click();
 await page.locator('#l_P').fill('7');
 assert.match(await page.locator('#eqOut').innerText(),/Recalculate/);
 await page.locator('[data-view="data"]').click();
 await page.locator('#file').setInputFiles({name:'sample.csv',mimeType:'text/csv',buffer:Buffer.from('brand,code,family,d,D,B,C,C0,source\nTest,ABC,Deep groove ball,25,52,15,15,8,Test fixture\n')});
 await page.locator('#confirmImport').check();await page.locator('#import').click();
 await page.locator('#importOut').getByText(/1 imported/).waitFor();
 assert.match(await page.locator('#compareOut').textContent(),/Recalculate/);
 assert.match(await page.locator('#screenOut').textContent(),/Recalculate/);
 await page.locator('[data-view="catalog"]').click();
 await page.locator('#brandFilter').selectOption('Test');
 await page.locator('#search').fill('ABC');
 await page.locator('#catalogRows').getByRole('button',{name:'ABC',exact:true}).click();
 await page.locator('#toLife').click();
 await page.locator('#lifeForm button').click();
 assert.match(await page.locator('#lifeOut').innerText(),/Basic rating life/);
 await page.locator('[data-view="data"]').click();
 page.once('dialog',dialog=>dialog.accept());
 await page.locator('#clearImports').click();
 assert.match(await page.locator('#lifeOut').textContent(),/Recalculate/);
 assert.match(await page.locator('#lifeIdentity').textContent(),/Manual inputs/);
 // Reimport the fixture for the existing catalogue search checks.
 await page.locator('#import').click();
 await page.locator('#importOut').getByText(/1 imported/).waitFor();
 await page.locator('[data-view="catalog"]').click();await page.locator('#brandFilter').selectOption('');await page.locator('#search').fill('ABC');assert.match(await page.locator('#catalogRows').innerText(),/ABC/);
 // Verify a numerically unevaluable import cannot hide an otherwise valid match.
 await page.locator('[data-view="data"]').click();
 await page.locator('#file').setInputFiles({name:'range.csv',mimeType:'text/csv',buffer:Buffer.from('brand,code,family,d,D,B,C,C0,grease,oil,source\nRange audit,Normal,Deep groove ball,25,52,15,100,50,10000,5000,Test fixture\nRange audit,Extreme,Deep groove ball,25,52,15,1e300,50,10000,5000,Test fixture\n')});
 await page.locator('#confirmImport').check();await page.locator('#import').click();
 await page.locator('#importOut').getByText(/2 imported/).waitFor();
 await page.locator('[data-view="selection"]').click();await page.locator('#s_brand').selectOption('Range audit');
 await page.locator('#screenForm button').click();
 const screen=await page.locator('#screenOut').innerText();
 assert.match(screen,/1 screening matches/);assert.match(screen,/1 candidate\(s\) not evaluated/);
 assert.match(screen,/Range audit Extreme/);assert.match(screen,/Normal/);assert.match(screen,/Reported grease speed exceeds oil speed/);
 await page.locator('[data-view="about"]').click();
 const references = fs.readFileSync('docs/CATALOG_REFERENCES.md','utf8');
 const expectedUrls = [...references.matchAll(/^- \[[^\]]+\]\((https:\/\/[^\s)]+)\)$/gm)].map(match=>match[1]);
 const displayedUrls = await page.locator('#catalogReferences a').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href')));
 assert.ok(expectedUrls.length>=25);
 assert.deepEqual(displayedUrls,expectedUrls);
 const version = fs.readFileSync('CITATION.cff','utf8').match(/^version: (\S+)$/m)[1];
 assert.ok((await page.locator('#about h1 + p').innerText()).includes('Version '+version));
 assert.ok((await page.locator('.sidebar-foot small').innerText()).includes('v'+version));
 // Reload with one damaged stored row: valid records must survive recovery.
 await page.evaluate(()=>{const key='ms-bearing-workbench-v1';const rows=JSON.parse(localStorage.getItem(key));rows.push({...rows[0],code:'Broken',C:0});localStorage.setItem(key,JSON.stringify(rows));});
 await page.reload();assert.equal(await page.locator('#recordCount').innerText(),(records.length+3).toLocaleString('en-US'));
 assert.match(await page.locator('#storageStatus').textContent(),/1 invalid and 0 duplicate saved records/);
 assert.deepEqual(errors,[]);
 console.log('Browser smoke test passed.');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
