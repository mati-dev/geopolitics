// Builds a reader map of the worldview articles: one self-contained HTML page.
// Entry by any article: a card with the question, who writes for whom, what is conceded and what stays
// open; around it, one lane per worldview with its articles ordered by distance (same pair, threads,
// the rest); open questions lead to the next pair. Zoomed out: the index of questions.
// Data: the vault. Question notes (notes/questions: sides, leads_to, evidence links) and article
// frontmatter (worldview, question, author, counterpart, concession; synthesis + question).
// Usage: node scripts/worldview-map.mjs [out.html]
import { readFileSync, readdirSync as readdirRaw, writeFileSync, existsSync } from 'node:fs';

const readdirSync = (dir) => (existsSync(dir) ? readdirRaw(dir) : []);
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
// Readings (## Readings in a worldview note): "- [[Finding]]: for|against [[Mechanism]]", that worldview's reading.
const readings = [];
for (const f of readdirSync('notes/worldviews').filter((f) => f.endsWith('.md'))) {
  const { data, body } = front(join('notes/worldviews', f));
  const view = basename(f, '.md');
  views.set(view, data.aliases?.[0] ?? view);
  for (const m of (body.split('## Readings')[1] ?? '').matchAll(/^- \[\[([^\]]+)\]\]: (for|against) \[\[([^\]]+)\]\]/gm)) readings.push({ view, finding: m[1], dir: m[2], mechanism: m[3] });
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

// Findings (notes/findings) and rival mechanisms (notes/mechanisms): shown on each question's card.
const typed = (dir) => readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => ({ key: basename(f, '.md'), ...front(join(dir, f)) }));
const links = (xs) => (xs ?? []).map(unlink);
const mechanisms = typed('notes/mechanisms').map(({ key, data: m }) => ({ key, title: m.aliases?.[0] ?? key, explains: links(m.explains), held: links(m.held_by), depends: links(m.depends_on) }));
const findings = typed('notes/findings').map(({ key, data: f }) => ({ key, title: f.aliases?.[0] ?? key,
  scope: [f.scope?.place, f.scope?.period, f.scope?.population].filter(Boolean).join(' · '),
  questions: links(f.questions), conceded: links(f.conceded_by), mechanisms: links(f.mechanisms), sources: links(f.sources), depends: links(f.depends_on) }));
// Factors (notes/factors): variables several mechanisms or findings turn on (`depends_on`), shown with the questions that share them.
const factors = existsSync('notes/factors') ? typed('notes/factors').map(({ key, data: x }) => ({ key, title: x.aliases?.[0] ?? key })) : [];

const data = {
  findings, mechanisms, factors, readings,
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
.gbox{position:relative;min-width:0}.gbox svg{display:block;width:100%;touch-action:none}.zc{position:absolute;top:10px;right:10px;display:flex;gap:6px}.zc button{font:600 15px "Schibsted Grotesk",sans-serif;min-width:36px;height:36px;padding:0 10px;background:var(--panel);border:1px solid var(--ink);cursor:pointer}.zc button:hover{background:var(--ink);color:var(--panel)}
.gwrap{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,380px);gap:14px;margin-top:18px}
@media(max-width:800px){.gwrap{grid-template-columns:minmax(0,1fr)}}
#g{width:100%;height:min(72vh,680px);background:var(--panel);touch-action:none;cursor:grab;display:block}
#g line{stroke:var(--line);stroke-width:1.4}#g line.reply{stroke:var(--acc);stroke-width:2.4}#g line.side{stroke:var(--mute);stroke-width:1}#g line.thread{stroke:#777;stroke-width:1.6}
#g text{font:12px "Schibsted Grotesk",sans-serif;fill:var(--ink);pointer-events:none;paint-order:stroke;stroke:var(--panel);stroke-width:3px}
#g .qn{cursor:pointer}.mech{border-left:3px solid var(--line);padding-left:10px;margin:4px 0}.fl{margin:0;padding-left:0;list-style:none;display:grid;gap:6px}.fl small{color:var(--mute)}.mk{display:inline-block;width:1em}#g .qn.pending{opacity:.45}#g text.via{font-size:11px;fill:var(--mute)}#g text.via{display:none}
#g .dim{opacity:.15}
.panel{background:var(--panel);padding:18px;display:grid;gap:8px;align-content:start}#gp{max-height:680px;overflow:auto}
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
 const N=D.topics.map(t=>({id:t.id,t,r:t.articles.length?18:13,label:t.question})),ix=Object.fromEntries(N.map((n,i)=>[n.id,i])),E=[];
 for(const t of D.topics)for(const l of t.leads)if(ix[l.to]!==undefined)E.push({s:ix[t.id],t:ix[l.to],via:l.via});
 return{N,E};
};
const qTitle=k=>D.topics.find(t=>t.key===k)?.question??k;
const fItem=(f,t,mark)=>'<li>'+(mark?'<b class="mk">'+mark+'</b> ':'')+esc(f.title)+'<br><small>'+esc(f.scope)+(f.conceded.length?' · lo concede '+f.conceded.map(V).join(' y '):'')+(f.questions.length>1?' · también en: '+f.questions.filter(q=>q!==t.key).map(q=>esc(qTitle(q))).join('; '):'')+'</small></li>';
const fDeps=(ks,t)=>ks.map(k=>{const x=D.factors.find(x=>x.key===k),qs=[...new Set([...D.mechanisms.filter(m=>m.depends.includes(k)).flatMap(m=>m.explains),...D.findings.filter(f=>f.depends.includes(k)).flatMap(f=>f.questions)])].filter(q=>q!==t.key);return '<br>depende de <b>'+esc(x?.title??k)+'</b>'+(qs.length?' · también en: '+qs.map(q=>esc(qTitle(q))).join('; '):'')}).join('');
const reads=(f,m)=>D.readings.filter(r=>r.finding===f.key&&r.mechanism===m.key).map(r=>(r.dir==='for'?'✓ ':'✗ ')+V(r.view)).join(' · ');
const rivals=t=>{const ms=D.mechanisms.filter(m=>m.explains.includes(t.key)).sort((a,b)=>b.held.length-a.held.length),fs=D.findings.filter(f=>f.questions.includes(t.key));if(!ms.length&&!fs.length)return'';
 const used=new Set();
 const mh=ms.map(m=>{const lf=fs.filter(f=>f.mechanisms.includes(m.key));lf.forEach(f=>used.add(f.key));
  return '<div class="mech"><p><b>'+esc(m.title)+'</b><br><small>'+(m.held.length?'la sostiene '+m.held.map(v=>'<b style="color:'+vcol[v]+'">'+V(v)+'</b>').join(' y '):'no la sostiene ninguna cosmovisión todavía')+fDeps(m.depends,t)+'</small></p><ul class="fl">'+lf.map(f=>fItem(f,t,reads(f,m))).join('')+(lf.length?'':'<li><small>Sin hallazgos todavía.</small></li>')+'</ul></div>'}).join('');
 const rest=fs.filter(f=>!used.has(f.key)&&!f.mechanisms.some(k=>ms.some(m=>m.key===k)));
 return (ms.length?'<p class="k">Explicaciones rivales</p>'+mh:'')+(rest.length?'<p class="k">Otros hallazgos</p><ul class="fl">'+rest.map(f=>fItem(f,t,'')).join('')+'</ul>':'')};
const graphView=()=>'<h2>Grafo de la conversación</h2><p class="lead">Cada nodo es una pregunta en disputa; cada flecha, la tensión que lleva de una a otra. Las dos mitades del nodo son los dos lados. Nodo pálido: aún sin artículos. Clic para ver la ficha. Arrastra para moverte; rueda, pellizco o los botones para acercar.</p><div class="legend">'+Object.keys(D.views).map(v=>'<span><i style="background:'+vcol[v]+'"></i>'+V(v)+'</span>').join('')+'</div><div class="gwrap"><div class="gbox"><svg id="g" role="img" aria-label="Grafo de preguntas en disputa unidas por sus tensiones"></svg><div class="zc"><button id="zin" aria-label="Acercar">+</button><button id="zout" aria-label="Alejar">−</button><button id="zfit">Encuadrar</button></div></div><div class="panel" id="gp"><p class="lead">Elige una pregunta.</p></div></div>';
const startGraph=()=>{
 const svg=document.getElementById('g'),panel=document.getElementById('gp'),NS='http://www.w3.org/2000/svg';
 const {N,E}=graph();const W=svg.clientWidth,H=svg.clientHeight;
 N.forEach((n,i)=>{const a=i/N.length*Math.PI*2;n.x=W/2+Math.cos(a)*W/4;n.y=H/2+Math.sin(a)*H/4;n.vx=0;n.vy=0});
 const view={k:1,x:0,y:0};const g=document.createElementNS(NS,'g');svg.appendChild(g);
 const mk=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);(parent||g).appendChild(e);return e};
 mk('defs',{}).innerHTML='<marker id="arr" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#777"/></marker>';
 const lines=E.map(e=>mk('line',{class:'thread','marker-end':'url(#arr)'}));
 const vias=E.map(e=>{const t=mk('text',{'text-anchor':'middle',class:'via dim'});t.textContent=e.via.length>48?e.via.slice(0,46)+'…':e.via;return t});
 const half=(r,side)=>'M0,'+(-r)+'A'+r+','+r+' 0 0,'+(side?1:0)+' 0,'+r+'Z';
 const shapes=N.map(n=>{const gg=mk('g',{tabindex:0,class:'qn'+(n.t.articles.length?'':' pending')});const [l,rr]=n.t.sides;mk('path',{d:half(n.r,0),fill:vcol[l]||'#999'},gg);mk('path',{d:half(n.r,1),fill:vcol[rr]||vcol[l]||'#999'},gg);mk('circle',{r:n.r,fill:'none',stroke:'#111','stroke-width':n.t.articles.length?2:0},gg);return gg});
 const labels=N.map(n=>{const t=mk('text',{'text-anchor':'middle'});t.textContent=n.label.length>44?n.label.slice(0,42)+'…':n.label;return t});
 const adj=N.map(()=>new Set());E.forEach(e=>{adj[e.s].add(e.t);adj[e.t].add(e.s)});
 const draw=()=>{g.setAttribute('transform','translate('+view.x+','+view.y+') scale('+view.k+')');
  E.forEach((e,i)=>{const a=N[e.s],b=N[e.t];const dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy)||1;lines[i].setAttribute('x1',a.x+dx/d*a.r);lines[i].setAttribute('y1',a.y+dy/d*a.r);lines[i].setAttribute('x2',b.x-dx/d*(b.r+3));lines[i].setAttribute('y2',b.y-dy/d*(b.r+3));vias[i].setAttribute('x',(a.x+b.x)/2);vias[i].setAttribute('y',(a.y+b.y)/2-4)});
  N.forEach((n,i)=>{shapes[i].setAttribute('transform','translate('+n.x+','+n.y+')');
   labels[i].setAttribute('x',n.x);labels[i].setAttribute('y',n.y+n.r+13)})};
 const LEN=230;
 let alpha=1,drag=null,warm=false,fitted=false;
 const tick=()=>{
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j];let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy||1;const f=Math.min(30000/d2,10)*alpha;const d=Math.sqrt(d2);dx/=d;dy/=d;a.vx-=dx*f;a.vy-=dy*f;b.vx+=dx*f;b.vy+=dy*f}
  for(const e of E){const a=N[e.s],b=N[e.t];const dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy)||1;const f=(d-LEN)*0.02*alpha;a.vx+=dx/d*f;a.vy+=dy/d*f;b.vx-=dx/d*f;b.vy-=dy/d*f}
  for(const n of N){n.vx+=(W/2-n.x)*0.006*alpha;n.vy+=(H/2-n.y)*0.008*alpha;if(n!==drag){n.x+=n.vx;n.y+=n.vy}n.vx*=0.6;n.vy*=0.6}
  if(!warm)draw();alpha=Math.max(alpha*0.985,drag?0.3:0);if(warm)return;if(alpha>0.005)sim=requestAnimationFrame(tick);else{sim=null;if(!fitted){fitted=true;fit()}}};
 const kick=()=>{alpha=Math.max(alpha,0.5);if(!sim)sim=requestAnimationFrame(tick)};
 
 const show=i=>{const n=N[i],t=n.t;
  shapes.forEach((s,j)=>s.classList.toggle('dim',j!==i&&!adj[i].has(j)));labels.forEach((s,j)=>s.classList.toggle('dim',j!==i&&!adj[i].has(j)));
  lines.forEach((l,k)=>l.classList.toggle('dim',E[k].s!==i&&E[k].t!==i));vias.forEach((l,k)=>l.classList.toggle('dim',E[k].s!==i&&E[k].t!==i));
  const syn=D.syntheses.find(s=>s.topic===t.key);
  const inc=E.filter(e=>e.t===i),out=E.filter(e=>e.s===i);
  panel.innerHTML='<p class="k">Pregunta en disputa</p><h3>'+esc(t.question)+'</h3><p>'+t.sides.map(v=>'<b style="color:'+vcol[v]+'">'+V(v)+'</b>').join(' frente a ')+'</p>'+
   (t.articles.length?'<p class="k">Artículos</p>'+t.articles.map(id=>{const a=A[id];return '<p><a href="#a-'+a.id+'">'+esc(a.title)+'</a><br><small>'+V(a.author)+' escribe a '+V(a.reader)+'</small></p>'}).join('')+(syn?'<p class="k">Síntesis</p><p><a href="#q-'+t.id+'">'+esc(syn.title)+'</a></p>':''):'<p>Sin artículos todavía.</p>')+
   rivals(t)+(t.evidence.length?'<p class="k">Fuentes</p><p><small>'+[...new Set(t.evidence)].map(esc).join(' · ')+'</small></p>':'')+
   (out.length?'<p class="k">Lleva a</p>'+out.map(e=>'<p>→ '+esc(N[e.t].label)+(e.via?'<br><small>por: '+esc(e.via)+'</small>':'')+'</p>').join(''):'')+
   (inc.length?'<p class="k">Viene de</p>'+inc.map(e=>'<p>← '+esc(N[e.s].label)+(e.via?'<br><small>por: '+esc(e.via)+'</small>':'')+'</p>').join(''):'')};
 const pt=ev=>{const r=svg.getBoundingClientRect();return{x:(ev.clientX-r.left-view.x)/view.k,y:(ev.clientY-r.top-view.y)/view.k}};
 let pan=null,moved=false;
 shapes.forEach((s,i)=>{s.addEventListener('pointerdown',ev=>{ev.stopPropagation();drag=N[i];moved=false;svg.setPointerCapture(ev.pointerId)});
  s.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();show(i)}});
  s.addEventListener('click',()=>{if(!moved)show(i)})});
 svg.addEventListener('pointerdown',ev=>{pan={x:ev.clientX-view.x,y:ev.clientY-view.y};svg.setPointerCapture(ev.pointerId)});
 svg.addEventListener('pointermove',ev=>{if(drag){const p=pt(ev);drag.x=p.x;drag.y=p.y;moved=true;kick()}else if(pan){view.x=ev.clientX-pan.x;view.y=ev.clientY-pan.y;draw()}});
 svg.addEventListener('pointerup',ev=>{if(drag&&!moved){const i=N.indexOf(drag);show(i)}drag=null;pan=null});
 const zoomAt=(mx,my,f)=>{const k2=Math.min(4,Math.max(.2,view.k*f));view.x=mx-(mx-view.x)*k2/view.k;view.y=my-(my-view.y)*k2/view.k;view.k=k2;draw()};
 svg.addEventListener('wheel',ev=>{ev.preventDefault();const r=svg.getBoundingClientRect();zoomAt(ev.clientX-r.left,ev.clientY-r.top,Math.exp(-ev.deltaY*(ev.ctrlKey?0.01:0.0015)))},{passive:false});
 const fit=()=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const n of N){x0=Math.min(x0,n.x-110);x1=Math.max(x1,n.x+110);y0=Math.min(y0,n.y-n.r-10);y1=Math.max(y1,n.y+n.r+22)}
  const k=Math.min(4,Math.max(.2,Math.min(W/(x1-x0),H/(y1-y0))));view.k=k;view.x=W/2-(x0+x1)/2*k;view.y=H/2-(y0+y1)/2*k;draw()};
 document.getElementById('zin').onclick=()=>zoomAt(W/2,H/2,1.3);document.getElementById('zout').onclick=()=>zoomAt(W/2,H/2,1/1.3);document.getElementById('zfit').onclick=fit;
 svg.addEventListener('keydown',ev=>{if(ev.key==='+'||ev.key==='=')zoomAt(W/2,H/2,1.3);else if(ev.key==='-')zoomAt(W/2,H/2,1/1.3);else if(ev.key==='0')fit()});
 const ptrs=new Map();let pinch=null;
 svg.addEventListener('pointerdown',ev=>{ptrs.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y)};pan=null;drag=null}},true);
 svg.addEventListener('pointermove',ev=>{if(!ptrs.has(ev.pointerId))return;ptrs.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});if(pinch&&ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),r=svg.getBoundingClientRect();zoomAt((a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top,d/pinch.d);pinch.d=d;ev.stopImmediatePropagation()}},true);
 const up=ev=>{ptrs.delete(ev.pointerId);if(ptrs.size<2)pinch=null};svg.addEventListener('pointerup',up,true);svg.addEventListener('pointercancel',up,true);
 warm=true;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;for(let i=0;i<(reduce?400:220);i++)tick();warm=false;fit();if(reduce)fitted=true;else sim=requestAnimationFrame(tick);

};
const app=document.getElementById('app'),far=document.getElementById('z-far'),near=document.getElementById('z-near'),gr=document.getElementById('z-graph');
const route=()=>{
 const h=cur;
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
// In-page router: the artifact viewer's sandboxed frame may not change or report the URL hash,
// so links are handled here and the hash is only mirrored when the frame allows it.
let cur=location.hash.slice(1);
const go=h=>{cur=h;try{history.pushState(null,'','#'+h)}catch(e){}route()};
document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a||ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey)return;ev.preventDefault();go(a.getAttribute('href').slice(1))});
addEventListener('popstate',()=>{cur=location.hash.slice(1);route()});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h!==cur){cur=h;route()}});
route();
}
</script></body></html>`;

writeFileSync(out, page);
console.log(`✓ ${articles.length} articles, ${syntheses.length} syntheses, ${topics.length} questions → ${out}`);
