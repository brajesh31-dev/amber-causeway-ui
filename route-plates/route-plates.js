export const CHECKPOINTS=Object.freeze({enter:'Entry tower',bank:'West bank',lock:'Lock deck',span:'High span',yard:'Service yard',exit:'Exit tower'});
const mandatory=['enter','exit'], available=Object.keys(CHECKPOINTS).slice(1,-1), points=[[37,112],[103,72],[176,91],[249,47],[328,71],[406,32]];
export function checkRoute(route){
  if(!Array.isArray(route)||route.length<2||route.length>6||route[0]?.id!=='enter'||route.at(-1)?.id!=='exit')throw new RangeError('Route must start with Entry tower and end with Exit tower.');
  if(Array.from(route).some(c=>!c||!Object.hasOwn(CHECKPOINTS,c.id)||typeof c.required!=='boolean')||new Set(route.map(c=>c.id)).size!==route.length||!route[0].required||!route.at(-1).required)throw new RangeError('Use unique known checkpoints and keep both endpoints required.');
  return route.map(({id,required})=>({id,required}));
}
const style=`<style>
:host{display:block;color:#fff2d4;font:15px/1.5 system-ui,sans-serif}*{box-sizing:border-box}.shell{overflow:hidden;background:linear-gradient(155deg,#252024,#150f15 68%);border:1px solid #795c45;border-radius:24px;padding:clamp(.8rem,3vw,1.7rem);box-shadow:inset 0 0 0 4px #0e0b10,0 18px 50px #100b1166}svg{display:block;width:100%;max-height:260px;background:#131520;border:1px solid #6d554b;border-radius:14px}small{color:#e9bd85;letter-spacing:.22em;text-transform:uppercase}h2{margin:.2em 0 .35em;font:650 clamp(1.4rem,4vw,2.3rem) Georgia,serif}ol{padding-inline-start:1.65rem}li{padding:.35rem .1rem}.row{display:flex;gap:.38rem;align-items:center;flex-wrap:wrap}.name{min-width:7.3rem}button,select{font:inherit;color:#ffeac7;background:#30232a;border:1px solid #977053;border-radius:8px;padding:.5em .7em;min-height:44px}button:not(:disabled){cursor:pointer}button:disabled{opacity:.52}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #ffdc8a;outline-offset:3px}label{display:inline-flex;align-items:center;gap:.3em;min-height:44px}input{accent-color:#ffd773}.sub{font-size:.85em;color:#ebc797}.tools{margin-top:.8em;display:flex;align-items:center;gap:.5em;flex-wrap:wrap}output{display:block;margin:.75em 0;color:#ffdc94}.key{margin:.55em 0;color:#edc99c;font-size:.82em}.scene text{pointer-events:none}
@media(forced-colors:active){svg{forced-color-adjust:none}button,select{border-color:ButtonText}}
</style>`;
const Base=globalThis.HTMLElement??class{};
export class RoutePlates extends Base{
  #v=checkRoute([{id:'enter',required:true},{id:'bank',required:false},{id:'span',required:true},{id:'exit',required:true}]);#r;#media;#animate;#serial=0;
  constructor(){super();this.#r=this.attachShadow({mode:'open'});this.#media=matchMedia('(prefers-reduced-motion: reduce)');this.#r.innerHTML=style+`<section class="shell"><small>Causeway booth / plate sheet 01</small><h2>Route plates</h2><svg viewBox="0 0 444 168" aria-hidden="true">
  <defs><linearGradient id="glass" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fff1a2"/><stop offset=".52" stop-color="#eda247"/><stop offset="1" stop-color="#73452c"/></linearGradient><linearGradient id="water" x2=".4" y2="1"><stop stop-color="#292a37"/><stop offset="1" stop-color="#11131e"/></linearGradient><pattern id="reflections" width="22" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><path d="M2 4h13m3 6h3" stroke="#ab8b68" stroke-opacity=".15"/></pattern><filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter></defs>
  <path fill="url(#water)" d="M0 0h444v168H0z"/><path fill="url(#reflections)" d="M0 0h444v168H0z"/><path d="M-10 140 101 83 177 101 249 57 327 81 445 23v13L329 95 251 71 177 117 102 98-10 155Z" fill="#0e1018" opacity=".78"/><path d="M-10 133 101 64 176 83 249 39 327 63 445 11M-10 143 102 77 177 96 249 52 328 76 445 24" fill="none" stroke="#765e58" stroke-width="1.6"/><path d="M103 74v44m73-25v45m73-89v55m79-31v47" stroke="#100d17" stroke-width="8"/><path d="M103 74v43m73-25v45m73-89v53m79-31v45" stroke="#b87747" stroke-width="1" opacity=".6"/>
  <path class="rail" fill="none" stroke="#b17b48" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path class="carry" fill="none" stroke="#ffe69c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/>
  <g class="scene"></g><circle class="halo" r="16" fill="#ffba60" filter="url(#glow)" opacity="0"/><circle class="courier" r="3" fill="#fff4c0" opacity="0"/><text x="16" y="20" fill="#edbd83" font-family="monospace" font-size="9" letter-spacing="2">NIGHT ELEVATION</text><path d="M24 150h54m-54-3v6m54-6v6" stroke="#c1936a"/><text x="24" y="163" fill="#be9a7d" font-family="monospace" font-size="7">CHECKPOINT SEQUENCE</text>
  </svg><div class="key">Filled plate: required · outlined plate: optional</div><ol aria-label="Checkpoint order"></ol><div class="tools"><label>New checkpoint <select></select></label><button class="add">Add checkpoint</button><button class="preview">Carry light</button></div><output aria-live="polite"></output></section>`;
  this.#r.querySelector('select').addEventListener('change',()=>this.#r.querySelector('.add').disabled=!this.#r.querySelector('select').value);
  this.#r.querySelector('.add').addEventListener('click',()=>{const id=this.#r.querySelector('select').value;if(!available.includes(id)||this.#v.some(c=>c.id===id))return;this.#commit([...this.#v.slice(0,-1),{id,required:false},this.#v.at(-1)],id,'required');});
  this.#r.querySelector('.preview').addEventListener('click',()=>this.#carry('Preview complete'));
  this.#r.querySelector('ol').addEventListener('click',e=>{const {id,action}=e.target.dataset;if(!id||!action)return;const next=this.value,index=next.findIndex(c=>c.id===id);if(index<=0||index>=next.length-1)return;if(action==='remove')next.splice(index,1);
  else{const j=index+(action==='up'?-1:1);if(j<=0||j>=next.length-1)return;[next[index],next[j]]=[next[j],next[index]];}this.#commit(next,id,action);});
  this.#r.querySelector('ol').addEventListener('change',e=>{const {id}=e.target.dataset;if(!id)return;this.#commit(this.#v.map(c=>c.id===id?{id,required:e.target.checked}:c),id,'required');});
  this.#draw();
  }
  connectedCallback(){this.#media.addEventListener('change',this.#repaint)} disconnectedCallback(){this.#media.removeEventListener('change',this.#repaint);cancelAnimationFrame(this.#animate)}
  #repaint=()=>this.#draw();
  get value(){return this.#v.map(c=>({...c}));}
  set value(route){this.#v=checkRoute(route);this.#draw();}
  #summary(prefix=''){let required=this.#v.filter(c=>c.required).length;this.#r.querySelector('output').textContent=(prefix?prefix+' · ':'')+`${this.#v.length} checkpoints · ${required} required · ${this.#v.length-required} optional`;}
  #draw(){
   cancelAnimationFrame(this.#animate);this.#serial++;
   const r=this.#r; r.querySelector('ol').innerHTML=this.#v.map((c,i)=>{const n=CHECKPOINTS[c.id], data=`data-id="${c.id}"`;const end=mandatory.includes(c.id);return `<li><div class="row"><strong class="name">${n}</strong>${end?'<span class="sub">Required endpoint</span>':`<label><input type="checkbox" ${data} ${c.required?'checked':''} aria-label="Require ${n}">Required</label><button ${data} data-action="up" aria-label="Move ${n} earlier" ${i===1?'disabled':''}>↑</button><button ${data} data-action="down" aria-label="Move ${n} later" ${i===this.#v.length-2?'disabled':''}>↓</button><button ${data} data-action="remove" aria-label="Remove ${n}">Remove</button>`}</div></li>`;}).join('');
   const free=available.filter(id=>!this.#v.some(c=>c.id===id));r.querySelector('select').innerHTML=free.map(id=>`<option value="${id}">${CHECKPOINTS[id]}</option>`).join('')||'<option value="">All checkpoints added</option>';r.querySelector('.add').disabled=!free.length;r.querySelector('select').disabled=!free.length;
   const p=this.#locations(); const d=p.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');r.querySelector('.rail').setAttribute('d',d);r.querySelector('.carry').setAttribute('d',d);r.querySelector('.carry').style.strokeDasharray='0 1';r.querySelector('.halo').setAttribute('opacity','0');r.querySelector('.courier').setAttribute('opacity','0');
   r.querySelector('.scene').innerHTML=p.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M-15 6l21-7 9 8-21 8z" fill="#100c10" opacity=".92"/><path d="M-13 -4l21-8 6 7-22 9z" fill="${this.#v[i].required?'url(#glass)':'#30252c'}" stroke="#ffc975" stroke-width="1.5"/><path class="bloom" opacity="0" d="M-18 -8l29-10 9 13-31 12z" fill="#ffce70" filter="url(#glow)"/><path d="M-11 -3l19-7" stroke="#fff2bd" opacity=".75"/><text y="-16" fill="#fff0c6" font-size="8" text-anchor="middle" font-family="monospace">${String(i+1).padStart(2,'0')}</text></g>`).join('');this.#summary();
  }
  #locations(){return this.#v.map((_,i)=>points[Math.round(i*5/(this.#v.length-1))]);}
  #commit(next,id,action){
    this.value=next;const r=this.#r;
    (r.querySelector(`[data-id="${id}"][data-action="${action}"]:not(:disabled)`)??r.querySelector(`input[data-id="${id}"]`)??r.querySelector('.add:not(:disabled)')??r.querySelector('.preview')).focus();
    this.#carry('Route updated');this.dispatchEvent(new CustomEvent('amber-change',{detail:this.value,bubbles:true,composed:true}));
  }
  #carry(message){
   const r=this.#r, path=r.querySelector('.carry'),halo=r.querySelector('.halo'),dot=r.querySelector('.courier'), plates=[...r.querySelectorAll('.bloom')];cancelAnimationFrame(this.#animate);
   const token=++this.#serial;const duration=820+95*this.#v.length;const started=performance.now(),length=path.getTotalLength(),p=this.#locations();
   const distances=[0];for(let i=1;i<p.length;i++)distances.push(distances[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
   const done=()=>{path.style.strokeDasharray='1 0';path.style.opacity='.61';halo.setAttribute('opacity','0');dot.setAttribute('opacity','0');plates.forEach(e=>e.setAttribute('opacity','.23'));this.#summary(message);};
   if(this.#media.matches){done();return;}
   this.#summary('Carrying light');
   const draw=now=>{if(token!==this.#serial)return;const t=Math.min(1,(now-started)/duration), f=Math.min(1,Math.max(0,(t-.15)/.67)); const at=path.getPointAtLength(f*length);
   path.style.strokeDasharray=`${f} ${1-f}`;path.style.opacity=String(.95-.34*Math.max(0,(t-.82)/.18));dot.setAttribute('cx',at.x);dot.setAttribute('cy',at.y);halo.setAttribute('cx',at.x);halo.setAttribute('cy',at.y);
   dot.setAttribute('opacity',String(t>=.15&&t<.84?.96:0));halo.setAttribute('opacity',String(t<.15?t/.15*.55:Math.max(0,1-(t-.79)/.21)*.72));
   plates.forEach((e,i)=>{const passed=f-distances[i]/length; e.setAttribute('opacity',String(passed>=0?Math.max(.23,.8-passed*4)*Math.min(1,t/.12):0));});
   if(t<1)this.#animate=requestAnimationFrame(draw);else done();};
   this.#animate=requestAnimationFrame(draw);
  }
}
if(globalThis.customElements&&!customElements.get('amber-route-plates'))customElements.define('amber-route-plates',RoutePlates);
