'use strict';
// Exercise actual Chromium printing, including multi-page RTL tables.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'), fs=require('node:fs'), os=require('node:os'), path=require('node:path');
const {execFileSync}=require('node:child_process'), {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.BEARING_CHROMIUM_PATH?{executablePath:process.env.BEARING_CHROMIUM_PATH}:{})});
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'bearing-print-'));
 try{
  const page=await browser.newPage({viewport:{width:1030,height:730}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.resolve('dist/BearingWorkbench.html')).href);
  const switchLang=lang=>page.locator('#language').selectOption(lang);
  const view=id=>page.locator('[data-view="'+id+'"]').click();
  await view('compare');await page.locator('#runCompare').click();
  const rowCount=await page.locator('#compareOut tbody tr').count();
  assert.equal(rowCount,216,'reference comparison should contain 216 matches');
  const results=await page.locator('#compareOut tbody tr').evaluateAll(rows=>rows.map(row=>[...row.cells].map(cell=>cell.textContent)));
  assert.equal(results.at(-1)[0],String(rowCount));
  async function checkBounds(id,width){
   await page.setViewportSize({width,height:780});
   await page.emulateMedia({media:'print'});
   const bounds=await page.evaluate(id=>{
    const workspace=document.getElementById('workspace').getBoundingClientRect(),section=document.getElementById(id);
    const off=[...section.querySelectorAll('.panel,.table-wrap,table,th,td,.formula,.chart-wrap')].filter(el=>el.getClientRects().length&&getComputedStyle(el).display!=='none').map(el=>({el:el.tagName,text:el.textContent.slice(0,64),left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth})).filter(r=>r.left<workspace.left-1||r.right>workspace.right+1||r.scrollWidth>r.clientWidth+2);
    return {off,root:getComputedStyle(document.documentElement).direction,workspace:getComputedStyle(document.getElementById('workspace')).direction,width:workspace.width};
   },id);
   assert.deepEqual(bounds.off,[],id+' content overflows print page: '+JSON.stringify(bounds.off.slice(0,5)));
   assert.equal(bounds.root,'ltr');assert.ok(bounds.width<=width+1);
   return bounds;
  }
  for(const lang of ['en','fa']){
   await page.emulateMedia({media:'screen'});await switchLang(lang);
   if(lang==='fa')assert.match(await page.locator('#compareOut h3').innerText(),/مطابقت دقیق ابعاد اصلی/);
   const bounds=await checkBounds('compare',1030);
   assert.equal(bounds.workspace,lang==='fa'?'rtl':'ltr');
   assert.equal(await page.locator('#compareOut table').evaluate(el=>getComputedStyle(el).tableLayout),'fixed');
   const file=path.join(dir,'compare-'+lang+'.pdf');
   await page.pdf({path:file,preferCSSPageSize:true,printBackground:true});
   assert.ok(fs.statSync(file).size>10000);
   const bbox=execFileSync('pdftotext',['-bbox',file,'-'],{encoding:'utf8',maxBuffer:16*1024*1024});
   const pages=[...bbox.matchAll(/<page width="([^"]+)" height="([^"]+)">/g)];
   assert.ok(pages.length>1,'comparison should span multiple pages');
   assert.ok(pages.every(p=>Number(p[1])>Number(p[2])),'comparison should use landscape paper');
   // Every numbered row must survive the actual PDF, not merely exist in the DOM.
   const nums=new Set([...bbox.matchAll(/<word xMin="([^"]+)" yMin="[^"]+" xMax="([^"]+)" yMax="[^"]+">(\d+)<\/word>/g)].filter(m=>+m[1]>=25&&+m[2]<=83).map(m=>+m[3]));
   const missing=Array.from({length:rowCount},(_,i)=>i+1).filter(i=>!nums.has(i));
   assert.deepEqual(missing,[],'PDF missing comparison row numbers ('+lang+')');
   console.log('PDF regression '+lang+': '+rowCount+' numbered rows, '+pages.length+' landscape pages.');
  }
  await page.emulateMedia({media:'screen'});await switchLang('en');await view('about');
  const prose=page.locator('#about .localized-text:not(.formula-unit),#about h2,#about h3');
  const english=await prose.allTextContents();
  const equations=await page.locator('#about .formula').evaluateAll(nodes=>nodes.map(n=>[...n.querySelectorAll('sub,sup')].map(x=>x.textContent)));
  assert.ok(equations.flat().length>20);
  for(const lang of ['fa','fr','de','es','zh-CN','en']){
   await switchLang(lang);
   const labels=await prose.allTextContents();
   assert.equal(labels.length,english.length);
   for(let i=0;i<labels.length;i++)if(lang==='en')assert.equal(labels[i],english[i]);else if(!['Version','Variable duty cycle'].includes(english[i]))assert.notEqual(labels[i],english[i],lang+' untranslated Methods content: '+english[i]);
   assert.deepEqual(await page.locator('#about .formula').evaluateAll(nodes=>nodes.map(n=>[...n.querySelectorAll('sub,sup')].map(x=>x.textContent))),equations);
  }
  await switchLang('fa');
  await checkBounds('about',700);
  await page.pdf({path:path.join(dir,'methods-fa.pdf'),preferCSSPageSize:true,printBackground:true});
  for(const [id,button,width] of [['catalog',null,700],['life','#lifeForm button',700],['duty','#runDuty',700],['selection','#screenForm button',1030],['diagnostics','#freqForm button',700],['lube','#lubeScreenForm button',1030],['data',null,700]]){
   await page.emulateMedia({media:'screen'});await page.setViewportSize({width:1440,height:1000});await view(id);
   if(button)await page.locator(button).click();
   await checkBounds(id,width);
  }
  assert.deepEqual(errors,[]);
  console.log('RTL print and Methods localization regressions passed.');
 }finally{await browser.close();fs.rmSync(dir,{recursive:true,force:true})}
})().catch(err=>{console.error(err);process.exit(1)});
