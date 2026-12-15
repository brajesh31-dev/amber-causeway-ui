import {spawnSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
const temp=mkdtempSync(join(tmpdir(),'amber-pack-'));
const slugs=['route-plates','pulse-window','light-budget'];
const call=(cmd,args,cwd)=>{
  const r=spawnSync(cmd,args,{cwd,encoding:'utf8',env:{...process.env,npm_config_cache:join(temp,'cache')}});
  if(r.status!==0)throw Error(r.stderr||r.stdout||String(r.error));
  return r.stdout;
};
try{
  for(const dir of ['.',...slugs]){
    const [pack]=JSON.parse(call('npm',['pack','--json','--ignore-scripts','--pack-destination',temp],resolve(dir)));
    assert.match(pack.integrity,/^sha512-/);
    assert(pack.files.some(({path})=>path==='LICENSE'));
    assert(pack.files.every(({path})=>!path.endsWith('.html')));
    if(dir!=='.')assert.deepEqual(pack.files.filter(f=>f.path.endsWith('.js')).map(f=>f.path),[dir+'.js']);
    const work=join(temp,dir==='.'?'umbrella':dir);mkdirSync(work);
    writeFileSync(join(work,'package.json'),'{"private":true,"type":"module"}\n');
    call('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',join(temp,pack.filename)],work);
    // Pass package identity as data; executable probe text is constant.
    const probe = 'globalThis.HTMLElement=class {};const tags=new Map();globalThis.customElements={get:t=>tags.get(t),define:(t,c)=>tags.set(t,c)};await import(process.argv[2]);console.log(JSON.stringify([...tags.keys()].sort()));';
    const name = pack.name;
    assert.match(name,/^@brajesh31-dev\/amber-causeway-ui(?:-[a-z-]+)?$/);
    writeFileSync(join(work,'probe.mjs'),probe);
    const seen=JSON.parse(call(process.execPath,['probe.mjs',name],work));
    assert.deepEqual(seen,(dir==='.'?slugs:[dir]).map(s=>'amber-'+s).sort());
    console.log(pack.id+' installed offline with exactly its intended tags');
  }
}finally{rmSync(temp,{force:true,recursive:true});}
