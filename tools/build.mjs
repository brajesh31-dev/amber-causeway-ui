import {copyFile,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
const items=['index.html','causeway.css','amber-causeway-ui.js','README.md','LICENSE','NOTICE','SECURITY.md','ACCESSIBILITY.md','RELEASE.md','CONTRIBUTING.md','CHANGELOG.md','llms.txt','llm.txt','docs/ARCHITECTURE.md','docs/INTERACTION.md','docs/VERIFICATION.md','docs/visuals/bridge-study.png'];
items.push('AUTHORS.md','CODE_OF_CONDUCT.md','GOVERNANCE.md','MAINTAINERS.md','SUPPORT.md','ROADMAP.md','CONTRIBUTORS.md','CITATION.cff','COMPATIBILITY.md','INSTALL.md','QUICKSTART.md','PRIVACY.md','DISCLAIMER.md','docs/DESIGN_SYSTEM.md','docs/SECURITY-BOUNDARIES.md','docs/PERFORMANCE.md','docs/DEPLOYMENT.md','docs/PROJECT-CHECKLIST.md','examples/README.md','examples/vanilla-js/index.html');
for(const slug of ['route-plates','pulse-window','light-budget']) items.push(...['index.html','README.md',slug+'.js'].map(f=>slug+'/'+f));
items.push('docs/visuals/causeway-mark.svg','robots.txt','sitemap.xml','custom-elements.json');
const sha=process.env.GITHUB_SHA??null;
if(sha!==null&&!/^[a-f0-9]{40}$/.test(sha))throw Error('Invalid source SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm('dist',{recursive:true,force:true});await mkdir('dist');
for(const item of items){if(item.includes('/'))await mkdir('dist/'+item.slice(0,item.lastIndexOf('/')),{recursive:true});await copyFile(item,'dist/'+item);}
await writeFile('dist/.nojekyll','');await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
