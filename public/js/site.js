/* Page motion. Ported from the Mix 2 mockup. */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* marquee */
(() => {
  const tools = ['Claude API','Agent SDK','MCP','n8n','TypeScript','Next.js','NestJS','React Native','Supabase','Postgres','pgvector','Firebase','RabbitMQ','Railway','GCP','AWS','Sentry','Solidity'];
  const t = document.getElementById('mq');
  t.innerHTML = [...tools, ...tools].map(x => `<span>${x}</span>`).join('');
})();

/* command palette */
(() => {
  const Q = document.getElementById('palQ'), L = document.getElementById('palList'), C = document.getElementById('palCount'), S = document.getElementById('palSec');
  const col = {ai:'#ff5a36', m:'#ffb224', b:'#7dd3fc', w:'#3ddc84'};
  const sets = [
    {q:'show me AI projects', items:[
      ['AI','ai','Claude connector','MCP server into a whole business','p-connector'],
      ['AG','ai','Agent SDK assistant','338 n8n nodes to one agent','p-assistant'],
      ['PR','ai','Proposal platform','Drafts from client files','p-proposals']]},
    {q:'react native apps', items:[
      ['MC','m','MCash wallet','Fintech · iOS and Android','p-mcash'],
      ['MW','m','mWell Health ID','Health records app','p-mwell'],
      ['TR','m','Truest','Secure camera app','p-mcash']]},
    {q:'backend', items:[
      ['NC','b','NCC Hub 2.0','NestJS microservices · RabbitMQ','p-ncc'],
      ['TT','w','TokenTable','Vesting smart contracts','p-tokentable'],
      ['MP','b','MPIC sustainability','Enterprise reporting','p-mpic']]}
  ];
  const render = (set, animate) => {
    S.textContent = 'Projects';
    L.innerHTML = set.items.map((it,i) => `<li><a class="pal-item${i===0?' sel':''}" href="#${it[4]}"><span class="ico" style="background:${col[it[1]]}">${it[0]}</span><span class="t">${it[2]}</span><span class="d">${it[3]}</span><span class="k">↵</span></a></li>`).join('');
    C.textContent = set.items.length + ' results';
    const els = [...L.querySelectorAll('.pal-item')];
    els.forEach((e,i) => animate ? setTimeout(() => e.classList.add('in'), 80*i) : e.classList.add('in'));
    return els;
  };
  if (RM) { Q.textContent = sets[0].q; render(sets[0], false); return; }
  (async function loop(){
    for (let n = 0; ; n = (n+1) % sets.length) {
      const set = sets[n];
      Q.innerHTML = '<span class="caret"></span>';
      L.querySelectorAll('.pal-item').forEach(e => e.classList.remove('in'));
      await sleep(350);
      for (let i = 1; i <= set.q.length; i++) { Q.innerHTML = set.q.slice(0,i) + '<span class="caret"></span>'; await sleep(45 + Math.random()*50); }
      await sleep(250);
      const els = render(set, true);
      await sleep(900);
      for (let i = 1; i < els.length; i++) { els.forEach(e => e.classList.remove('sel')); els[i].classList.add('sel'); await sleep(650); }
      await sleep(1400);
    }
  })();
})();

/* hub diagram (bento + stage) */
function hub(el, labels){
  const W = el.clientWidth || 600, H = el.clientHeight || 220;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg'); svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const narrow = W < 420; const cx = narrow ? W-54 : W*0.62, cy = H/2;
  const n = labels.length, left = 22, gap = (H-30)/(n-1);
  let html = '';
  labels.forEach((l,i) => {
    const y = 15 + i*gap, x2 = left + 84;
    const d = `M${x2},${y} C${(x2+cx)/2},${y} ${(x2+cx)/2},${cy} ${cx-34},${cy}`;
    html += `<path class="wire" id="${el.id}w${i}" d="${d}"/>`;
    html += `<rect class="node" x="${left}" y="${y-11}" width="84" height="22" rx="6"/><text x="${left+10}" y="${y+4}">${l}</text>`;
    if (!RM) html += `<circle r="3.5" class="pkt${i%3===1?' g':''}"><animateMotion dur="${2+ (i%3)*0.6}s" begin="${i*0.35}s" repeatCount="indefinite"><mpath href="#${el.id}w${i}"/></animateMotion></circle>`;
  });
  if (!narrow) html += `<path class="wire" d="M${cx+34},${cy} L${W-20},${cy}" stroke-dasharray="4 5"/>`;
  html += `<rect class="core" x="${cx-34}" y="${cy-20}" width="68" height="40" rx="10"/><text x="${cx}" y="${cy+4}" text-anchor="middle" style="fill:#ff8a6b;font-weight:600">claude</text>`;
  if (!narrow) {
  html += `<rect class="node" x="${W-104}" y="${cy-30}" width="84" height="22" rx="6"/><text x="${W-94}" y="${cy-15}">team</text>`;
  html += `<rect class="node" x="${W-104}" y="${cy+8}" width="84" height="22" rx="6" style="stroke:rgba(255,178,36,.5)"/><text x="${W-94}" y="${cy+23}" style="fill:#ffb224">audit log</text>`;
    }
  svg.innerHTML = html; el.innerHTML=''; el.appendChild(svg);
}
const drawHubs = () => { hub(document.getElementById('hubA'), ['CRM','Gmail','Drive','WhatsApp','Xero','Google Ads']); hub(document.getElementById('hubB'), ['CRM','Knowledge','Gmail','Calendar','n8n']); };

/* chat loops */
async function chatLoop(el, script){
  const add = (cls, html) => { const d = document.createElement('div'); d.className = cls + ' fade'; d.innerHTML = html; el.appendChild(d); requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('in'))); return d; };
  if (RM) { script.forEach(s => { const d = add(s[0], s[2] || s[1]); d.classList.add('in'); }); return; }
  while (true) {
    el.innerHTML = '';
    for (const [cls, txt, final] of script) {
      if (cls === 'msg me') {
        const d = add(cls, ''); for (let i=1;i<=txt.length;i++){ d.textContent = txt.slice(0,i); await sleep(35); }
      } else if (cls === 'approve') {
        const d = add('approve', txt); await sleep(1500);
        d.classList.add('done'); d.innerHTML = final;
      } else {
        const t = add('msg bot', '<span class="dots"><i></i><i></i><i></i></span>'); await sleep(900); t.innerHTML = txt;
      }
      await sleep(700);
    }
    await sleep(3200);
  }
}
const chatScriptA = [
  ['msg me','Find unpaid invoices over 30 days'],
  ['msg bot','Found 3 overdue invoices. Want me to draft reminders?'],
  ['approve','<span>📧 3 drafts ready</span><span class="b"><button>Reject</button><button class="y">Approve</button></span>','<span style="color:var(--ok)">✓ Approved · 3 sent</span>']
];
const chatScriptB = [
  ['msg me','Who hasn\'t replied to last week\'s proposal?'],
  ['toolcall','→ crm.search_deals(stage: "proposal sent")'],
  ['msg bot','2 leads have not replied. Draft a follow-up for both?'],
  ['msg me','Yes, keep it short'],
  ['approve','<span>2 Gmail drafts</span><span class="b"><button>Edit</button><button class="y">Approve</button></span>','<span style="color:var(--ok)">✓ Drafts saved to Gmail · logged</span>']
];
function chatLoopB(el){
  // map toolcall into a bot-styled line
  const s = chatScriptB.map(x => x[0]==='toolcall' ? ['toolcall', x[1]] : x);
  const add = (cls, html) => { const d=document.createElement('div'); d.className=cls+' fade'; d.innerHTML=html; el.appendChild(d); requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('in'))); return d; };
  if (RM) { s.forEach(x => add(x[0]==='approve'?'approve done':x[0], x[2]||x[1]).classList.add('in')); return; }
  (async () => { while(true){ el.innerHTML='';
    for (const [cls,txt,final] of s){
      if (cls==='msg me'){ const d=add(cls,''); for(let i=1;i<=txt.length;i++){d.textContent=txt.slice(0,i); await sleep(32);} }
      else if (cls==='toolcall'){ add('toolcall', txt); }
      else if (cls==='approve'){ const d=add('approve',txt); await sleep(1600); d.classList.add('done'); d.innerHTML=final; }
      else { const t=add('msg bot','<span class="dots"><i></i><i></i><i></i></span>'); await sleep(1000); t.innerHTML=txt; }
      await sleep(750);
    } await sleep(3500); } })();
}

/* form typing */
async function formLoop(){
  const vs = [...document.querySelectorAll('#formA .v')], st = document.getElementById('stampA');
  if (RM) { vs.forEach(v => v.textContent = v.dataset.v); st.classList.add('in'); return; }
  while(true){
    vs.forEach(v => v.textContent=''); st.classList.remove('in'); await sleep(600);
    for (const v of vs){ const t=v.dataset.v; for(let i=1;i<=t.length;i++){ v.textContent=t.slice(0,i); await sleep(28);} await sleep(250); }
    st.classList.add('in'); await sleep(3500);
  }
}

/* activity log */
function logLoop(id){
  const el = document.getElementById(id);
  const lines = [
    ['<span class="ac">read</span> crm.contacts · 12 rows'],
    ['<span class="ac">search</span> kb "refund policy" · 3 chunks'],
    ['<span class="wt">preview</span> gmail.draft → waiting for yes'],
    ['<span class="ok">approved</span> by reviewer · draft saved'],
    ['<span class="ac">read</span> xero.invoices · read only'],
    ['<span class="wt">preview</span> ads.pause_campaign → waiting'],
    ['<span class="ok">reverted</span> crm.update #4821 by admin'],
    ['<span class="ac">write</span> crm.note · logged #4822'],
  ];
  let i = 0, t = new Date(2026,11,16,9,12);
  const push = () => {
    t = new Date(t.getTime() + 37000);
    const d = document.createElement('div');
    d.innerHTML = `<span class="ts">${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}:${String(t.getSeconds()).padStart(2,'0')}</span>${lines[i++ % lines.length]}`;
    el.appendChild(d); while (el.children.length > 6) el.firstChild.remove();
  };
  for (let k=0;k<6;k++) push();
  if (!RM) setInterval(push, 1500);
}

/* otp */
async function otpLoop(sfx){
  const sp = [...document.querySelectorAll('#otp'+sfx+' span')], ok = document.getElementById('txOk'+sfx), code='482915';
  if (RM){ sp.forEach((s,i)=>{s.textContent=code[i];}); return; }
  while(true){
    sp.forEach(s=>{s.textContent='';s.classList.remove('f')}); ok.style.opacity=0; await sleep(700);
    for (let i=0;i<6;i++){ sp[i].textContent=code[i]; sp[i].classList.add('f'); await sleep(260); sp[i].classList.remove('f'); }
    await sleep(500); ok.style.transition='opacity .4s'; ok.style.opacity=1; await sleep(3000);
  }
}

/* spotlight on bento cells */
document.querySelectorAll('.cell').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX-r.left)+'px'); c.style.setProperty('--my', (e.clientY-r.top)+'px');
}));

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }), {threshold:.12});
document.querySelectorAll('.rv').forEach(el => RM ? el.classList.add('in') : io.observe(el));

/* sticky stage + mobile inline panels */
(() => {
  const steps = [...document.querySelectorAll('.step')], panels = [...document.querySelectorAll('#stage .panel')], title = document.getElementById('stageTitle');
  const titles = ['connector · live','assistant · telegram','mcash · ios'];
  // mobile clones
  steps.forEach((s,i) => { const w = document.createElement('div'); w.className='inline-panel'; const c = panels[i].cloneNode(true); c.classList.add('on'); c.querySelectorAll('[id]').forEach(n => n.id = n.id + 'm'); w.appendChild(c); s.appendChild(w); });
  const set = i => { steps.forEach((s,k)=>s.classList.toggle('on',k===i)); panels.forEach((p,k)=>p.classList.toggle('on',k===i)); title.textContent = titles[i]; };
  set(0);
  const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) set(+e.target.dataset.panel); }), {rootMargin:'-45% 0px -45% 0px'});
  steps.forEach(s => so.observe(s));
})();

/* phones parallax */
(() => {
  const ps = [...document.querySelectorAll('#phones .phone')], box = document.getElementById('phones');
  if (RM) return;
  const speeds = [40,-20,30,-35]; let ticking=false;
  const upd = () => { if (innerWidth <= 620) { ps.forEach(ph=>ph.style.setProperty('--py','0px')); ticking=false; return; } const r = box.getBoundingClientRect(); const p = (r.top + r.height/2 - innerHeight/2)/innerHeight; ps.forEach((ph,i)=>ph.style.setProperty('--py',(p*speeds[i]).toFixed(1)+'px')); ticking=false; };
  addEventListener('scroll', () => { if(!ticking){ticking=true;requestAnimationFrame(upd);} }, {passive:true}); upd();
})();

/* before / after */
(() => {
  const svg = document.getElementById('spag'), W=1100, H=420; svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  const nodes=[]; for(let i=0;i<150;i++) nodes.push([20+rnd()*(W-60), 20+rnd()*(H-40)]);
  let h=''; for(let i=0;i<260;i++){ const a=nodes[Math.floor(rnd()*nodes.length)], b=nodes[Math.floor(rnd()*nodes.length)]; h+=`<line x1="${a[0]+12}" y1="${a[1]+6}" x2="${b[0]+12}" y2="${b[1]+6}"/>`; }
  const bad = 61;
  nodes.forEach((n,i)=> h+=`<rect x="${n[0]}" y="${n[1]}" width="24" height="12" rx="3"${i===bad?' class="bad"':''}/>`);
  svg.innerHTML=h;
  const tip = document.getElementById('errtip'); tip.style.left = Math.min(nodes[bad][0]/W*100, 70)+'%'; tip.style.top = (nodes[bad][1]/H*100 + 4)+'%';
  const seg=document.getElementById('seg'), thumb=document.getElementById('thumb'), btns=[...seg.querySelectorAll('button')], note=document.getElementById('baNote');
  const pB=document.getElementById('paneBefore'), pA=document.getElementById('paneAfter');
  const notes={before:'338 nodes · no tests · hard to roll back', after:'~1,000 lines · 11 tools · tested, versioned'};
  const go = v => { btns.forEach(b=>b.setAttribute('aria-pressed', b.dataset.v===v)); const b=btns.find(b=>b.dataset.v===v); thumb.style.width=b.offsetWidth+'px'; thumb.style.transform=`translateX(${b.offsetLeft-3}px)`; pB.classList.toggle('off',v!=='before'); pA.classList.toggle('off',v!=='after'); note.textContent=notes[v]; };
  btns.forEach(b=>b.addEventListener('click',()=>{auto=false;go(b.dataset.v)}));
  let auto=!RM; go('before');
  if (auto) setInterval(()=>{ if(auto) go(pB.classList.contains('off')?'before':'after'); }, 4000);
  addEventListener('resize',()=>go(pB.classList.contains('off')?'after':'before'));
})();

addEventListener('load', () => {
  drawHubs();
  const mob = document.getElementById('hubBm'); if (mob) hub(mob, ['CRM','Knowledge','Gmail','Calendar','n8n']);
  chatLoop(document.getElementById('chatA'), chatScriptA);
  chatLoopB(document.getElementById('chatB'));
  const cbm = document.getElementById('chatBm'); if (cbm) chatLoopB(cbm);
  formLoop(); logLoop('logB'); otpLoop('');
  if (document.getElementById('logBm')) logLoop('logBm');
  if (document.getElementById('otpm')) otpLoop('m');
});
