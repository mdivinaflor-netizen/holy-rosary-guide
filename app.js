{
// ---------- interface words: [English, Tagalog, Bisaya, Hiligaynon] ----------
const LANGS = ["en","tl","ceb","hil"], LNAME = ["English","Tagalog","Bisaya","Hiligaynon"];
const UI = {
 brand:["Holy Rosary","Santo Rosaryo","Santos nga Rosaryo","Santos nga Rosaryo"],
 today:["Today","Ngayon","Karon","Subong"], learn:["Learn","Matuto","Pagtuon","Magtuon"], myst:["Mysteries","Misteryo","Misteryo","Misteryo"], quiz:["Quiz","Pagsusulit","Pasulit","Pasulit"], pray:["Pray","Magdasal","Pag-ampo","Pangadi"],
 days:["Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday","Linggo,Lunes,Martes,Miyerkules,Huwebes,Biyernes,Sabado","Domingo,Lunes,Martes,Miyerkoles,Huwebes,Biyernes,Sabado","Domingo,Lunes,Martes,Miyerkules,Huwebes,Biyernes,Sabado"],
 prayNow:["Pray the Rosary","Magdasal ng Rosaryo","Mag-ampo sa Rosaryo","Mangadi sang Rosaryo"], study:["Learn these mysteries","Pag-aralan ang mga misteryo","Tun-i ang mga misteryo","Tun-an ang mga misteryo"],
 week:["Mysteries through the week","Mga misteryo sa buong linggo","Mga misteryo sa tibuok semana","Mga misteryo sa bilog nga semana"],
 next:["Practise next","Sunod na sanayin","Sunod nga bansayon","Masunod nga hanason"], all:["All prayers","Lahat ng panalangin","Tanang pag-ampo","Tanan nga pangamuyo"],
 learnTitle:["Learn the prayers","Pag-aralan ang mga panalangin","Tun-i ang mga pag-ampo","Tun-an ang mga pangamuyo"],
 learnSub:["Pick a prayer. Read it, then practise until you know it by heart.","Pumili ng panalangin. Basahin, saka sanayin hanggang maisaulo.","Pagpili og pag-ampo. Basaha, unya bansaya hangtod masag-ulo.","Magpili sang pangamuyo. Basaha, dayon hanasa tubtob masaulo."],
 read:["Read","Basahin","Basaha","Basaha"], fade:["Fading words","Naglalahong salita","Mawala nga pulong","Nagakadula nga tinaga"], first:["First letters","Unang titik","Unang letra","Una nga letra"], order:["Put in order","Ayusin","Han-aya","Husaya"],
 fadeHint:["Say it aloud. Tap a covered word to peek.","Bigkasin nang malakas. Pindutin ang natatakpang salita para masilip.","Isulti og kusog. Pislita ang gitabonang pulong aron makalili.","Ihambal sing mabaskog. Pinduta ang natabunan nga tinaga agud makita."],
 orderHint:["Tap the lines in the right order.","Pindutin ang mga linya sa tamang ayos.","Pislita ang mga linya sa hustong han-ay.","Pinduta ang mga linya sa husto nga pagsunod."],
 part:["Part","Bahagi","Bahin","Bahin"], nextPart:["Next part","Susunod na bahagi","Sunod nga bahin","Masunod nga bahin"], again:["Try again","Ulitin","Usba","Suliton"], done:["Well done!","Magaling!","Maayo kaayo!","Maayo gid!"],
 how:["How well do you know it?","Gaano mo na ito kasaulado?","Unsa na nimo kini kasag-ulo?","Daw ano mo na ini kasaulo?"], r0:["Just starting","Nagsisimula pa lang","Bag-o pa nagsugod","Bag-o pa lang"], r1:["Almost there","Malapit na","Hapit na","Malapit na"], r2:["By heart","Kabisado na","Nasag-ulo na","Saulado na"],
 compare:["Compare with","Ihambing sa","Itandi sa","Ipaanggid sa"], none:["No other language","Walang ibang wika","Walay laing pinulongan","Wala sang iban nga hambal"], back:["Back","Bumalik","Balik","Balik"],
 hide:["Hide names","Itago ang mga pangalan","Tagoa ang mga ngalan","Tagua ang mga ngalan"], show:["Show names","Ipakita ang mga pangalan","Ipakita ang mga ngalan","Ipakita ang mga ngalan"], hideHint:["Name each mystery, then tap the picture to check.","Pangalanan ang bawat misteryo, saka pindutin ang larawan.","Nganli ang matag misteryo, unya pislita ang hulagway.","Ngalani ang kada misteryo, dayon pinduta ang laragway."],
 look:["Look","Tingnan","Tan-awa","Tan-awa"], days7:["Days","Mga araw","Mga adlaw","Mga adlaw"], order5:["Order","Pagkakasunod-sunod","Han-ay","Pagsunod-sunod"], exact:["Exact words","Eksaktong salita","Eksaktong pulong","Eksakto nga tinaga"],
 dayAsk:["Which mysteries belong to {x}?","Aling mga misteryo ang para sa {x}?","Unsang mga misteryo ang alang sa {x}?","Ano nga mga misteryo ang para sa {x}?"], inOrder:["Monday to Sunday","Lunes hanggang Linggo","Lunes hangtod Domingo","Lunes tubtob Domingo"], mixed:["Mixed-up days","Halo-halong araw","Sinagol nga adlaw","Sinimbog nga adlaw"],
 trick:["Easy ways to remember","Mga paraan para matandaan","Mga paagi aron mahinumdoman","Mga paagi agud madumduman"],
 tips:["Monday, Tuesday, Wednesday follow the life of Jesus: joy, sorrow, glory.|Thursday: Light. Jesus gave us the Eucharist on a Thursday.|Friday: Sorrow. Jesus died on a Friday.|Saturday: Joy. It is Mary's day.|Sunday: Glory. Jesus rose on a Sunday.",
  "Lunes, Martes, Miyerkules: sundan ang buhay ni Jesus — tuwa, hapis, luwalhati.|Huwebes: Liwanag. Huwebes ibinigay ni Jesus ang Eukaristiya.|Biyernes: Hapis. Biyernes namatay si Jesus.|Sabado: Tuwa. Araw ito ni Maria.|Linggo: Luwalhati. Linggo nabuhay na mag-uli si Jesus.",
  "Lunes, Martes, Miyerkoles: sunda ang kinabuhi ni Jesus — kalipay, kasakit, himaya.|Huwebes: Kahayag. Huwebes gihatag ni Jesus ang Eukaristiya.|Biyernes: Kasakit. Biyernes namatay si Jesus.|Sabado: Kalipay. Adlaw kini ni Maria.|Domingo: Himaya. Domingo nabanhaw si Jesus.",
  "Lunes, Martes, Miyerkules: sunda ang kabuhi ni Hesus — kalipay, kasakit, himaya.|Huwebes: Kapawa. Huwebes ginhatag ni Hesus ang Eukaristiya.|Biyernes: Kasakit. Biyernes napatay si Hesus.|Sabado: Kalipay. Adlaw ini ni Maria.|Domingo: Himaya. Domingo nabanhaw si Hesus."],
 ordAsk:["Tap the mysteries in order, from first to fifth.","Pindutin ang mga misteryo mula una hanggang ikalima.","Pislita ang mga misteryo gikan sa una hangtod sa ikalima.","Pinduta ang mga misteryo halin sa nahauna tubtob sa ikalima."], withPic:["With pictures","May larawan","Uban ang hulagway","May laragway"], noPic:["Words only","Salita lang","Pulong lang","Tinaga lang"],
 buildAsk:["Tap the words to build the exact name. Some words do not belong.","Pindutin ang mga salita para mabuo ang eksaktong pangalan. May mga salitang hindi kasama.","Pislita ang mga pulong aron mabuo ang eksaktong ngalan. Adunay mga pulong nga dili apil.","Pinduta ang mga tinaga agud mabuo ang eksakto nga ngalan. May mga tinaga nga indi upod."],
 build:["Build it","Buuin","Buoha","Buoa"], type:["Type it","I-type","I-type","I-type"], typeAsk:["Type the name of this mystery from memory.","I-type ang pangalan ng misteryong ito mula sa alaala.","I-type ang ngalan niini nga misteryo gikan sa panumdoman.","I-type ang ngalan sini nga misteryo halin sa panumduman."], check:["Check","Suriin","Susiha","Usisaa"], answer:["Exact name","Eksaktong pangalan","Eksaktong ngalan","Eksakto nga ngalan"], miss:["Missed or different words are marked.","May marka ang mga salitang kulang o naiiba.","Gimarkahan ang mga pulong nga kulang o lahi.","May marka ang mga tinaga nga kulang ukon lain."],
 perfect:["Perfect, no mistakes!","Perpekto, walang mali!","Perpekto, walay sayop!","Perpekto, wala sing sala!"], slips:["Finished. Mistakes: {x}","Tapos na. Mga mali: {x}","Nahuman na. Mga sayop: {x}","Tapos na. Mga sala: {x}"],
 qDays:["When do we pray the {x}?","Kailan dinarasal ang {x}?","Kanus-a iampo ang {x}?","San-o ginapangadi ang {x}?"], qNum:["{x}: which is number {n}?","{x}: alin ang ika-{n}?","{x}: hain ang ika-{n}?","{x}: diin ang ika-{n}?"],
 qPic:["Which mystery is this?","Aling misteryo ito?","Unsa kini nga misteryo?","Ano ini nga misteryo?"], qDay:["Which mysteries are prayed on {x}?","Aling mga misteryo ang dinarasal tuwing {x}?","Unsang mga misteryo ang iampo matag {x}?","Ano nga mga misteryo ang ginapangadi kada {x}?"],
 qNext:["Which mystery comes after “{x}”?","Aling misteryo ang kasunod ng “{x}”?","Unsang misteryo ang mosunod sa “{x}”?","Ano nga misteryo ang masunod sa “{x}”?"], qPrayer:["Which prayer comes right after: {x}?","Aling panalangin ang kasunod ng: {x}?","Unsang pag-ampo ang mosunod sa: {x}?","Ano nga pangamuyo ang masunod sa: {x}?"],
 score:["Your score","Ang iyong iskor","Ang imong puntos","Ang imo puntos"], best:["Best","Pinakamataas","Kinatas-an","Pinakamataas"], newQ:["New quiz","Bagong pagsusulit","Bag-ong pasulit","Bag-o nga pasulit"], cont:["Next","Susunod","Sunod","Masunod"],
 mystery:["Mystery","Misteryo","Misteryo","Misteryo"], ord:["First,Second,Third,Fourth,Fifth","Unang,Ikalawang,Ikatlong,Ikaapat na,Ikalimang","Unang,Ikaduhang,Ikatulong,Ikaupat nga,Ikalimang","Nahauna nga,Ikaduha nga,Ikatatlo nga,Ikaapat nga,Ikalima nga"],
 announce:["Pause and picture this mystery.","Tumigil sandali at pagnilayan ang misteryong ito.","Hunong kadiyot ug pamalandonga kini nga misteryo.","Magpauntat anay kag pamalandonga ini nga misteryo."],
 options:["Rosary options","Mga pagpipilian","Mga kapilian","Mga pililian"], which:["Mysteries to pray","Mga misteryong dadasalin","Mga misteryo nga iampo","Mga misteryo nga ipangadi"], words:["Prayer words","Mga salita ng panalangin","Mga pulong sa pag-ampo","Mga tinaga sang pangamuyo"], full:["Show all words","Ipakita lahat","Ipakita tanan","Ipakita tanan"], hint:["First words only","Unang salita lang","Unang pulong lang","Una nga tinaga lang"], hidden:["From memory","Mula sa alaala","Gikan sa panumdoman","Halin sa panumduman"],
 lit:["Litany after the Rosary","Litanya pagkatapos ng Rosaryo","Litanya human sa Rosaryo","Litaniya pagkatapos sang Rosaryo"], yes:["Include","Isama","Iapil","Iupod"], no:["Leave out","Huwag isama","Ayaw iapil","Indi pag-iupod"], restart:["Start over","Magsimula muli","Sugdi pag-usab","Umpisahan liwat"], finish:["Amen. You have finished the Rosary.","Amen. Natapos mo na ang Rosaryo.","Amen. Nahuman na nimo ang Rosaryo.","Amen. Natapos mo na ang Rosaryo."], peek:["Tap to show the words","Pindutin para ipakita","Pislita aron ipakita","Pinduta agud ipakita"]
};
let S = {lang:"en",rate:{},won:{},best:0,cmp:"",litany:"no",words:"full",pray:null};
try { S = Object.assign(S, JSON.parse(localStorage.getItem("rosary1")||"{}")); } catch(e) {}
const save = () => { try { localStorage.setItem("rosary1", JSON.stringify(S)); } catch(e) {} };
const li = () => Math.max(0, LANGS.indexOf(S.lang)), t = k => UI[k][li()], day = i => t("days").split(",")[i];
const $ = s => document.querySelector(s), main = $("#main");
const ORDER = ["sign","creed","father","mary","glory","fatima","queen","closing"], SK = ["joyful","sorrowful","glorious","luminous"];
const today = () => new Date().toDateString();
const setFor = d => SK.find(k => SETS[k].days.includes(d)), clean = s => s.replace(/^[*~]/,"");
const pTitle = (p,l=S.lang) => p=="litany" ? LITANY[l][0] : PRAYERS[p][l][0], pLines = (p,l=S.lang) => PRAYERS[p][l][1].split("\n");
const mName = (k,i,l=li()) => MYST[k][i][l], img = (k,i) => `img/${k}${i+1}.jpg`;
const shuffle = a => { a=[...a]; for (let i=a.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const dots = p => { const r=S.rate[S.lang+p]; return `<span class="stars" role="img" aria-label="${r==null?"":t("r"+r)}">${[0,1,2].map(i=>`<i class="${r>=i?"on":""}"></i>`).join("")}</span>`; };
const wrap = h => `<section><div class="wrap">${h}</div></section>`;
let selDay = null, mode = "read", level = 2, chunk = 0, game = null, mset = null, veiled = false, quiz = null;

const ICON = {home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',learn:'<path d="M12 6c-2-2-5-2-8-1v13c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v13"/>',mysteries:'<path d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 .3c0 1.700-2.500 2-2.500 3.700M12 17h.01"/>',pray:'<path d="M12 3v18M7 8h10"/>'};
function nav(r) {
  $("#nav").innerHTML = [["home","today"],["learn","learn"],["mysteries","myst"],["quiz","quiz"],["pray","pray"]].map(([h,k])=>`<a href="#${h}" ${(r==h||h=="learn"&&r.startsWith("p-"))?'aria-current="page"':""}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[h]}</svg>${t(k)}</a>`).join("");
  $("#brand").textContent = t("brand"); $("#lang").value = S.lang; document.documentElement.lang = S.lang;
}
const mCard = (k,i,v) => `<button class="m" data-m="${i}"><img src="${img(k,i)}" alt="${v?"":mName(k,i)}"><span class="${v?"veil":""}"><b>${i+1}</b>${mName(k,i)}<small>${MYST[k][i][4]}</small></span></button>`;

// ---------- today ----------
function home() {
  const now = new Date().getDay(), d = selDay ?? now, k = setFor(d);
  const next = ORDER.concat("litany").filter(p=>p!="litany").sort((a,b)=>(S.rate[S.lang+a]??-1)-(S.rate[S.lang+b]??-1)).slice(0,3);
  main.innerHTML = `<section class="hero" data-set="${k}"><div class="wrap"><div class="top"><div class="txt"><p>${d==now?t("today")+", ":""}${day(d)}</p><h1>${SETS[k][S.lang]}</h1><div class="row"><button class="go" id="goPray">${t("prayNow")}</button><button class="alt" id="goStudy">${t("study")}</button></div></div><img src="img/mary.webp" alt=""></div></div></section>
  <div class="wrap"><div class="strip">${MYST[k].map((_,i)=>mCard(k,i)).join("")}</div></div>`
  + wrap(`<h2>${t("week")}</h2><div class="week">${[1,2,3,4,5,6,0].map(i=>`<button data-d="${i}" data-set="${setFor(i)}" aria-pressed="${i==d}" aria-label="${day(i)}">${day(i).slice(0,3)}</button>`).join("")}</div><div class="key">${SK.map(s=>`<span data-set="${s}">${SETS[s][S.lang]}</span>`).join("")}</div>`)
  + wrap(`<div class="row between"><h2>${t("next")}</h2><button data-go="learn">${t("all")}</button></div><div class="list">${next.map(p=>`<button class="pr" data-go="p-${p}">${pTitle(p)}${dots(p)}</button>`).join("")}</div>`);
  main.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{ selDay=+b.dataset.d; home(); });
  $("#goPray").onclick = () => { if (!S.pray || S.pray.set!=k || S.pray.on!=today() || S.pray.step>=steps(k).length) S.pray={set:k,step:0,on:today()}; save(); go("pray"); };
  $("#goStudy").onclick = () => { mset=k; mtab="look"; go("mysteries"); };
  main.querySelectorAll(".m").forEach(b=>b.onclick=()=>{ mset=k; mtab="look"; go("mysteries"); });
}

// ---------- learn ----------
function learn() {
  main.innerHTML = wrap(`<h1>${t("learnTitle")}</h1><p class="muted" style="margin-top:8px">${t("learnSub")}</p><div class="list">${ORDER.concat("litany").map(p=>`<button class="pr" data-go="p-${p}">${pTitle(p)}${dots(p)}</button>`).join("")}</div>`);
}
const litHTML = l => LITANY[l][1].map(([r,ts])=>`<div style="margin-bottom:14px">${ts.map(x=>`<div>${clean(x)}</div>`).join("")}<b style="color:var(--blue)">${clean(r)}</b></div>`).join("");
const linesHTML = (p,l) => p=="litany" ? litHTML(l) : pLines(p,l).map(x=>`<p>${x}</p>`).join("");
// Each word gets a fixed rank, so raising the level only ever covers more words.
function faded(p) {
  let n = 0; const total = pLines(p).join(" ").split(" ").length, step = [7,5,11,13,3].find(s=>total%s) || 1;
  return pLines(p).map(line=>`<p>${line.split(" ").map(w=>{ const rank=((n++*step)%total)/total; return `<span class="w ${rank<level/4?"hid":""}">${w}</span>`; }).join(" ")}</p>`).join("");
}
const letters = p => pLines(p).map(l=>`<p>${l.split(" ").map(w=>w.replace(/[\p{L}]+/u,x=>x[0]+"·".repeat(Math.min(x.length-1,5)))).join(" ")}</p>`).join("");
function newGame(p) {
  const L = pLines(p), size = L.length>7 ? 5 : L.length, parts = Math.max(1,Math.round(L.length/size));
  if (chunk>=parts) chunk = 0;
  const from = Math.floor(chunk*L.length/parts), to = Math.floor((chunk+1)*L.length/parts), right = L.slice(from,to);
  let mix = shuffle(right.map((x,i)=>i)); if (mix.every((x,i)=>x==i)) mix.reverse();
  game = {right,mix,done:0,parts,wrong:-1};
}
function prayer(p) {
  const lit = p=="litany"; if (lit) mode = "read";
  let body = "";
  if (mode=="read") body = `<div class="text">${linesHTML(p,S.lang)}</div>`;
  if (mode=="fade") body = `<p class="muted">${t("fadeHint")}</p><div class="tabs">${[1,2,3,4].map(n=>`<button data-l="${n}" aria-pressed="${n==level}">${n*25}%</button>`).join("")}</div><div class="text">${faded(p)}</div>`;
  if (mode=="first") body = `<div class="text">${letters(p)}</div>`;
  if (mode=="order") {
    if (!game) newGame(p);
    const g = game, fin = g.done>=g.right.length;
    body = `<p class="muted">${t("orderHint")} ${g.parts>1?`${t("part")} ${chunk+1} / ${g.parts}`:""}</p><div class="text" style="margin-top:12px;min-height:70px">${g.right.slice(0,g.done).map(x=>`<p>${x}</p>`).join("")}</div><div class="lines">${g.mix.filter(i=>!g.used?.includes(i)).map(i=>`<button data-o="${i}" class="${g.wrong==i?"no":""}">${g.right[i]}</button>`).join("")}</div>${fin?`<div class="row" style="margin-top:12px"><h3 role="status">${t("done")}</h3>${chunk+1<g.parts?`<button class="go" id="np">${t("nextPart")}</button>`:""}<button id="ag">${t("again")}</button></div>`:""}`;
  }
  const cmp = S.cmp && S.cmp!=S.lang ? S.cmp : "";
  main.innerHTML = wrap(`<button data-go="learn">‹ ${t("all")}</button><h1 style="margin-top:14px">${pTitle(p)}</h1>${lit?"<div style='height:14px'></div>":`<div class="tabs">${["read","fade","first","order"].map(m=>`<button data-mode="${m}" aria-pressed="${m==mode}">${t(m)}</button>`).join("")}</div>`}${body}
  ${mode=="read"?`<div class="row" style="margin-top:16px"><label for="cmp"><b>${t("compare")}</b></label><select id="cmp"><option value="">${t("none")}</option>${LANGS.map((l,i)=>l==S.lang?"":`<option value="${l}" ${l==cmp?"selected":""}>${LNAME[i]}</option>`).join("")}</select></div>${cmp?`<div class="text cmp"><h3>${pTitle(p,cmp)}</h3>${linesHTML(p,cmp)}</div>`:""}`:""}
  <div class="rate"><h3>${t("how")}</h3><div class="row">${[0,1,2].map(r=>`<button data-r="${r}" aria-pressed="${S.rate[S.lang+p]===r}">${t("r"+r)}</button>`).join("")}</div></div>`);
  const redo = () => prayer(p);
  main.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{ mode=b.dataset.mode; chunk=0; game=null; redo(); });
  main.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{ level=+b.dataset.l; redo(); });
  main.querySelectorAll(".w.hid").forEach(w=>w.onclick=()=>w.classList.toggle("peek"));
  main.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{ S.rate[S.lang+p]=+b.dataset.r; save(); redo(); });
  main.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{ const i=+b.dataset.o, g=game;
    if (g.right[i]==g.right[g.done]) { (g.used??=[]).push(i); g.done++; g.wrong=-1; } else g.wrong=i; redo(); });
  if ($("#np")) $("#np").onclick=()=>{ chunk++; game=null; redo(); };
  if ($("#ag")) $("#ag").onclick=()=>{ game=null; redo(); };
  if ($("#cmp")) $("#cmp").onchange=e=>{ S.cmp=e.target.value; save(); redo(); };
}

// ---------- mysteries ----------
let mtab = "look", dayMix = false, ordPic = true, wordMode = "build", G = null; // G = the drill in progress
const wonKey = tab => S.lang + (tab=="days7" ? "" : mset ?? setFor(new Date().getDay())) + tab;
const win = tab => { if (!G.slips) { S.won[wonKey(tab)]=1; save(); } };
const result = () => `<div class="row" style="margin-top:16px"><h3 role="status">${G.slips?t("slips").replace("{x}",G.slips):"★ "+t("perfect")}</h3><button class="go" id="again">${t("again")}</button></div>`;
const words = x => x.split(/\s+/), plain = w => w.normalize("NFD").replace(/[^\p{L}\p{N}]/gu,"").toLowerCase();
const redrill = () => { G=null; mysteries(); };

function daysTab() {
  if (!G) { const o=[1,2,3,4,5,6,0]; G={seq:dayMix?shuffle(o):o,n:0,slips:0,bad:[]}; }
  const g=G, fin=g.n>=7, now=g.seq[g.n], open=d=>g.seq.indexOf(d)<g.n;
  return `<div class="tabs"><button data-dm="" aria-pressed="${!dayMix}">${t("inOrder")}</button><button data-dm="1" aria-pressed="${dayMix}">${t("mixed")}</button></div>
  <div class="week drill">${[1,2,3,4,5,6,0].map(d=>`<div ${open(d)?`data-set="${setFor(d)}"`:""} class="${!fin&&d==now?"now":""}">${day(d).slice(0,3)}</div>`).join("")}</div>
  ${fin?result():`<h2 style="margin-top:20px">${t("dayAsk").replace("{x}",day(now))}</h2><div class="sets" style="margin-top:14px">${SK.map(k=>`<button data-set="${k}" data-pickset="${k}" ${g.bad.includes(k)?"disabled":""}>${g.bad.includes(k)?"✗ ":""}${SETS[k][S.lang]}</button>`).join("")}</div>`}
  <div class="text cmp" style="margin-top:22px"><h3>${t("trick")}</h3>${t("tips").split("|").map(x=>`<p>${x}</p>`).join("")}</div>`;
}
function orderTab(k) {
  if (!G) { let mix=shuffle([0,1,2,3,4]); if (mix.every((x,i)=>x==i)) mix.reverse(); G={mix,n:0,slips:0,bad:-1}; }
  const g=G;
  return `<p class="muted">${t("ordAsk")}</p><div class="tabs"><button data-op="1" aria-pressed="${ordPic}">${t("withPic")}</button><button data-op="" aria-pressed="${!ordPic}">${t("noPic")}</button></div>
  <div class="${ordPic?"grid":"lines"}">${g.mix.map(i=>{ const got=i<g.n, c=got?"got":g.bad==i?"no":""; return ordPic?`<button class="m ${c}" data-ord="${i}" ${got?"disabled":""}><img src="${img(k,i)}" alt=""><span>${got?`<b>${i+1}</b>`:""}${mName(k,i)}</span></button>`:`<button class="${c}" data-ord="${i}" ${got?"disabled":""}>${got?`<b>${i+1}. </b>`:""}${mName(k,i)}</button>`; }).join("")}</div>${g.n>=5?result():""}`;
}
function newWords(k,i) {
  const right=words(mName(k,i)), seen=new Set(right.map(plain));
  const extra=shuffle([0,1,2,3,4].filter(x=>x!=i).flatMap(x=>words(mName(k,x)))).filter(w=>plain(w).length>2&&!seen.has(plain(w))&&seen.add(plain(w))).slice(0,Math.max(2,6-right.length));
  return {right,tiles:shuffle([...right,...extra]),used:[],bad:-1,typed:null};
}
function wordsTab(k) {
  G ??= {i:0,slips:0,...newWords(k,0)};
  const g=G, i=g.i, tabs=`<div class="tabs"><button data-wm="build" aria-pressed="${wordMode=="build"}">${t("build")}</button><button data-wm="type" aria-pressed="${wordMode=="type"}">${t("type")}</button></div>`;
  if (i>=5) return tabs+result();
  const head=`<div class="row between"><b>${SETS[k][S.lang]}</b><b>${i+1} / 5</b></div>`, pic=`<img class="wpic" src="${img(k,i)}" alt="">`, next=`<button class="go" id="nw" style="margin-top:14px">${t("cont")}</button>`;
  if (wordMode=="build") { const full=g.used.length==g.right.length;
    return `${tabs}<p class="muted">${t("buildAsk")}</p><div class="q">${head}<div class="pair">${pic}<div class="text" aria-live="polite">${g.used.map(x=>g.tiles[x]).join(" ")||"…"}${full?" ✓":""}</div></div>${full?next:`<div class="tiles">${g.tiles.map((w,x)=>g.used.includes(x)?"":`<button data-w="${x}" class="${g.bad==x?"no":""}">${w}</button>`).join("")}</div>`}</div>`; }
  let out="";
  if (g.typed!=null) { // Longest common run of words, so one missed word does not mark everything after it.
    const a=g.right.map(plain), b=words(g.typed.trim()).map(plain), L=a.map(()=>[]).concat([[]]), at=(x,y)=>L[x]?.[y]??0;
    for (let x=a.length-1;x>=0;x--) for (let y=b.length-1;y>=0;y--) L[x][y]=a[x]==b[y]?1+at(x+1,y+1):Math.max(at(x+1,y),at(x,y+1));
    const hit=new Set(); for (let x=0,y=0;x<a.length&&y<b.length;) { if (a[x]==b[y]) { hit.add(x); x++; y++; } else if (at(x+1,y)>=at(x,y+1)) x++; else y++; }
    g.ok=hit.size==a.length&&b.length==a.length;
    out=`<div class="text" role="status"><h3>${g.ok?"✓ "+t("done"):t("answer")}</h3><p>${g.right.map((w,x)=>hit.has(x)?w:`<mark>${w}</mark>`).join(" ")}</p></div>${g.ok?"":`<p class="muted" style="margin-top:8px">${t("miss")}</p>`}<div class="row">${next}${g.ok?"":`<button id="retry" style="margin-top:14px">${t("again")}</button>`}</div>`; }
  return `${tabs}<div class="q">${head}<form id="tf"><div class="pair">${pic}<label for="typed"><b>${t("typeAsk")}</b></label></div><textarea id="typed" rows="2" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" ${g.typed!=null?"readonly":""}></textarea>${g.typed==null?`<button class="go">${t("check")}</button>`:""}</form>${out}</div>`;
}
function mysteries() {
  const k = mset ?? setFor(new Date().getDay()), star = tab => S.won[wonKey(tab)] ? " ★" : "";
  const body = mtab=="look" ? `<div class="row" style="margin-bottom:16px"><button id="veil" class="go">${t(veiled?"show":"hide")}</button>${veiled?`<p class="muted">${t("hideHint")}</p>`:""}</div><div class="grid">${MYST[k].map((_,i)=>mCard(k,i,veiled)).join("")}</div>` : mtab=="days7" ? daysTab() : mtab=="order5" ? orderTab(k) : wordsTab(k);
  main.innerHTML = `<section class="hero" data-set="${mtab=="days7"?"luminous":k}" style="padding-block:18px!important"><div class="wrap">${mtab=="days7"?`<h1>${t("week")}</h1>`:`<p>${SETS[k].days.map(day).join(" · ")}</p><h1 style="margin-top:8px">${SETS[k][S.lang]}</h1>`}</div></section>`
  + wrap(`<div class="modes">${["look","days7","order5","exact"].map(m=>`<button data-tab="${m}" aria-pressed="${m==mtab}">${t(m)}${m=="look"?"":star(m)}</button>`).join("")}</div>${mtab=="days7"?"":`<div class="sets">${SK.map(s=>`<button data-set="${s}" data-s="${s}" aria-pressed="${s==k}">${SETS[s][S.lang]}</button>`).join("")}</div>`}${body}`);
  const on = (sel,f) => main.querySelectorAll(sel).forEach(b=>b.onclick=()=>f(b));
  on("[data-tab]",b=>{ mtab=b.dataset.tab; redrill(); }); on("[data-s]",b=>{ mset=b.dataset.s; redrill(); }); on("#again",redrill);
  on("#veil",()=>{ veiled=!veiled; mysteries(); });
  if (mtab=="look") on(".m",b=>{ const s=b.querySelector("span"); s.classList.toggle("veil", veiled && !s.classList.contains("veil")); });
  on("[data-dm]",b=>{ dayMix=!!b.dataset.dm; redrill(); }); on("[data-op]",b=>{ ordPic=!!b.dataset.op; redrill(); }); on("[data-wm]",b=>{ wordMode=b.dataset.wm; redrill(); });
  on("[data-pickset]",b=>{ if (b.dataset.pickset==setFor(G.seq[G.n])) { G.n++; G.bad=[]; if (G.n==7) win("days7"); } else { G.slips++; G.bad.push(b.dataset.pickset); } mysteries(); });
  on("[data-ord]",b=>{ const i=+b.dataset.ord; if (i==G.n) { G.n++; G.bad=-1; if (G.n==5) win("order5"); } else { G.slips++; G.bad=i; } mysteries(); });
  on("[data-w]",b=>{ const x=+b.dataset.w; if (G.tiles[x]==G.right[G.used.length]) { G.used.push(x); G.bad=-1; } else { G.slips++; G.bad=x; } mysteries(); });
  on("#nw",()=>{ const i=G.i+1; if (i<5) Object.assign(G,newWords(k,i),{i}); else { G.i=5; win("exact"); } mysteries(); });
  on("#retry",()=>{ G.typed=null; mysteries(); $("#typed").focus(); });
  if ($("#tf")) { $("#typed").value=G.typed??G.draft??""; $("#typed").oninput=e=>{ G.draft=e.target.value; };
    $("#tf").onsubmit=e=>{ e.preventDefault(); const v=$("#typed").value; if (!v.trim()) return; G.typed=v; G.draft=""; mysteries(); if (!G.ok) G.slips++; }; }
}

// ---------- quiz ----------
function makeQuiz() {
  const all = SK.flatMap(k=>[0,1,2,3,4].map(i=>[k,i])), key = ([k,i]) => k+i;
  // Questions hold ids, not words, so changing language mid-quiz translates them.
  const pics = shuffle(all).slice(0,3).map(a=>({q:"qPic",pic:a,kind:"m",ok:a,opts:shuffle([a,...shuffle(all.filter(x=>key(x)!=key(a))).slice(0,3)])}));
  const days = shuffle([0,1,2,3,4,5,6]).slice(0,2).map(d=>({q:"qDay",day:d,kind:"s",ok:setFor(d),opts:SK}));
  const nexts = shuffle(all.filter(a=>a[1]<4)).slice(0,1).map(a=>{ const ok=[a[0],a[1]+1]; return {q:"qNext",after:a,kind:"m",ok,opts:shuffle([ok,...shuffle([0,1,2,3,4].filter(i=>i!=a[1]&&i!=ok[1])).map(i=>[a[0],i])])}; });
  const seq = shuffle([[["creed"],"father"],[["3mary"],"glory"],[["10mary"],"glory"],[["10mary","glory"],"fatima"],[["sign"],"creed"]]).slice(0,1).map(([x,ok])=>({q:"qPrayer",seq:x,kind:"p",ok,opts:shuffle([ok,...shuffle(ORDER.filter(p=>p!=ok&&p!="mary"&&!x.includes(p))).slice(0,3)])}));
  const when = shuffle(SK).slice(0,1).map(k=>({q:"qDays",set:k,kind:"d",ok:k,opts:shuffle(SK)}));
  const nums = shuffle(all).slice(0,2).map(a=>({q:"qNum",set:a[0],num:a[1]+1,kind:"m",ok:a,opts:shuffle([0,1,2,3,4]).filter((i,_,o)=>i==a[1]||o.filter(x=>x!=a[1]).indexOf(i)<3).map(i=>[a[0],i])}));
  quiz = {qs:shuffle([...when,...nums,...pics,...days,...nexts,...seq]),n:0,score:0,pick:null};
}
function quizView() {
  if (!quiz) makeQuiz();
  const z = quiz;
  if (z.n>=z.qs.length) {
    main.innerHTML = wrap(`<div class="q" style="text-align:center"><img src="img/mary.webp" alt="" style="width:190px"><h1>${z.score} / ${z.qs.length}</h1><p style="margin:10px 0 18px">${z.score>=8?t("done")+" ":""}${t("best")}: ${S.best} / ${z.qs.length}</p><button class="go" id="nq">${t("newQ")}</button></div>`);
    $("#nq").onclick=()=>{ quiz=null; quizView(); }; return;
  }
  const q = z.qs[z.n], lab = o => q.kind=="m"?mName(...o):q.kind=="s"?SETS[o][S.lang]:q.kind=="d"?SETS[o].days.map(day).join(", "):pTitle(o), same=(a,b)=>String(a)==String(b);
  const x = q.set?SETS[q.set][S.lang]:q.day!=null?day(q.day):q.after?mName(...q.after):q.seq?q.seq.map(s=>s.endsWith("mary")?`${s.replace("mary","")} × ${pTitle("mary")}`:pTitle(s)).join(", "):"";
  main.innerHTML = wrap(`<div class="q"><div class="row between"><b>${z.n+1} / ${z.qs.length}</b><b>${t("score")}: ${z.score}</b></div><div class="bar"><i style="width:${z.n/z.qs.length*100}%"></i></div>${q.pic?`<img src="${img(...q.pic)}" alt="">`:""}<h2>${t(q.q).replace("{x}",x).replace("{n}",q.num)}</h2><div class="opt">${q.opts.map((o,i)=>`<button data-a="${i}" ${z.pick!=null?"disabled":""} class="${z.pick!=null&&same(o,q.ok)?"yes":z.pick===i?"no":""}">${z.pick!=null&&same(o,q.ok)?"✓ ":z.pick===i?"✗ ":""}${lab(o)}</button>`).join("")}</div>${z.pick!=null?`<button class="go" id="nx">${t("cont")}</button>`:""}</div>`);
  main.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{ z.pick=+b.dataset.a; if (same(q.opts[z.pick],q.ok)) z.score++; quizView(); $("#nx").focus({preventScroll:true}); $("#nx").scrollIntoView({block:"nearest"}); });
  if ($("#nx")) $("#nx").onclick=()=>{ z.n++; z.pick=null; if (z.n>=z.qs.length&&z.score>S.best) { S.best=z.score; save(); } quizView(); scrollTo(0,0); };
}

// ---------- pray ----------
// Beads: cross, pend0..4, loop0..53, medal. Going round: 10 small beads, then 1 large, five times.
function steps(k) {
  const s = [{p:"sign",b:"cross"},{p:"creed",b:"cross"},{p:"father",b:"pend0"},...[1,2,3].map(i=>({p:"mary",b:"pend"+i,n:i,of:3})),{p:"glory",b:"pend4"}];
  for (let d=0;d<5;d++) { const big = d?`loop${d*11-1}`:"pend4", end = d<4?`loop${d*11+10}`:"medal";
    s.push({p:"myst",d,b:big},{p:"father",d,b:big},...Array.from({length:10},(_,i)=>({p:"mary",d,b:`loop${d*11+i}`,n:i+1,of:10})),{p:"glory",d,b:end},{p:"fatima",d,b:end}); }
  s.push({p:"queen",b:"medal"}); if (S.litany=="yes") s.push({p:"litany",b:"medal"});
  s.push({p:"closing",b:"medal"},{p:"sign",b:"cross"}); return s;
}
const BEADS = (() => {
  const cx=180, cy=112, rx=166, ry=98, pts=[]; let len=0;
  for (let i=0;i<=2000;i++) { const a=Math.PI/2-i/2000*2*Math.PI, x=cx+rx*Math.cos(a), y=cy+ry*Math.sin(a); if (i) len+=Math.hypot(x-pts[i-1][0],y-pts[i-1][1]); pts.push([x,y,len]); }
  const at = f => pts.find(p=>p[2]>=f*len), out = {medal:[180,212,10]};
  for (let i=0;i<54;i++) { const p=at((i+1.6)/56.2); out["loop"+i]=[p[0],p[1],i%11==10?7.4:4.9]; }
  const q = u => { const v=1-u; return [v*v*180+2*v*u*176+u*u*52, v*v*212+2*v*u*272+u*u*250]; };
  [.8,.67,.56,.45,.3].forEach((u,i)=>{ out["pend"+i]=[...q(u),i%4?4.9:7.4]; });
  out.cross=[...q(1),0]; return out;
})();
function pray() {
  if (!S.pray || S.pray.on!=today()) S.pray = {set:setFor(new Date().getDay()),step:0,on:today()}; // a new day starts with that day's mysteries
  const P = S.pray, st = steps(P.set); P.step = Math.min(P.step,st.length); const fin = P.step>=st.length, c = st[Math.min(P.step,st.length-1)], k = P.set;
  const pos = Object.fromEntries(Object.keys(BEADS).map(b=>[b,{first:st.findIndex(s=>s.b==b),last:st.map(s=>s.b).lastIndexOf(b)}]));
  // The cross and medal are used again at the end, so count a bead done once its first use is past.
  const cls = b => "bead "+(!fin&&c.b==b?"now":fin||pos[b].first<P.step?"done":"");
  const svg = `<svg viewBox="0 0 360 282" role="img" aria-label="${t("brand")}"><defs><clipPath id="cp"><ellipse cx="180" cy="112" rx="138" ry="74"/></clipPath></defs><ellipse class="cord" cx="180" cy="112" rx="166" ry="98"/><path class="cord" d="M180 212Q176 272 52 250"/>${c.d!=null&&!fin?`<image href="${img(k,c.d)}" x="42" y="20" width="276" height="184" preserveAspectRatio="xMidYMid slice" clip-path="url(#cp)"/>`:`<ellipse cx="180" cy="112" rx="138" ry="74" fill="#d9edfb"/><image href="img/mary.webp" x="105" y="40" width="150" height="216" clip-path="url(#cp)"/>`}
  ${Object.entries(BEADS).map(([b,[x,y,r]])=>b=="cross"?`<path data-b="cross" class="${cls(b)}" d="M${x-26} ${y-4}h12v-10h8v10h18v8h-18v10h-8v-10h-12z" transform="rotate(8 ${x} ${y})"/>`:`<circle data-b="${b}" class="${cls(b)}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r+(!fin&&c.b==b?2.4:0)}"/>`).join("")}</svg>`;
  let title, text = "", sub = "";
  if (fin) { title = t("finish"); }
  else if (c.p=="myst") { const o=t("ord").split(",")[c.d]; sub=`${o} ${t("mystery")}`; title=mName(k,c.d); text=`<p class="muted" style="font-size:18px">${t("announce")}</p><p><b>${MYST[k][c.d][4]}</b></p>`; }
  else { title=pTitle(c.p); if (c.d!=null) sub=`${c.d+1}. ${mName(k,c.d)}`;
    text = c.p=="litany"||S.words=="full" ? linesHTML(c.p,S.lang) : S.words=="hint" ? pLines(c.p).map(l=>{ const w=l.split(" "); return `<p>${w.slice(0,2).join(" ")}${w.length>2?" …":""}</p>`; }).join("") : `<button id="pk" style="width:100%">${t("peek")}</button>`; }
  main.innerHTML = `<section data-set="${k}" style="padding-top:12px"><div class="wrap pray"><div>${svg}<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${st.length}" aria-valuenow="${P.step}"><i style="width:${P.step/st.length*100}%"></i></div></div><div>
   ${sub?`<p class="muted" style="font-weight:700">${sub}</p>`:""}<div class="row between" style="margin-bottom:12px;flex-wrap:nowrap"><h2 aria-live="polite">${title}</h2>${c.of&&!fin?`<span class="count">${c.n} / ${c.of}</span>`:""}</div>
   ${text?`<div class="text" id="ptxt">${text}</div>`:""}
   <div class="foot"><button id="bk" ${P.step?"":"disabled"}>${t("back")}</button><button id="nx" class="go">${fin?t("restart"):t("cont")}</button></div>
   <details id="opt" ${P.open?"open":""}><summary>${t("options")}</summary><div class="opts">
   <label for="oset">${t("which")}<select id="oset">${SK.map(s=>`<option value="${s}" ${s==k?"selected":""}>${SETS[s][S.lang]}</option>`).join("")}</select></label>
   <label for="ow">${t("words")}<select id="ow">${["full","hint","hidden"].map(w=>`<option value="${w}" ${w==S.words?"selected":""}>${t(w)}</option>`).join("")}</select></label>
   <label for="olit">${t("lit")}<select id="olit">${["no","yes"].map(w=>`<option value="${w}" ${w==S.litany?"selected":""}>${t(w)}</option>`).join("")}</select></label>
   <button id="rs">${t("restart")}</button></div></details></div></div></section>`;
  const move = n => { P.step=n; save(); pray(); scrollTo(0,0); };
  $("#nx").onclick=()=>{ move(fin?0:P.step+1); $("#nx").focus({preventScroll:true}); }; $("#bk").onclick=()=>move(Math.max(0,P.step-1)); $("#rs").onclick=()=>{ P.open=false; move(0); };
  $("#opt").ontoggle=e=>{ P.open=e.target.open; };
  $("#oset").onchange=e=>{ S.pray={set:e.target.value,step:0,open:true,on:today()}; save(); pray(); };
  $("#ow").onchange=e=>{ S.words=e.target.value; save(); pray(); };
  // Switching the litany changes the number of steps, so find the same prayer again.
  $("#olit").onchange=e=>{ S.litany=e.target.value; if (!fin) { const n=steps(k).findIndex((s,i)=>s.p==c.p&&s.b==c.b&&s.d==c.d&&(i>0||P.step==0)); P.step = n<0?steps(k).length-2:n; } else P.step=steps(k).length; save(); pray(); };
  if ($("#pk")) $("#pk").onclick=()=>{ $("#ptxt").innerHTML=linesHTML(c.p,S.lang); };
  main.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>move(pos[b.dataset.b].first));
}

// ---------- routing ----------
const go = h => { if (location.hash=="#"+h) render(); else location.hash=h; };
function render() {
  let r = location.hash.slice(1); if (!/^(home|learn|mysteries|quiz|pray|p-[a-z]+)$/.test(r) || r.startsWith("p-") && !ORDER.concat("litany").includes(r.slice(2))) r = "home";
  nav(r); game = null; G = null;
  if (r.startsWith("p-")) prayer(r.slice(2)); else ({home,learn,mysteries,quiz:quizView,pray})[r]();
}
main.addEventListener("click", e => { const b=e.target.closest("[data-go]"); if (b) { mode="read"; chunk=0; go(b.dataset.go); } });
addEventListener("hashchange", () => { render(); scrollTo(0,0); });
addEventListener("keydown", e => { if (location.hash!="#pray"||/SELECT|SUMMARY/.test(e.target.tagName)) return; if (e.key=="ArrowRight") $("#nx")?.click(); if (e.key=="ArrowLeft") $("#bk")?.click(); });
$("#lang").onchange = e => { S.lang=e.target.value; save(); render(); };
render();
}
