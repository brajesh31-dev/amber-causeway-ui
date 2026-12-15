import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
 const slugs=['route-plates','pulse-window','light-budget'],tags=slugs.map(s=>'amber-'+s);
 for(const mobile of [false,true]){
  const page=await browser.newPage({viewport:mobile?{width:390,height:840}:{width:1024,height:900},hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});
  const faults=[]; page.on('pageerror',e=>faults.push(e.message));page.on('response',r=>{if(r.status()>=400)faults.push(r.url());});
  assert.equal((await page.goto(origin+'/')).status(),200);
  for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
  for(const slug of slugs){
   assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
   const tag='amber-'+slug,el=page.locator(tag);await el.locator('svg').waitFor();
   assert.deepEqual(await page.evaluate(ts=>ts.filter(t=>customElements.get(t)),tags),[tag]);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.evaluate(()=>{window.events=[];document.addEventListener('amber-change',e=>events.push({detail:e.detail,composed:e.composed,bubbles:e.bubbles}));});
   if(slug==='route-plates'){
    const value=()=>el.evaluate(e=>e.value);
    assert.deepEqual((await value()).map(c=>c.id),['enter','bank','span','exit']);
    const up=el.getByRole('button',{name:'Move High span earlier'});
    if(mobile)await up.tap();else{await up.focus();await page.keyboard.press('Enter');}
    assert.deepEqual((await value()).map(c=>c.id),['enter','span','bank','exit']);
    assert(await el.getByRole('checkbox',{name:'Require High span'}).evaluate(e=>e===e.getRootNode().activeElement));
    const bank=el.getByRole('checkbox',{name:'Require West bank'});
    if(mobile)await bank.tap();else{await bank.focus();await page.keyboard.press('Space');}
    assert.equal((await value()).find(c=>c.id==='bank').required,true);
    await el.getByLabel('New checkpoint').selectOption('lock');
    const add=el.getByRole('button',{name:'Add checkpoint'});if(mobile)await add.tap();else await add.press('Enter');
    assert.deepEqual((await value()).map(c=>c.id),['enter','span','bank','lock','exit']);
    await el.getByRole('button',{name:'Remove West bank'}).click();
    assert.deepEqual((await value()).map(c=>c.id),['enter','span','lock','exit']);
    assert(await page.evaluate(()=>events.length===4&&events.every(e=>e.composed&&e.bubbles)));
    const carry=el.getByRole('button',{name:'Carry light'});
    if(!mobile)await el.evaluate(e=>{window.phases=[];const root=e.shadowRoot,halo=root.querySelector('.halo'),dot=root.querySelector('.courier');new MutationObserver(()=>phases.push({halo:+halo.getAttribute('opacity'),dot:+dot.getAttribute('opacity'),x:+dot.getAttribute('cx')})).observe(dot,{attributes:true});});
    if(mobile)await carry.tap();else await carry.press('Enter');
    if(mobile)assert.equal(await el.locator('.courier').getAttribute('opacity'),'0');
    else{
     await page.waitForFunction(()=>phases.some(p=>p.dot>.5&&p.x>60&&p.x<300));
     if(process.env.CAPTURE)await el.locator('svg').screenshot({path:process.env.CAPTURE});
    }
    await el.getByText('Preview complete',{exact:false}).waitFor();
    assert(await el.getByText('4 checkpoints · 3 required · 1 optional',{exact:false}).isVisible());
    assert(await page.evaluate(()=>events.length===4));
    if(!mobile)assert(await page.evaluate(()=>phases.some(p=>p.halo>0&&p.dot===0)&&phases.at(-1).dot===0));
   }else if(slug==='pulse-window'){
    await el.getByLabel('On (ms)').fill('1500');assert(await el.getByText('On interval exceeds cycle.').isVisible());
    await el.getByLabel('On (ms)').fill('500');assert(await el.getByText('50.0% duty · within limit').isVisible());
    await el.getByLabel('On (ms)').fill('');assert(await el.getByText('Enter whole numbers',{exact:false}).isVisible());
    assert.equal(await el.evaluate(e=>e.value.duty),50);
   }else{
    await el.getByLabel('Fixtures').fill('10');assert(await el.getByText('short by 30 W',{exact:false}).isVisible());
    await el.getByLabel('Supply (W)').fill('180');assert(await el.getByText('30 W spare',{exact:false}).isVisible());
   }
  }
  assert.equal((await page.goto(origin+'/examples/vanilla-js/')).status(),200);
  const example=page.locator('amber-light-budget');
  await page.waitForFunction(()=>document.querySelector('#host-budget').textContent.includes('reserve covered, 0 W spare'));
  assert.deepEqual(await page.evaluate(ts=>ts.filter(t=>customElements.get(t)),tags),['amber-light-budget']);
  const headroom=()=>page.locator('#fixture-plan').evaluate(form=>new FormData(form).get('headroom'));
  assert.equal(await headroom(),'0');
  await example.getByLabel('Reserve (W)').fill('51');
  await page.waitForFunction(()=>document.querySelector('#host-budget').textContent.includes('short by 1 W'));
  assert.equal(await headroom(),'-1');
  await example.getByLabel('Reserve (W)').fill('');
  await example.getByText('Enter whole numbers',{exact:false}).waitFor();
  assert.equal(await headroom(),'-1');
  assert.deepEqual(faults,[]);await page.close();console.log(mobile?'390px touch + reduced motion: PASS':'1024px keyboard + staged travel: PASS');
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
