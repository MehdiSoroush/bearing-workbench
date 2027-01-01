'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const C=require('../src/catalog'),B=require('../src/engine');
const source=fs.readFileSync('src/app.js','utf8'),html=fs.readFileSync('src/index.html','utf8'),style=fs.readFileSync('src/style.css','utf8');
const translations=fs.readFileSync('src/i18n.js','utf8').split('const rows=`')[1].split('`;')[0].split('\n').map(r=>r.split('|'));
const dictionary=new Map(translations.map(([k,...v])=>[k,v]));
test('All 49 bundled families are mapped to every non-English locale',()=>{
 assert.ok(translations.every(row=>row.length===6));assert.equal(dictionary.size,translations.length);
 const records=C.importCSV(fs.readFileSync('dist/catalog_reviewed.csv','utf8')).records;
 const families=[...new Set(records.map(r=>r.family))];assert.equal(families.length,49);
 for(const f of families){const pair=dictionary.get(f);assert.ok(pair,f);assert.ok(pair.every(v=>v && v!==f),f);}
});
test('Original note and row numbering contracts',()=>{
 const key='2018 catalog extraction; confirm current product data.';
 assert.ok(dictionary.get(key).every(value=>value!==key));
 const context=vm.createContext({E:s=>String(s).replace(/"/g,'&quot;')});
 vm.runInContext(source.slice(source.indexOf('function noteMarkup'),source.indexOf('function resultTable')),context);
 const markup=vm.runInContext('noteMarkup("Tapered bore. Verify mounting arrangement.")',context);
 assert.match(markup,/title="Tapered bore\."[^>]*>Tapered bore\./);
 assert.match(markup,/title="Verify mounting arrangement\."[^>]*>Verify mounting arrangement\./);
 assert.match(source,/page\*per\+i\+1/);assert.match(source,/colspan="8"/);
 assert.match(html,/<th class="row-number" scope="col">No\.<\/th>/);
 assert.match(style,/\.table-wrap button\.pick\{display:inline!important/);
});
test('Vector chart markers retain numerical positions and distinguish overlapping signatures',()=>{
 const elements={lifeChart:{innerHTML:''},freqChart:{innerHTML:''},freqChartHelp:{hidden:true}};
 const context=vm.createContext({$:id=>elements[id],E:s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),fmt:x=>String(Number(x.toPrecision(5)))});
 vm.runInContext(source.slice(source.indexOf('function clearChart'),source.indexOf("fields('dutyForm'")),context);
 const v={P:2,C:14.8,C0:7.8,P0:2,rpm:1500,target:4000,safety:1.5,a1:1,aISO:1,type:'ball'};
 context.v=v;context.a=B.life(v);vm.runInContext('plotLife(v,a)',context);
 assert.match(elements.lifeChart.innerHTML,/<path d="M/);
 assert.match(elements.lifeChart.innerHTML,/<circle cx="355"/);
 assert.doesNotMatch(elements.lifeChart.innerHTML,/NaN|Infinity/);
 const {rows}=B.frequencyHarmonics({rpm:1800,z:8,element:8,pitch:40,angle:0,harmonics:3});
 context.rows=rows;vm.runInContext('plotFrequency(rows)',context);
 const matches=[...elements.freqChart.innerHTML.matchAll(/<g><title>(BPFI|2×BSF) · 1× · 144 Hz[^<]*<\/title><line x1="([^"]+)" y1="([^"]+)"/g)];
 assert.equal(matches.length,2);assert.equal(matches[0][2],matches[1][2]);assert.notEqual(matches[0][3],matches[1][3]);
 assert.equal((elements.freqChart.innerHTML.match(/<g>/g)||[]).length,18);
 assert.equal(elements.freqChartHelp.hidden,false);
 assert.doesNotMatch(elements.freqChart.innerHTML,/NaN|Infinity/);
 assert.match(html,/<svg id="lifeChart"/);assert.match(html,/<svg id="freqChart"/);
});

test('Requested Farsi failure-frequency label and complete scope paragraphs localized',()=>{
 assert.equal(dictionary.get('Failure frequencies')[0],'فرکانس های خرابی');
 for(const id of ['scopeText','scopeWarning']){
  const original=html.match(new RegExp('<p id="'+id+'" class="localized-text">([^<]+)</p>'))[1];
  const langs=dictionary.get(original);assert.ok(langs, id);
  assert.equal(langs.length,5);assert.ok(langs.every(x=>x&&x!==original),id);
 }
 assert.match(html,/<h2>Scope and attribution<\/h2>/);
 assert.ok(dictionary.get('Scope and attribution').every(x=>x));
});
test('Preliminary lubricant form and exclusion of unclassified source data',()=>{
 for(const id of ['lubeScreenForm','lubeScreenFields','ls_reference','ls_custom40','ls_custom100','ls_confirm','ls_extrapolate','lubeScreenOut']){
  assert.match(html,new RegExp('id="'+id+'"'));
 }
 assert.match(source,/Bearing\.lubricantScreen/);
 assert.match(source,/set\('ls_d',r\.d\);set\('ls_D',r\.D\)/);
 assert.match(source,/lubeScreenForm'\)\.addEventListener\('input',\(\)=>invalidate\('lubeScreenOut'\)\)/);
 assert.match(html,/Viscosity matches are not lubricant approvals/);
 for(const k of ['Lubricant candidate screening','Viscosity screen','Within viscosity target','OEM lubricant category','Screen lubricant candidates','Estimated within target','Indicative grades / classes (extrapolated)','Turbine oil (OEM specified)']){
  assert.ok(dictionary.get(k)?.every(x=>x),k);
 }
});

test('Methods formulas use semantic indices, isolated direction and fully localized explanatory paragraphs',()=>{
 const about=html.slice(html.indexOf('<section id="about"'),html.indexOf('</section>',html.indexOf('<section id="about"')));
 assert.equal((about.match(/<div class="formula" dir="ltr">/g)||[]).length,15);
 assert.match(about,/<i>L<\/i><sub>10<\/sub> = \(<i>C<\/i>\/<i>P<\/i>\)<sup><i>p<\/i><\/sup>/);
 assert.match(about,/<i>P<\/i><sub>i<\/sub><sup><i>p<\/i><\/sup>/);
 assert.match(about,/<i>ν<\/i><sub>1<\/sub> = 45000 <i>n<\/i><sup>−0\.83<\/sup>/);
 assert.match(about,/<i>a<\/i><sub>ISO<\/sub>/);
 for(const [,key] of about.matchAll(/<p(?: id="[^"]+")? class="localized-text">([^<]+)<\/p>/g)){
  assert.ok(dictionary.get(key)?.every(x=>x&&x!==key),key);
 }
 for(const [,key] of about.matchAll(/<h[23]>([^<]+)<\/h[23]>/g)){
  assert.ok(dictionary.get(key)?.every(x=>x),key);
 }
 for(const [,key] of fs.readFileSync('docs/CATALOG_REFERENCES.md','utf8').matchAll(/^## (.+)$/gm))assert.ok(dictionary.get(key)?.every(x=>x),key);
 assert.doesNotMatch(about,/P_eq|n⁻|L₁₀h/);
 assert.match(style,/\.formula sub,\.formula sup\{font-size:/);
});
test('Print overrides bound all visible tables, preserve row pagination and physically isolate RTL',()=>{
 assert.match(style,/@page wide\{size:A4 landscape/);
 assert.match(style,/html,html\[dir=rtl\],body,html\[dir=rtl\] body\{direction:ltr!important/);
 assert.match(style,/html\[dir=rtl\] #workspace\{direction:rtl\}/);
 assert.match(style,/table-layout:fixed!important;width:100%!important/);
 assert.match(style,/white-space:normal!important;overflow-wrap:anywhere/);
 assert.match(style,/table thead\{position:static;display:table-header-group\}/);
 assert.match(source,/<span class="localized-text">exact boundary matches<\/span>/);
 assert.match(source,/<span class="localized-text">screening matches<\/span>/);
});
