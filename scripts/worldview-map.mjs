// Builds a reader map of the worldview articles: one self-contained HTML page.
// Entry by any article: a card with the question, who writes for whom, what is conceded and what stays
// open; around it, one lane per worldview with its articles ordered by distance (same pair, threads,
// the rest); open questions lead to the next pair. Zoomed out: the index of questions.
// Data: the vault. Question notes (notes/questions: sides, leads_to, evidence links) and article
// frontmatter (worldview, question, author, counterpart, concession; synthesis + question).
// Usage: node scripts/worldview-map.mjs [out.html]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parse } from 'yaml';

const out = process.argv[2] ?? 'worldview-map.html';

const front = (path) => {
  const text = readFileSync(path, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  return { data: parse(m[1]) ?? {}, body: m[2] };
};
const unlink = (s) => String(s).replace(/^\[\[|\]\]$/g, '');
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const views = new Map();
for (const f of readdirSync('notes/worldviews').filter((f) => f.endsWith('.md'))) {
  const { data } = front(join('notes/worldviews', f));
  views.set(basename(f, '.md'), data.aliases?.[0] ?? basename(f, '.md'));
}

const linksIn = (text) => [...text.matchAll(/\[\[([^\]|#]+)/g)].map((m) => m[1]);
const sourcesOf = (body) => [...(body.split('## Fuentes')[1] ?? '').matchAll(/^- \[\[([^\]|]+)\]\]/gm)].map((m) => m[1]);
const paras = (body) => body.split('## Fuentes')[0].trim().split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
const lastQuestion = (ps) => {
  const qs = ps.join(' ').match(/¿[^?]+\?/g) ?? [];
  return qs.at(-1) ?? '';
};

const articles = [];
const syntheses = [];
for (const f of readdirSync('notes/articles').filter((f) => f.endsWith('.md'))) {
  const { data, body } = front(join('notes/articles', f));
  const title = basename(f, '.md');
  const ps = paras(body);
  if (data.synthesis) syntheses.push({ id: slug(title), title, topic: unlink(data.question ?? ''), paras: ps, open: lastQuestion(ps) });
  else if (data.worldview && data.topic) {
    articles.push({ id: slug(title), title, topic: unlink(data.question ?? ''), authorLink: data.author ? unlink(data.author) : null, counterLink: data.counterpart ? unlink(data.counterpart) : null, reader: unlink(data.worldview), move: data.move,
      stasis: data.stasis, concession: data.concession, paras: ps, open: lastQuestion(ps), sources: sourcesOf(body) });
  }
}
for (const a of articles) {
  const other = articles.find((b) => b.title === a.counterLink) ?? articles.find((b) => b.topic === a.topic && b !== a);
  a.author = a.authorLink ?? other?.reader ?? null;
  a.counterpart = other?.id ?? null;
}

const sources = new Set(readdirSync('notes/sources').map((f) => basename(f, '.md')));
const topics = readdirSync('notes/questions').filter((f) => f.endsWith('.md')).map((f) => {
  const key = basename(f, '.md');
  const { data: q, body } = front(join('notes/questions', f));
  const open = body.split('## Open')[1] ?? '';
  return { key, q, body, open };
}).map(({ key, q, body, open }) => ({
  id: slug(key), key, question: q.aliases?.[0] ?? key, stasis: q.stasis,
  sides: (q.sides ?? []).map(unlink), evidence: linksIn(body.split('## Open')[0]).filter((l) => sources.has(l)),
  leads: (q.leads_to ?? []).map(unlink).map((to) => ({ to: slug(to), via: (open.split('\n').find((l) => l.includes('[[' + to + ']]')) ?? '').replace(/^- /, '').replace(/→.*$/, '').trim() })),
  articles: articles.filter((a) => a.topic === key).map((a) => a.id),
  synthesis: syntheses.find((s) => s.topic === key)?.id ?? null,
}));
for (const a of articles) if (!topics.some((t) => t.key === a.topic)) console.warn(`warning: ${a.title} has no question note (frontmatter question)`);

const data = {
  views: Object.fromEntries([...new Set([...articles.map((a) => a.reader), ...topics.flatMap((t) => t.sides)])].map((v) => [v, views.get(v) ?? v])),
  topics, articles, syntheses,
};

const page = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mapa de la conversación</title>
<meta name="claude:search" content="Mapa navegable de una conversación entre cosmovisiones: se entra por cualquier artículo de opinión breve y se ve su pregunta, quién lo escribe y para quién, qué concede y qué deja abierto. Alrededor, carriles por cosmovisión y los hilos que llevan a la siguiente pregunta; de lejos, un índice de preguntas.">
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;--bg:light-dark(#e7e4df,#171513);--panel:light-dark(#fff,#221f1c);--ink:light-dark(#111,#eee);--mute:light-dark(#5a5650,#aaa);--line:light-dark(#cfcac2,#3a3531);--acc:#c8371e}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Schibsted Grotesk",system-ui,sans-serif;overflow-x:clip}
main{max-width:1240px;margin:0 auto;padding:0 18px 48px}
a{color:inherit}button{font:inherit}
header{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 20px;padding:28px 0 12px;border-bottom:3px solid var(--ink)}
h1{font-size:clamp(30px,4.6vw,46px);line-height:1.05;margin:0;flex:1 1 320px}
.zoom{display:flex;gap:6px}.zoom a{padding:10px 14px;min-height:44px;background:var(--panel);text-decoration:none;font-weight:700}.zoom a[aria-current]{background:var(--ink);color:var(--bg)}
h2{font-size:clamp(22px,3vw,30px);line-height:1.1;margin:26px 0 12px}
.lead{color:var(--mute);max-width:70ch}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px}
.q{background:var(--panel);padding:18px;display:flex;flex-direction:column;gap:10px;text-decoration:none}
.q h3{margin:0;font-size:20px;line-height:1.2}.q h3 a{text-decoration:none}.q h3 a:hover{text-decoration:underline}.q.pending{background:transparent;border:2px dashed var(--line)}
.tags{display:flex;flex-wrap:wrap;gap:6px}.tag{font-size:13px;padding:2px 8px;border:1px solid var(--line)}
.tag b{font-weight:700}
.leads{font-size:14px;color:var(--mute)}.leads a{color:var(--acc);font-weight:700}
.card{background:var(--panel);padding:22px;border-left:6px solid var(--acc);display:grid;gap:10px}
.card h2{margin:0}.meta{display:flex;flex-wrap:wrap;gap:4px 18px;color:var(--mute);font-size:14px}.meta b{color:var(--ink)}
.k{font-size:13px;color:var(--mute);font-weight:700;margin:0}
.card p{margin:0;max-width:72ch}
details summary{cursor:pointer;min-height:44px;display:flex;align-items:center;color:var(--acc);font-weight:700}
details p{margin:0 0 12px;max-width:70ch}
.threads{display:flex;flex-wrap:wrap;gap:8px}.threads a{background:var(--panel);padding:10px 14px;text-decoration:none;border:1px solid var(--line)}
.threads a span{display:block;font-size:13px;color:var(--mute)}
.lanes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px}
.lane h3{margin:0 0 8px;font-size:17px;padding-bottom:6px;border-bottom:2px solid var(--ink)}
.lane ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.lane a{display:block;background:var(--panel);padding:10px 12px;text-decoration:none}
.lane a[aria-current]{outline:3px solid var(--acc)}
.lane small{display:block;color:var(--mute);font-size:13px}
.d{font-size:12px;font-weight:700;color:var(--acc)}
.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:14px}
.pair article,.syn{background:var(--panel);padding:20px}
.pair h3,.syn h3{margin:4px 0 10px;font-size:20px;line-height:1.2}
.pair p,.syn p{margin:0 0 12px;max-width:70ch}
.syn{margin-top:14px;border-left:6px solid var(--acc)}
.gwrap{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,300px);gap:14px;margin-top:18px}
@media(max-width:800px){.gwrap{grid-template-columns:minmax(0,1fr)}}
#g{width:100%;height:min(72vh,680px);background:var(--panel);touch-action:none;cursor:grab;display:block}
#g line{stroke:var(--line);stroke-width:1.4}#g line.reply{stroke:var(--acc);stroke-width:2.4}#g line.side{stroke:var(--mute);stroke-width:1}#g line.thread{stroke:var(--ink);stroke-dasharray:5 4;stroke-width:1.6}
#g text{font:12px "Schibsted Grotesk",sans-serif;fill:var(--ink);pointer-events:none;paint-order:stroke;stroke:var(--panel);stroke-width:3px}
#g circle,#g rect{cursor:pointer;stroke:var(--panel);stroke-width:2}
#g .dim{opacity:.15}
.panel{background:var(--panel);padding:18px;display:grid;gap:8px;align-content:start}
.panel h3{margin:0;font-size:19px;line-height:1.2}.panel p{margin:0}
.legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--mute);margin-top:8px}.legend i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px;vertical-align:-1px}
:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
</style></head><body><main>
<header><h1>Mapa de la conversación</h1><nav class="zoom" aria-label="Zoom"><a href="#grafo" id="z-graph">Grafo</a><a href="#indice" id="z-far">Índice</a><a href="#" id="z-near">Artículo</a></nav></header>
<div id="app"><p class="lead">Cargando…</p></div>
</main>
<script>
{
const D=${JSON.stringify(data).replace(/</g, '\\u003c')};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md=s=>esc(s).replace(/\\[\\[([^\\]|]+)\\]\\]/g,'<em>$1</em>').replace(/\\*([^*]+)\\*/g,'<i>$1</i>');
const A=Object.fromEntries(D.articles.map(a=>[a.id,a])),S=Object.fromEntries(D.syntheses.map(s=>[s.id,s])),T=Object.fromEntries(D.topics.map(t=>[t.id,t]));
const topicOf=a=>D.topics.find(t=>t.key===a.topic);
const V=v=>esc(D.views[v]??v);
const MV={enthymeme:'entimema',dissociation:'disociación',elenchus:'elenchos'};
let last=D.articles[0]?.id;
// distance from topic a to topic b following leads_to both ways (breadth-first)
const dist=(from,to)=>{if(from===to)return 0;const seen=new Set([from]);let f=[from],d=0;while(f.length){d++;const n=[];for(const t of f)for(const u of D.topics){const linked=T[t].leads.some(l=>l.to===u.id)||u.leads.some(l=>l.to===t);if(linked&&!seen.has(u.id)){if(u.id===to)return d;seen.add(u.id);n.push(u.id)}}f=n}return 99};
const index=()=>'<h2>Preguntas en disputa</h2><p class="lead">Cada pregunta tiene dos artículos, uno por bando, escritos por la cosmovisión contraria a quien los lee, y una síntesis. Las flechas son preguntas abiertas que llevan a otra disputa.</p><div class="grid">'+D.topics.map(t=>{
 const arts=t.articles.map(id=>A[id]);
 const tags=arts.map(a=>'<span class="tag">para <b>'+V(a.reader)+'</b></span>').join('');
 const leads=t.leads.map(l=>'<div>→ <a href="#q-'+l.to+'">'+esc(T[l.to]?.question)+'</a></div>').join('');
 return arts.length?'<div class="q"><h3><a href="#q-'+t.id+'">'+esc(t.question)+'</a></h3><div class="tags">'+tags+'</div><div class="leads">'+leads+'</div></div>'
  :'<div class="q pending"><h3>'+esc(t.question)+'</h3><div class="leads">Pendiente: sin artículos todavía.</div></div>';
}).join('')+'</div>';
const lanes=a=>{
 const ta=topicOf(a);
 const rank=b=>{if(b.id===a.id)return[0,'leyendo'];if(b.id===a.counterpart)return[1,'réplica'];const d=dist(ta.id,topicOf(b).id);return d===1?[2,'hilo']:[3+d,'más lejos']};
 return '<h2>Por cosmovisión</h2><div class="lanes">'+Object.keys(D.views).map(v=>{
  const list=D.articles.filter(b=>b.reader===v).map(b=>[rank(b),b]).sort((x,y)=>x[0][0]-y[0][0]);
  return '<section class="lane"><h3>Para '+V(v)+'</h3><ol>'+list.map(([[_,lab],b])=>'<li><a href="#a-'+b.id+'"'+(b.id===a.id?' aria-current="true"':'')+'><span class="d">'+lab+'</span> '+esc(b.title)+'<small>'+esc(topicOf(b).question)+' · escribe '+V(b.author)+'</small></a></li>').join('')+'</ol></section>';
 }).join('')+'</div>';
};
const threadLinks=t=>t.leads.length?'<p class="k">Lleva a</p><div class="threads">'+t.leads.map(l=>'<a href="#q-'+l.to+'">'+esc(T[l.to]?.question)+'<span>por: '+esc(l.via)+'</span></a>').join('')+'</div>':'';
const article=a=>{
 const t=topicOf(a),s=S[t.synthesis];
 return '<div class="card"><p class="k">'+esc(t.question)+'</p><h2>'+esc(a.title)+'</h2><div class="meta"><span>Para <b>'+V(a.reader)+'</b></span><span>Escribe <b>'+V(a.author)+'</b></span><span>'+esc(MV[a.move]??a.move)+'</span></div>'+
 '<p class="k">Concede</p><p>'+md(a.concession)+'</p><p class="k">Deja abierto</p><p>'+md(a.open)+'</p>'+
 '<details><summary>Leer el artículo</summary>'+a.paras.map(p=>'<p>'+md(p)+'</p>').join('')+'</details>'+
 '<div class="threads"><a href="#a-'+a.counterpart+'">Réplica: '+esc(A[a.counterpart]?.title)+'<span>para '+V(A[a.counterpart]?.reader)+'</span></a>'+(s?'<a href="#q-'+t.id+'">Síntesis: '+esc(s.title)+'<span>el par completo</span></a>':'')+'</div>'+threadLinks(t)+'</div>'+lanes(a);
};
const pair=t=>{
 const s=S[t.synthesis];
 return '<h2>'+esc(t.question)+'</h2><div class="pair">'+t.articles.map(id=>{const a=A[id];return '<article><div class="meta"><span>Para <b>'+V(a.reader)+'</b></span><span>Escribe <b>'+V(a.author)+'</b></span></div><h3><a href="#a-'+a.id+'">'+esc(a.title)+'</a></h3>'+a.paras.map(p=>'<p>'+md(p)+'</p>').join('')+'</article>'}).join('')+'</div>'+
 (s?'<div class="syn"><p class="k">Síntesis</p><h3>'+esc(s.title)+'</h3>'+s.paras.map(p=>'<p>'+md(p)+'</p>').join('')+'</div>':'')+'<div style="margin-top:14px">'+threadLinks(t)+'</div>';
};
const COL=['#c8371e','#2f6f9f','#d29a1e','#4f8a3c','#7a4fa0','#1f8f8a','#8a5a2b','#b0457a'];
const vcol=Object.fromEntries(Object.keys(D.views).map((v,i)=>[v,COL[i%COL.length]]));
let sim=null;
const graph=()=>{
 const N=[],E=[],ix={};
 const add=(id,kind,label,extra)=>{if(!ix[id]){ix[id]=N.length;N.push(Object.assign({id,kind,label},extra))}};
 for(const v in D.views)add('v:'+v,'view',D.views[v],{r:22,c:vcol[v]});
 for(const t of D.topics){add('q:'+t.id,'question',t.question,{r:t.articles.length?16:11,pending:!t.articles.length});for(const v of t.sides)if(D.views[v])E.push(['q:'+t.id,'v:'+v,'side']);for(const s of t.evidence){add('s:'+s,'source',s,{r:6});E.push(['q:'+t.id,'s:'+s,'cites'])}}
 for(const a of D.articles){add('a:'+a.id,'article',a.title,{r:10,c:vcol[a.reader],a});
  E.push(['a:'+a.id,'v:'+a.reader,'for']);if(a.author)E.push(['v:'+a.author,'a:'+a.id,'writes']);
  E.push(['a:'+a.id,'q:'+topicOf(a).id,'on']);
  if(a.counterpart&&a.id<a.counterpart)E.push(['a:'+a.id,'a:'+a.counterpart,'reply']);
  for(const s of a.sources){add('s:'+s,'source',s,{r:6});E.push(['a:'+a.id,'s:'+s,'cites'])}}
 for(const s of D.syntheses){const t=D.topics.find(t=>t.key===s.topic);add('y:'+s.id,'synthesis',s.title,{r:12});if(t)E.push(['y:'+s.id,'q:'+t.id,'on'])}
 for(const t of D.topics)for(const l of t.leads)if(ix['q:'+l.to]!==undefined)E.push(['q:'+t.id,'q:'+l.to,'thread',l.via]);
 return{N,E:E.map(([s,t,k,via])=>({s:ix[s],t:ix[t],k,via}))};
};
const graphView=()=>'<h2>Grafo de la conversación</h2><p class="lead">Arrastra los nodos, rueda para acercar, clic para ver la ficha. Círculos grandes: cosmovisiones. Cuadrados: preguntas. Línea roja: réplica entre los dos artículos de un par. Línea discontinua: hilo hacia otra pregunta.</p><div class="legend">'+Object.keys(D.views).map(v=>'<span><i style="background:'+vcol[v]+'"></i>'+V(v)+'</span>').join('')+'<span><i style="background:var(--ink)"></i>pregunta</span><span><i style="background:var(--mute)"></i>síntesis</span><span><i style="background:var(--line)"></i>dato</span></div><div class="gwrap"><svg id="g" role="img" aria-label="Grafo de cosmovisiones, preguntas, artículos y datos"></svg><div class="panel" id="gp"><p class="lead">Elige un nodo.</p></div></div>';
const startGraph=()=>{
 const svg=document.getElementById('g'),panel=document.getElementById('gp'),NS='http://www.w3.org/2000/svg';
 const {N,E}=graph();const W=svg.clientWidth,H=svg.clientHeight;
 N.forEach((n,i)=>{const a=i/N.length*Math.PI*2;n.x=W/2+Math.cos(a)*W/4;n.y=H/2+Math.sin(a)*H/4;n.vx=0;n.vy=0});
 const view={k:1,x:0,y:0};const g=document.createElementNS(NS,'g');svg.appendChild(g);
 const mk=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);(parent||g).appendChild(e);return e};
 const lines=E.map(e=>mk('line',{class:e.k==='reply'?'reply':e.k==='thread'?'thread':e.k==='side'?'side':''}));
 const fill=n=>n.kind==='question'?(n.pending?'var(--line)':'var(--ink)'):n.kind==='synthesis'?'var(--mute)':n.kind==='source'?'var(--line)':n.c;
 const shapes=N.map(n=>n.kind==='question'?mk('rect',{width:n.r*2,height:n.r*2,fill:fill(n),tabindex:0}):mk('circle',{r:n.r,fill:fill(n),tabindex:0}));
 const labels=N.map(n=>{const t=mk('text',{'text-anchor':'middle'});t.textContent=n.kind==='source'?'':n.label.length>38?n.label.slice(0,36)+'…':n.label;return t});
 const adj=N.map(()=>new Set());E.forEach(e=>{adj[e.s].add(e.t);adj[e.t].add(e.s)});
 const draw=()=>{g.setAttribute('transform','translate('+view.x+','+view.y+') scale('+view.k+')');
  E.forEach((e,i)=>{const a=N[e.s],b=N[e.t];lines[i].setAttribute('x1',a.x);lines[i].setAttribute('y1',a.y);lines[i].setAttribute('x2',b.x);lines[i].setAttribute('y2',b.y)});
  N.forEach((n,i)=>{if(n.kind==='question'){shapes[i].setAttribute('x',n.x-n.r);shapes[i].setAttribute('y',n.y-n.r)}else{shapes[i].setAttribute('cx',n.x);shapes[i].setAttribute('cy',n.y)}
   labels[i].setAttribute('x',n.x);labels[i].setAttribute('y',n.y+n.r+13)})};
 const LEN={for:140,writes:170,on:110,reply:120,cites:60,thread:220,side:180};
 let alpha=1,drag=null;
 const tick=()=>{
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j];let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy||1;const f=Math.min(9000/d2,8)*alpha;const d=Math.sqrt(d2);dx/=d;dy/=d;a.vx-=dx*f;a.vy-=dy*f;b.vx+=dx*f;b.vy+=dy*f}
  for(const e of E){const a=N[e.s],b=N[e.t];const dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy)||1;const f=(d-LEN[e.k])*0.02*alpha;a.vx+=dx/d*f;a.vy+=dy/d*f;b.vx-=dx/d*f;b.vy-=dy/d*f}
  for(const n of N){n.vx+=(W/2-n.x)*0.006*alpha;n.vy+=(H/2-n.y)*0.008*alpha;if(n!==drag){n.x+=n.vx;n.y+=n.vy}n.vx*=0.6;n.vy*=0.6}
  draw();alpha=Math.max(alpha*0.985,drag?0.3:0);if(alpha>0.005)sim=requestAnimationFrame(tick);else sim=null};
 const kick=()=>{alpha=Math.max(alpha,0.5);if(!sim)sim=requestAnimationFrame(tick)};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<300;i++){tick();cancelAnimationFrame(sim)}draw()}else sim=requestAnimationFrame(tick);
 const show=i=>{const n=N[i];
  shapes.forEach((s,j)=>s.classList.toggle('dim',j!==i&&!adj[i].has(j)));labels.forEach((s,j)=>s.classList.toggle('dim',j!==i&&!adj[i].has(j)));
  lines.forEach((l,k)=>l.classList.toggle('dim',E[k].s!==i&&E[k].t!==i));
  let h='';
  if(n.kind==='article'){const a=n.a;h='<p class="k">'+esc(topicOf(a).question)+'</p><h3>'+esc(a.title)+'</h3><div class="meta"><span>Para <b>'+V(a.reader)+'</b></span><span>Escribe <b>'+V(a.author)+'</b></span></div><p class="k">Concede</p><p>'+md(a.concession)+'</p><p class="k">Deja abierto</p><p>'+md(a.open)+'</p><p><a href="#a-'+a.id+'">Abrir la ficha y los carriles</a></p>'}
  else if(n.kind==='question'){const t=T[n.id.slice(2)];h='<p class="k">Pregunta en disputa</p><h3>'+esc(t.question)+'</h3>'+'<p>'+t.sides.map(V).join(' frente a ')+'</p>'+(t.articles.length?'<p><a href="#q-'+t.id+'">Leer el par y la síntesis</a></p>':'<p>Pendiente: sin artículos todavía.</p>')+t.leads.map(l=>'<p>→ '+esc(T[l.to]?.question)+'<br><small>por: '+esc(l.via)+'</small></p>').join('')}
  else if(n.kind==='view'){const v=n.id.slice(2);h='<p class="k">Cosmovisión</p><h3>'+V(v)+'</h3><p class="k">Le escriben</p>'+D.articles.filter(a=>a.reader===v).map(a=>'<p><a href="#a-'+a.id+'">'+esc(a.title)+'</a></p>').join('')+'<p class="k">Escribe</p>'+D.articles.filter(a=>a.author===v).map(a=>'<p><a href="#a-'+a.id+'">'+esc(a.title)+'</a></p>').join('')}
  else if(n.kind==='synthesis'){const s=S[n.id.slice(2)];h='<p class="k">Síntesis</p><h3>'+esc(s.title)+'</h3><p>'+md(s.paras[0])+'</p>'}
  else{h='<p class="k">Dato (fuente)</p><h3>'+esc(n.label)+'</h3><p class="k">Lo usan</p>'+D.articles.filter(a=>a.sources.includes(n.label)).map(a=>'<p><a href="#a-'+a.id+'">'+esc(a.title)+'</a> · para '+V(a.reader)+'</p>').join('')}
  panel.innerHTML=h};
 const pt=ev=>{const r=svg.getBoundingClientRect();return{x:(ev.clientX-r.left-view.x)/view.k,y:(ev.clientY-r.top-view.y)/view.k}};
 let pan=null,moved=false;
 shapes.forEach((s,i)=>{s.addEventListener('pointerdown',ev=>{ev.stopPropagation();drag=N[i];moved=false;svg.setPointerCapture(ev.pointerId)});
  s.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();show(i)}});
  s.addEventListener('click',()=>{if(!moved)show(i)})});
 svg.addEventListener('pointerdown',ev=>{pan={x:ev.clientX-view.x,y:ev.clientY-view.y};svg.setPointerCapture(ev.pointerId)});
 svg.addEventListener('pointermove',ev=>{if(drag){const p=pt(ev);drag.x=p.x;drag.y=p.y;moved=true;kick()}else if(pan){view.x=ev.clientX-pan.x;view.y=ev.clientY-pan.y;draw()}});
 svg.addEventListener('pointerup',ev=>{if(drag&&!moved){const i=N.indexOf(drag);show(i)}drag=null;pan=null});
 svg.addEventListener('wheel',ev=>{ev.preventDefault();const r=svg.getBoundingClientRect(),mx=ev.clientX-r.left,my=ev.clientY-r.top,k2=Math.min(3,Math.max(.3,view.k*(ev.deltaY<0?1.12:1/1.12)));view.x=mx-(mx-view.x)*k2/view.k;view.y=my-(my-view.y)*k2/view.k;view.k=k2;draw()},{passive:false});
};
const app=document.getElementById('app'),far=document.getElementById('z-far'),near=document.getElementById('z-near'),gr=document.getElementById('z-graph');
const route=()=>{
 const h=location.hash.slice(1);
 let html,isFar=false,isGraph=false;
 if(sim){cancelAnimationFrame(sim);sim=null}
 if(h==='grafo'||h===''){html=graphView();isGraph=true}
 else if(h.startsWith('a-')&&A[h.slice(2)]){last=h.slice(2);html=article(A[last])}
 else if(h.startsWith('q-')&&T[h.slice(2)]?.articles.length){html=pair(T[h.slice(2)])}
 else{html=index();isFar=true}
 app.innerHTML=html;near.href='#a-'+last;
 far.toggleAttribute('aria-current',isFar);gr.toggleAttribute('aria-current',isGraph);near.toggleAttribute('aria-current',!isFar&&!isGraph);
 if(isGraph)startGraph();
 if(h&&!isGraph)window.scrollTo(0,0);
};
addEventListener('hashchange',route);route();
}
</script></body></html>`;

writeFileSync(out, page);
console.log(`✓ ${articles.length} articles, ${syntheses.length} syntheses, ${topics.length} questions → ${out}`);
