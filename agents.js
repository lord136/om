/* ═══════════════════════════════════════════════════════════════
   DIVYAM — agents.js  v2.0
   Agent Layer Interface · Search Animation · Bhagavad Gita
   Loaded AFTER script.js — zero modifications to existing files.
═══════════════════════════════════════════════════════════════ */

(function DivyamAgents() {
  'use strict';

  /* ────────────────────────────────────────────────────────────
     AGENT ROSTER
  ──────────────────────────────────────────────────────────── */
  var AGENTS = [
    { id:'orion',  name:'Orion',  role:'Intent Researcher',    icon:'◎',  color:'#FF7A00', glow:'rgba(255,122,0,.45)',   task:'Analyzing search intent…',   done:'Intent mapped' },
    { id:'nova',   name:'Nova',   role:'Platform Navigator',   icon:'◈',  color:'#4285F4', glow:'rgba(66,133,244,.45)',  task:'Routing platforms…',         done:'Platforms ready' },
    { id:'atlas',  name:'Atlas',  role:'Knowledge Researcher', icon:'◉',  color:'#34A853', glow:'rgba(52,168,83,.45)',   task:'Fetching knowledge base…',   done:'Knowledge loaded' },
    { id:'vega',   name:'Vega',   role:'Discovery Explorer',   icon:'◇',  color:'#9C27B0', glow:'rgba(156,39,176,.45)', task:'Exploring related topics…',  done:'Topics discovered' },
    { id:'helix',  name:'Helix',  role:'Platform Analyst',     icon:'⬡',  color:'#F48024', glow:'rgba(244,128,36,.45)',  task:'Analysing content types…',   done:'Insights extracted' },
    { id:'zenith', name:'Zenith', role:'Context Interpreter',  icon:'◬',  color:'#00BCD4', glow:'rgba(0,188,212,.45)',   task:'Interpreting context…',      done:'Context clarified' },
    { id:'vyasa',  name:'Vyasa',  role:'Gita Knowledge Teller',icon:'ॐ',  color:'#D97706', glow:'rgba(217,119,6,.45)',   task:'Retrieving Gita wisdom…',    done:'Wisdom revealed' }
  ];

  /* ────────────────────────────────────────────────────────────
     INTENT RULES
  ──────────────────────────────────────────────────────────── */
  var INTENT_RULES = [
    { cat:'shopping',    icon:'🛒', color:'#FF9900',
      kw:['buy','price','cheap','deal','discount','order','shop','cost','purchase','offer','sale','under rs','flipkart','amazon','myntra','deliver','shipping','coupon','emi','review of'] },
    { cat:'tutorial',    icon:'🎓', color:'#7C3AED',
      kw:['how to','tutorial','learn','guide','step by step','course','beginner','explained','introduction to','basics of','getting started','tips for','tricks','walkthrough'] },
    { cat:'programming', icon:'💻', color:'#F48024',
      kw:['error','bug','exception','undefined','null pointer','syntax','debug','code','function','api','library','framework','npm','pip','import','class','array','loop','async','await','promise','react','python','javascript','java','c++','rust','golang','sql','database','git','docker'] },
    { cat:'discussion',  icon:'💬', color:'#FF4500',
      kw:['vs','versus','better','opinion','thoughts','recommend','which','should i','reddit','community','experience','review','pros cons','difference','compare','worth it','alternatives','best'] },
    { cat:'knowledge',   icon:'📖', color:'#3366CC',
      kw:['what is','who is','when was','where is','why does','define','meaning of','history of','biography','facts about','origin of','explain','describe','tell me about','wikipedia','how does','science','theory'] },
    { cat:'spiritual',   icon:'🕉️', color:'#D97706',
      kw:['bhagavad gita','gita','krishna','arjuna','vedas','upanishad','dharma','karma','yoga','moksha','atman','brahman','meditation','mantra','sloka','verse','spiritual','hinduism','vedic','advaita','scripture','philosophy','soul','consciousness','self-realization','enlightenment','purpose of life','mind','wisdom','duty','truth','divine'] },
    { cat:'video',       icon:'▶️', color:'#FF0000',
      kw:['watch','video','youtube','song','music','trailer','movie','episode','playlist','stream','podcast','listen','reel','shorts','vlog','interview','documentary'] },
    { cat:'local',       icon:'🗺️', color:'#34A853',
      kw:['near me','nearby','location','restaurant','cafe','hospital','bank','atm','petrol','route','distance','navigate','directions','open now','address of'] }
  ];

  var PLATFORM_ROUTES = {
    shopping:    ['amazon','flipkart','myntra','google'],
    tutorial:    ['youtube','google','reddit','stackoverflow'],
    programming: ['stackoverflow','github','google','reddit'],
    discussion:  ['reddit','google','youtube','wikipedia'],
    knowledge:   ['wikipedia','google','youtube','reddit'],
    spiritual:   ['wikipedia','youtube','google','reddit'],
    video:       ['youtube','google','reddit','amazon'],
    local:       ['maps','google','reddit','amazon'],
    general:     ['google','wikipedia','youtube','reddit']
  };

  var PLATFORM_META = {
    amazon:        { name:'Amazon',       emoji:'🛒', color:'#FF9900', url:function(q){ return 'https://www.amazon.in/s?k='+encodeURIComponent(q); },                         reason:'Products & pricing' },
    flipkart:      { name:'Flipkart',     emoji:'🛍️', color:'#2874F0', url:function(q){ return 'https://www.flipkart.com/search?q='+encodeURIComponent(q); },                reason:'Indian e-commerce' },
    myntra:        { name:'Myntra',       emoji:'👗', color:'#FF3F6C', url:function(q){ return 'https://www.myntra.com/'+encodeURIComponent(q); },                             reason:'Fashion & lifestyle' },
    youtube:       { name:'YouTube',      emoji:'▶️', color:'#FF0000', url:function(q){ return 'https://www.youtube.com/results?search_query='+encodeURIComponent(q); },      reason:'Video content' },
    google:        { name:'Google',       emoji:'🔍', color:'#4285F4', url:function(q){ return 'https://www.google.com/search?q='+encodeURIComponent(q); },                   reason:'Broad web search' },
    maps:          { name:'Maps',         emoji:'🗺️', color:'#34A853', url:function(q){ return 'https://www.google.com/maps/search/'+encodeURIComponent(q); },                reason:'Local places' },
    stackoverflow: { name:'Stack Overflow',emoji:'📋',color:'#F48024', url:function(q){ return 'https://stackoverflow.com/search?q='+encodeURIComponent(q); },                reason:'Developer Q&A' },
    reddit:        { name:'Reddit',       emoji:'🔴', color:'#FF4500', url:function(q){ return 'https://www.reddit.com/search/?q='+encodeURIComponent(q); },                   reason:'Community discussion' },
    github:        { name:'GitHub',       emoji:'🐙', color:'#24292e', url:function(q){ return 'https://github.com/search?q='+encodeURIComponent(q); },                       reason:'Code & repos' },
    wikipedia:     { name:'Wikipedia',    emoji:'📖', color:'#3366CC', url:function(q){ return 'https://en.wikipedia.org/wiki/Special:Search?search='+encodeURIComponent(q); },reason:'Encyclopedia' }
  };

  /* ────────────────────────────────────────────────────────────
     GITA LOGIC
  ──────────────────────────────────────────────────────────── */
  var GITA_KEYWORDS = ['bhagavad gita','gita','krishna','arjuna','dharma','karma','yoga','moksha','atman','brahman','meditation','mantra','sloka','verse','spiritual','vedas','upanishad','advaita','soul','consciousness','enlightenment','self-realization','divine','detachment','duty','truth','action without desire','bhakti','jnana','vedic','purpose of life','mind','wisdom'];

  function isGitaQuery(q){ var l=q.toLowerCase(); return GITA_KEYWORDS.some(function(k){ return l.includes(k); }); }

  function parseGitaRef(q){
    var m;
    m=q.match(/\b(\d{1,2})[:.]\s*(\d{1,3})\b/); if(m) return {chapter:+m[1],verse:+m[2]};
    m=q.match(/chapter\s*(\d{1,2}).*?verse\s*(\d{1,3})/i); if(m) return {chapter:+m[1],verse:+m[2]};
    m=q.match(/verse\s*(\d{1,3})/i); if(m) return {verse:+m[1]};
    m=q.match(/chapter\s*(\d{1,2})/i); if(m) return {chapter:+m[1]};
    return null;
  }

  var GITA_TOPIC_MAP = {
    karma:[{ch:2,v:47}], dharma:[{ch:3,v:35}], yoga:[{ch:6,v:5}],
    meditation:[{ch:6,v:10}], fear:[{ch:2,v:14}], death:[{ch:2,v:20}],
    action:[{ch:2,v:47}], peace:[{ch:2,v:66}], devotion:[{ch:9,v:22}],
    knowledge:[{ch:4,v:38}], wisdom:[{ch:4,v:38}], mind:[{ch:6,v:5}],
    duty:[{ch:3,v:35}], soul:[{ch:2,v:20}], truth:[{ch:4,v:1}],
    purpose:[{ch:3,v:30}], divine:[{ch:9,v:22}], enlightenment:[{ch:4,v:38}]
  };

  function selectGitaVerse(q){
    var l=q.toLowerCase();
    for(var t in GITA_TOPIC_MAP){ if(l.includes(t)) return GITA_TOPIC_MAP[t][0]; }
    return {ch:2,v:47};
  }

  async function fetchGitaVerse(ch,v){
    try{
      var r=await fetch('https://vedicscriptures.github.io/slok/'+ch+'/'+v+'/');
      if(!r.ok) return null;
      return await r.json();
    }catch(e){ return null; }
  }

  async function fetchGitaContent(query){
    try{
      var ref=parseGitaRef(query);
      if(ref&&ref.chapter&&ref.verse){
        var v=await fetchGitaVerse(ref.chapter,ref.verse);
        if(v) return {type:'verse',verse:v,chapter:ref.chapter,verseNum:ref.verse};
      }
      var sel=selectGitaVerse(query);
      var tv=await fetchGitaVerse(sel.ch,sel.v);
      if(tv) return {type:'verse',verse:tv,chapter:sel.ch,verseNum:sel.v};
      return null;
    }catch(e){ return null; }
  }

  /* ────────────────────────────────────────────────────────────
     ASYNC DATA FETCHERS
  ──────────────────────────────────────────────────────────── */
  function detectIntentLocal(query){
    var q=query.toLowerCase(), best=null, bestScore=0;
    INTENT_RULES.forEach(function(rule){
      var score=0;
      rule.kw.forEach(function(kw){ if(q.includes(kw)) score+=kw.split(' ').length; });
      if(score>bestScore){ bestScore=score; best=rule; }
    });
    return best||{cat:'general',icon:'🔍',color:'#4285F4'};
  }

  async function fetchDiscoveryTopics(q){
    try{
      var sr=await fetch('https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch='+encodeURIComponent(q)+'&srlimit=1&format=json&origin=*');
      var sd=await sr.json();
      if(!sd.query||!sd.query.search||!sd.query.search.length) return [];
      var title=sd.query.search[0].title;
      var lr=await fetch('https://en.wikipedia.org/w/api.php?action=query&titles='+encodeURIComponent(title)+'&prop=links&pllimit=25&plnamespace=0&format=json&origin=*');
      var ld=await lr.json();
      var pages=ld.query&&ld.query.pages?ld.query.pages:{};
      var links=[];
      for(var pid in pages){
        var pg=pages[pid];
        if(pg.links) pg.links.forEach(function(l){ if(l.title&&!l.title.includes(':')&&!l.title.toLowerCase().includes('disambiguation')) links.push(l.title); });
      }
      return links.slice(0,8);
    }catch(e){ return []; }
  }

  async function fetchContextClarifications(q){
    try{
      var r=await fetch('https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch='+encodeURIComponent(q)+'&srlimit=4&srprop=snippet&format=json&origin=*');
      var d=await r.json();
      if(!d.query||!d.query.search||d.query.search.length<2) return [];
      return d.query.search.map(function(s){ return s.title+' — '+s.snippet.replace(/<[^>]+>/g,'').slice(0,80); });
    }catch(e){ return []; }
  }

  function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  /* ════════════════════════════════════════════════════════════
     STYLES
  ════════════════════════════════════════════════════════════ */
  function injectStyles(){
    if(document.getElementById('dv-agents-style')) return;
    var s=document.createElement('style');
    s.id='dv-agents-style';
    s.textContent=`
/* ══ HUD CONTAINER ══ */
#dv-agent-hud {
  width:100%;max-width:820px;margin:0 auto 32px;padding:0 22px;
  opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s ease;
}
#dv-agent-hud.hud-visible{opacity:1;transform:none;}

.dv-hud-header{display:flex;align-items:center;gap:10px;margin-bottom:16px;}
.dv-hud-title{font-size:9.5px;font-weight:700;letter-spacing:.22em;color:var(--ink4);text-transform:uppercase;}
.dv-hud-line{flex:1;height:1px;background:linear-gradient(90deg,rgba(255,122,0,.35),transparent);}
.dv-hud-badge{font-size:9px;font-weight:800;letter-spacing:.15em;padding:3px 10px;border-radius:20px;background:rgba(255,122,0,.1);border:1px solid rgba(255,122,0,.22);color:var(--sf);text-transform:uppercase;}

/* ══ AGENT GRID ══ */
.dv-agent-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;}
@media(max-width:700px){.dv-agent-grid{grid-template-columns:repeat(4,1fr);}}
@media(max-width:460px){.dv-agent-grid{grid-template-columns:repeat(3,1fr);gap:6px;}#dv-agent-hud{padding:0 14px;}}

/* ══ CELL ══ */
.dv-agent-cell{
  position:relative;display:flex;flex-direction:column;align-items:center;
  padding:12px 6px 10px;border-radius:16px;
  border:1.5px solid var(--border2);background:var(--sfbg);
  cursor:default;transition:border-color .3s,box-shadow .3s,background .3s;
  overflow:hidden;user-select:none;
}
.dv-agent-cell::before{
  content:'';position:absolute;inset:0;
  background:radial-gradient(circle at 50% 0%,var(--ag-color,#FF7A00) 0%,transparent 70%);
  opacity:0;transition:opacity .4s;pointer-events:none;
}
.dv-agent-cell.ag-active::before{opacity:.08;}
.dv-agent-cell.ag-active{border-color:var(--ag-color,#FF7A00)!important;box-shadow:0 0 18px -4px var(--ag-glow,rgba(255,122,0,.4));}
.dv-agent-cell.ag-done{border-color:rgba(255,122,0,.15)!important;}
.dv-agent-cell.ag-done::before{opacity:.03;}

/* scan-line bar at bottom */
.dv-agent-cell::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--ag-color),transparent);opacity:0;transition:opacity .3s;}
.dv-agent-cell.ag-active::after{opacity:.5;animation:agBarSlide 1.4s linear infinite;}
.dv-agent-cell.ag-done::after{opacity:.12;animation:none;}
@keyframes agBarSlide{0%{background-position:200% 0;}100%{background-position:-200% 0;}}

/* ══ ICON RING ══ */
.dv-agent-icon-ring{
  width:36px;height:36px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  font-size:15px;font-weight:800;font-family:'Syne',sans-serif;
  border:1.5px solid var(--ag-color,#FF7A00);
  color:var(--ag-color,#FF7A00);margin-bottom:7px;
  position:relative;transition:box-shadow .3s;
}
.dv-agent-cell.ag-active .dv-agent-icon-ring{
  box-shadow:0 0 12px -2px var(--ag-glow,rgba(255,122,0,.5));
  animation:agPulseRing 1.2s ease-in-out infinite;
}
@keyframes agPulseRing{0%,100%{box-shadow:0 0 8px -2px var(--ag-glow);}50%{box-shadow:0 0 20px 2px var(--ag-glow);}}

/* scan inside ring */
.dv-agent-scan{position:absolute;inset:0;border-radius:50%;overflow:hidden;pointer-events:none;}
.dv-agent-scan::after{content:'';position:absolute;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--ag-color),transparent);opacity:0;top:-2px;}
.dv-agent-cell.ag-active .dv-agent-scan::after{opacity:.8;animation:agScan 1s linear infinite;}
@keyframes agScan{0%{top:-2px;opacity:0;}15%{opacity:.8;}85%{opacity:.8;}100%{top:calc(100% + 2px);opacity:0;}}

/* ══ TEXT ══ */
.dv-agent-name{font-size:11px;font-weight:800;color:var(--ink);font-family:'Syne',sans-serif;letter-spacing:.04em;transition:color .3s;text-align:center;}
.dv-agent-cell.ag-active .dv-agent-name{color:var(--ag-color);}
.dv-agent-role{font-size:9px;font-weight:500;color:var(--ink4);text-align:center;line-height:1.3;margin-top:2px;}
.dv-agent-ticker{font-size:8px;color:var(--ink4);margin-top:4px;text-align:center;line-height:1.2;min-height:10px;transition:color .3s;}
.dv-agent-cell.ag-active .dv-agent-ticker{color:var(--ag-color);opacity:.8;}
.dv-agent-cell.ag-done .dv-agent-ticker{color:#22c55e;opacity:.7;}

/* ══ STATUS DOT ══ */
.dv-agent-status{position:absolute;top:8px;right:8px;width:6px;height:6px;border-radius:50%;background:var(--border2);transition:background .3s,box-shadow .3s;}
.dv-agent-cell.ag-active .dv-agent-status{background:var(--ag-color);box-shadow:0 0 5px 1px var(--ag-glow);animation:agDotBlink .7s ease-in-out infinite;}
.dv-agent-cell.ag-done .dv-agent-status{background:#22c55e;box-shadow:0 0 4px rgba(34,197,94,.5);}
@keyframes agDotBlink{0%,100%{opacity:1;}50%{opacity:.3;}}

/* ══════════════════════════════════════════
   SEARCH ANIMATION OVERLAY
══════════════════════════════════════════ */
#dv-agent-overlay{
  position:fixed;inset:0;z-index:5000;
  background:var(--bg0);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  opacity:0;pointer-events:none;transition:opacity .25s ease;
}
#dv-agent-overlay.ov-active{opacity:1;pointer-events:all;}
#dv-agent-overlay::before{
  content:'';position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,.012) 3px,rgba(0,0,0,.012) 4px);
}

/* holographic rings */
.dv-ov-holo{position:absolute;border-radius:50%;pointer-events:none;left:50%;top:50%;transform:translate(-50%,-50%);}
.dv-ov-holo-1{width:460px;height:460px;border:1px solid rgba(255,122,0,.08);}
.dv-ov-holo-2{width:540px;height:540px;border:1px solid rgba(255,122,0,.05);animation:holoRot 14s linear infinite;}
.dv-ov-holo-3{width:620px;height:620px;border:1px solid rgba(255,122,0,.03);animation:holoRot 20s linear infinite reverse;}
@keyframes holoRot{to{transform:translate(-50%,-50%) rotate(360deg);}}

.dv-ov-logo{font-size:13px;font-weight:800;letter-spacing:.28em;color:var(--sf);font-family:'Syne',sans-serif;text-transform:uppercase;margin-bottom:5px;position:relative;z-index:1;}
.dv-ov-subtitle{font-size:9px;font-weight:700;letter-spacing:.22em;color:var(--ink4);text-transform:uppercase;margin-bottom:36px;position:relative;z-index:1;}
.dv-ov-query{
  font-size:clamp(14px,3vw,21px);font-weight:800;font-family:'Syne',sans-serif;
  color:var(--ink);letter-spacing:-.02em;max-width:500px;text-align:center;
  margin-bottom:34px;padding:0 20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  position:relative;z-index:1;
}

/* agent rows in overlay */
.dv-ov-agents{display:flex;flex-direction:column;gap:0;width:min(460px,92vw);position:relative;z-index:1;}
.dv-ov-row{
  display:flex;align-items:center;gap:14px;padding:7px 18px;border-radius:12px;
  opacity:0;transform:translateX(-14px);
  transition:opacity .3s ease,transform .3s ease,background .25s;
}
.dv-ov-row.ov-lit{opacity:1;transform:none;background:rgba(255,122,0,.04);}
.dv-ov-row.ov-done{opacity:.5;transform:none;}

.dv-ov-icon{
  width:30px;height:30px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  font-size:12px;font-weight:800;font-family:'Syne',sans-serif;
  border:1.5px solid currentColor;flex-shrink:0;transition:box-shadow .3s;
}
.dv-ov-row.ov-lit .dv-ov-icon{box-shadow:0 0 10px -2px var(--ov-glow);animation:agPulseRing 1.1s ease-in-out infinite;}
.dv-ov-row.ov-done .dv-ov-icon{box-shadow:none!important;animation:none!important;border-color:#22c55e!important;color:#22c55e!important;}

.dv-ov-info{flex:1;min-width:0;}
.dv-ov-name{font-size:12px;font-weight:800;font-family:'Syne',sans-serif;letter-spacing:.06em;}
.dv-ov-task{font-size:10px;color:var(--ink4);margin-top:1px;letter-spacing:.03em;}
.dv-ov-row.ov-lit .dv-ov-task{color:var(--ov-color);opacity:.75;}
.dv-ov-row.ov-done .dv-ov-task{color:#22c55e!important;opacity:.7;}

.dv-ov-thinking{width:18px;display:flex;align-items:center;justify-content:center;}
.dv-ov-spinner{width:12px;height:12px;border-radius:50%;border:2px solid rgba(255,122,0,.2);animation:spin .7s linear infinite;display:none;}
.dv-ov-row.ov-lit .dv-ov-spinner{display:block;}
.dv-ov-check{color:#22c55e;font-size:13px;display:none;}
.dv-ov-row.ov-done .dv-ov-check{display:block;}
.dv-ov-row.ov-done .dv-ov-spinner{display:none!important;}

/* progress */
.dv-ov-progress{margin-top:28px;width:min(460px,92vw);position:relative;z-index:1;}
.dv-ov-prog-label{font-size:9px;font-weight:700;letter-spacing:.14em;color:var(--ink4);text-transform:uppercase;margin-bottom:7px;display:flex;justify-content:space-between;}
.dv-ov-bar-track{height:3px;border-radius:3px;background:var(--border2);overflow:hidden;}
.dv-ov-bar-fill{height:100%;border-radius:3px;background:linear-gradient(90deg,#FF7A00,#FFB347);width:0%;transition:width .35s cubic-bezier(.4,0,.2,1);}

/* ══════════════════════════════════════════
   KNOWLEDGE AGENT PANELS
══════════════════════════════════════════ */
.ag-panel-base{
  background:var(--glass);backdrop-filter:blur(20px);
  border:1.5px solid var(--border2);border-radius:22px;
  padding:20px 24px;margin-bottom:16px;
  animation:kpPanelIn .38s var(--sp,cubic-bezier(.34,1.56,.64,1));
}
.ag-ph{display:flex;align-items:center;gap:8px;margin-bottom:14px;}
.ag-pt{font-size:10px;font-weight:700;letter-spacing:.12em;color:var(--ink3);text-transform:uppercase;}
.ag-ps{margin-left:auto;font-size:10px;color:var(--ink4);}
.ag-spin-sm{width:14px;height:14px;border:2px solid rgba(255,122,0,.25);border-top-color:var(--sf);border-radius:50%;animation:spin .8s linear infinite;flex-shrink:0;}
`;
    document.head.appendChild(s);
  }

  /* ════════════════════════════════════════════════════════════
     BUILD AGENT HUD (persistent panel on search page)
  ════════════════════════════════════════════════════════════ */
  function buildAgentHUD(){
    if(document.getElementById('dv-agent-hud')) return;
    injectStyles();

    var hud=document.createElement('div');
    hud.id='dv-agent-hud';
    hud.innerHTML=
      '<div class="dv-hud-header">'+
        '<div class="dv-hud-title">Agent Layer</div>'+
        '<div class="dv-hud-line"></div>'+
        '<div class="dv-hud-badge">7 Agents Online</div>'+
      '</div>'+
      '<div class="dv-agent-grid">'+
      AGENTS.map(function(ag){
        return '<div class="dv-agent-cell" id="dvcell-'+ag.id+'" style="--ag-color:'+ag.color+';--ag-glow:'+ag.glow+'">'+
          '<div class="dv-agent-status"></div>'+
          '<div class="dv-agent-icon-ring">'+ag.icon+'<div class="dv-agent-scan"></div></div>'+
          '<div class="dv-agent-name">'+ag.name+'</div>'+
          '<div class="dv-agent-role">'+ag.role+'</div>'+
          '<div class="dv-agent-ticker" id="dvtick-'+ag.id+'">Standby</div>'+
        '</div>';
      }).join('')+
      '</div>';

    /* Insert after hero-line */
    var heroLine=document.querySelector('.hero-line');
    if(heroLine&&heroLine.parentNode){
      heroLine.parentNode.insertBefore(hud,heroLine.nextSibling);
    } else {
      var sp=document.getElementById('search-page');
      if(sp) sp.appendChild(hud);
    }

    requestAnimationFrame(function(){
      setTimeout(function(){ hud.classList.add('hud-visible'); },300);
    });

    buildOverlay();
  }

  /* ════════════════════════════════════════════════════════════
     BUILD ANIMATION OVERLAY
  ════════════════════════════════════════════════════════════ */
  function buildOverlay(){
    if(document.getElementById('dv-agent-overlay')) return;
    var ov=document.createElement('div');
    ov.id='dv-agent-overlay';
    ov.innerHTML=
      '<div class="dv-ov-holo dv-ov-holo-1"></div>'+
      '<div class="dv-ov-holo dv-ov-holo-2"></div>'+
      '<div class="dv-ov-holo dv-ov-holo-3"></div>'+
      '<div class="dv-ov-logo">DIVYAM</div>'+
      '<div class="dv-ov-subtitle">Super Search &middot; Agent Processing</div>'+
      '<div class="dv-ov-query" id="dv-ov-query"></div>'+
      '<div class="dv-ov-agents">'+
      AGENTS.map(function(ag){
        return '<div class="dv-ov-row" id="dvovrow-'+ag.id+'" style="--ov-color:'+ag.color+';--ov-glow:'+ag.glow+'">'+
          '<div class="dv-ov-icon" style="color:'+ag.color+'">'+ag.icon+'</div>'+
          '<div class="dv-ov-info">'+
            '<div class="dv-ov-name" style="color:'+ag.color+'">'+ag.name+'</div>'+
            '<div class="dv-ov-task" id="dvovtask-'+ag.id+'">'+ag.role+'</div>'+
          '</div>'+
          '<div class="dv-ov-thinking">'+
            '<div class="dv-ov-spinner" style="border-top-color:'+ag.color+'"></div>'+
            '<div class="dv-ov-check">&#10003;</div>'+
          '</div>'+
        '</div>';
      }).join('')+
      '</div>'+
      '<div class="dv-ov-progress">'+
        '<div class="dv-ov-prog-label"><span id="dv-ov-prog-lbl">Initializing agents&hellip;</span><span id="dv-ov-prog-pct">0%</span></div>'+
        '<div class="dv-ov-bar-track"><div class="dv-ov-bar-fill" id="dv-ov-bar"></div></div>'+
      '</div>';
    document.body.appendChild(ov);
  }

  /* ─── HUD cell helpers ─── */
  function cellSet(id,state,text){
    var c=document.getElementById('dvcell-'+id);
    var t=document.getElementById('dvtick-'+id);
    var ag=AGENTS.find(function(a){ return a.id===id; });
    if(c){ c.classList.remove('ag-active','ag-done'); if(state==='active') c.classList.add('ag-active'); if(state==='done') c.classList.add('ag-done'); }
    if(t) t.textContent=text||(state==='active'?(ag&&ag.task||'Processing…'):(state==='done'?(ag&&ag.done||'Done'):'Standby'));
  }
  function allIdle(){ AGENTS.forEach(function(ag){ cellSet(ag.id,'idle'); }); }

  /* ─── Overlay row helpers ─── */
  function ovRow(id,state){
    var r=document.getElementById('dvovrow-'+id);
    var t=document.getElementById('dvovtask-'+id);
    var ag=AGENTS.find(function(a){ return a.id===id; });
    if(r){ r.classList.remove('ov-lit','ov-done'); if(state==='active') r.classList.add('ov-lit'); if(state==='done') r.classList.add('ov-done'); }
    if(t) t.textContent=(state==='active'?(ag&&ag.task||'Processing…'):(state==='done'?(ag&&ag.done||'Done ✓'):(ag&&ag.role||'')));
  }
  function ovProg(pct,lbl){
    var b=document.getElementById('dv-ov-bar');
    var l=document.getElementById('dv-ov-prog-lbl');
    var p=document.getElementById('dv-ov-prog-pct');
    if(b) b.style.width=pct+'%';
    if(l&&lbl) l.textContent=lbl;
    if(p) p.textContent=Math.round(pct)+'%';
  }

  /* ════════════════════════════════════════════════════════════
     SEARCH ANIMATION SEQUENCE
  ════════════════════════════════════════════════════════════ */
  var _animRunning=false;

  function runSearchAnimation(query,onComplete){
    if(_animRunning){ onComplete&&onComplete(); return; }
    _animRunning=true;

    var ov=document.getElementById('dv-agent-overlay');
    var qEl=document.getElementById('dv-ov-query');
    if(qEl) qEl.textContent='\u201C'+query+'\u201D';

    AGENTS.forEach(function(ag){ ovRow(ag.id,'idle'); });
    ovProg(0,'Initializing agents\u2026');
    allIdle();
    if(ov) ov.classList.add('ov-active');

    var STEP=280, HOLD=120;

    AGENTS.forEach(function(ag,i){
      setTimeout(function(){
        ovRow(ag.id,'active');
        cellSet(ag.id,'active');
        ovProg((i/AGENTS.length)*82, ag.task);
      }, i*STEP);
      setTimeout(function(){
        ovRow(ag.id,'done');
        cellSet(ag.id,'done');
      }, i*STEP+STEP+HOLD);
    });

    var total=AGENTS.length*STEP+STEP+HOLD+80;
    setTimeout(function(){ ovProg(100,'All agents ready \u2192'); }, total-100);
    setTimeout(function(){
      if(ov) ov.classList.remove('ov-active');
      _animRunning=false;
      onComplete&&onComplete();
    }, total+200);
  }

  /* ════════════════════════════════════════════════════════════
     KNOWLEDGE PAGE PANELS
  ════════════════════════════════════════════════════════════ */
  function ensureAgentPanels(){
    if(document.getElementById('ag-panels-root')) return;
    var kpInner=document.querySelector('#knowledge-page > div');
    if(!kpInner) return;
    injectStyles();

    var root=document.createElement('div');
    root.id='ag-panels-root';
    root.innerHTML=[
      '<div id="ag-intent-panel" class="ag-panel-base" style="display:none;border-color:rgba(255,122,0,.25)">'+
        '<div class="ag-ph"><span style="font-size:15px">◎</span><span class="ag-pt" style="color:var(--sf)">Orion &amp; Nova &middot; Intent + Routing</span><span class="ag-ps">Agents 1 &amp; 2</span></div>'+
        '<div id="ag-intent-body"></div>'+
      '</div>',
      '<div id="ag-context-panel" class="ag-panel-base" style="display:none">'+
        '<div class="ag-ph"><span style="font-size:15px">◬</span><span class="ag-pt">Zenith &middot; Context Interpreter</span><span class="ag-ps">Agent 6</span></div>'+
        '<div id="ag-context-body" style="font-size:13px;color:var(--ink2);line-height:1.7"></div>'+
      '</div>',
      '<div id="ag-discovery-panel" class="ag-panel-base" style="display:none">'+
        '<div class="ag-ph"><span style="font-size:15px">◇</span><span class="ag-pt">Vega &middot; Discovery Explorer</span><span class="ag-ps">Agent 4</span></div>'+
        '<div id="ag-discovery-loading" style="display:flex;align-items:center;gap:10px;color:var(--ink3);font-size:13px"><div class="ag-spin-sm"></div>Exploring topics&hellip;</div>'+
        '<div id="ag-discovery-body" style="display:none;flex-wrap:wrap;gap:8px"></div>'+
      '</div>',
      '<div id="ag-insights-panel" class="ag-panel-base" style="display:none">'+
        '<div class="ag-ph"><span style="font-size:15px">⬡</span><span class="ag-pt">Helix &middot; Platform Analyst</span><span class="ag-ps">Agent 5</span></div>'+
        '<div id="ag-insights-body"></div>'+
      '</div>',
      '<div id="ag-gita-panel" class="ag-panel-base" style="display:none;border-color:rgba(217,119,6,.35);background:linear-gradient(148deg,rgba(217,119,6,.07),rgba(180,83,9,.03))">'+
        '<div class="ag-ph"><span style="font-size:18px">ॐ</span><span class="ag-pt" style="color:#D97706">Vyasa &middot; Gita Knowledge Teller</span><span class="ag-ps">Agent 7</span></div>'+
        '<div id="ag-gita-loading" style="display:flex;align-items:center;gap:10px;color:var(--ink3);font-size:13px"><div style="width:14px;height:14px;border:2px solid rgba(217,119,6,.25);border-top-color:#D97706;border-radius:50%;animation:spin .8s linear infinite;flex-shrink:0"></div>Loading sacred wisdom&hellip;</div>'+
        '<div id="ag-gita-body" style="display:none"></div>'+
      '</div>'
    ].join('');

    var children=Array.from(kpInner.children);
    var anchor=null;
    children.forEach(function(ch){ if(ch.textContent&&ch.textContent.trim().startsWith('Where to search')) anchor=ch; });
    if(anchor) kpInner.insertBefore(root,anchor);
    else kpInner.appendChild(root);
  }

  function showAP(id,show){ var el=document.getElementById(id); if(el) el.style.display=show?'block':'none'; }
  function agFadeIn(el){
    if(!el) return;
    el.style.opacity='0';el.style.transform='translateY(10px)';
    requestAnimationFrame(function(){
      el.style.transition='opacity .3s ease,transform .3s ease';
      el.style.opacity='1';el.style.transform='';
      setTimeout(function(){ el.style.transition=''; },350);
    });
  }

  /* ─── Intent + Routing panel ─── */
  function renderIntentRouting(query,intent,routes){
    var body=document.getElementById('ag-intent-body');
    if(!body) return;
    body.innerHTML=
      '<div style="display:flex;align-items:center;gap:10px;padding:11px 14px;background:rgba(255,122,0,.06);border:1.5px solid rgba(255,122,0,.14);border-radius:13px;margin-bottom:14px">'+
        '<span style="font-size:20px">'+intent.icon+'</span>'+
        '<div><div style="font-size:10px;font-weight:700;color:var(--ink4);text-transform:uppercase;letter-spacing:.08em;margin-bottom:2px">Orion detected</div>'+
        '<div style="font-size:14px;font-weight:800;color:var(--ink);font-family:\'Syne\',sans-serif;text-transform:capitalize">'+esc(intent.cat)+' query</div></div>'+
      '</div>'+
      '<div style="font-size:10px;font-weight:700;letter-spacing:.1em;color:var(--ink4);text-transform:uppercase;margin-bottom:10px">Nova &middot; Recommended Platforms</div>'+
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:9px">'+
      routes.map(function(r,i){
        return '<div onclick="window.open(\''+r.url(query).replace(/'/g,"\\'")+"','_blank')\""+ 
          ' style="cursor:pointer;padding:11px 13px;background:var(--sfbg);border:1.5px solid var(--border2);border-radius:13px;transition:all .2s;opacity:0;transform:translateY(10px)"'+
          ' onmouseenter="this.style.borderColor=\''+r.color+'44\';this.style.background=\'var(--sfbg2)\'"'+
          ' onmouseleave="this.style.borderColor=\'\';this.style.background=\'var(--sfbg)\'"'+
          ' id="ag-route-'+i+'">'+
          '<div style="display:flex;align-items:center;gap:7px;margin-bottom:4px">'+
            '<span style="font-size:15px">'+r.emoji+'</span>'+
            '<span style="font-size:12px;font-weight:700;color:var(--ink)">'+esc(r.name)+'</span>'+
          '</div>'+
          '<div style="font-size:11px;color:var(--ink3)">'+esc(r.reason)+'</div>'+
        '</div>';
      }).join('')+'</div>';
    showAP('ag-intent-panel',true);
    agFadeIn(document.getElementById('ag-intent-panel'));
    routes.forEach(function(_,i){
      var el=document.getElementById('ag-route-'+i);
      if(el) setTimeout(function(){ el.style.transition='opacity .28s ease,transform .28s ease,border-color .2s,background .2s'; el.style.opacity='1'; el.style.transform=''; },80+i*60);
    });
  }

  /* ─── Context ─── */
  function renderContext(c){
    if(!c||!c.length){ showAP('ag-context-panel',false); return; }
    var body=document.getElementById('ag-context-body');
    if(!body) return;
    body.innerHTML='<div style="margin-bottom:9px;font-size:12px;color:var(--ink3);font-style:italic">Zenith found multiple possible meanings:</div>'+
      c.map(function(s,i){
        return '<div style="display:flex;align-items:flex-start;gap:9px;padding:8px 12px;background:var(--sfbg);border-radius:10px;margin-bottom:7px;opacity:0;transform:translateX(-8px)" id="ag-ctx-'+i+'">'+
          '<span style="font-size:13px;flex-shrink:0;margin-top:1px">'+['🔵','🟠','🟢','🟣'][i%4]+'</span>'+
          '<span style="font-size:13px;color:var(--ink2);line-height:1.5">'+esc(s)+'</span></div>';
      }).join('');
    showAP('ag-context-panel',true);
    agFadeIn(document.getElementById('ag-context-panel'));
    c.forEach(function(_,i){ setTimeout(function(){ var el=document.getElementById('ag-ctx-'+i); if(el){ el.style.transition='opacity .25s ease,transform .25s ease'; el.style.opacity='1'; el.style.transform=''; } },100+i*60); });
  }

  /* ─── Discovery ─── */
  function renderDiscovery(topics,query){
    var loading=document.getElementById('ag-discovery-loading');
    var body=document.getElementById('ag-discovery-body');
    if(loading) loading.style.display='none';
    if(!topics||!topics.length){ showAP('ag-discovery-panel',false); return; }
    if(!body) return;
    body.innerHTML='';body.style.display='flex';
    topics.forEach(function(topic,i){
      var btn=document.createElement('button');
      btn.style.cssText='padding:7px 15px;border-radius:20px;border:1.5px solid var(--border2);background:var(--sfbg);font-size:12px;font-weight:600;color:var(--ink2);font-family:\'DM Sans\',sans-serif;transition:all .2s;cursor:pointer;opacity:0;transform:translateY(7px)';
      btn.textContent=topic;
      btn.onmouseenter=function(){ btn.style.background='var(--sfbg2)'; btn.style.borderColor='rgba(156,39,176,.4)'; btn.style.color='#9C27B0'; };
      btn.onmouseleave=function(){ btn.style.background='var(--sfbg)'; btn.style.borderColor='var(--border2)'; btn.style.color='var(--ink2)'; };
      btn.onclick=function(){
        var si=document.getElementById('sb-input')||document.getElementById('msb-input');
        if(si) si.value=topic;
        if(typeof closeKnowledgePage==='function') closeKnowledgePage();
        setTimeout(function(){ if(typeof fireSearch==='function') fireSearch(null,null); },280);
      };
      body.appendChild(btn);
      setTimeout(function(){ btn.style.transition='opacity .25s ease,transform .25s ease,background .2s,border-color .2s,color .2s'; btn.style.opacity='1'; btn.style.transform=''; },60+i*40);
    });
    showAP('ag-discovery-panel',true);
    agFadeIn(document.getElementById('ag-discovery-panel'));
  }

  /* ─── Insights / tips ─── */
  function renderInsights(intent){
    var body=document.getElementById('ag-insights-body');
    if(!body) return;
    var TIPS={
      shopping:[
        {icon:'🛒',platform:'Amazon',content:'Filter "Sold by Amazon" for authentic products. Check Coupons section for extra discounts.',color:'#FF9900'},
        {icon:'🛍️',platform:'Flipkart',content:'Use F-Assured filter for trusted sellers with fast delivery and easy returns.',color:'#2874F0'}
      ],
      tutorial:[
        {icon:'▶️',platform:'YouTube',content:'Filter by Upload Date → This Year for current tutorials. Use Chapters for structured learning.',color:'#FF0000'},
        {icon:'🔴',platform:'Reddit',content:'Subreddit wikis contain curated roadmaps and resource lists from the community.',color:'#FF4500'}
      ],
      programming:[
        {icon:'📋',platform:'Stack Overflow',content:'Sort answers by Votes not Newest. Look for green tick (accepted answer) first.',color:'#F48024'},
        {icon:'🐙',platform:'GitHub',content:'Search Issues and Discussions for bug workarounds before posting a new question.',color:'#24292e'}
      ],
      discussion:[
        {icon:'🔴',platform:'Reddit',content:'Use site:reddit.com in Google for fast discovery. Sort by Top (All Time) for best insights.',color:'#FF4500'}
      ],
      knowledge:[
        {icon:'📖',platform:'Wikipedia',content:'Jump to References for primary sources. The Talk page reveals contested information.',color:'#3366CC'}
      ],
      spiritual:[
        {icon:'🕉️',platform:'Vyasa Agent',content:'The Vyasa panel below retrieves a relevant Bhagavad Gita verse for your search.',color:'#D97706'}
      ],
      video:[
        {icon:'▶️',platform:'YouTube',content:'Use hashtags (#) for niche content. Enable Creative Commons filter for reusable videos.',color:'#FF0000'}
      ],
      local:[
        {icon:'🗺️',platform:'Google Maps',content:'Enable Open Now filter. Check Q&A section for local crowd-sourced tips.',color:'#34A853'}
      ],
      general:[
        {icon:'🔍',platform:'Google',content:'Use quotes for exact phrases. Add site: to search within a domain. filetype:pdf finds documents.',color:'#4285F4'}
      ]
    };
    var tips=TIPS[intent.cat]||TIPS.general;
    body.innerHTML=tips.map(function(tip,i){
      return '<div style="padding:11px 13px;background:var(--sfbg);border:1.5px solid var(--border2);border-radius:13px;margin-bottom:8px;opacity:0;transform:translateY(8px)" id="ag-ins-'+i+'">'+
        '<div style="display:flex;align-items:center;gap:7px;margin-bottom:5px">'+
          '<span style="font-size:14px">'+esc(tip.icon)+'</span>'+
          '<span style="font-size:11px;font-weight:700;color:'+esc(tip.color)+'">'+esc(tip.platform)+'</span>'+
          '<span style="margin-left:auto;font-size:9px;color:var(--ink4);text-transform:uppercase;letter-spacing:.08em">Helix insight</span>'+
        '</div>'+
        '<div style="font-size:13px;color:var(--ink2);line-height:1.55">'+esc(tip.content)+'</div></div>';
    }).join('');
    showAP('ag-insights-panel',true);
    agFadeIn(document.getElementById('ag-insights-panel'));
    tips.forEach(function(_,i){ setTimeout(function(){ var el=document.getElementById('ag-ins-'+i); if(el){ el.style.transition='opacity .27s ease,transform .27s ease'; el.style.opacity='1'; el.style.transform=''; } },80+i*55); });
  }

  /* ─── Gita ─── */
  function renderGita(data){
    var loading=document.getElementById('ag-gita-loading');
    var body=document.getElementById('ag-gita-body');
    if(loading) loading.style.display='none';
    if(!data){ showAP('ag-gita-panel',false); return; }
    if(!body) return;
    var v=data.verse;
    var sanskrit=v.slok||'';
    var trans=(v.tej&&v.tej.et)||(v.siva&&v.siva.et)||(v.purohit&&v.purohit.et)||'';
    var meaning=(v.tej&&v.tej.ec)||(v.siva&&v.siva.ec)||'';
    body.innerHTML=
      '<div style="font-size:11px;font-weight:700;color:#D97706;letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px">Chapter '+esc(data.chapter)+' &middot; Verse '+esc(data.verseNum)+'</div>'+
      (sanskrit?'<div style="font-size:14px;font-weight:700;color:var(--ink);line-height:1.9;font-family:serif;margin-bottom:14px;padding:14px 16px;background:rgba(217,119,6,.07);border-radius:12px;border-left:3px solid #D97706">'+esc(sanskrit)+'</div>':'')+
      (trans?'<div style="font-size:13px;color:var(--ink2);line-height:1.75;margin-bottom:10px"><strong style="font-size:10px;text-transform:uppercase;letter-spacing:.07em;color:var(--ink4)">Translation</strong><br><br>'+esc(trans)+'</div>':'')+
      (meaning?'<div style="font-size:12.5px;color:var(--ink3);line-height:1.65;padding:10px 13px;background:var(--sfbg);border-radius:10px;margin-bottom:12px"><strong style="font-size:10px;text-transform:uppercase;letter-spacing:.07em;color:var(--ink4)">Meaning</strong><br><br>'+esc(meaning)+'</div>':'')+
      '<a href="https://www.holy-bhagavad-gita.org/chapter/'+data.chapter+'/verse/'+data.verseNum+'" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:#D97706;text-decoration:none;padding:6px 14px;border:1.5px solid rgba(217,119,6,.3);border-radius:20px;background:rgba(217,119,6,.07)">Read full commentary &#8594;</a>';
    body.style.display='block';
    showAP('ag-gita-panel',true);
    agFadeIn(document.getElementById('ag-gita-panel'));
  }

  /* ─── Atlas badge on wiki panel ─── */
  function renderAtlasBadge(){
    var wikiPanel=document.getElementById('kp-wiki-panel');
    if(!wikiPanel) return;
    if(wikiPanel.querySelector('.ag-atlas-badge')) return;
    var badge=document.createElement('span');
    badge.className='ag-atlas-badge';
    badge.style.cssText='display:inline-flex;align-items:center;gap:4px;font-size:9px;font-weight:700;padding:3px 9px;border-radius:20px;background:rgba(52,168,83,.1);border:1px solid rgba(52,168,83,.25);color:#34A853;margin-left:8px;letter-spacing:.04em';
    badge.textContent='◉ Atlas · Wikipedia';
    var header=wikiPanel.querySelector('div');
    if(header) header.appendChild(badge);
  }

  /* ════════════════════════════════════════════════════════════
     MAIN AGENT RUN
  ════════════════════════════════════════════════════════════ */
  function runAgents(query,platform){
    if(!query) return;
    ensureAgentPanels();

    ['ag-intent-panel','ag-context-panel','ag-discovery-panel','ag-insights-panel','ag-gita-panel'].forEach(function(id){ showAP(id,false); });
    var dLoad=document.getElementById('ag-discovery-loading'),dBody=document.getElementById('ag-discovery-body');
    if(dLoad) dLoad.style.display='flex'; if(dBody){ dBody.style.display='none'; dBody.innerHTML=''; }
    var gLoad=document.getElementById('ag-gita-loading'),gBody=document.getElementById('ag-gita-body');
    if(gLoad) gLoad.style.display='flex'; if(gBody){ gBody.style.display='none'; gBody.innerHTML=''; }

    var intent=detectIntentLocal(query);
    var routeIds=PLATFORM_ROUTES[intent.cat]||PLATFORM_ROUTES.general;
    var routes=routeIds.map(function(id){ return Object.assign({id:id},PLATFORM_META[id]||{name:id,emoji:'🔍',color:'#888',url:function(q){ return 'https://www.google.com/search?q='+encodeURIComponent(q); },reason:'Search here'}); });
    renderIntentRouting(query,intent,routes);
    cellSet('orion','done'); cellSet('nova','done');

    setTimeout(function(){
      var wt=document.getElementById('kp-wiki-text');
      if(wt&&wt.textContent.length>30){ renderAtlasBadge(); cellSet('atlas','done'); }
    },2200);

    showAP('ag-discovery-panel',true); cellSet('vega','active');
    fetchDiscoveryTopics(query).then(function(t){ renderDiscovery(t,query); cellSet('vega','done'); }).catch(function(){ showAP('ag-discovery-panel',false); cellSet('vega','done'); });

    renderInsights(intent); cellSet('helix','done');

    if(query.trim().split(/\s+/).length<=4){
      cellSet('zenith','active');
      fetchContextClarifications(query).then(function(c){ renderContext(c); cellSet('zenith','done'); }).catch(function(){ showAP('ag-context-panel',false); cellSet('zenith','done'); });
    } else { cellSet('zenith','done'); }

    if(isGitaQuery(query)){
      showAP('ag-gita-panel',true); cellSet('vyasa','active');
      fetchGitaContent(query).then(function(d){ renderGita(d); cellSet('vyasa','done'); }).catch(function(){ showAP('ag-gita-panel',false); cellSet('vyasa','done'); });
    } else { cellSet('vyasa','done'); }
  }

  /* ════════════════════════════════════════════════════════════
     HOOK — wrap fireSearch + openKnowledgePage
  ════════════════════════════════════════════════════════════ */
  function hookFunctions(){
    /* Wrap fireSearch */
    if(typeof window.fireSearch==='function'&&!window.fireSearch._agWrapped){
      var _origFire=window.fireSearch;
      window.fireSearch=function(mode,forcePlatform){
        var inpEl=(mode==='mobile')?document.getElementById('msb-input'):document.getElementById('sb-input');
        var query=(inpEl&&inpEl.value||'').trim();
        if(!query||!window.state||!window.state.authUser||!window.state.member){
          _origFire(mode,forcePlatform); return;
        }
        runSearchAnimation(query,function(){ _origFire(mode,forcePlatform); });
      };
      window.fireSearch._agWrapped=true;
    }

    /* Wrap openKnowledgePage */
    if(typeof window.openKnowledgePage==='function'&&!window.openKnowledgePage._agWrapped){
      var _origKP=window.openKnowledgePage;
      window.openKnowledgePage=function(query,platform){
        _origKP(query,platform);
        setTimeout(function(){ runAgents(query,platform); },50);
      };
      window.openKnowledgePage._agWrapped=true;
    }
  }

  function tryBuildHUD(){
    var sp=document.getElementById('search-page');
    if(sp&&(sp.style.display==='flex'||sp.style.display==='')){
      buildAgentHUD(); return true;
    }
    return false;
  }

  /* Init */
  function init(){
    injectStyles();
    hookFunctions();
    if(!tryBuildHUD()){
      var interval=setInterval(function(){
        if(tryBuildHUD()) clearInterval(interval);
      },250);
      setTimeout(function(){ clearInterval(interval); buildAgentHUD(); },4000);
    }
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',function(){ setTimeout(init,130); });
  } else {
    setTimeout(init,130);
  }

  window.DivyamAgents={ run:runAgents, animate:runSearchAnimation, detectIntent:detectIntentLocal, isGitaQuery:isGitaQuery };

})();
