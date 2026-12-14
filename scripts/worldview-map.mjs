// Builds a reader map of the worldview articles: one self-contained HTML page.
// Entry by any article: a card with the question, who writes for whom, what is conceded and what stays
// open; around it, one lane per worldview with its articles ordered by distance (same pair, threads,
// the rest); open questions lead to the next pair. Zoomed out: the index of questions.
// Data: article frontmatter (worldview, topic, concession, synthesis) and data/worldview-threads.yml.
// The author of an article is the reader of its counterpart (same topic). Articles are not modified.
// Usage: node scripts/worldview-map.mjs [out.html]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parse } from 'yaml';

const out = process.argv[2] ?? 'worldview-map.html';
const threads = parse(readFileSync('data/worldview-threads.yml', 'utf8'));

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
  if (data.synthesis) syntheses.push({ id: slug(title), title, topic: data.topic, paras: ps, open: lastQuestion(ps) });
  else if (data.worldview && data.topic) {
    articles.push({ id: slug(title), title, topic: data.topic, reader: unlink(data.worldview), move: data.move,
      stasis: data.stasis, concession: data.concession, paras: ps, open: lastQuestion(ps) });
  }
}
for (const a of articles) {
  const other = articles.find((b) => b.topic === a.topic && b !== a);
  a.author = other?.reader ?? null;
  a.counterpart = other?.id ?? null;
}

const topics = Object.entries(threads).map(([key, t]) => ({
  id: slug(key), key, question: t.question,
  leads: (t.leads_to ?? []).map((l) => ({ to: slug(l.topic), via: l.via })),
  articles: articles.filter((a) => a.topic === key).map((a) => a.id),
  synthesis: syntheses.find((s) => s.topic === key)?.id ?? null,
}));
for (const a of articles) if (!topics.some((t) => t.key === a.topic)) console.warn(`warning: topic "${a.topic}" of ${a.title} has no entry in data/worldview-threads.yml`);

const data = {
  views: Object.fromEntries([...new Set(articles.map((a) => a.reader))].map((v) => [v, views.get(v) ?? v])),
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
:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
</style></head><body><main>
<header><h1>Mapa de la conversación</h1><nav class="zoom" aria-label="Zoom"><a href="#indice" id="z-far">Índice</a><a href="#" id="z-near">Artículo</a></nav></header>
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
const app=document.getElementById('app'),far=document.getElementById('z-far'),near=document.getElementById('z-near');
const route=()=>{
 const h=location.hash.slice(1);
 let html,isFar=false;
 if(h.startsWith('a-')&&A[h.slice(2)]){last=h.slice(2);html=article(A[last])}
 else if(h.startsWith('q-')&&T[h.slice(2)]?.articles.length){html=pair(T[h.slice(2)])}
 else{html=index();isFar=true}
 app.innerHTML=html;near.href='#a-'+last;
 far.toggleAttribute('aria-current',isFar);near.toggleAttribute('aria-current',!isFar);
 if(h)window.scrollTo(0,0);
};
addEventListener('hashchange',route);route();
}
</script></body></html>`;

writeFileSync(out, page);
console.log(`✓ ${articles.length} articles, ${syntheses.length} syntheses, ${topics.length} questions → ${out}`);
