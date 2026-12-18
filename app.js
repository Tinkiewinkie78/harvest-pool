{
/* ===== data ===== */
const CROPS={
 citrus:{n:"Oranges",amb:14,cool:28,cold:70,t:"4–8 °C",p:7,sec:"juice, peel oil, marmalade"},
 avocado:{n:"Avocados",amb:6,cool:10,cold:28,t:"5–7 °C",p:22,sec:"avocado oil, frozen pulp"},
 tomato:{n:"Tomatoes",amb:7,cool:12,cold:21,t:"10–13 °C",p:9,sec:"paste, sun-dried, relish"},
 grapes:{n:"Grapes",amb:4,cool:8,cold:60,t:"around 0 °C",p:28,sec:"raisins, juice"},
 mango:{n:"Mangoes",amb:6,cool:10,cold:21,t:"10–13 °C",p:15,sec:"dried slices, pulp, atchar"},
 macadamia:{n:"Macadamias",amb:120,cool:180,cold:365,t:"dry, below 10 °C",p:60,sec:"oil, cracked kernels"},
 potato:{n:"Potatoes",amb:21,cool:45,cold:150,t:"4–7 °C",p:6,sec:"chips, flakes, starch"},
 butternut:{n:"Butternut",amb:45,cool:60,cold:90,t:"10–13 °C",p:8,sec:"soup, frozen cubes"},
 spinach:{n:"Spinach",amb:2,cool:5,cold:14,t:"0–2 °C",p:18,sec:"frozen, dried powder"},
 maize:{n:"Maize",amb:90,cool:240,cold:365,t:"hermetic bag, under 13% moisture",p:4.5,sec:"animal feed, meal"}
};
const ICON={
 citrus:'<circle cx="24" cy="27" r="16" fill="#f39a1e"/><circle cx="19" cy="22" r="3" fill="#ffc266"/><path d="M24 11c2-5 7-6 10-5-1 4-5 6-10 5z" fill="#3f9a4a"/>',
 avocado:'<path d="M24 6c8 0 13 14 13 24a13 13 0 0 1-26 0C11 20 16 6 24 6z" fill="#4c7a2a"/><path d="M24 14c5 0 8 9 8 15a8 8 0 0 1-16 0c0-6 3-15 8-15z" fill="#d7e38a"/><circle cx="24" cy="30" r="5" fill="#7a4a22"/>',
 tomato:'<circle cx="24" cy="28" r="15" fill="#e1392b"/><path d="M24 13l3 4 5-2-3 4 4 2h-6l-3 3-3-3h-6l4-2-3-4 5 2z" fill="#3f9a4a"/>',
 grapes:'<g fill="#7d3c98"><circle cx="18" cy="18" r="6"/><circle cx="30" cy="18" r="6"/><circle cx="24" cy="27" r="6"/><circle cx="14" cy="28" r="5"/><circle cx="34" cy="28" r="5"/><circle cx="20" cy="37" r="5"/><circle cx="29" cy="37" r="5"/></g><path d="M24 12V5" stroke="#5a7a2a" stroke-width="3"/>',
 mango:'<ellipse cx="24" cy="27" rx="13" ry="16" transform="rotate(-25 24 27)" fill="#f6b623"/><path d="M16 30c3-8 8-12 15-14" stroke="#e56f2b" stroke-width="6" fill="none" opacity=".7"/><path d="M28 10c3-4 7-4 9-3-2 3-5 4-9 3z" fill="#3f9a4a"/>',
 macadamia:'<circle cx="17" cy="28" r="10" fill="#7a4a22"/><circle cx="31" cy="26" r="11" fill="#8b5a2b"/><circle cx="28" cy="22" r="3" fill="#b07a45"/><circle cx="14" cy="25" r="2.5" fill="#a06a3a"/>',
 potato:'<ellipse cx="24" cy="27" rx="17" ry="12" fill="#c99a5b"/><g fill="#8a6235"><circle cx="16" cy="24" r="1.6"/><circle cx="27" cy="21" r="1.6"/><circle cx="31" cy="31" r="1.6"/><circle cx="20" cy="32" r="1.6"/></g>',
 butternut:'<path d="M20 8h8c1 6-1 10 2 14 5 5 6 18-6 19-12-1-11-14-6-19 3-4 1-8 2-14z" fill="#e7a85a"/><rect x="22" y="4" width="4" height="6" rx="1" fill="#6b8a2a"/>',
 spinach:'<path d="M24 42C10 34 10 14 24 6c14 8 14 28 0 36z" fill="#2f8f3a"/><path d="M24 42V10M24 22l-7-5M24 30l8-6" stroke="#bfe3a5" stroke-width="2" fill="none"/>',
 maize:'<path d="M16 42c-6-12 0-22 2-24 2 6 4 14 6 24z" fill="#5f9a3a"/><path d="M32 42c6-12 0-22-2-24-2 6-4 14-6 24z" fill="#5f9a3a"/><ellipse cx="24" cy="22" rx="7" ry="16" fill="#f2c230"/><g fill="#e0a812"><circle cx="21" cy="14" r="1.5"/><circle cx="27" cy="14" r="1.5"/><circle cx="24" cy="20" r="1.5"/><circle cx="21" cy="26" r="1.5"/><circle cx="27" cy="26" r="1.5"/><circle cx="24" cy="32" r="1.5"/></g>',
 other:'<circle cx="24" cy="24" r="18" fill="none" stroke="#7fc46a" stroke-width="4" stroke-dasharray="6 5"/><path d="M24 15v18M15 24h18" stroke="#7fc46a" stroke-width="4" stroke-linecap="round"/>',
 custom:'<path d="M24 42c-10-6-14-16-10-26 8 0 14 6 14 14 2-8 8-12 14-12 0 12-8 20-18 24z" fill="#5fae4a"/>'
};
const getCrop=k=>CROPS[k]||{n:String(k||"").replace(/^x:/,""),amb:7,cool:14,cold:30,t:"ask your extension officer",p:10,sec:"local processing",custom:true};
const icon=(k,s=48)=>`<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">${ICON[k]||ICON.custom}</svg>`;
const MARKETS=["Local shops in South Africa","Southern Africa (AfCFTA)","Middle East","Europe","United Kingdom","China","Japan","India"];
const QS=[["gps","Is your field marked on the map?",16],["records","Do you write down when you spray and harvest?",14],["cool","Do you cool your crop within 4 hours of picking?",14],["water","Do you use drip pipes or check the soil before watering?",12],["soil","Do you plant cover crops or avoid ploughing?",12],["seed","Do you save your own seed or grow old local varieties?",10],["ipm","Do you control pests with traps or natural enemies first?",10],["gap","Do you have GLOBALG.A.P. certification?",6],["siza","Do you have SIZA (fair work) certification?",3],["org","Are you certified organic?",3]];
const CERTK=["gap","siza","org"];
const LANGS=["English","isiZulu","isiXhosa","Afrikaans","Sesotho","Setswana","Sepedi","Xitsonga","Tshivenda","Siswati","isiNdebele","Português","Français","العربية","中文"];
const COLS=["#f2b705","#7fc46a","#e8833a","#4fb0c6","#c9a7ff","#ff8a7a","#b8d84a","#ffd98a"];
/* town list: name, province/country, lat, lng (approximate) */
const PLACES=`Johannesburg|Gauteng|-26.20|28.05;Pretoria|Gauteng|-25.75|28.19;Soweto|Gauteng|-26.27|27.86;Benoni|Gauteng|-26.19|28.32;Vereeniging|Gauteng|-26.67|27.93;Krugersdorp|Gauteng|-26.10|27.77;Bronkhorstspruit|Gauteng|-25.81|28.74;Cullinan|Gauteng|-25.67|28.52;Polokwane|Limpopo|-23.90|29.45;Tzaneen|Limpopo|-23.83|30.16;Thohoyandou|Limpopo|-22.95|30.48;Levubu|Limpopo|-23.08|30.28;Makhado (Louis Trichardt)|Limpopo|-23.04|29.90;Musina|Limpopo|-22.35|30.04;Mokopane|Limpopo|-24.19|29.01;Modimolle|Limpopo|-24.70|28.41;Bela-Bela|Limpopo|-24.88|28.29;Lephalale|Limpopo|-23.68|27.70;Phalaborwa|Limpopo|-23.94|31.14;Hoedspruit|Limpopo|-24.35|30.95;Giyani|Limpopo|-23.30|30.72;Burgersfort|Limpopo|-24.67|30.33;Letsitele|Limpopo|-23.88|30.37;Groblersdal|Limpopo|-25.17|29.40;Mbombela (Nelspruit)|Mpumalanga|-25.47|30.97;White River|Mpumalanga|-25.33|31.01;Hazyview|Mpumalanga|-25.05|31.13;Malelane|Mpumalanga|-25.48|31.51;Komatipoort|Mpumalanga|-25.43|31.95;Barberton|Mpumalanga|-25.79|31.05;eMalahleni|Mpumalanga|-25.87|29.23;Middelburg|Mpumalanga|-25.77|29.46;Ermelo|Mpumalanga|-26.53|29.98;Secunda|Mpumalanga|-26.55|29.17;Piet Retief (eMkhondo)|Mpumalanga|-27.01|30.81;Lydenburg (Mashishing)|Mpumalanga|-25.10|30.45;Sabie|Mpumalanga|-25.10|30.78;Bushbuckridge|Mpumalanga|-24.84|31.07;Durban|KwaZulu-Natal|-29.86|31.03;Pietermaritzburg|KwaZulu-Natal|-29.60|30.38;Richards Bay|KwaZulu-Natal|-28.78|32.04;Empangeni|KwaZulu-Natal|-28.75|31.89;Jozini|KwaZulu-Natal|-27.43|32.06;Pongola|KwaZulu-Natal|-27.38|31.62;Ladysmith|KwaZulu-Natal|-28.56|29.78;Newcastle|KwaZulu-Natal|-27.76|29.93;Vryheid|KwaZulu-Natal|-27.77|30.79;Eshowe|KwaZulu-Natal|-28.89|31.47;Port Shepstone|KwaZulu-Natal|-30.74|30.45;Kokstad|KwaZulu-Natal|-30.55|29.42;Greytown|KwaZulu-Natal|-29.06|30.59;Howick|KwaZulu-Natal|-29.48|30.23;Mtubatuba|KwaZulu-Natal|-28.42|32.18;KwaDukuza (Stanger)|KwaZulu-Natal|-29.34|31.29;Underberg|KwaZulu-Natal|-29.79|29.50;Bloemfontein|Free State|-29.12|26.21;Welkom|Free State|-27.98|26.73;Bethlehem|Free State|-28.23|28.31;Kroonstad|Free State|-27.65|27.23;Harrismith|Free State|-28.27|29.13;Ficksburg|Free State|-28.88|27.88;Parys|Free State|-26.90|27.46;Sasolburg|Free State|-26.81|27.82;Bothaville|Free State|-27.39|26.62;Ladybrand|Free State|-29.19|27.46;Mahikeng|North West|-25.86|25.64;Rustenburg|North West|-25.67|27.24;Potchefstroom|North West|-26.71|27.10;Klerksdorp|North West|-26.85|26.67;Brits|North West|-25.63|27.78;Lichtenburg|North West|-26.15|26.16;Vryburg|North West|-26.96|24.73;Zeerust|North West|-25.54|26.08;Kimberley|Northern Cape|-28.74|24.76;Upington|Northern Cape|-28.45|21.25;Kakamas|Northern Cape|-28.77|20.62;Keimoes|Northern Cape|-28.70|20.97;Springbok|Northern Cape|-29.66|17.89;Kuruman|Northern Cape|-27.46|23.43;De Aar|Northern Cape|-30.65|24.01;Douglas|Northern Cape|-29.06|23.77;Hartswater|Northern Cape|-27.75|24.80;Prieska|Northern Cape|-29.66|22.75;Calvinia|Northern Cape|-31.47|19.78;Gqeberha (Port Elizabeth)|Eastern Cape|-33.96|25.60;East London|Eastern Cape|-33.02|27.91;Mthatha|Eastern Cape|-31.59|28.78;Makhanda (Grahamstown)|Eastern Cape|-33.31|26.53;Kirkwood|Eastern Cape|-33.40|25.44;Addo|Eastern Cape|-33.57|25.69;Graaff-Reinet|Eastern Cape|-32.25|24.53;Komani (Queenstown)|Eastern Cape|-31.90|26.88;Fort Beaufort|Eastern Cape|-32.78|26.63;Humansdorp|Eastern Cape|-34.03|24.77;Jeffreys Bay|Eastern Cape|-34.05|24.91;Butterworth|Eastern Cape|-32.33|28.15;Cradock|Eastern Cape|-32.17|25.62;Patensie|Eastern Cape|-33.76|24.82;Cape Town|Western Cape|-33.92|18.42;Stellenbosch|Western Cape|-33.93|18.86;Paarl|Western Cape|-33.73|18.97;Worcester|Western Cape|-33.65|19.45;Ceres|Western Cape|-33.37|19.31;Citrusdal|Western Cape|-32.59|19.01;Clanwilliam|Western Cape|-32.18|18.89;Robertson|Western Cape|-33.80|19.89;George|Western Cape|-33.96|22.46;Oudtshoorn|Western Cape|-33.59|22.20;Mossel Bay|Western Cape|-34.18|22.13;Knysna|Western Cape|-34.04|23.05;Grabouw|Western Cape|-34.15|19.02;Franschhoek|Western Cape|-33.91|19.12;Malmesbury|Western Cape|-33.46|18.73;Vredendal|Western Cape|-31.67|18.50;Swellendam|Western Cape|-34.02|20.44;Beaufort West|Western Cape|-32.36|22.58;Saldanha|Western Cape|-33.01|17.94;Wellington|Western Cape|-33.64|19.01;Piketberg|Western Cape|-32.90|18.76;Maseru|Lesotho|-29.31|27.48;Mbabane|Eswatini|-26.31|31.14;Maputo|Mozambique|-25.97|32.57;Gaborone|Botswana|-24.65|25.91;Windhoek|Namibia|-22.56|17.08;Harare|Zimbabwe|-17.83|31.05;Lusaka|Zambia|-15.39|28.32;Nairobi|Kenya|-1.29|36.82;Lagos|Nigeria|6.52|3.38;Accra|Ghana|5.60|-0.19;Rotterdam|Netherlands|51.92|4.48;Hamburg|Germany|53.55|9.99;London|United Kingdom|51.51|-0.13;Dubai|United Arab Emirates|25.20|55.27;Riyadh|Saudi Arabia|24.71|46.68;Doha|Qatar|25.29|51.53;Shanghai|China|31.23|121.47;Shenzhen|China|22.54|114.06;Hong Kong|China|22.32|114.17;Tokyo|Japan|35.68|139.69;Mumbai|India|19.08|72.88;Singapore|Singapore|1.35|103.82;Kuala Lumpur|Malaysia|3.14|101.69`.split(";").map(s=>{const[a,b,c,d]=s.split("|");return{name:a,area:b,lat:+c,lng:+d}});
/* simplified outline of South Africa and Lesotho (lng,lat) */
const SA=[[16.45,-28.6],[17.4,-28.7],[18.2,-28.9],[19.0,-28.75],[19.6,-28.5],[20.0,-28.4],[20.0,-24.75],[20.5,-25.5],[20.65,-26.85],[21.7,-26.85],[22.6,-26.0],[23.5,-25.7],[24.6,-25.8],[25.6,-25.6],[25.9,-24.8],[26.85,-24.25],[27.6,-23.5],[28.3,-22.6],[29.4,-22.2],[30.5,-22.3],[31.3,-22.4],[31.55,-23.2],[32.0,-24.4],[31.95,-25.43],[31.4,-25.75],[30.8,-26.0],[30.8,-26.8],[31.1,-27.3],[31.9,-27.3],[32.13,-26.85],[32.89,-26.86],[32.6,-27.8],[32.3,-28.6],[31.8,-29.2],[31.0,-29.9],[30.3,-30.8],[29.5,-31.6],[28.4,-32.4],[27.9,-33.0],[26.5,-33.7],[25.6,-34.0],[24.8,-34.2],[23.4,-34.1],[22.1,-34.2],[20.0,-34.83],[19.3,-34.6],[18.45,-34.35],[18.4,-33.9],[18.0,-33.1],[18.3,-32.6],[17.9,-31.6],[17.3,-30.4],[16.9,-29.6]];
const LS=[[27.0,-29.6],[27.5,-28.9],[28.2,-28.6],[29.0,-28.9],[29.45,-29.4],[29.2,-29.9],[28.5,-30.4],[27.7,-30.65],[27.2,-30.2]];

/* ===== helpers ===== */
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clean=(s,n=80)=>String(s||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,n);
const R=n=>"R"+Math.round(n).toLocaleString("en-ZA");
const R2=n=>"R"+(+n).toLocaleString("en-ZA",{minimumFractionDigits:2,maximumFractionDigits:2});
const kg=n=>Math.round(n).toLocaleString("en-ZA")+" kg";
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=()=>ymd(new Date());
const pd=s=>{const[a,b,c]=String(s).split("-").map(Number);return new Date(a,b-1,c)};
const days=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const nice=s=>s?pd(s).toLocaleDateString("en-ZA",{day:"numeric",month:"short"}):"";
const rid=()=>{try{return crypto.randomUUID()}catch(e){return Date.now().toString(36)+Math.random().toString(36).slice(2)}};
const uid=p=>p+rid().replace(/-/g,"").slice(0,14);
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
async function sha(s){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return"fallback-"+(h>>>0).toString(16)}}
const canon=f=>JSON.stringify({name:f.name,region:f.region,lat:+f.lat||0,lng:+f.lng||0,ha:+f.ha||0,practices:[...(f.practices||[])].sort(),certs:[...(f.certs||[])].sort()});
const score=f=>QS.reduce((s,[k,,p])=>s+(((f.practices||[]).includes(k)||(f.certs||[]).includes(k))?p:0),0);
const tier=s=>s>=80?"Gold":s>=60?"Silver":"Bronze";
const r2=n=>Math.round((+n||0)*100)/100;
function ring(v,max,col,label){const r=48,c=2*Math.PI*r,f=Math.max(0,Math.min(1,v/max));
  return`<circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(127,127,127,.25)" stroke-width="12"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 60 60)"/><text x="60" y="68" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="800" font-size="28" fill="currentColor">${esc(label)}</text>`}

/* ===== translation ===== */
let LANG=ls.get("hp_lang")||"English",DICT={};
const seen=new Set();
const MISS=new Set();const T=s=>{seen.add(s);if(LANG!=="English"&&!(s in DICT))MISS.add(s);return DICT[s]||s};
window.HP_MISS=()=>[...MISS].filter(s=>LANG!=="English"&&!(s in DICT)&&!/^[0-9]/.test(s));
document.querySelectorAll("[data-t]").forEach(e=>e.dataset.en=e.textContent.trim());
document.querySelectorAll("[data-tp]").forEach(e=>e.dataset.en=e.placeholder);
function applyDict(){document.querySelectorAll("[data-t]").forEach(e=>{e.textContent=DICT[e.dataset.en]||e.dataset.en});document.querySelectorAll("[data-tp]").forEach(e=>{e.placeholder=DICT[e.dataset.en]||e.dataset.en});if(typeof langOpts==="function"&&$("lang").options.length)langOpts()}
const aiLang=()=>!!(sample||(PLATFORM==="server"&&SERVER.translate));
function langOpts(){
  const built=["English",...LANGS.filter(l=>BUNDLED.includes(LCODE[l]))],ai=aiLang()?LANGS.filter(l=>!built.includes(l)):[];
  if(!built.includes(LANG)&&!ai.includes(LANG)){if(aiLang())ai.push(LANG);else{LANG="English";ls.set("hp_lang","English")}}
  $("lang").innerHTML=`<optgroup label="${esc(T("Built in"))}">${built.map(l=>`<option>${esc(l)}</option>`).join("")}</optgroup>`+(ai.length?`<optgroup label="${esc(T("AI translation"))}">${ai.map(l=>`<option>${esc(l)}</option>`).join("")}<option value="__other">${esc(T("Other…"))}</option></optgroup>`:"");
  $("lang").value=LANG}
$("lang").onchange=e=>{if(e.target.value==="__other"){$("langOther").hidden=false;$("langIn").focus();return}$("langOther").hidden=true;setLang(e.target.value)};
const langApply=()=>{const l=clean($("langIn").value,40);if(l.length<2)return;$("langOther").hidden=true;$("langIn").value="";LANG=l;langOpts();setLang(l)};
let langT;$("langIn").addEventListener("input",()=>{clearTimeout(langT);langT=setTimeout(langApply,1600)});
$("langIn").addEventListener("keydown",e=>{if(e.key==="Enter"){clearTimeout(langT);langApply()}if(e.key==="Escape"){$("langOther").hidden=true;$("lang").value=LANG}});
$("langIn").addEventListener("change",()=>{clearTimeout(langT);langApply()});
const LCODE={"English":"en","isiZulu":"zu","isiXhosa":"xh","Afrikaans":"af","Sesotho":"st","Setswana":"tn","Sepedi":"nso","Xitsonga":"ts","Tshivenda":"ve","Siswati":"ss","isiNdebele":"nr","Português":"pt","Français":"fr","العربية":"ar","中文":"zh"};
const SPEECH={en:"en-ZA",zu:"zu-ZA",xh:"xh-ZA",af:"af-ZA",st:"st-ZA",tn:"tn-ZA",nso:"nso-ZA",ts:"ts-ZA",ve:"ve-ZA",ss:"ss-ZA",nr:"nr-ZA",pt:"pt-PT",fr:"fr-FR",ar:"ar-SA",zh:"zh-CN"};
const langCode=()=>LCODE[LANG]||"";
const speechLang=()=>SPEECH[langCode()]||"en-ZA";
const BUNDLED=["zu","af","st"];
async function bundled(code){if(!BUNDLED.includes(code))return null;try{const r=await fetch("i18n/"+code+".json",{cache:"force-cache"});if(r.ok)return await r.json()}catch(e){}return null}
async function translateMissing(l,missing){
  for(let i=0;i<missing.length;i+=80){const part=missing.slice(i,i+80);let r=null;
    if(PLATFORM==="server"&&SERVER.translate){r=(await api("POST","api/translate",{lang:l,strings:part})).map}
    else if(sample){r=await sample.json(`Translate these phone app labels for South African small farmers and food buyers into ${l}. Use simple, everyday words. Keep "HarvestPool", "GLOBALG.A.P.", "SIZA", "PPECB", "POPIA", "AfCFTA", "GPS", "R", "kg" and numbers unchanged. Return ONLY a JSON object mapping each original string to its translation.\n${JSON.stringify(part)}`)}
    else return false;
    if(r&&typeof r==="object")for(const k of part)if(typeof r[k]==="string")DICT[k]=r[k].slice(0,400)}
  return true;
}
async function setLang(l){
  LANG=l;ls.set("hp_lang",l);document.documentElement.lang=langCode()||"";document.documentElement.dir=langCode()==="ar"?"rtl":"ltr";
  if(l==="English"){DICT={};applyDict();renderAll();return}
  DICT={};const b=await bundled(langCode());if(b)Object.assign(DICT,b);
  const cached=ls.get("hp_dict_"+l);if(cached){try{const c=JSON.parse(cached);for(const k in c)if(!(k in DICT))DICT[k]=c[k]}catch(e){}}
  applyDict();renderAll();
  const all=[...new Set([...[...document.querySelectorAll("[data-t],[data-tp]")].map(e=>e.dataset.en),...seen])].filter(Boolean);
  const missing=all.filter(s=>!(s in DICT));
  if(!missing.length)return;
  if(!aiLang()){if(!b)$("mode").textContent=T("This language needs the AI translator, which isn't switched on.");return}
  if(!b)$("mode").textContent=T("Translating…")+" "+l;
  try{const ok=await translateMissing(l,missing);
    if(ok){ls.set("hp_dict_"+l,JSON.stringify(DICT));applyDict();renderAll();if(!b)$("mode").textContent=T("Language")+": "+l+" · "+T("translated by AI, some words may be imperfect")}
  }catch(e){if(!b)$("mode").textContent=T(e&&e.code==="rate_limited"?"Too many requests. Try again in a minute.":"Couldn't translate right now.")}
}

let MODEMSG="";function setMode(m){MODEMSG=m;const el=$("mode");if(el)el.textContent=T(m)}
/* ===== state ===== */
let db=null,mode="demo",sample=null,dict=null,tts=null,userCap=null,isOwner=false,PLATFORM="local",SERVER={};
const S={pools:[],pledges:[],farmers:[],storage:[],bookings:[],seconds:[],listings:[],members:[],payments:[],directSales:[],fees:{checkout:2},fx:{}};
const FEE_DEFAULT={buyer:3,card:1,farmer:2,cap:1500,small:2000,storage:8};
const F_=()=>{const o={...FEE_DEFAULT};for(const k in FEE_DEFAULT)if(S.fees&&S.fees[k]!=null&&isFinite(+S.fees[k]))o[k]=+S.fees[k];return o};
const fee=()=>F_().buyer;
function buyerRate(base,method,acc){const F=F_();let r=F.buyer;if(base>=1e6)r-=1;else if(base>=250000)r-=.5;const a=acc===undefined?member():acc;if(a&&(a.paidUntil||0)>Date.now()){if(a.plan==="business")r-=.5;if(a.plan==="exporter")r-=1}r=Math.max(1.5,r);if(method==="card")r+=F.card;return Math.round(r*100)/100}
function farmerFee(amount,kind){const F=F_();if(kind==="seconds"||amount<F.small)return 0;return Math.round(Math.min(amount*F.farmer/100,F.cap)*100)/100}
const farmerNet=(a,k)=>a-farmerFee(a,k);
const DEMO=(()=>{
 const F=[["f1","Thandi Mokoena","Tzaneen, Limpopo",-23.83,30.16,["gps","records","water","ipm"],["gap"]],["f2","Sipho Ndlovu","Jozini, KwaZulu-Natal",-27.43,32.06,["gps","seed","soil"],[]],["f3","Anna van Wyk","Citrusdal, Western Cape",-32.52,19.01,["gps","records","cool","water","ipm"],["gap","siza"]],["f4","Lerato Dlamini","Mbombela, Mpumalanga",-25.47,30.97,["gps","records","cool","soil","water"],["gap"]],["f5","Johannes Mahlangu","Levubu, Limpopo",-22.95,30.48,["records","water"],[]],["f6","Nomsa Khumalo","Kirkwood, Eastern Cape",-33.4,25.44,["gps","records","cool","water","seed","ipm"],["gap","org"]]].map(([id,name,region,lat,lng,practices,certs])=>{const f={id,name,region,lat,lng,practices,certs};f.score=score(f);f.hash="sample";return f});
 const P=[["p1","citrus",26,7.2,"Europe","Rotterdam fruit importer",40,60,"open"],["p2","avocado",18,24,"Middle East","Dubai retail group",55,40,"open"],["p3","macadamia",20,62,"China","Shenzhen nut processor",70,50,"open"],["p4","tomato",8,9.5,"Local shops in South Africa","Johannesburg supermarket chain",9,0,"open"],["p5","butternut",12,8,"Southern Africa (AfCFTA)","Gaborone wholesaler",14,0,"locked"]].map(([id,crop,tonnes,price,market,buyer,w,minScore,status])=>({id,crop,grade:"Class 1",tonnes,price,market,buyer,window:plus(w),deposit:30,minScore,status,created:Date.now(),events:[]}));
 const L=[["p1","f3",9000],["p1","f6",7000],["p1","f1",4000],["p2","f1",6000],["p2","f4",5000],["p2","f5",3000],["p3","f4",8000],["p3","f5",6000],["p3","f2",6000],["p4","f2",3000],["p5","f6",7000],["p5","f2",5000]].map(([poolId,farmerId,k],i)=>({id:"l"+i,poolId,farmerId,kg:k,created:Date.now()-i*1000}));
 return{farmers:F,pools:P,pledges:L,storage:[{id:"s1",name:"Tzaneen cold rooms",region:"Tzaneen, Limpopo",temp:"4–8 °C",pallets:40,rate:18},{id:"s2",name:"Solar cold hub, Jozini",region:"Jozini, KwaZulu-Natal",temp:"6–10 °C",pallets:25,rate:12},{id:"s3",name:"Citrusdal pack-house",region:"Citrusdal, Western Cape",temp:"2–8 °C",pallets:60,rate:20}],seconds:[{id:"x1",crop:"tomato",kg:1200,price:3,farmerId:"f2",use:"paste, sun-dried, relish",status:"open",created:Date.now()}],bookings:[],listings:[{id:"g1",crop:"mango",kg:6000,ready:plus(20),farmerId:"f5"},{id:"g2",crop:"potato",kg:15000,ready:plus(12),farmerId:"f4"},{id:"d1",mode:"direct",crop:"avocado",kg:3000,kgLeft:3000,price:21,minKg:200,ready:today(),delivery:"Buyer collects from my farm",place:{label:"Tzaneen, Limpopo",lat:-23.83,lng:30.16},farmerId:"f1",farmerName:"Thandi Mokoena",status:"open",created:Date.now()},{id:"d2",mode:"direct",crop:"butternut",kg:5000,kgLeft:5000,price:7.5,minKg:500,ready:plus(5),delivery:"I can deliver nearby",place:{label:"Jozini, KwaZulu-Natal",lat:-27.43,lng:32.06},farmerId:"f2",farmerName:"Sipho Ndlovu",status:"open",created:Date.now()},{id:"d3",mode:"direct",crop:"citrus",kg:8000,kgLeft:8000,price:6.8,minKg:1000,ready:plus(10),delivery:"I can deliver anywhere in South Africa",place:{label:"Kirkwood, Eastern Cape",lat:-33.4,lng:25.44},farmerId:"f6",farmerName:"Nomsa Khumalo",status:"open",created:Date.now()}],members:[],payments:[],directSales:[]};
})();
let me=ls.get("hp_me");if(!me){me="local-"+rid();ls.set("hp_me",me)}

async function put(col,id,obj){obj={...obj,id};if(db){await db.doc(col+"/"+id).set(obj);return}const a=S[col]=S[col]||[],i=a.findIndex(x=>x.id===id);if(i>=0)a[i]=obj;else a.push(obj);saveLocal();renderAll()}
async function patch(col,id,obj){if(db){await db.doc(col+"/"+id).update(obj);return}Object.assign(S[col].find(x=>x.id===id),obj);saveLocal();renderAll()}
const COLS_ALL=["pools","pledges","farmers","storage","bookings","seconds","listings","members","payments","directSales"];
function saveLocal(){if(PLATFORM!=="local")return;const o={};COLS_ALL.forEach(c=>o[c]=S[c]);o.fees=S.fees;ls.set("hp_local",JSON.stringify(o))}
const farmer=id=>S.farmers.find(f=>f.id===id);
const pledgesOf=pid=>S.pledges.filter(l=>l.poolId===pid);
function fill(p){const a=pledgesOf(p.id);const got=a.reduce((s,l)=>s+(+l.kg||0),0),need=p.tonnes*1000;
  const tr=a.reduce((s,l)=>{const f=farmer(l.farmerId);return s+((f&&f.hash&&(f.practices||[]).includes("gps"))?+l.kg:0)},0);
  return{ls:a,got,need,pct:Math.min(100,got/need*100),left:Math.max(0,need-got),trace:got?tr/got*100:0}}
const value=p=>p.tonnes*1000*p.price;
const cn=k=>CROPS[k]?T(CROPS[k].n):getCrop(k).n;

/* ===== accounts & plans ===== */
const PLANS={
 farmer:[{k:"farmer_free",n:"Farmer Free",p:0,f:["List your crops","Join 2 orders at a time","Spoil clock and cold-room booking","Translation and read aloud"]},
         {k:"farmer_pro",n:"Farmer Pro",p:79,hot:1,f:["Unlimited orders","Voice helper in your language","Photo crop checks","Sealed farm record on the map","First in line for new orders"]},
         {k:"coop",n:"Co-op",p:449,f:["Everything in Pro for up to 50 farmers","One dashboard for the group","Join orders as a group","Shared cold-room bookings"]}],
 buyer:[{k:"buyer_free",n:"Buyer Starter",p:0,f:["1 open order at a time","Escrow payments","See farmers ready to sell"]},
        {k:"business",n:"Buyer Business",p:1299,hot:1,f:["Unlimited orders","Proof-of-origin packs","Voice helper","Supply alerts by crop"]},
        {k:"exporter",n:"Exporter",p:3999,f:["Everything in Business","EU deforestation-ready trace packs","5 team logins","Priority support"]}],
 partner:[{k:"partner_free",n:"Partner Listing",p:0,f:["List cold rooms or processing","Take bookings"]},
          {k:"partner_plus",n:"Partner Plus",p:249,hot:1,f:["Featured at the top","Booking calendar","Sales reports"]}]
};
const allPlans=()=>[...PLANS.farmer,...PLANS.buyer,...PLANS.partner];
const groupOf=role=>/buy/i.test(role||"")?"buyer":/storage|processor|transport/i.test(role||"")?"partner":"farmer";
let ACC=null,loggedOut=ls.get("hp_out")==="1";
const member=()=>(ACC&&!loggedOut&&(PLATFORM!=="server"||SERVER.user))?ACC:null;
function access(){const a=member();if(!a)return"guest";const n=Date.now();if((a.paidUntil||0)>n&&!/_free$/.test(a.plan||""))return"paid";if((a.trialEnds||0)>n)return"trial";return"free"}
const isPro=()=>["paid","trial"].includes(access());
const trialDays=()=>{const a=member();return a?Math.max(0,Math.ceil(((a.trialEnds||0)-Date.now())/864e5)):0};
function need(level,why){
  if(!member()){openAuth("signup",why);return false}
  if(level==="pro"&&!isPro()){openUpgrade(why);return false}
  return true;
}
function renderAcct(){
  const a=member(),b=$("acct");
  b.textContent=a?(a.name||"My account").split(" ")[0]+" · "+T(access()==="trial"?"Trial":access()==="paid"?"Pro":"Free"):T("Sign up / Log in");
  const tb=$("trialBar");
  if(a&&access()==="trial"){tb.hidden=false;$("trialTxt").textContent=`${T("Free trial")}: ${trialDays()} ${T("days left of full access")}`}
  else if(a&&access()==="free"){tb.hidden=false;$("trialTxt").textContent=T("Your trial has ended. You're on the free plan.")}
  else tb.hidden=true;
}
$("acct").onclick=()=>member()?openAccount():openAuth(ACC?"login":"signup");
$("trialPlans").onclick=()=>{location.hash="#plans"};

/* ===== modal ===== */
let lastFocus=null;
function openModal(html){lastFocus=document.activeElement;$("mbox").innerHTML=html;$("modal").classList.add("on");setTimeout(()=>{const f=$("mbox").querySelector("input,button:not(.x)");if(f)f.focus()},30)}
function closeModal(){$("modal").classList.remove("on");$("mbox").innerHTML="";if(lastFocus&&lastFocus.focus)lastFocus.focus()}
$("modal").addEventListener("click",e=>{if(e.target===$("modal")||e.target.closest(".x"))closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if($("modal").classList.contains("on"))closeModal();else $("sheet").classList.remove("on")}});
const mhead=t=>`<div class="mhead"><h2 style="margin:0;font-size:28px">${esc(t)}</h2><button class="x" aria-label="Close">✕</button></div>`;

const CFG_=window.HP_CONFIG||{};const API_BASE=String(CFG_.apiBase||"").replace(/\/$/,"");
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const IOS_APP=NATIVE&&window.Capacitor.getPlatform&&Capacitor.getPlatform()==="ios";
let TOKEN=API_BASE?(ls.get("hp_token")||""):"";
const apiUrl=u=>API_BASE?API_BASE+"/"+u:u;
function apiHeaders(json){const h={"X-HP":"1"};if(json)h["Content-Type"]="application/json";if(TOKEN)h.Authorization="Bearer "+TOKEN;if(API_BASE)h["X-HP-Native"]="1";return h}
async function api(method,url,body){
  const r=await fetch(apiUrl(url),{method,credentials:API_BASE?"omit":"same-origin",headers:apiHeaders(!!body),body:body?JSON.stringify(body):undefined});
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok)throw{code:j.code||("http_"+r.status),message:j.message||"Request failed"};return j}
function otpFlow(msgEl,phone,btn){return new Promise(async resolve=>{
  try{const r=await api("POST","api/auth/start",{phone});
    const box=document.createElement("div");box.innerHTML=`<div class="okb" style="margin-top:10px">${esc(T("We sent a 6-digit code to"))} ${esc(phone)}.${r.devCode?` <b>${esc(T("Test code"))}: ${esc(r.devCode)}</b>`:""}</div><label for="otpIn">${esc(T("Enter the code"))}</label><input id="otpIn" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*"><button id="otpGo" style="width:100%;margin-top:10px">${esc(T("Confirm"))}</button>`;
    btn.after(box);btn.hidden=true;$("otpIn").focus();
    const go=async()=>{const code=$("otpIn").value.trim();if(!/^\d{6}$/.test(code)){msgEl.textContent=T("Enter the 6 numbers from the text message.");return}
      $("otpGo").disabled=true;try{const v=await api("POST","api/auth/verify",{phone,code});if(v.token){TOKEN=v.token;ls.set("hp_token",TOKEN)}CONSENTS=null;SERVER.user=v.user;me=v.user.id;isOwner=!!v.user.admin;msgEl.textContent="";box.remove();btn.hidden=false;db&&db.relink&&db.relink();resolve(true)}
      catch(e){$("otpGo").disabled=false;msgEl.textContent=e.code==="locked"?T("Too many tries. Wait 15 minutes and try again."):T("That code didn't work. Check it and try again.")}};
    $("otpGo").onclick=go;$("otpIn").addEventListener("input",()=>{if(/^\d{6}$/.test($("otpIn").value.trim()))go()});
  }catch(e){msgEl.textContent=e.code==="rate_limited"?T("Too many codes sent. Wait a few minutes."):T("Couldn't send the code. Check the number and try again.");resolve(false)}
})}
function openAuth(tab="signup",why){
  const ROLES=["Farmer","Buyer","Cold storage","Processor","Transporter"];
  const st={role:"Farmer",plan:"farmer_pro"};
  openModal(mhead(T(tab==="login"?"Log in":"Join HarvestPool"))+(why?`<div class="okb" style="margin-top:10px">${esc(why)}</div>`:"")+
   `<div class="tabs2"><button id="tSign" class="${tab==="signup"?"on":""}">${esc(T("Sign up"))}</button><button id="tLog" class="${tab==="login"?"on":""}">${esc(T("Log in"))}</button></div><div id="authBody"></div>`);
  const body=$("authBody");
  function signup(){
    body.innerHTML=`<p style="margin:0">${esc(T("7 days of full access, free. No card needed."))}</p>
    <label for="aName">${esc(T("Full name or farm name"))}</label><input id="aName" maxlength="80" autocomplete="name">
    <label for="aPhone">${esc(T("Mobile number"))}</label><input id="aPhone" type="tel" inputmode="tel" maxlength="20" placeholder="082 123 4567" autocomplete="tel">
    <label>${esc(T("I am a"))}</label><div class="quick" id="aRole">${ROLES.map(r=>`<button data-v="${r}" class="${r===st.role?"on":""}">${esc(T(r))}</button>`).join("")}<button data-v="__o">${esc(T("Other"))}</button></div>
    <div class="otherbox" id="aRoleO" hidden><input id="aRoleIn" maxlength="40" placeholder="${esc(T("Type what you do"))}"></div>
    ${locHTML("aLoc",T("Your address or town"))}
    <label>${esc(T("Plan after your free week"))}</label><div class="pm" id="aPlan"></div>
    <details class="notice"><summary>${esc(T("What we collect and why"))}</summary>${noticeHTML()}</details>
    <label class="ck"><input type="checkbox" id="aOk"> <span>${esc(T("I agree to the Terms of use, have read the privacy notice and agree that HarvestPool may use my details to run my account."))}</span> <a href="terms.html" target="_blank" rel="noopener">${esc(T("Terms of use"))}</a></label>
    <label class="ck"><input type="checkbox" id="aAge"> <span>${esc(T("I am 18 or older."))}</span></label>
    <label class="ck"><input type="checkbox" id="aMkt"> <span>${esc(T("Send me news and offers by SMS or WhatsApp (optional). I can stop this at any time."))}</span></label>
    <p class="note" style="margin:0 0 8px">${legalLinks()}</p>
    <div class="msg bad" id="aMsg" role="status"></div>
    <button id="aGo" style="width:100%;margin-top:6px">${esc(T("Start my 7-day free trial"))}</button>
    <p class="note">${esc(T(PLATFORM==="server"?"We text you a one-time code to confirm it's your phone. There is no password to forget or steal.":PLATFORM==="claude"?"Your identity is confirmed by your secure sign-in on this device, so there is no password to forget or steal.":"Demo mode: your account is saved on this device only."))}</p>`;
    const plans=()=>{const g=groupOf(st.role);if(!PLANS[g].some(p=>p.k===st.plan))st.plan=(PLANS[g].find(p=>p.hot)||PLANS[g][0]).k;
      $("aPlan").innerHTML=PLANS[g].map(p=>`<label><input type="radio" name="aplan" value="${p.k}" ${p.k===st.plan?"checked":""}><span>${esc(T(p.n))} · ${p.p?R(p.p)+"/"+esc(T("month")):esc(T("Free"))}</span></label>`).join("")};plans();
    $("aPlan").onchange=e=>st.plan=e.target.value;
    $("aRole").onclick=e=>{const b=e.target.closest("button");if(!b)return;$("aRole").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));
      if(b.dataset.v==="__o"){$("aRoleO").hidden=false;$("aRoleIn").focus();st.role="";}else{$("aRoleO").hidden=true;st.role=b.dataset.v}plans()};
    $("aRoleIn").oninput=e=>{st.role=clean(e.target.value,40);plans()};
    bindLoc("aLoc");
    $("aGo").onclick=async()=>{
      const name=clean($("aName").value),phone=$("aPhone").value.replace(/[\s()-]/g,""),loc=LOC.aLoc||{},m=$("aMsg");
      if(name.length<2){m.textContent=T("Please add your name.");return}
      if(!/^(\+27|0)[1-8]\d{8}$|^\+[1-9]\d{8,14}$/.test(phone)){m.textContent=T("Please check your mobile number, for example 082 123 4567.");return}
      if(!st.role){m.textContent=T("Tell us what you do.");return}
      if(!loc.label){m.textContent=T("Please add your address or town.");return}
      if(!$("aOk").checked){m.textContent=T("Please tick the privacy box to continue.");return}
      if(!$("aAge").checked){m.textContent=T("HarvestPool is only for people aged 18 and older.");return}
      $("aGo").disabled=true;
      if(PLATFORM==="server"&&!SERVER.user){const ok=await otpFlow(m,phone,$("aGo"));if(!ok){$("aGo").disabled=false;return}}
      const now=Date.now();
      const pub={name,role:st.role,plan:st.plan,region:loc.label,lat:r2(loc.lat),lng:r2(loc.lng),joined:now,trialEnds:now+7*864e5,paidUntil:0};
      try{
        if(db)await db.doc("data/users/"+me+"/profile").set({phone,address:loc.label,lat:loc.lat||0,lng:loc.lng||0,consentAt:now});
        await saveConsents({terms:{v:LEGAL.version||"1.0",at:now},age18:{v:true,at:now},marketing:{v:$("aMkt").checked,at:now}});
        if(!db)ls.set("hp_profile",JSON.stringify({phone,address:loc.label}));
        await put("members",me,pub);ACC={...pub,id:me};loggedOut=false;ls.set("hp_out","0");renderAll();
        body.innerHTML=`<div class="okb"><b>${esc(T("Welcome"))}, ${esc(name)}!</b><br>${esc(T("Your 7-day free trial has started. Everything is unlocked."))}</div><button class="x" style="width:100%;margin-top:14px">${esc(T("Let's go"))}</button>`;
      }catch(e){$("aGo").disabled=false;m.textContent=T("Couldn't create your account. Try again.")}
    };
  }
  function login(){
    if(PLATFORM==="server"&&!SERVER.user){
      body.innerHTML=`<label for="lPhone">${esc(T("Mobile number"))}</label><input id="lPhone" type="tel" inputmode="tel" maxlength="20" placeholder="082 123 4567" autocomplete="tel"><div class="msg bad" id="lMsg" role="status"></div><button id="lSend" style="width:100%;margin-top:10px">${esc(T("Text me a login code"))}</button>`;
      $("lSend").onclick=async()=>{const phone=$("lPhone").value.replace(/[\s()-]/g,"");if(!/^(\+27|0)[1-8]\d{8}$|^\+[1-9]\d{8,14}$/.test(phone)){$("lMsg").textContent=T("Please check your mobile number, for example 082 123 4567.");return}
        $("lSend").disabled=true;const ok=await otpFlow($("lMsg"),phone,$("lSend"));if(!ok){$("lSend").disabled=false;return}
        renderAll();if(member()){closeModal()}else{$("tSign").click();$("aPhone").value=phone}};
      return}
    body.innerHTML=ACC?`<div class="okb">${esc(T("We found your account"))}: <b>${esc(ACC.name)}</b> · ${esc(T((allPlans().find(p=>p.k===ACC.plan)||{}).n||""))}</div><button id="lGo" style="width:100%;margin-top:14px">${esc(T("Log in"))}</button><p class="note">${esc(T("You're signed in securely on this device. No password needed."))}</p>`
      :`<p>${esc(T("There's no HarvestPool account for this sign-in yet."))}</p><button id="lSign" style="width:100%">${esc(T("Create an account"))}</button>`;
    if($("lGo"))$("lGo").onclick=()=>{loggedOut=false;ls.set("hp_out","0");renderAll();closeModal()};
    if($("lSign"))$("lSign").onclick=()=>{$("tSign").click()};
  }
  $("tSign").onclick=()=>{$("tSign").classList.add("on");$("tLog").classList.remove("on");signup()};
  $("tLog").onclick=()=>{$("tLog").classList.add("on");$("tSign").classList.remove("on");login()};
  tab==="login"?login():signup();
}
function openAccount(){
  const a=member(),pl=allPlans().find(p=>p.k===a.plan)||{};
  openModal(mhead(a.name)+`<p>${esc(T(a.role))} · ${esc(a.region||"")}</p>
  <div class="okb"><b>${esc(T(pl.n||"Plan"))}</b> · ${esc(access()==="trial"?T("Free trial")+": "+trialDays()+" "+T("days left"):access()==="paid"?T("Paid until")+" "+new Date(a.paidUntil).toLocaleDateString("en-ZA"):T("Free plan"))}</div>
  <div class="row" style="margin-top:14px"><button id="acUp">${esc(T("Change plan"))}</button><button class="ghost" id="acOut">${esc(T("Log out"))}</button></div>
  <button class="ghost" id="acPriv" style="margin-top:14px;width:100%">${esc(T("My privacy and data"))}</button>
  <p style="margin-top:12px" class="note">${legalLinks()}</p>
  <button class="ghost" id="acDel" style="color:var(--rust);margin-top:6px">${esc(T("Delete my account"))}</button>`);
  $("acUp").onclick=()=>{closeModal();location.hash="#plans"};
  $("acPriv").onclick=()=>openPrivacy();
  $("acDel").onclick=()=>{$("mbox").innerHTML=mhead(T("Delete my account"))+`<p>${esc(T("This permanently deletes your profile, farm record, phone number and saved location, and removes your crops from the shop. Payment records are kept because the law requires it."))}</p><div class="msg bad" id="delMsg" role="status"></div><button id="delGo" style="width:100%;background:var(--rust);color:#fff">${esc(T("Yes, delete everything"))}</button><button class="ghost x" style="width:100%;margin-top:8px">${esc(T("Cancel"))}</button>`;
    $("delGo").onclick=async()=>{$("delGo").disabled=true;try{await deleteAccount();$("mbox").innerHTML=mhead(T("Account deleted"))+`<p>${esc(T("Your account and personal details have been deleted."))}</p><button class="x" style="width:100%">${esc(T("Close"))}</button>`}catch(e){$("delGo").disabled=false;$("delMsg").textContent=T("Couldn't delete right now. Try again.")}}};
  $("acOut").onclick=async()=>{if(PLATFORM==="server"){try{await api("POST","api/auth/logout",{})}catch(e){}SERVER.user=null;me="guest";ACC=null;isOwner=false;CONSENTS=null;TOKEN="";ls.set("hp_token","");db&&db.relink&&db.relink()}else{loggedOut=true;ls.set("hp_out","1")}closeModal();renderAll()};
}
async function deleteAccount(){
  if(PLATFORM==="server"){await api("POST","api/account/delete",{});TOKEN="";ls.set("hp_token","");SERVER.user=null;db&&db.relink&&db.relink()}
  else if(db){for(const p of ["members/"+me,"farmers/"+me,"data/users/"+me+"/profile","data/users/"+me+"/farm","data/users/"+me+"/consents"]){try{await db.doc(p).delete()}catch(e){}}
    for(const l of S.listings.filter(x=>x.farmerId===me&&x.status==="open")){try{await patch("listings",l.id,{status:"closed"})}catch(e){}}}
  else{["hp_consents","hp_profile","hp_requests"].forEach(k=>ls.set(k,""));S.members=S.members.filter(m=>m.id!==me);S.farmers=S.farmers.filter(f=>f.id!==me);S.listings.forEach(l=>{if(l.farmerId===me)l.status="closed"});saveLocal()}
  ACC=null;CONSENTS=null;me=PLATFORM==="server"?"guest":me;isOwner=false;FW.name="";renderAll();
}
/* ===== PRIVACY (POPIA / PAIA) ===== */
const LEGAL=window.HP_LEGAL||{};
function legalLinks(){return `<a href="privacy.html" target="_blank" rel="noopener" style="color:inherit">${esc(T("Privacy policy"))}</a> · <a href="paia.html" target="_blank" rel="noopener" style="color:inherit">${esc(T("PAIA manual"))}</a> · <a href="terms.html" target="_blank" rel="noopener" style="color:inherit">${esc(T("Terms of use"))}</a>`}
function noticeHTML(){return `<ul style="margin:8px 0;padding-left:20px;font-size:15px">${[
 "We collect your name, mobile number, role and town. Your farm pin, farming answers and photos are optional.",
 "We use them to run your account, match you with buyers or sellers, handle payments and keep records the law requires.",
 "Other users see your name, area (to about 1 km) and farm score. Never your phone number or exact pin.",
 "Service providers help us: SMS, payments, hosting and, only if you use them, AI features. Some are outside South Africa.",
 "Giving your name and number is needed to have an account. Everything else is your choice.",
 "You can see, download, correct or delete your information at any time under My privacy and data, and complain to the Information Regulator."].map(x=>`<li>${esc(T(x))}</li>`).join("")}</ul>`}
let CONSENTS=null;
async function loadConsents(){
  if(CONSENTS)return CONSENTS;
  try{
    if(PLATFORM==="server"&&SERVER.user){CONSENTS=(await api("GET","api/account/private")).consents||{}}
    else if(db&&db.doc){CONSENTS=await new Promise(res=>{let done=false;const t=setTimeout(()=>{if(!done)res({})},4000);try{db.doc("data/users/"+me+"/consents").onSnapshot(s=>{if(done)return;done=true;clearTimeout(t);res(s.exists?{...s.data()}:{})},()=>{done=true;res({})})}catch(e){res({})}})}
    else CONSENTS=JSON.parse(ls.get("hp_consents")||"{}");
  }catch(e){CONSENTS={}}
  return CONSENTS;
}
async function saveConsents(patch){
  const c={...(await loadConsents()),...patch};CONSENTS=c;
  if(db){await db.doc("data/users/"+me+"/consents").set(c)}else ls.set("hp_consents",JSON.stringify(c));
  return c;
}
async function aiConsent(){
  const c=await loadConsents();if(c.ai&&c.ai.v)return true;
  return new Promise(res=>{
    openModal(mhead(T("Before you use AI features"))+`<p>${esc(T("The voice helper and photo checks send what you say or the photo to our AI provider, Anthropic, in the United States, to work out an answer. HarvestPool doesn't keep these afterwards, and location data is removed from photos first."))}</p><p>${esc(T("You can switch this off at any time under My privacy and data."))}</p><button id="aiYes" style="width:100%">${esc(T("Allow AI features"))}</button><button class="ghost" id="aiNo" style="width:100%;margin-top:8px">${esc(T("No thanks"))}</button>`);
    $("aiYes").onclick=async()=>{await saveConsents({ai:{v:true,at:Date.now()}});closeModal();res(true)};
    $("aiNo").onclick=()=>{closeModal();res(false)};
  });
}
async function cleanImage(file){
  /* Re-draws the photo so hidden metadata (GPS location, phone model, time) is removed before it leaves the device. */
  try{const bmp=await createImageBitmap(file);const k=Math.min(1,1600/Math.max(bmp.width,bmp.height));const c=document.createElement("canvas");c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
    return await new Promise(r=>c.toBlob(b=>r(b||file),"image/jpeg",.85))}catch(e){return file}
}
async function myData(){
  if(PLATFORM==="server")return await api("GET","api/account/export");
  const mine=x=>x.farmerId===me||x.buyerId===me||x.payer===me;
  let priv={};if(db){for(const d of ["profile","farm","consents"]){try{priv[d]=await new Promise(res=>{db.doc("data/users/"+me+"/"+d).onSnapshot(s=>res(s.exists?s.data():null),()=>res(null))})}catch(e){}}}
  else priv={profile:JSON.parse(ls.get("hp_profile")||"null"),consents:JSON.parse(ls.get("hp_consents")||"null")};
  return{exportedAt:new Date().toISOString(),account:S.members.find(m=>m.id===me)||null,farmRecord:farmer(me)||null,private:priv,
    pledges:S.pledges.filter(mine),listings:S.listings.filter(mine),shopPurchasesAndSales:S.directSales.filter(mine),payments:S.payments.filter(mine),bookings:S.bookings.filter(mine),processorSales:S.seconds.filter(mine)};
}
async function sendRequest(type,text){
  const r={type,text:clean(text,1000),uid:me,name:(member()||{}).name||"",created:Date.now(),due:Date.now()+30*864e5,status:"open"};
  if(PLATFORM==="server")await api("POST","api/requests",{type,text:r.text});
  else if(db)await db.doc("dataRequests/"+uid("r")).set(r);
  else{const a=JSON.parse(ls.get("hp_requests")||"[]");a.push(r);ls.set("hp_requests",JSON.stringify(a))}
}
const REQ_TYPES=[["access","Give me a copy of my information"],["correct","Correct my information"],["delete","Delete my information"],["object","Stop using my information for a purpose"],["score","Review my farm score"],["complaint","Make a privacy complaint"]];
async function openPrivacy(){
  const a=member();if(!a){openAuth("login");return}
  const c=await loadConsents(),f=farmer(me);
  openModal(mhead(T("My privacy and data"))+`
  <p class="note">${esc(T("Under POPIA you can see, correct and delete your information, and choose how it's used."))}</p>
  <h3 style="margin-top:14px">${esc(T("Your details"))}</h3>
  <label for="pvName">${esc(T("Full name or farm name"))}</label><input id="pvName" maxlength="80" value="${esc(a.name||"")}">
  <label for="pvRole">${esc(T("What you do"))}</label><input id="pvRole" maxlength="40" value="${esc(a.role||"")}">
  <label for="pvReg">${esc(T("Town and province"))}</label><input id="pvReg" maxlength="120" value="${esc(a.region||"")}">
  <button id="pvSave" style="margin-top:10px">${esc(T("Save changes"))}</button> <span class="msg" id="pvMsg" role="status"></span>
  ${f?`<p class="note" style="margin-top:8px">${esc(T("To change your farm pin or farming answers, use Change my details on the Group orders page."))}</p>`:""}
  <h3 style="margin-top:18px">${esc(T("Your choices"))}</h3>
  <label class="ck"><input type="checkbox" id="pvMkt" ${c.marketing&&c.marketing.v?"checked":""}> <span>${esc(T("Send me news and offers by SMS or WhatsApp"))}</span></label>
  <label class="ck"><input type="checkbox" id="pvAi" ${c.ai&&c.ai.v?"checked":""}> <span>${esc(T("Allow AI features (voice helper and photo checks)"))}</span></label>
  ${f?`<h3 style="margin-top:18px">${esc(T("How your farm score works"))}</h3><p>${esc(T("Your score comes only from the yes or no answers you gave about how you farm. Each yes adds points, up to 100. Some buyers choose a minimum score. If you think your score is wrong, change your answers or ask a person to review it below."))}</p>`:""}
  <h3 style="margin-top:18px">${esc(T("Your information"))}</h3>
  <div class="row"><button class="ghost" id="pvDl">${esc(T("Download my information"))}</button><button class="ghost" id="pvCopy">${esc(T("Copy my information"))}</button></div>
  <p class="msg" id="pvDlMsg" role="status"></p>
  <h3 style="margin-top:18px">${esc(T("Make a request"))}</h3>
  <label for="pvType">${esc(T("What would you like?"))}</label><select id="pvType">${REQ_TYPES.map(([k,l])=>`<option value="${k}">${esc(T(l))}</option>`).join("")}</select>
  <label for="pvText">${esc(T("Details (optional)"))}</label><textarea id="pvText" rows="3" maxlength="1000"></textarea>
  <button id="pvReq" style="margin-top:10px">${esc(T("Send request"))}</button>
  <p class="msg" id="pvReqMsg" role="status"></p>
  <p class="note">${esc(T("Our Information Officer must answer within 30 days. Requests about your own information are free."))} ${LEGAL.ioEmail?esc(T("Email"))+": "+esc(LEGAL.ioEmail):""}</p>
  <p class="note">${esc(T("Not happy with our answer? Contact the Information Regulator: 010 023 5200, enquiries@inforegulator.org.za."))}</p>
  <p class="note">${legalLinks()}</p>
  <button class="ghost" id="pvDel" style="color:var(--rust);margin-top:8px">${esc(T("Delete my account"))}</button>`);
  $("pvSave").onclick=async()=>{const n=clean($("pvName").value),ro=clean($("pvRole").value,40),rg=clean($("pvReg").value,120);if(n.length<2){$("pvMsg").textContent=T("Please add your name.");return}
    try{await patch("members",me,{name:n,role:ro,region:rg});ACC={...ACC,name:n,role:ro,region:rg};$("pvMsg").className="msg";$("pvMsg").textContent=T("Saved.");renderAcct()}catch(e){$("pvMsg").className="msg bad";$("pvMsg").textContent=T("Couldn't save. Try again.")}};
  $("pvMkt").onchange=e=>saveConsents({marketing:{v:e.target.checked,at:Date.now()}});
  $("pvAi").onchange=e=>saveConsents({ai:{v:e.target.checked,at:Date.now()}});
  const getJSON=async()=>JSON.stringify(await myData(),null,2);
  $("pvDl").onclick=async()=>{const m=$("pvDlMsg");try{const txt=await getJSON();const blob=new Blob([txt],{type:"application/json"});
      if(PLATFORM==="claude"){const dl=await window.claude.use("downloads").catch(()=>null);if(dl){await dl.save({filename:"harvestpool-my-information.json",data:blob});m.textContent=T("Downloaded.");return}m.textContent=T("Downloading isn't available here. Use Copy instead.");return}
      const a2=document.createElement("a");a2.href=URL.createObjectURL(blob);a2.download="harvestpool-my-information.json";document.body.appendChild(a2);a2.click();a2.remove();m.textContent=T("Downloaded.")}catch(e){m.textContent=T("Couldn't get your information. Try again.")}};
  $("pvCopy").onclick=async()=>{const m=$("pvDlMsg");try{await navigator.clipboard.writeText(await getJSON());m.textContent=T("Copied.")}catch(e){m.textContent=T("Copy was blocked.")}};
  $("pvReq").onclick=async()=>{const b=$("pvReq");b.disabled=true;try{await sendRequest($("pvType").value,$("pvText").value);$("pvReqMsg").className="msg";$("pvReqMsg").textContent=T("Request sent. We'll reply within 30 days.");$("pvText").value=""}catch(e){$("pvReqMsg").className="msg bad";$("pvReqMsg").textContent=T("Couldn't send. Try again.")}b.disabled=false};
  $("pvDel").onclick=()=>{openAccount();setTimeout(()=>$("acDel")&&$("acDel").click(),0)};
}

function openUpgrade(why){
  const g=groupOf((member()||{}).role),pro=PLANS[g].find(p=>p.hot);
  openModal(mhead(T("Unlock this with")+" "+T(pro.n))+`<div class="okb" style="margin-top:10px">${esc(why||"")}</div><ul>${pro.f.map(x=>`<li>${esc(T(x))}</li>`).join("")}</ul><button id="upGo" style="width:100%">${esc(T("Upgrade for"))} ${R(pro.p)}/${esc(T("month"))}</button><button class="ghost x" style="width:100%;margin-top:8px">${esc(T("Not now"))}</button>`);
  if(IOS_APP){$("upGo").remove();}else $("upGo").onclick=()=>buyPlan(pro.k);
}
function buyPlan(k){
  if(IOS_APP)return;
  const p=allPlans().find(x=>x.k===k);if(!p)return;
  if(!member()){openAuth("signup",T("Create your account first. You get 7 days free."));return}
  if(!p.p){patch("members",me,{plan:k,paidUntil:0}).then(()=>{ACC={...ACC,plan:k,paidUntil:0};renderAll();closeModal()});return}
  checkout({title:T(p.n)+" · 1 "+T("month"),goods:p.p,kind:"plan",meta:{plan:k},lines:[[T(p.n)+", "+T("monthly"),p.p]],onPaid:async()=>{const until=Math.max(Date.now(),member().paidUntil||0)+30*864e5;await patch("members",me,{plan:k,paidUntil:until});ACC={...ACC,plan:k,paidUntil:until};renderAll()}});
}

/* ===== checkout ===== */
/* indicative rand per 1 unit of each currency, Dec 2026; the payment provider confirms the live rate */
const FX={ZAR:[1,"South African rand"],USD:[16.3,"US dollar"],EUR:[18.6,"Euro"],GBP:[22.2,"British pound"],AED:[4.44,"UAE dirham"],SAR:[4.35,"Saudi riyal"],CNY:[2.29,"Chinese yuan"],JPY:[0.108,"Japanese yen"],INR:[0.185,"Indian rupee"],BWP:[1.21,"Botswana pula"],NAD:[1,"Namibian dollar"],LSL:[1,"Lesotho loti"],SZL:[1,"Eswatini lilangeni"],MZN:[0.255,"Mozambican metical"],KES:[0.126,"Kenyan shilling"],NGN:[0.0109,"Nigerian naira"]};
const MKTCUR={"Europe":"EUR","United Kingdom":"GBP","Middle East":"AED","China":"CNY","Japan":"JPY","India":"INR"};
const fxRate=c=>{const o=S.fx&&S.fx[c];return +(o||(FX[c]||[1])[0])};
function fmtC(zar,c){const v=zar/fxRate(c);if(c==="ZAR")return R2(v);try{return new Intl.NumberFormat("en-ZA",{style:"currency",currency:c,currencyDisplay:"narrowSymbol"}).format(v)}catch(e){return c+" "+v.toFixed(2)}}
function checkout({title,goods,feeBase=0,kind,meta={},lines,onPaid,note,market}){
  if(!need("member",T("Sign up or log in to pay safely.")))return;
  let f=0,total=goods,rate=0;
  let cur=ls.get("hp_cur")||MKTCUR[market]||"ZAR";if(!FX[cur])cur="ZAR";
  openModal(mhead(T("Checkout"))+`<p style="margin:6px 0 0;font-weight:700">${esc(title)}</p>
  <label for="curSel">${esc(T("Pay in"))}</label><select id="curSel">${Object.entries(FX).map(([c,[,n]])=>`<option value="${c}" ${c===cur?"selected":""}>${c} · ${esc(T(n))}</option>`).join("")}</select>
  <div class="lines" id="coLines"></div>
  <p class="note" id="fxNote"></p>
  ${note?`<p class="note">${esc(note)}</p>`:""}
  <b>${esc(T("Pay with"))}</b><div class="pm" id="pm">${[["eft","Instant EFT from your bank app"],["card","Debit or credit card"],["qr","Scan a QR code with your banking app"],["bank","Bank transfer into the escrow account"],["swift","International bank transfer (SWIFT)"]].map(([v,l],i)=>`<label><input type="radio" name="pm" value="${v}" ${i?"":"checked"}><span>${esc(T(l))}</span></label>`).join("")}</div>
  <p class="note">${esc(T("Check the order above. You can close this and change it before you pay."))} <a href="terms.html#cancel" target="_blank" rel="noopener">${esc(T("Cancellations and refunds"))}</a> · <a href="terms.html" target="_blank" rel="noopener">${esc(T("Terms of use"))}</a></p>
  <button id="payGo" style="width:100%"></button>
  <div class="testm">${esc(T("Test mode: no real money moves. At launch, payment details are entered only on a licensed payment provider's secure page, never on HarvestPool."))}</div>
  <div class="msg bad" id="payMsg" role="status"></div>`);
  const method=()=>(document.querySelector("#pm input:checked")||{}).value||"eft";
  const draw=()=>{rate=feeBase>0?buyerRate(feeBase,method()):0;f=Math.round(feeBase*rate)/100;total=goods+f;
    $("coLines").innerHTML=lines.map(([l,a])=>`<div class="ln"><span>${esc(l)}</span><span>${fmtC(a,cur)}</span></div>`).join("")+
      (f>0?`<div class="ln fee"><span>${esc(T("HarvestPool service fee"))} (${rate}%${method()==="card"?" · "+esc(T("includes card cost")):""})</span><span>${fmtC(f,cur)}</span></div>`:"")+
      `<div class="ln tot"><span>${esc(T("Total"))}</span><span>${fmtC(total,cur)}</span></div>`;
    $("fxNote").textContent=cur==="ZAR"?T("Prices are in rand. Choose another currency above if you pay from abroad."):`≈ ${R2(total)} · 1 ${cur} = ${R2(fxRate(cur))} (${T("indicative rate. Your payment provider confirms the live rate when you pay. Farmers are always paid in rand.")})`;
    $("payGo").textContent=T("Pay")+" "+fmtC(total,cur);
    if(cur!=="ZAR"&&$("pm").querySelector('input[value="swift"]')&&["eft","qr"].includes((document.querySelector("#pm input:checked")||{}).value))document.querySelector('#pm input[value="card"]').checked=true;
  };draw();
  $("curSel").onchange=e=>{cur=e.target.value;ls.set("hp_cur",cur);draw()};
  $("pm").addEventListener("change",draw);
  $("payGo").onclick=async()=>{
    const b=$("payGo");b.disabled=true;b.textContent=T("Processing…");
    const ref="HP-"+rid().slice(0,8).toUpperCase(),method=(document.querySelector("#pm input:checked")||{}).value||"eft",created=Date.now(),rate=fxRate(cur);
    draw();const rec={ref,kind,goods:r2(goods),feeBase:r2(feeBase),rate,fee:r2(f),total:r2(total),currency:cur,rate,totalInCurrency:Math.round(total/rate*100)/100,method,payer:me,meta,created};
    rec.seal=await sha(JSON.stringify(rec));
    try{await put("payments",ref,rec);await onPaid(rec);
      $("mbox").innerHTML=mhead(T("Payment received"))+`<div class="okb" style="margin-top:12px"><b>${fmtC(total,cur)}</b>${cur!=="ZAR"?` (≈ ${R2(total)})`:""} · ${esc(T("Reference"))} ${esc(ref)}</div><p class="note">${esc(T("Receipt seal"))}: <span class="hash">${esc(rec.seal.slice(0,32))}…</span></p><button class="x" style="width:100%">${esc(T("Done"))}</button>`;
      if(tts)say(T("Payment received")+". "+fmtC(total,cur));
    }catch(e){b.disabled=false;b.textContent=T("Try again");$("payMsg").textContent=T("Payment didn't go through. Nothing was charged.")}
  };
}

/* ===== location search + map ===== */
const LOC={};
const W=292,H=260,inSA=(lat,lng)=>lng>16&&lng<33.2&&lat<-21.8&&lat>-35.2;
const proj=(lng,lat)=>[(lng-16.3)*17.5,(-22-lat)*20];
const unproj=(x,y)=>[x/17.5+16.3,-22-y/20];
const poly=pts=>pts.map(([a,b])=>proj(a,b).map(v=>v.toFixed(1)).join(",")).join(" ");
const MAPBASE=`<rect width="${W}" height="${H}" fill="none"/><polygon points="${poly(SA)}" stroke="#2c6b3d" stroke-width="1.5" style="fill:var(--mapland)"/><polygon points="${poly(LS)}" fill="#e9e2c8" stroke="#2c6b3d" stroke-width="1"/>`+[["Johannesburg",-26.2,28.05],["Cape Town",-33.92,18.42],["Durban",-29.86,31.03],["Polokwane",-23.9,29.45],["Bloemfontein",-29.12,26.21],["Gqeberha",-33.96,25.6],["Upington",-28.45,21.25]].map(([n,la,lo])=>{const[x,y]=proj(lo,la);return`<circle cx="${x}" cy="${y}" r="2.2" fill="currentColor"/><text x="${x+4}" y="${y+3}" font-size="9" font-family="Inter,sans-serif" fill="currentColor">${n}</text>`}).join("");
function locHTML(id,label,val){return`<label for="${id}">${esc(label)}</label><div class="loc"><div class="locrow"><input id="${id}" autocomplete="off" maxlength="120" value="${esc(val&&val.label||"")}" placeholder="${esc(T("Start typing a town or address"))}" role="combobox" aria-expanded="false" aria-controls="${id}_s"><button type="button" class="ghost" id="${id}_g" aria-label="${esc(T("Use my location"))}" title="${esc(T("Use my location"))}"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.2 7-12.5A7 7 0 0 0 5 9.5C5 14.8 12 22 12 22z" fill="currentColor"/><circle cx="12" cy="9.5" r="2.6" fill="var(--bg)"/></svg></button></div>
<ul class="sug" id="${id}_s" role="listbox"></ul>
<svg class="map" id="${id}_m" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T("Map of South Africa. Tap to place your pin."))}"></svg>
<div class="note" id="${id}_c">${esc(T("Tap the map to place your pin exactly."))}</div><div class="lochelp" id="${id}_h" hidden></div></div>`}
function drawMap(id){const m=$(id+"_m");if(!m)return;const v=LOC[id];let pin="";
  if(v&&v.lat&&inSA(v.lat,v.lng)){const[x,y]=proj(v.lng,v.lat);pin=`<g transform="translate(${x},${y})"><circle r="14" fill="#f2b705" opacity=".35"/><path d="M0 0c-5-6-8-9-8-13a8 8 0 0 1 16 0c0 4-3 7-8 13z" fill="#d6452b" stroke="#fff" stroke-width="1.5"/><circle cy="-13" r="3" fill="#fff"/></g>`}
  m.innerHTML=MAPBASE+pin;m.style.display=v&&v.lat&&!inSA(v.lat,v.lng)?"none":"";}
function nearest(lat,lng){let b=null,bd=1e9;for(const p of PLACES){const d=(p.lat-lat)**2+((p.lng-lng)*.87)**2;if(d<bd){bd=d;b=p}}return b}
function setLoc(id,v,quiet){LOC[id]=v;const i=$(id);if(i&&!quiet)i.value=v.label||"";drawMap(id);
  const c=$(id+"_c");if(c)c.textContent=v.lat?`${T("Pinned at")} ${(+v.lat).toFixed(4)}, ${(+v.lng).toFixed(4)}${inSA(v.lat,v.lng)?"":" · "+T("outside South Africa")}`:T("Address saved as typed. Tap the map to add a pin.");
  if(LOCCB[id])LOCCB[id](v)}
const LOCCB={};
function bindLoc(id,cb,init){
  if(cb)LOCCB[id]=cb;if(init&&init.label)LOC[id]=init;drawMap(id);
  const inp=$(id),sug=$(id+"_s");if(!inp)return;
  const show=q=>{q=q.trim().toLowerCase();if(q.length<2){sug.innerHTML="";inp.setAttribute("aria-expanded","false");return}
    const hits=PLACES.filter(p=>(p.name+" "+p.area).toLowerCase().includes(q)).sort((a,b)=>a.name.toLowerCase().indexOf(q)-b.name.toLowerCase().indexOf(q)).slice(0,6);
    sug.innerHTML=hits.map((p,i)=>`<li><button type="button" data-i="${PLACES.indexOf(p)}">${esc(p.name)}, ${esc(p.area)}</button></li>`).join("")+`<li><button type="button" data-free="1">${esc(T("Use"))} “${esc(inp.value.trim())}” ${esc(T("as typed"))}</button></li>`;
    inp.setAttribute("aria-expanded","true")};
  inp.addEventListener("input",()=>{LOC[id]={label:clean(inp.value,120),lat:LOC[id]&&LOC[id].manual?LOC[id].lat:0,lng:LOC[id]&&LOC[id].manual?LOC[id].lng:0};show(inp.value)});
  inp.addEventListener("keydown",e=>{if(e.key==="ArrowDown"){const f=sug.querySelector("button");if(f){e.preventDefault();f.focus()}}});
  sug.addEventListener("keydown",e=>{const bs=[...sug.querySelectorAll("button")],i=bs.indexOf(document.activeElement);if(e.key==="ArrowDown"&&bs[i+1]){e.preventDefault();bs[i+1].focus()}if(e.key==="ArrowUp"){e.preventDefault();(bs[i-1]||inp).focus()}});
  sug.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
    if(b.dataset.free){setLoc(id,{label:clean(inp.value,120),lat:LOC[id]&&LOC[id].lat||0,lng:LOC[id]&&LOC[id].lng||0})}
    else{const p=PLACES[+b.dataset.i];setLoc(id,{label:p.name+", "+p.area,lat:p.lat,lng:p.lng})}
    sug.innerHTML="";inp.setAttribute("aria-expanded","false")});
  $(id+"_m").addEventListener("click",e=>{const m=$(id+"_m"),pt=m.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const ctm=m.getScreenCTM();if(!ctm)return;const p=pt.matrixTransform(ctm.inverse());const[lng,lat]=unproj(p.x,p.y);
    const n=nearest(lat,lng),label=(inp.value.trim()&&!PLACES.some(q=>inp.value.startsWith(q.name)))?clean(inp.value,120):T("Near")+" "+n.name+", "+n.area;
    setLoc(id,{label,lat:+lat.toFixed(5),lng:+lng.toFixed(5),manual:1})});
  $(id+"_g").addEventListener("click",()=>useGPS(id));
}
async function useGPS(id){
  const h=$(id+"_h");h.hidden=false;h.textContent=T("Finding your location…");
  let state="";try{state=(await navigator.permissions.query({name:"geolocation"})).state}catch(e){}
  if(!navigator.geolocation){gpsHelp(id,"none");return}
  navigator.geolocation.getCurrentPosition(pos=>{const{latitude:lat,longitude:lng,accuracy}=pos.coords;const n=nearest(lat,lng);
      setLoc(id,{label:T("Near")+" "+n.name+", "+n.area,lat:+lat.toFixed(5),lng:+lng.toFixed(5),manual:1});h.innerHTML=`${esc(T("Found you within about"))} ${Math.round(accuracy)} m.`;},
    err=>gpsHelp(id,err.code===1?"denied":"fail",state),{enableHighAccuracy:true,timeout:10000,maximumAge:60000});
}
function gpsHelp(id,why){
  const h=$(id+"_h");h.hidden=false;
  h.innerHTML=`<b>${esc(T(why==="denied"?"Location is blocked":"We couldn't get your location"))}</b><p style="margin:4px 0">${esc(T("Type your town above or tap the map instead. To let HarvestPool find you automatically next time, allow location for your browser:"))}</p>
  <div class="tabs2" style="margin:8px 0"><button type="button" class="on" data-d="a">Android</button><button type="button" data-d="i">iPhone</button><button type="button" data-d="c">${esc(T("Computer"))}</button></div><div class="dv"></div>
  ${PLATFORM==="server"?"":`<p class="note">${esc(T("This preview runs inside a protected frame that blocks location. In the HarvestPool app, your phone will ask once and you can choose to always allow."))}</p>`}`;
  const STEPS={a:["Open Settings, then Location, and turn Use location on.","Go to Settings, Apps, Chrome (or your browser), Permissions, Location.","Choose Allow only while using the app. In the HarvestPool app you can choose Allow all the time.","In Chrome, tap ⋮, Settings, Site settings, Location, and allow this site."],i:["Open Settings, Privacy & Security, Location Services, and turn it on.","Scroll to Safari Websites (or your browser) and choose While Using the App.","Turn on Precise Location for accurate farm pins.","In the HarvestPool app, choose Always to allow it all the time."],c:["Click the lock or settings icon next to the web address.","Set Location to Allow.","Reload the page and press the pin button again."]};
  const show=d=>{h.querySelector(".dv").innerHTML=`<ol>${STEPS[d].map(s=>`<li>${esc(T(s))}</li>`).join("")}</ol>`;h.querySelectorAll("[data-d]").forEach(b=>b.classList.toggle("on",b.dataset.d===d))};show("a");
  h.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>show(b.dataset.d));
}

/* ===== crop picker with Other ===== */
function cropGrid(id,sel,size=56){return`<div class="crops" id="${id}">${Object.keys(CROPS).map(k=>`<button type="button" class="crop ${sel===k?"on":""}" data-k="${k}">${icon(k,size)}${esc(cn(k))}</button>`).join("")}${sel&&!CROPS[sel]?`<button type="button" class="crop on" data-k="${esc(sel)}">${icon("custom",size)}${esc(cn(sel))}</button>`:""}<button type="button" class="crop oth" data-k="__o">${icon("other",size)}${esc(T("Other"))}</button></div><div class="otherbox" id="${id}_o" hidden><input id="${id}_i" maxlength="40" enterkeyhint="next" placeholder="${esc(T("Type your crop, e.g. litchis"))}"></div><p class="note" id="${id}_n" hidden>${esc(T("Press Enter or tap outside the box to continue."))}</p>`}
function bindCropGrid(id,pick){const g=$(id);if(!g)return;
  g.onclick=e=>{const b=e.target.closest(".crop");if(!b)return;if(b.dataset.k==="__o"){$(id+"_o").hidden=false;$(id+"_i").focus();return}pick(b.dataset.k)};
  const go=()=>{const v=clean($(id+"_i").value,40);if(v)pick("x:"+v.charAt(0).toUpperCase()+v.slice(1))};
  const inp=$(id+"_i");let done=false;const g2=()=>{if(done)return;const v=clean(inp.value,40);if(v.length<2)return;done=true;go()};
  inp.addEventListener("input",()=>{const n=$(id+"_n");if(n)n.hidden=inp.value.trim().length<2});
  inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();g2()}});inp.addEventListener("change",g2)}
function marketSel(id,val){const known=MARKETS.includes(val);return`<select id="${id}">${MARKETS.map(m=>`<option value="${esc(m)}" ${m===val?"selected":""}>${esc(T(m))}</option>`).join("")}<option value="__o" ${!known&&val?"selected":""}>${esc(T("Other"))}…</option></select><div class="otherbox" id="${id}_o" ${!known&&val?"":"hidden"}><input id="${id}_i" maxlength="60" value="${!known&&val?esc(val):""}" placeholder="${esc(T("Type the country or market"))}"></div>`}
function bindMarket(id,cb){$(id).onchange=e=>{const o=e.target.value==="__o";$(id+"_o").hidden=!o;if(o)$(id+"_i").focus();else cb(e.target.value)};$(id+"_i").oninput=e=>cb(clean(e.target.value,60))}

/* ===== speech ===== */
function browserTTS(){if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance==="undefined")return null;return{speak(text){return new Promise((res,rej)=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text));u.lang=speechLang();const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith(langCode()||"en"));if(v)u.voice=v;u.onend=()=>res();u.onerror=()=>rej({code:"error"});speechSynthesis.speak(u)}catch(e){rej(e)}})},stop(){try{speechSynthesis.cancel()}catch(e){}},onState(){}}}
function browserDict(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;let rec=null;const cb={p(){},f(){},s(){}};
  return{start(){return new Promise((res,rej)=>{try{rec=new SR();rec.lang=speechLang();rec.interimResults=true;rec.continuous=false;
    rec.onresult=e=>{let fin="",part="";for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)fin+=t;else part+=t}if(part)cb.p({text:part});if(fin)cb.f({text:fin})};
    rec.onerror=e=>{cb.s({state:"idle",reason:e.error});if(e.error==="not-allowed"||e.error==="service-not-allowed")rej({code:"not_granted"})};
    rec.onend=()=>cb.s({state:"idle",reason:"stopped"});rec.onstart=()=>{cb.s({state:"listening"});res()};rec.start()}catch(e){rej(e)}})},
   stop(){try{rec&&rec.stop()}catch(e){}return Promise.resolve()},onPartial(f){cb.p=f},onFinal(f){cb.f=f},onState(f){cb.s=f}}}
function bindDict(d){dict=d;if(!d)return;$("cMic").hidden=false;let base="";
  d.onState(({state})=>{listening=state==="listening";$("cMic").classList.toggle("on",listening);if(listening)base=$("cIn").value?$("cIn").value+" ":"";else if($("cIn").value.trim())send()});
  d.onPartial(({text})=>{$("cIn").value=base+text});d.onFinal(({text})=>{base=base+text+" ";$("cIn").value=base})}
function say(text){if(!tts)return;tts.speak(String(text).replace(/\s+/g," ").slice(0,1900)).catch(()=>{})}
function hearBtn(id){return tts?`<button class="hear" data-hear="${id}">${esc(T("Hear"))}</button>`:""}
document.addEventListener("click",e=>{const b=e.target.closest("[data-hear]");if(!b)return;const el=document.getElementById(b.dataset.hear);if(el)say(el.innerText)});

/* ===== board ===== */
function renderBoard(){
  const ps=[...S.pools].filter(p=>p.status!=="paid").sort((a,b)=>(a.status==="open"?0:1)-(b.status==="open"?0:1)||String(a.window).localeCompare(String(b.window)));
  if(!ps.length){$("board").innerHTML=`<div class="pc"><h3>${esc(T("No orders yet"))}</h3></div>`;return}
  $("board").innerHTML=ps.map(p=>{const f=fill(p);
    const segs=f.ls.map(l=>`<i style="width:${(l.kg/f.need*100).toFixed(2)}%;background:${COLS[Math.max(0,S.farmers.findIndex(x=>x.id===l.farmerId))%COLS.length]}"></i>`).join("");
    return`<article class="pc" id="pc_${esc(p.id)}"><span class="st ${p.status==="open"?"":"locked"}">${esc(T(p.status==="open"?"Farms joining":p.status==="locked"?"Full · money locked in":"Delivered"))}</span>
    <div class="hd">${icon(CROPS[p.crop]?p.crop:"custom",52)}<div><h3>${esc(cn(p.crop))}</h3><div class="meta">${esc(p.buyer)} · ${esc(T(p.market))}</div></div></div>
    <div class="price">${esc(R2(p.price))}<small style="font-size:15px"> / kg</small></div>
    <div class="bar" role="img" aria-label="${f.pct.toFixed(0)}%">${segs}</div>
    <div class="meta"><b>${f.pct.toFixed(0)}%</b> ${esc(T("full"))} · ${esc(f.ls.length)} ${esc(T(f.ls.length===1?"farm":"farms"))} · ${f.left?esc(kg(f.left))+" "+esc(T("still needed")):esc(T("full"))}</div>
    <div class="meta">${esc(T("Deliver by"))} ${esc(nice(p.window))}${p.deliverTo?" · "+esc(p.deliverTo):""}</div>
    ${tts?`<button class="hearpool" data-id="${esc(p.id)}">${esc(T("Hear this order"))}</button>`:""}</article>`}).join("");
}
$("bPrev").onclick=()=>$("board").scrollBy({left:-300,behavior:"smooth"});
$("bNext").onclick=()=>$("board").scrollBy({left:300,behavior:"smooth"});
$("board").addEventListener("keydown",e=>{if(e.key==="ArrowRight")$("bNext").click();if(e.key==="ArrowLeft")$("bPrev").click()});
$("board").addEventListener("click",e=>{const b=e.target.closest(".hearpool");if(!b)return;const el=document.getElementById("pc_"+b.dataset.id);if(el)say(el.innerText.replace(T("Hear this order"),""))});

/* ===== WHY ===== */
const PROBS=[
 ["Too small to sell big","Alone","A buyer wants a full truck or container. One small farm grows only part of that, so small farmers stay shut out of formal markets and sell to whoever comes to the gate.","Many farms fill one order together. Each farm's share shows as a colour in the order bar, and everyone gets the same price.","#farmer","Start selling","https://www.foodsystemsjournal.org/index.php/fsj/article/download/1520/1503/3242","Journal of Agriculture, Food Systems, and Community Development, 2026 (Jozini study)"],
 ["Lost before it is sold","Up to 40%","Without cold storage, up to 40% of produce in sub-Saharan Africa is lost after harvest, and up to 70% for fresh fruit and vegetables.","Crops are sold before harvest, so nothing waits for a buyer. The spoil clock warns you early, you can book a nearby cold room, and anything that can't make the trip goes to juicers and dryers.","#preserve","Check my crop","https://africa.com/agriculture/renewables-farmer-aggregation-offer-solutions-to-africas-post-harvest-losses","Africa.com, industry estimates"],
 ["Paid late, or never","Risk","Farmers deliver and then wait to be paid, with nothing to fall back on if the buyer doesn't pay. Buyers risk paying for goods that never arrive.","The buyer pays a deposit at checkout as soon as the order is full. Once the goods pass inspection, the balance is paid and each farmer gets paid for their exact kilograms.","#buyer","See payments",null,null],
 ["Buyers must prove where food comes from","30 Dec 2026","The EU's deforestation rules start for large companies on 30 December 2026. Companies say tracing produce back to small farms is where they most need help.","Every farm gets a sealed digital record of its field location and farming practices. Buyers can copy a full proof-of-origin pack for each order.","#buyer","See proof of origin","https://environment.ec.europa.eu/topics/forests/deforestation_en","European Commission; Environment+Energy Leader survey"],
 ["Markets are shifting","−39%","South Africa's farm exports to the US fell 39% in the last quarter of 2025, and economists are urging farmers to find new export markets.","Buyers from the Middle East, Asia, Europe and the rest of Africa post orders on the same board, so even a small farm can reach them.","#start","See buyers","https://www.businessday.co.za/opinion/2026-11-03-wandile-sihlobo-us-tariff-shifts-already-reshaping-sas-farm-exports/","Business Day, Wandile Sihlobo, Nov 2026"],
 ["Apps are hard to use","Forms","Most trading platforms are built for office workers: English-only forms, logins and spreadsheets.","Tap pictures instead of filling in forms. Find your town on a map, talk to the app in your own language, have answers read aloud, and translate every screen with one tap.","#farmer","Try it",null,null]
];
const JOURNEY=[["Sign up free","7 days of full access. No card needed."],["Say what you grow","Talk or tap a picture. Your farm gets a sealed record."],["Join an order","Your kilograms add to the order bar."],["Money is locked in","When the order is full, the buyer pays a deposit."],["Deliver and get paid","After inspection, you're paid for your exact kilograms."]];
function renderWhy(){
  $("probs").innerHTML=PROBS.map(([h,num,p,f,link,cta,src,srcN])=>`<div class="pr"><div class="p"><span class="tag">${esc(T("The problem"))}</span><div class="num">${esc(T(num))}</div><h3 style="margin-top:6px">${esc(T(h))}</h3><p style="margin:0 0 6px">${esc(T(p))}</p>${src?`<div class="src">${esc(T("Source"))}: <a href="${esc(src)}">${esc(srcN)}</a></div>`:""}</div>
  <div class="ar"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h12M12 6l6 6-6 6" stroke="#f2b705" stroke-width="3" fill="none" stroke-linecap="round"/></svg></div>
  <div class="f"><span class="tag" style="color:#f2d46b">${esc(T("How HarvestPool fixes it"))}</span><p style="margin:0 0 10px;font-size:17px">${esc(T(f))}</p><a href="${link}">${esc(T(cta))} →</a></div></div>`).join("");
  $("journey").innerHTML=JOURNEY.map(([h,t],i)=>`<div class="js"><div class="n">${i+1}</div><b>${esc(T(h))}</b><div class="note">${esc(T(t))}</div></div>`).join("");
  renderBA();
}
$("baCrop").innerHTML=Object.keys(CROPS).map(k=>`<option value="${k}">${esc(CROPS[k].n)}</option>`).join("");$("baCrop").value="avocado";
function renderBA(){
  const c=CROPS[$("baCrop").value],k=+$("baKg").value||0,l1=+$("baLoss").value,cut=+$("baCut").value,l2=+$("baLoss2").value;
  $("baLossV").textContent=l1+"%";$("baCutV").textContent=cut+"%";$("baLoss2V").textContent=l2+"%";
  const alone=k*(1-l1/100)*c.p*(1-cut/100),pool=farmerNet(k*(1-l2/100)*c.p),mx=Math.max(1,alone,pool);
  $("baOut").innerHTML=`<div class="bb"><b>${esc(T("Selling alone"))}</b><span style="width:${(alone/mx*100).toFixed(1)}%;background:var(--mute)"></span><b>${R(alone)}</b></div>
  <div class="bb"><b>${esc(T("With HarvestPool"))}</b><span style="width:${(pool/mx*100).toFixed(1)}%;background:var(--good)"></span><b>${R(pool)}</b></div>
  <div style="margin-top:8px">${esc(T("Extra money for this harvest"))}</div><div class="gain">${pool>=alone?"+":""}${R(pool-alone)}</div>`;
  $("baNote").textContent=`${c.n} at about ${R2(c.p)}/kg. Includes HarvestPool's ${F_().farmer}% farmer fee (free under ${R(F_().small)}, capped at ${R(F_().cap)}). Kilograms saved from spoiling: ${kg(k*(l1-l2)/100)}.`;
}
["baCrop","baKg","baLoss","baCut","baLoss2"].forEach(i=>$(i).addEventListener("input",renderBA));

/* ===== FARMER WIZARD ===== */
const FW={step:0,ans:{},name:"",loc:null,crop:null,kg:1000,ready:14,readyDate:"",other:""};
function startEdit(){const f=farmer(me)||{},a=member()||{};FW.name=f.name||a.name||"";FW.loc=f.region?{label:f.region,lat:f.lat,lng:f.lng}:(a.region?{label:a.region,lat:a.lat,lng:a.lng}:null);FW.ans={};QS.forEach(([k])=>FW.ans[k]=(f.practices||[]).includes(k)||(f.certs||[]).includes(k));FW.other=f.otherPractice||""}
function readyStr(){return FW.ready==="other"?FW.readyDate:plus(FW.ready)}
function renderFW(){
  const f=farmer(me),s=FW.step,el=$("fw");
  const dots=`<div class="dots">${[0,1,2,3,4].map(i=>`<i class="${i<=s?"on":""}"></i>`).join("")}</div>`;
  if(s===0){
    if(f&&f.hash&&!FW.edit){el.innerHTML=dots+`<div id="fq"><p class="q">${esc(T("Welcome back"))}, ${esc(f.name)}</p><div class="pass"><svg viewBox="0 0 120 120" style="width:96px;height:96px">${ring(f.score,100,"#f2b705",f.score)}</svg><div><b>${esc(T(tier(f.score)))} ${esc(T("farm record"))}</b><div>${esc(f.region)}</div><div class="hash">${esc(T("Seal"))} ${esc(String(f.hash).slice(0,20))}…</div></div></div></div>
      <div class="nav"><button class="ghost" id="fEdit">${esc(T("Change my details"))}</button><button id="fNext">${esc(T("Sell a crop"))} →</button></div>`;
      $("fEdit").onclick=()=>{FW.edit=true;startEdit();renderFW()};$("fNext").onclick=()=>{FW.step=2;renderFW()};return}
    if(!FW.name&&member())startEdit();
    el.innerHTML=dots+`<div id="fq"><p class="q">${esc(T("Who are you and where is your farm?"))}</p><p class="note">${esc(T("Type your town and pick it from the list, press the pin to use your phone's location, or tap the map."))}</p></div>
    <label for="wName">${esc(T("Your name or farm name"))}</label><input id="wName" value="${esc(FW.name)}" maxlength="80" autocomplete="name">
    ${locHTML("wLoc",T("Farm location"),FW.loc)}
    <div class="msg bad" id="wMsg"></div>
    <div class="nav">${hearBtn("fq")}<button id="fNext">${esc(T("Next"))} →</button></div>`;
    bindLoc("wLoc",v=>{FW.loc=v},FW.loc);
    $("fNext").onclick=()=>{FW.name=clean($("wName").value);FW.loc=LOC.wLoc||null;if(!FW.name||!FW.loc||!FW.loc.label){$("wMsg").textContent=T("Please add your name and farm location.");return}if(FW.loc.lat)FW.ans.gps=true;FW.step=1;renderFW()};return}
  if(s===1){
    el.innerHTML=dots+`<div id="fq"><p class="q">${esc(T("How do you farm?"))}</p><p class="note">${esc(T("Each yes raises your farm score. Some buyers only buy from high-scoring farms and pay more."))}</p></div>
    <div id="yns">${QS.map(([k,q])=>`<div class="yn"><span>${esc(T(q))}${k==="gps"?` <span class="note">${esc(FW.loc&&FW.loc.lat?T("Yes, your pin is set."):T("Set a pin on the map in step 1."))}</span>`:""}</span><div class="bt"><button class="y ${FW.ans[k]===true?"on":""}" data-k="${k}" data-v="1" ${k==="gps"&&!(FW.loc&&FW.loc.lat)?"disabled":""}>${esc(T("Yes"))}</button><button class="no ${FW.ans[k]===false?"on":""}" data-k="${k}" data-v="0">${esc(T("No"))}</button></div></div>`).join("")}</div>
    <label for="wOther">${esc(T("Other good practice (optional)"))}</label><input id="wOther" maxlength="120" value="${esc(FW.other)}" placeholder="${esc(T("e.g. solar pump, compost, bee hives"))}">
    <div class="row" style="margin-top:14px;justify-content:space-between"><b>${esc(T("Your score"))}</b><b class="big" id="liveScore" style="font-size:34px"></b></div>
    <div class="msg bad" id="wMsg"></div>
    <div class="nav"><button class="ghost" id="fBack">← ${esc(T("Back"))}</button>${hearBtn("fq")}<button id="fNext">${esc(T("Save my farm record"))}</button></div>`;
    const upd=()=>{$("liveScore").textContent=score({practices:Object.keys(FW.ans).filter(k=>FW.ans[k]&&!CERTK.includes(k)),certs:CERTK.filter(k=>FW.ans[k])})};upd();
    $("yns").onclick=e=>{const b=e.target.closest("button[data-k]");if(!b||b.disabled)return;FW.ans[b.dataset.k]=b.dataset.v==="1";b.parentNode.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));upd()};
    $("fBack").onclick=()=>{FW.other=$("wOther").value;FW.step=0;FW.edit=true;renderFW()};
    $("fNext").onclick=async()=>{
      if(!need("member",T("Create a free account to save your farm record and sell. You get 7 days of full access."))) return;
      FW.other=clean($("wOther").value,120);
      const L=FW.loc||{};const rec={name:FW.name,region:L.label,lat:FW.ans.gps?r2(L.lat):0,lng:FW.ans.gps?r2(L.lng):0,ha:0,practices:QS.map(q=>q[0]).filter(k=>FW.ans[k]&&!CERTK.includes(k)),certs:CERTK.filter(k=>FW.ans[k]),otherPractice:FW.other};
      rec.score=score(rec);rec.hash=await sha(canon(rec));rec.updated=Date.now();
      try{await put("farmers",me,rec);if(db&&L.lat)db.doc("data/users/"+me+"/farm").set({lat:L.lat,lng:L.lng,label:L.label,updated:Date.now()}).catch(()=>{});FW.edit=false;FW.step=FW.back||2;FW.back=0;renderFW()}catch(e){$("wMsg").textContent=T("Couldn't save. Try again.")}};
    return}
  if(s===2){
    el.innerHTML=dots+`<div id="fq"><p class="q">${esc(T("What are you selling?"))}</p></div>${cropGrid("wCrops",FW.crop)}
    <div class="nav"><button class="ghost" id="fBack">← ${esc(T("Back"))}</button>${hearBtn("fq")}</div>`;
    bindCropGrid("wCrops",k=>{FW.crop=k;FW.step=3;renderFW()});
    $("fBack").onclick=()=>{FW.step=0;if(!farmer(me))FW.edit=true;renderFW()};return}
  if(s===3){
    const opts=[[7,"In 1 week"],[14,"In 2 weeks"],[30,"In 1 month"],[60,"In 2 months"]];
    el.innerHTML=dots+`<div id="fq"><p class="q">${esc(T("How much, and when is it ready?"))}</p><div class="row">${icon(CROPS[FW.crop]?FW.crop:"custom",44)}<b>${esc(cn(FW.crop))}</b></div></div>
    <label for="kV">${esc(T("Kilograms (type any amount)"))}</label>
    <div class="step"><button id="kMinus" aria-label="Less">−</button><input id="kV" type="number" inputmode="numeric" min="0" step="1" value="${FW.kg}"><button id="kPlus" aria-label="More">+</button></div>
    <div class="quick" id="kQuick">${[500,1000,5000,10000].map(v=>`<button data-v="${v}">+${v.toLocaleString("en-ZA")}</button>`).join("")}<button data-v="0">${esc(T("Clear"))}</button></div>
    <p class="note">${esc(T("A crate of fruit is about 15 kg. A tonne is 1,000 kg."))}</p>
    <label>${esc(T("Ready to pick"))}</label>
    <div class="quick" id="rQuick">${opts.map(([v,l])=>`<button data-v="${v}" class="${FW.ready===v?"on":""}">${esc(T(l))}</button>`).join("")}<button data-v="other" class="${FW.ready==="other"?"on":""}">${esc(T("Other date"))}</button></div>
    <div class="otherbox" id="rOther" ${FW.ready==="other"?"":"hidden"}><input id="rDate" type="date" min="${today()}" value="${esc(FW.readyDate)}" aria-label="${esc(T("Ready date"))}"></div>
    <div class="msg bad" id="wMsg"></div>
    <div class="nav"><button class="ghost" id="fBack">← ${esc(T("Back"))}</button>${hearBtn("fq")}<button id="fNext">${esc(T("Find buyers"))} →</button></div>`;
    const kv=()=>$("kV").value=FW.kg;
    $("kV").oninput=e=>{FW.kg=Math.max(0,Math.round(+e.target.value||0))};
    $("kMinus").onclick=()=>{FW.kg=Math.max(0,FW.kg-100);kv()};$("kPlus").onclick=()=>{FW.kg+=100;kv()};
    $("kQuick").onclick=e=>{const b=e.target.closest("button");if(!b)return;const v=+b.dataset.v;FW.kg=v?FW.kg+v:0;kv()};
    $("rQuick").onclick=e=>{const b=e.target.closest("button");if(!b)return;FW.ready=b.dataset.v==="other"?"other":+b.dataset.v;$("rOther").hidden=FW.ready!=="other";if(FW.ready==="other")$("rDate").focus();$("rQuick").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))};
    $("rDate").oninput=e=>FW.readyDate=e.target.value;
    $("fBack").onclick=()=>{FW.step=2;renderFW()};
    $("fNext").onclick=()=>{if(FW.kg<=0){$("wMsg").textContent=T("Add how many kilograms.");return}if(FW.ready==="other"&&!FW.readyDate){$("wMsg").textContent=T("Pick the date your crop is ready.");return}FW.step=4;renderFW()};return}
  if(s===4){
    el.innerHTML=dots+`<div id="fq"><p class="q">${esc(T("Buyers for your"))} ${esc(cn(FW.crop))}</p><p class="note">${esc(kg(FW.kg))} · ${esc(T("ready"))} ${esc(nice(readyStr()))}</p></div><div id="offers"></div>
    <div class="msg" id="oMsg" role="status"></div>
    <div class="nav"><button class="ghost" id="fBack">← ${esc(T("Back"))}</button>${hearBtn("fq")}<button class="ghost" id="fRestart">${esc(T("Sell another crop"))}</button></div>`;
    $("fBack").onclick=()=>{FW.step=3;renderFW()};$("fRestart").onclick=()=>{FW.crop=null;FW.step=2;renderFW()};
    renderOffers();return}
}
function offersFor(crop,k,ready){
  const f=farmer(me),c=getCrop(crop);
  return S.pools.filter(p=>p.status==="open"&&p.crop===crop).map(p=>{const fl=fill(p),wait=days(ready,p.window),take=Math.min(k,fl.left);
    let fit="ok",why="",low=false;
    if(wait<0){fit="no";why=T("Your crop is ready after this buyer's delivery date.")}
    else if(f&&(f.score||0)<(p.minScore||0)){fit="no";low=true;why=T("This buyer needs a farm score of")+" "+p.minScore+". "+T("Yours is")+" "+f.score+"."}
    else if(wait>c.cold){fit="no";why=T("Too long to wait, even in a cold room.")}
    else if(wait>c.amb){fit="cold";why=T("You'll need a cold room for")+" "+wait+" "+T("days. We can book one.")}
    else why=T("Your crop will stay fresh until delivery.");
    return{p,fl,take,fit,why,low,get:farmerNet(take*p.price)}}).filter(o=>o.fl.left>0&&o.take>0).sort((a,b)=>(a.fit==="no")-(b.fit==="no")||b.get-a.get);
}
function renderOffers(){
  if(FW.step!==4||!$("offers"))return;
  if(FW.kg<=0){$("offers").innerHTML=`<div class="okb">${esc(T("All of this crop is sold. See My sales below."))}</div>`;return}
  const os=offersFor(FW.crop,FW.kg,readyStr());
  $("offers").innerHTML=os.map((o,i)=>`<div class="offer ${i===0&&o.fit!=="no"?"best":""}">
    <div class="row" style="justify-content:space-between"><b>${esc(o.p.buyer)}</b><span class="chip">${esc(T(o.p.market))}</span></div>
    <div>${esc(T("You get about"))}</div><div class="get">${esc(R(o.get))}</div>
    <div class="note">${esc(kg(o.take))} × ${esc(R2(o.p.price))}/kg${farmerFee(o.take*o.p.price)?` − ${esc(T("farmer fee"))} ${esc(R(farmerFee(o.take*o.p.price)))}`:` · ${esc(T("no farmer fee on small sales"))}`} · ${esc(T("Deliver by"))} ${esc(nice(o.p.window))}</div>
    <div class="${o.fit==="no"?"warn":"okb"}">${esc(o.why)}</div>
    ${o.fit!=="no"?`<button class="join" data-id="${esc(o.p.id)}" data-kg="${o.take}">${esc(T("Join this order"))}</button>`:o.low?`<button class="ghost improve">${esc(T("Raise my farm score"))}</button>`:""}</div>`).join("")+
    `<div class="offer"><b>${esc(T(os.some(o=>o.fit!=="no")?"Have more to sell?":"No buyer fits yet"))}</b><div class="note">${esc(T("Put your crop on the board so buyers can see it and make an order."))}</div><button class="ghost" id="listIt">${esc(T("Show buyers my crop"))}</button></div><a class="seg2" href="#sell" style="display:flex;justify-content:center;font-weight:800;min-height:56px;align-items:center;margin-top:12px;color:inherit;text-decoration:none">${esc(T("Prefer your own price? Sell on my own →"))}</a>`;
}
$("fw").addEventListener("click",async e=>{
  if(e.target.closest(".improve")){FW.edit=true;startEdit();FW.step=1;FW.back=4;renderFW();return}
  const j=e.target.closest(".join"),l=e.target.closest("#listIt"),m=$("oMsg");
  if(!j&&!l)return;
  if(!need("member",T("Create a free account to join orders. You get 7 days of full access.")))return;
  const f=farmer(me);if(!f||!f.hash){FW.step=0;FW.edit=true;renderFW();return}
  if(j){
    const active=S.pledges.filter(x=>x.farmerId===me&&(S.pools.find(p=>p.id===x.poolId)||{}).status!=="paid").length;
    if(!isPro()&&active>=2){openUpgrade(T("The free plan lets you join 2 orders at a time. Farmer Pro lets you join as many as you like."));return}
    j.disabled=true;const p=S.pools.find(x=>x.id===j.dataset.id),k=+j.dataset.kg;
    try{await put("pledges",uid("l"),{poolId:p.id,farmerId:me,kg:k,hash:f.hash,created:Date.now()});FW.kg=Math.max(0,FW.kg-k);m.className="msg";m.textContent=T("Done! You joined the order with")+" "+kg(k)+". "+T("We'll tell you when it's full and the money is locked in.");say(m.textContent);renderOffers()}catch(err){j.disabled=false;m.className="msg bad";m.textContent=T("Couldn't join. Try again.")}}
  if(l){l.disabled=true;try{await put("listings",uid("g"),{crop:FW.crop,kg:FW.kg,ready:readyStr(),farmerId:me,created:Date.now()});m.className="msg";m.textContent=T("Your crop is on the board. Buyers can now see it.")}catch(err){l.disabled=false}}
});
function statusOf(p,f){
  if(p.status==="open")return[T("Waiting for more farms")+": "+f.pct.toFixed(0)+"% "+T("full"),"#f2b705",f.pct];
  if(p.status==="locked")return[T("Order full. Buyer's deposit is paid. Get ready to deliver by")+" "+nice(p.window),"#4fb0c6",100];
  if(p.status==="delivered")return[T("Delivered. Waiting for inspection, then payment."),"#c9a7ff",100];
  return[T("Paid"),"#7fc46a",100];
}
function renderMySales(){
  const mine=S.pledges.filter(l=>l.farmerId===me);
  $("mySales").innerHTML=mine.length?mine.map(l=>{const p=S.pools.find(x=>x.id===l.poolId);if(!p)return"";const[st,col,pc]=statusOf(p,fill(p));
    return`<div class="status"><svg viewBox="0 0 120 120" width="52" height="52">${ring(pc,100,col,"")}</svg><div><b>${esc(cn(p.crop))} · ${esc(kg(l.kg))} → ${esc(R(farmerNet(l.kg*p.price)))}</b><div>${esc(st)}</div><div class="note">${esc(p.buyer)}</div></div></div>`}).join(""):`<p class="note">${esc(T("Nothing yet. Join an order above."))}</p>`;
}
$("talkF").onclick=()=>openSheet("farmer");

/* ===== photo ===== */
$("photoGo").onclick=async()=>{
  const file=$("photo").files[0],o=$("photoOut");
  if(!need("pro",T("Photo crop checks are part of Farmer Pro and your free trial.")))return;
  if(!file){o.innerHTML=`<p class="msg bad">${esc(T("Choose a photo first."))}</p>`;return}
  if(file.size>15e6){o.innerHTML=`<p class="msg bad">${esc(T("That photo is too big. Use one under 15 MB."))}</p>`;return}
  if(!(await aiConsent()))return;
  let lim={};try{lim=sample?await sample.limits():{}}catch(e){}
  if(!sample||!lim.images){o.innerHTML=`<p class="msg bad">${esc(T("Photo checks aren't available here."))}</p>`;return}
  o.innerHTML=`<p class="note">${esc(T("Looking at your crop…"))}</p>`;
  try{const r=await sample.json(`You are a fresh-produce quality inspector for South African export standards. Look at this photo. Write every text value in ${LANG}, in simple words for a small farmer. Return ONLY JSON: {"crop": string, "grade": "Class 1"|"Class 2"|"Processing"|"Reject", "ripeness": string, "defects": array of short strings, "shelfLifeDays": number (at room temperature), "confidence": number 0-1, "advice": one or two practical sentences}. If it is not produce, set crop to "not produce" and grade to "Reject".`,{images:[await cleanImage(file)]});
    o.innerHTML=`<div id="phR"><dl><dt>${esc(T("Crop"))}</dt><dd>${esc(r.crop)}</dd><dt>${esc(T("Likely grade"))}</dt><dd>${esc(r.grade)}</dd><dt>${esc(T("Ripeness"))}</dt><dd>${esc(r.ripeness)}</dd><dt>${esc(T("Problems seen"))}</dt><dd>${esc((r.defects||[]).join(", ")||"—")}</dd><dt>${esc(T("Lasts about"))}</dt><dd>${esc(Math.round(+r.shelfLifeDays||0))} ${esc(T("days"))}</dd></dl><p>${esc(r.advice)}</p></div>${hearBtn("phR")}<p class="note">${esc(T("AI estimate"))} · ${esc(Math.round((+r.confidence||0)*100))}% ${esc(T("sure"))}</p>`}
  catch(e){o.innerHTML=`<p class="msg bad">${esc(e.code==="rate_limited"?T("Too many requests. Try again in a minute."):T("Couldn't check that photo."))}</p>`}
};

/* ===== BUYER WIZARD ===== */
const BW={step:0,crop:null,t:20,price:null,market:MARKETS[0],when:30,whenDate:"",min:40,name:"",loc:null};
function renderBW(){
  const el=$("bw"),s=BW.step,dots=`<div class="dots">${[0,1,2].map(i=>`<i class="${i<=s?"on":""}"></i>`).join("")}</div>`;
  if(!BW.name&&member())BW.name=member().name;
  if(s===0){
    el.innerHTML=dots+`<div id="bq"><p class="q">${esc(T("What do you want to buy?"))}</p></div>${cropGrid("bCrops",BW.crop)}<div class="nav">${hearBtn("bq")}</div>`;
    bindCropGrid("bCrops",k=>{if(BW.crop!==k)BW.price=null;BW.crop=k;BW.step=1;renderBW()});return}
  if(s===1){
    el.innerHTML=dots+`<div id="bq"><p class="q">${esc(T("How much, where to and by when?"))}</p><div class="row">${icon(CROPS[BW.crop]?BW.crop:"custom",44)}<b>${esc(cn(BW.crop))}</b></div></div>
    <label for="tV">${esc(T("Tonnes (type any amount)"))}</label>
    <div class="step"><button id="tMinus" aria-label="Less">−</button><input id="tV" type="number" inputmode="numeric" min="1" value="${BW.t}"><button id="tPlus" aria-label="More">+</button></div>
    <div class="quick" id="tQuick">${[[8,"Small truck · 8 t"],[20,"Container · 20 t"],[26,"Reefer · 26 t"]].map(([v,l])=>`<button data-v="${v}">${esc(T(l))}</button>`).join("")}</div>
    <label for="bMkt">${esc(T("Market"))}</label>${marketSel("bMkt",BW.market)}
    ${locHTML("bLoc",T("Delivery address or port"),BW.loc)}
    <label>${esc(T("Delivered by"))}</label>
    <div class="quick" id="wQuick">${[[14,"2 weeks"],[30,"1 month"],[60,"2 months"]].map(([v,l])=>`<button data-v="${v}" class="${BW.when===v?"on":""}">${esc(T(l))}</button>`).join("")}<button data-v="other" class="${BW.when==="other"?"on":""}">${esc(T("Other date"))}</button></div>
    <div class="otherbox" id="wOther" ${BW.when==="other"?"":"hidden"}><input id="wDate" type="date" min="${plus(1)}" value="${esc(BW.whenDate)}" aria-label="${esc(T("Delivery date"))}"></div>
    <div class="msg bad" id="bMsg1"></div>
    <div class="nav"><button class="ghost" id="bBack">← ${esc(T("Back"))}</button>${hearBtn("bq")}<button id="bNext2">${esc(T("Next"))} →</button></div>`;
    const tv=()=>$("tV").value=BW.t;
    $("tV").oninput=e=>BW.t=Math.max(1,Math.round(+e.target.value||1));
    $("tMinus").onclick=()=>{BW.t=Math.max(1,BW.t-1);tv()};$("tPlus").onclick=()=>{BW.t++;tv()};
    $("tQuick").onclick=e=>{const b=e.target.closest("button");if(b){BW.t=+b.dataset.v;tv()}};
    $("wQuick").onclick=e=>{const b=e.target.closest("button");if(!b)return;BW.when=b.dataset.v==="other"?"other":+b.dataset.v;$("wOther").hidden=BW.when!=="other";if(BW.when==="other")$("wDate").focus();$("wQuick").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))};
    $("wDate").oninput=e=>BW.whenDate=e.target.value;
    bindMarket("bMkt",v=>BW.market=v);bindLoc("bLoc",v=>BW.loc=v,BW.loc);
    $("bBack").onclick=()=>{BW.step=0;renderBW()};
    $("bNext2").onclick=()=>{BW.loc=LOC.bLoc||BW.loc;if(!BW.market){$("bMsg1").textContent=T("Type the market.");return}if(BW.when==="other"&&!BW.whenDate){$("bMsg1").textContent=T("Pick a delivery date.");return}if(!BW.loc||!BW.loc.label){$("bMsg1").textContent=T("Add where it should be delivered.");return}BW.step=2;renderBW()};return}
  if(s===2){
    const c=getCrop(BW.crop);if(BW.price==null)BW.price=c.p;
    const due=BW.when==="other"?BW.whenDate:plus(BW.when);
    const supply=S.listings.filter(l=>l.crop===BW.crop).reduce((a,l)=>a+(+l.kg||0),0);
    el.innerHTML=dots+`<div id="bq"><p class="q">${esc(T("Your price and farm standard"))}</p></div>
    <label for="pV">${esc(T("Price per kg in rand (type any amount)"))}</label>
    <div class="step"><button id="pMinus" aria-label="Lower">−</button><input id="pV" type="number" inputmode="decimal" min="0.1" step="0.1" value="${BW.price}"><button id="pPlus" aria-label="Higher">+</button></div>
    <p class="note">${esc(T("Typical guide price"))}: ${esc(R2(c.p))}/kg (${esc(T("example figure"))}). ${esc(T("Higher prices fill faster."))}</p>
    <label>${esc(T("Which farms can join?"))}</label>
    <div class="quick" id="mQuick">${[[0,"Any farm"],[40,"Farms with good records"],[60,"Best-practice farms only"]].map(([v,l])=>`<button data-v="${v}" class="${BW.min===v?"on":""}">${esc(T(l))}</button>`).join("")}<button data-v="other" class="${![0,40,60].includes(BW.min)?"on":""}">${esc(T("Other score"))}</button></div>
    <div class="otherbox" id="mOther" ${![0,40,60].includes(BW.min)?"":"hidden"}><input id="mIn" type="number" min="0" max="100" value="${BW.min}" aria-label="${esc(T("Minimum farm score from 0 to 100"))}"></div>
    <label for="bName">${esc(T("Your company"))}</label><input id="bName" maxlength="80" value="${esc(BW.name)}">
    <div class="okb" style="margin-top:14px" id="bSum"></div>
    <div class="msg bad" id="bMsg"></div>
    <div class="nav"><button class="ghost" id="bBack">← ${esc(T("Back"))}</button>${hearBtn("bq")}<button id="bPost">${esc(T("Post my order"))}</button></div>`;
    const sum=()=>{const v=BW.t*1000*BW.price;
      $("bSum").textContent=`${T("You're asking for")} ${BW.t} t ${cn(BW.crop)} ${T("at")} ${R2(BW.price)}/kg, ${T("delivered to")} ${BW.loc.label} ${T("by")} ${nice(due)}. ${T("Goods")} ${R(v)} + ${buyerRate(v,"eft")}% ${T("HarvestPool service fee")} ${R(v*buyerRate(v,"eft")/100)} = ${R(v*(1+buyerRate(v,"eft")/100))}. ${T("You only pay a 30% deposit at checkout once farms fill the order.")}${supply?" "+kg(supply)+" "+T("of this crop is already listed by farmers."):""}`};sum();
    const pv=()=>{$("pV").value=BW.price;sum()};
    $("pV").oninput=e=>{BW.price=Math.max(.1,+e.target.value||.1);sum()};
    $("pMinus").onclick=()=>{BW.price=Math.max(.5,+(BW.price-.5).toFixed(2));pv()};$("pPlus").onclick=()=>{BW.price=+(BW.price+.5).toFixed(2);pv()};
    $("mQuick").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.v==="other"){$("mOther").hidden=false;$("mIn").focus()}else{BW.min=+b.dataset.v;$("mOther").hidden=true}$("mQuick").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))};
    $("mIn").oninput=e=>BW.min=Math.min(100,Math.max(0,Math.round(+e.target.value||0)));
    $("bBack").onclick=()=>{BW.step=1;renderBW()};
    $("bPost").onclick=async()=>{BW.name=clean($("bName").value);if(!BW.name){$("bMsg").textContent=T("Add your company name.");return}
      if(!need("member",T("Create a free account to post orders. You get 7 days of full access.")))return;
      const mineOpen=S.pools.filter(p=>p.buyerId===me&&p.status==="open").length;
      if(!isPro()&&mineOpen>=1){openUpgrade(T("The free Buyer Starter plan allows 1 open order at a time. Buyer Business has no limit."));return}
      $("bPost").disabled=true;try{await postOrder({crop:BW.crop,tonnes:BW.t,price:BW.price,market:BW.market,window:due,minScore:BW.min,buyer:BW.name,deliverTo:BW.loc.label});BW.step=3;renderBW()}catch(e){$("bPost").disabled=false;$("bMsg").textContent=T("Couldn't post. Try again.")}};return}
  el.innerHTML=`<div id="bq"><p class="q">${esc(T("Your order is live"))}</p><p>${esc(T("Farmers can see it now and start joining. Watch it fill on the board at the top."))}</p></div><div class="nav">${hearBtn("bq")}<button id="bAgain">${esc(T("Post another order"))}</button></div>`;
  $("bAgain").onclick=()=>{BW.step=0;BW.crop=null;renderBW()};
}
async function addEvent(p,what){const ev=[...(p.events||[])];const prev=ev.length?ev[ev.length-1].hash:"genesis";const t=Date.now();ev.push({t,what,prev,hash:await sha(prev+"|"+t+"|"+what)});return ev}
async function postOrder(o){const p={...o,grade:"Class 1",deposit:30,status:"open",buyerId:me,created:Date.now()};p.events=await addEvent({events:[]},`Order opened by ${p.buyer}: ${p.tonnes} t ${p.crop} at R${p.price}/kg`);const id=uid("p");await put("pools",id,p);return id}
function renderSupply(){
  const xs=S.listings.filter(l=>l.mode!=="direct").sort((a,b)=>String(a.ready).localeCompare(String(b.ready)));
  $("supply").innerHTML=xs.length?xs.map(l=>{const f=farmer(l.farmerId)||{};return`<div class="st-item">${icon(CROPS[l.crop]?l.crop:"custom",48)}<div><b>${esc(cn(l.crop))} · ${esc(kg(l.kg))}</b><div class="note">${esc(T("Ready"))} ${esc(nice(l.ready))} · ${esc(f.region||"")} · ${esc(T("farm score"))} ${esc(f.score??"–")}</div></div><button class="ghost mk" data-crop="${esc(l.crop)}" data-kg="${esc(l.kg)}">${esc(T("Order"))}</button></div>`}).join(""):`<p class="note">${esc(T("No crops listed right now."))}</p>`;
}
$("supply").addEventListener("click",e=>{const b=e.target.closest(".mk");if(!b)return;BW.crop=b.dataset.crop;BW.price=null;BW.t=Math.max(1,Math.ceil(+b.dataset.kg/1000));BW.step=1;renderBW();$("bw").scrollIntoView({behavior:"smooth"})});
function money(p){const v=value(p),f=p.buyerFeePaid!=null?+p.buyerFeePaid:v*buyerRate(v,"eft")/100,dep=v*p.deposit/100,ff=pledgesOf(p.id).reduce((s,l)=>s+farmerFee(l.kg*p.price),0);return{v,f,dep,bal:v-dep,total:v+f,ff}}
function renderOrders(){
  const ps=[...S.pools].sort((a,b)=>(b.created||0)-(a.created||0));
  $("orders").innerHTML=ps.map(p=>{const fl=fill(p),m=money(p);
    const nx={open:fl.pct>=100?["lock",T("Order is full. Pay the deposit")+" ("+R(m.dep+m.f)+")"]:[null,T("Waiting for farms")+": "+fl.pct.toFixed(0)+"% "+T("full")],locked:["deliver",T("Goods arrived and passed inspection")],delivered:["release",T("Pay the balance")+" ("+R(m.bal)+") "+T("and release to farms")],paid:[null,T("Done. Farms paid")+" "+R(m.v)]}[p.status]||[null,""];
    return`<div class="order"><div class="top2">${icon(CROPS[p.crop]?p.crop:"custom",52)}<div><b>${esc(cn(p.crop))} · ${esc(p.tonnes)} t · ${esc(R2(p.price))}/kg</b><div class="note">${esc(p.buyer)} · ${esc(T(p.market))} · ${esc(T("by"))} ${esc(nice(p.window))}${p.deliverTo?" · "+esc(p.deliverTo):""}</div></div><span class="chip">${fl.pct.toFixed(0)}%</span></div>
    ${nx[0]?`<button class="act" data-a="${nx[0]}" data-id="${esc(p.id)}">${esc(nx[1])}</button>`:`<div class="next">${esc(nx[1])}</div>`}
    <details><summary style="cursor:pointer;min-height:40px;display:flex;align-items:center;font-weight:600">${esc(T("Where the money goes"))}</summary>
    ${[[T("Goods"),m.v,"#4fb0c6"],[T("Deposit (30%)"),m.dep,"#f2b705"],[T("Farms receive"),m.v-m.ff,"#7fc46a"],[T("Buyer service fee"),m.f,"#e8833a"],[T("Farmer fees"),m.ff,"#c9a7ff"]].map(([l,n,c])=>`<div class="fl"><span>${esc(l)}</span><b style="width:${(n/m.total*100).toFixed(1)}%;background:${c}"></b><span>${R(n)}</span></div>`).join("")}
    ${fl.ls.map(l=>{const x=farmer(l.farmerId);return`<div class="row" style="justify-content:space-between;font-size:14px;border-bottom:1px solid var(--line);padding:4px 0"><span>${esc(x?x.name:"Farm")}</span><span>${esc(kg(l.kg))} → <b>${esc(R(farmerNet(l.kg*p.price)))}</b></span></div>`}).join("")}</details></div>`}).join("");
}
async function act(id,a){
  const p=S.pools.find(x=>x.id===id);if(!p)return;const m=money(p);
  if(a==="lock"){checkout({title:`${T("Deposit")}: ${p.tonnes} t ${cn(p.crop)}`,goods:m.dep,feeBase:m.v,kind:"deposit",market:p.market,meta:{poolId:id},lines:[[T("Deposit, 30% of goods"),m.dep]],note:T("The service fee is charged once, on the full order value, with the deposit. The deposit is held in escrow until the goods pass inspection."),
      onPaid:async rec=>{await patch("pools",id,{status:"locked",feeRate:rec.rate,buyerFeePaid:rec.fee,events:await addEvent(p,`Deposit ${R(m.dep)} plus service fee ${R(rec.fee)} paid at checkout (ref ${rec.ref}). Held in escrow`)})}});
    return}
  if(a==="deliver"){await patch("pools",id,{status:"delivered",events:await addEvent(p,"Delivery received. Inspection passed")});return}
  if(a==="release"){checkout({title:`${T("Balance")}: ${p.tonnes} t ${cn(p.crop)}`,goods:m.bal,kind:"balance",market:p.market,meta:{poolId:id},lines:[[T("Balance, 70% of goods"),m.bal]],note:T("The service fee was already paid with the deposit."),
      onPaid:async rec=>{await patch("pools",id,{status:"paid",paidAt:Date.now(),events:await addEvent(p,`Balance ${R(m.bal)} paid (ref ${rec.ref}). Escrow released. Farms paid ${R(m.v)}`)})}})}
}
$("orders").addEventListener("click",e=>{const b=e.target.closest(".act");if(!b)return;if(!need("member",T("Sign up or log in to manage orders and payments.")))return;act(b.dataset.id,b.dataset.a)});
$("talkB").onclick=()=>openSheet("buyer");
function renderTrace(){
  const sel=$("tPool"),cur=sel.value;sel.innerHTML=S.pools.map(p=>`<option value="${esc(p.id)}">${esc(cn(p.crop))}, ${esc(p.buyer)}</option>`).join("");if(cur&&[...sel.options].some(o=>o.value===cur))sel.value=cur;
  const p=S.pools.find(x=>x.id===sel.value);if(!p){$("trace").innerHTML="";return}const f=fill(p);
  $("trace").innerHTML=`<p><b>${f.trace.toFixed(0)}%</b> ${esc(T("of this order comes from mapped farms with sealed records."))}</p>
  <div class="scroll"><table class="stack"><thead><tr><th>${esc(T("Farm"))}</th><th>kg</th><th>${esc(T("Field (about 1 km)"))}</th><th>${esc(T("Seal"))}</th></tr></thead><tbody>${f.ls.map(l=>{const x=farmer(l.farmerId)||{};return`<tr><td data-l="${esc(T("Farm"))}">${esc(x.name||"?")}<div class="note">${esc(x.region||"")}</div></td><td data-l="kg">${esc(kg(l.kg))}</td><td data-l="${esc(T("Field"))}">${x.lat?esc((+x.lat).toFixed(2)+", "+(+x.lng).toFixed(2)):esc(T("Not mapped"))}</td><td data-l="${esc(T("Seal"))}" class="hash">${esc(String(x.hash||"—").slice(0,14))}…</td></tr>`}).join("")}</tbody></table></div>
  <ol class="chain">${(p.events||[]).map(e=>`<li>${esc(e.what)}<div class="note">${esc(new Date(e.t).toLocaleString("en-ZA"))}</div><div class="hash">${esc(String(e.hash).slice(0,24))}…</div></li>`).join("")}</ol>
  <button class="ghost" id="copyTrace">${esc(T("Copy proof pack"))}</button> <span class="msg" id="copyMsg"></span>`;
  $("copyTrace").onclick=()=>{if(!need("pro",T("Proof-of-origin packs are part of Buyer Business and your free trial.")))return;const pack={order:{id:p.id,crop:p.crop,tonnes:p.tonnes,market:p.market,buyer:p.buyer},farms:f.ls.map(l=>{const x=farmer(l.farmerId)||{};return{name:x.name,region:x.region,lat:x.lat,lng:x.lng,kg:l.kg,seal:x.hash,score:x.score}}),events:p.events||[]};
    navigator.clipboard.writeText(JSON.stringify(pack,null,2)).then(()=>$("copyMsg").textContent=T("Copied."),()=>$("copyMsg").textContent=T("Copy was blocked."))};
}
$("tPool").onchange=renderTrace;
function renderSeconds(){
  const xs=S.seconds.filter(x=>x.status==="open");
  $("secList").innerHTML=xs.length?xs.map(x=>{const f=farmer(x.farmerId);return`<div class="st-item">${icon(CROPS[x.crop]?x.crop:"custom",48)}<div><b>${esc(cn(x.crop))} · ${esc(kg(x.kg))}</b><div class="note">${esc(R2(x.price))}/kg · ${esc(x.use)} · ${esc(f?f.region:"")}</div></div><button class="buySec" data-id="${esc(x.id)}">${esc(T("Buy"))} ${esc(R(x.kg*x.price))}</button></div>`}).join(""):`<p class="note">${esc(T("Nothing on offer right now."))}</p>`;
}
$("secList").addEventListener("click",e=>{const b=e.target.closest(".buySec");if(!b)return;const x=S.seconds.find(s=>s.id===b.dataset.id);if(!x)return;
  checkout({title:`${kg(x.kg)} ${cn(x.crop)}`,goods:x.kg*x.price,feeBase:x.kg*x.price,kind:"seconds",meta:{id:x.id},lines:[[`${kg(x.kg)} × ${R2(x.price)}`,x.kg*x.price]],onPaid:async rec=>{await patch("seconds",x.id,{status:"sold",soldAt:Date.now(),ref:rec.ref})}})});

/* ===== SELL ON MY OWN ===== */
const SW={step:0,crop:null,kg:1000,price:null,minKg:0,ready:0,readyDate:"",delivery:"Buyer collects from my farm",place:null};
const DELIV=["Buyer collects from my farm","I can deliver nearby","I can deliver anywhere in South Africa"];
function renderSW(){
  const el=$("sw"),s=SW.step,dots=`<div class="dots">${[0,1,2].map(i=>`<i class="${i<=s?"on":""}"></i>`).join("")}</div>`;
  if(s===0){el.innerHTML=dots+`<div id="sq"><p class="q">${esc(T("What do you want to sell?"))}</p></div>${cropGrid("sCrops",SW.crop)}<div class="nav">${hearBtn("sq")}</div>`;
    bindCropGrid("sCrops",k=>{if(SW.crop!==k)SW.price=null;SW.crop=k;SW.step=1;renderSW()});return}
  if(s===1){const c=getCrop(SW.crop);if(SW.price==null)SW.price=c.p;
    const best=S.pools.filter(p=>p.status==="open"&&p.crop===SW.crop).reduce((m,p)=>Math.max(m,p.price),0);
    el.innerHTML=dots+`<div id="sq"><p class="q">${esc(T("How much, at what price?"))}</p><div class="row">${icon(CROPS[SW.crop]?SW.crop:"custom",44)}<b>${esc(cn(SW.crop))}</b></div></div>
    <label for="skV">${esc(T("Kilograms for sale (type any amount)"))}</label>
    <div class="step"><button id="skM" aria-label="Less">−</button><input id="skV" type="number" inputmode="numeric" min="1" value="${SW.kg}"><button id="skP" aria-label="More">+</button></div>
    <div class="quick" id="skQ">${[100,500,1000,5000].map(v=>`<button data-v="${v}">+${v.toLocaleString("en-ZA")}</button>`).join("")}<button data-v="0">${esc(T("Clear"))}</button></div>
    <label for="spV">${esc(T("Your price per kg in rand"))}</label>
    <div class="step"><button id="spM" aria-label="Lower">−</button><input id="spV" type="number" inputmode="decimal" min="0.1" step="0.1" value="${SW.price}"><button id="spP" aria-label="Higher">+</button></div>
    <p class="note">${esc(T("Typical guide price"))}: ${esc(R2(c.p))}/kg (${esc(T("example figure"))}).${best?` ${esc(T("Group orders for this crop are paying up to"))} ${esc(R2(best))}/kg.`:""}</p>
    <label>${esc(T("Smallest order you'll accept"))}</label>
    <div class="quick" id="smQ">${[[0,"Any amount"],[100,"100 kg"],[500,"500 kg"],[1000,"1 tonne"]].map(([v,l])=>`<button data-v="${v}" class="${SW.minKg===v?"on":""}">${esc(T(l))}</button>`).join("")}<button data-v="other" class="${![0,100,500,1000].includes(SW.minKg)?"on":""}">${esc(T("Other"))}</button></div>
    <div class="otherbox" id="smO" ${![0,100,500,1000].includes(SW.minKg)?"":"hidden"}><input id="smIn" type="number" min="1" value="${SW.minKg||""}" placeholder="${esc(T("Kilograms"))}" aria-label="${esc(T("Smallest order in kilograms"))}"></div>
    <label>${esc(T("Ready"))}</label>
    <div class="quick" id="srQ">${[[0,"Ready now"],[7,"In 1 week"],[14,"In 2 weeks"],[30,"In 1 month"]].map(([v,l])=>`<button data-v="${v}" class="${SW.ready===v?"on":""}">${esc(T(l))}</button>`).join("")}<button data-v="other" class="${SW.ready==="other"?"on":""}">${esc(T("Other date"))}</button></div>
    <div class="otherbox" id="srO" ${SW.ready==="other"?"":"hidden"}><input id="srD" type="date" min="${today()}" value="${esc(SW.readyDate)}" aria-label="${esc(T("Ready date"))}"></div>
    <div class="msg bad" id="sMsg1"></div>
    <div class="nav"><button class="ghost" id="sBack">← ${esc(T("Back"))}</button>${hearBtn("sq")}<button id="sNext">${esc(T("Next"))} →</button></div>`;
    const kv=()=>$("skV").value=SW.kg,pv=()=>$("spV").value=SW.price;
    $("skV").oninput=e=>SW.kg=Math.max(0,Math.round(+e.target.value||0));$("skM").onclick=()=>{SW.kg=Math.max(0,SW.kg-100);kv()};$("skP").onclick=()=>{SW.kg+=100;kv()};
    $("skQ").onclick=e=>{const b=e.target.closest("button");if(!b)return;const v=+b.dataset.v;SW.kg=v?SW.kg+v:0;kv()};
    $("spV").oninput=e=>SW.price=Math.max(.1,+e.target.value||.1);$("spM").onclick=()=>{SW.price=Math.max(.5,+(SW.price-.5).toFixed(2));pv()};$("spP").onclick=()=>{SW.price=+(SW.price+.5).toFixed(2);pv()};
    $("smQ").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.v==="other"){$("smO").hidden=false;$("smIn").focus()}else{SW.minKg=+b.dataset.v;$("smO").hidden=true}$("smQ").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))};
    $("smIn").oninput=e=>SW.minKg=Math.max(0,Math.round(+e.target.value||0));
    $("srQ").onclick=e=>{const b=e.target.closest("button");if(!b)return;SW.ready=b.dataset.v==="other"?"other":+b.dataset.v;$("srO").hidden=SW.ready!=="other";if(SW.ready==="other")$("srD").focus();$("srQ").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))};
    $("srD").oninput=e=>SW.readyDate=e.target.value;
    $("sBack").onclick=()=>{SW.step=0;renderSW()};
    $("sNext").onclick=()=>{const m=$("sMsg1");if(SW.kg<=0){m.textContent=T("Add how many kilograms.");return}if(SW.minKg>SW.kg){m.textContent=T("The smallest order can't be more than you have.");return}if(SW.ready==="other"&&!SW.readyDate){m.textContent=T("Pick the date your crop is ready.");return}SW.step=2;renderSW()};return}
  if(s===2){
    const f=farmer(me),a=member();if(!SW.place){SW.place=f&&f.region?{label:f.region,lat:f.lat,lng:f.lng}:a&&a.region?{label:a.region,lat:a.lat,lng:a.lng}:null}
    const known=DELIV.includes(SW.delivery);
    el.innerHTML=dots+`<div id="sq"><p class="q">${esc(T("How will the buyer get it?"))}</p></div>
    <div class="quick" id="sdQ">${DELIV.map(d=>`<button data-v="${esc(d)}" class="${SW.delivery===d?"on":""}">${esc(T(d))}</button>`).join("")}<button data-v="__o" class="${known?"":"on"}">${esc(T("Other"))}</button></div>
    <div class="otherbox" id="sdO" ${known?"hidden":""}><input id="sdIn" maxlength="80" value="${known?"":esc(SW.delivery)}" placeholder="${esc(T("e.g. I deliver to Durban market on Fridays"))}"></div>
    ${locHTML("sLoc2",T("Where is the crop?"),SW.place)}
    <div class="okb" style="margin-top:14px" id="sSum"></div>
    <div class="msg bad" id="sMsg2"></div>
    <div class="nav"><button class="ghost" id="sBack">← ${esc(T("Back"))}</button>${hearBtn("sq")}<button id="sPost">${esc(T("Put it in the Farm shop"))}</button></div>`;
    const sum=()=>{const g=SW.kg*SW.price;$("sSum").textContent=`${kg(SW.kg)} ${cn(SW.crop)} ${T("at")} ${R2(SW.price)}/kg. ${T("If it all sells, you get")} ${R(farmerNet(g))} ${T("after the farmer fee")}. ${T("Buyers pay their own service fee on top.")}`};sum();
    $("sdQ").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.v==="__o"){$("sdO").hidden=false;$("sdIn").focus();SW.delivery=clean($("sdIn").value,80)}else{SW.delivery=b.dataset.v;$("sdO").hidden=true}$("sdQ").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b))};
    $("sdIn").oninput=e=>SW.delivery=clean(e.target.value,80);
    bindLoc("sLoc2",v=>SW.place=v,SW.place);
    $("sBack").onclick=()=>{SW.step=1;renderSW()};
    $("sPost").onclick=async()=>{const m=$("sMsg2");SW.place=LOC.sLoc2||SW.place;
      if(!SW.delivery){m.textContent=T("Say how the buyer gets the crop.");return}
      if(!SW.place||!SW.place.label){m.textContent=T("Add where the crop is.");return}
      if(!need("member",T("Create a free account to sell in the Farm shop. You get 7 days of full access.")))return;
      const mine=S.listings.filter(l=>l.mode==="direct"&&l.farmerId===me&&l.status==="open").length;
      if(!isPro()&&mine>=2){openUpgrade(T("The free plan lets you have 2 shop listings at a time. Farmer Pro has no limit."));return}
      $("sPost").disabled=true;const f2=farmer(me),a2=member();
      try{await put("listings",uid("d"),{mode:"direct",crop:SW.crop,kg:SW.kg,kgLeft:SW.kg,price:+(+SW.price).toFixed(2),minKg:SW.minKg,ready:SW.ready==="other"?SW.readyDate:plus(SW.ready),delivery:SW.delivery,place:{label:SW.place.label,lat:r2(SW.place.lat),lng:r2(SW.place.lng)},farmerId:me,farmerName:(f2&&f2.name)||(a2&&a2.name)||"Farmer",status:"open",created:Date.now()});
        SW.step=3;renderSW()}catch(e){$("sPost").disabled=false;m.textContent=T("Couldn't list. Try again.")}};return}
  el.innerHTML=`<div id="sq"><p class="q">${esc(T("Your crop is in the Farm shop"))}</p><p>${esc(T("Buyers can see it and buy now. You'll see each sale below. Deliver or hand over the crop, and you're paid as soon as the buyer confirms."))}</p></div><div class="nav">${hearBtn("sq")}<a href="#shop" style="font-weight:700;color:inherit;align-self:center">${esc(T("See the Farm shop"))}</a><button id="sAgain">${esc(T("Sell another crop"))}</button></div>`;
  $("sAgain").onclick=()=>{SW.step=0;SW.crop=null;SW.price=null;renderSW()};
}
function renderMyShop(){
  const mine=S.listings.filter(l=>l.mode==="direct"&&l.farmerId===me&&l.status!=="closed");
  $("myShop").innerHTML=mine.length?mine.map(l=>`<div class="st-item">${icon(CROPS[l.crop]?l.crop:"custom",48)}<div><b>${esc(cn(l.crop))} · ${esc(R2(l.price))}/kg</b><div class="note">${esc(kg(l.kgLeft))} ${esc(T("left of"))} ${esc(kg(l.kg))} · ${esc(T(l.status==="sold"?"Sold out":"For sale"))}</div></div>${l.status==="open"?`<button class="ghost unlist" data-id="${esc(l.id)}">${esc(T("Remove"))}</button>`:""}</div>`).join(""):`<p class="note">${esc(T("Nothing in your shop yet."))}</p>`;
  const sales=S.directSales.filter(d=>d.farmerId===me).sort((a,b)=>(b.created||0)-(a.created||0));
  $("myShopSales").innerHTML=sales.length?sales.map(d=>`<div class="status"><svg viewBox="0 0 120 120" width="52" height="52">${ring(100,100,d.status==="released"?"#7fc46a":"#4fb0c6","")}</svg><div><b>${esc(cn(d.crop))} · ${esc(kg(d.kg))} → ${esc(R(farmerNet(d.goods)))}</b><div>${esc(T(d.status==="released"?"Paid to you":"Buyer has paid into escrow. Hand over the crop; you're paid when they confirm."))}</div><div class="note">${esc(d.buyerName||"")} · ${esc(T("ref"))} ${esc(d.ref)}</div></div></div>`).join(""):`<p class="note">${esc(T("No sales yet."))}</p>`;
}
$("myShop").addEventListener("click",async e=>{const b=e.target.closest(".unlist");if(!b)return;b.disabled=true;try{await patch("listings",b.dataset.id,{status:"closed"})}catch(err){b.disabled=false}});

/* ===== FARM SHOP ===== */
let SHOP={crop:"all",q:"",sort:"near"};
function myPos(){const a=member()||{};const f=farmer(me)||{};if(a.lat)return[a.lat,a.lng];if(f.lat)return[f.lat,f.lng];return null}
function distKm(a,b){const R_=6371,toR=x=>x*Math.PI/180,dLa=toR(b[0]-a[0]),dLo=toR(b[1]-a[1]);const h=Math.sin(dLa/2)**2+Math.cos(toR(a[0]))*Math.cos(toR(b[0]))*Math.sin(dLo/2)**2;return 2*R_*Math.asin(Math.sqrt(h))}
$("shopSort").innerHTML=[["near","Nearest to me"],["cheap","Lowest price"],["soon","Ready soonest"],["new","Newest"]].map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join("");
$("shopSort").onchange=e=>{SHOP.sort=e.target.value;renderShop()};
$("shopQ").oninput=e=>{SHOP.q=e.target.value.trim().toLowerCase();renderShop()};
$("shopCrops").onclick=e=>{const b=e.target.closest("button");if(!b)return;SHOP.crop=b.dataset.k;renderShop()};
function renderShop(){
  const open=S.listings.filter(l=>l.mode==="direct"&&l.status==="open"&&(+l.kgLeft||0)>0);
  const crops=[...new Set(open.map(l=>l.crop))];
  $("shopCrops").innerHTML=[`<button data-k="all" class="${SHOP.crop==="all"?"on":""}">${esc(T("All"))} (${open.length})</button>`,...crops.map(k=>`<button data-k="${esc(k)}" class="${SHOP.crop===k?"on":""}">${esc(cn(k))}</button>`)].join("");
  [...$("shopSort").options].forEach(o=>o.textContent=T({near:"Nearest to me",cheap:"Lowest price",soon:"Ready soonest",new:"Newest"}[o.value]));
  const pos=myPos();
  let xs=open.filter(l=>(SHOP.crop==="all"||l.crop===SHOP.crop)&&(!SHOP.q||(cn(l.crop)+" "+(l.farmerName||"")+" "+((l.place||{}).label||"")).toLowerCase().includes(SHOP.q))).map(l=>({l,d:pos&&l.place&&l.place.lat?distKm(pos,[l.place.lat,l.place.lng]):null}));
  xs.sort((a,b)=>SHOP.sort==="cheap"?a.l.price-b.l.price:SHOP.sort==="soon"?String(a.l.ready).localeCompare(String(b.l.ready)):SHOP.sort==="new"?(b.l.created||0)-(a.l.created||0):((a.d??1e9)-(b.d??1e9)));
  $("shopList").innerHTML=xs.length?xs.map(({l,d})=>{const f=farmer(l.farmerId)||{};const rd=days(today(),l.ready||today());
    return`<article class="sc"><div class="hd">${icon(CROPS[l.crop]?l.crop:"custom",56)}<div><h3 style="margin:0">${esc(cn(l.crop))}</h3><div class="note">${esc(l.farmerName||f.name||"")}${f.score!=null?` · ${esc(T("farm score"))} ${esc(f.score)}`:""}</div></div></div>
    <div class="pr2">${esc(R2(l.price))}<small style="font-size:15px;color:var(--mute)"> / kg</small></div>
    <div>${esc(kg(l.kgLeft))} ${esc(T("available"))}${l.minKg?` · ${esc(T("min"))} ${esc(kg(l.minKg))}`:""}</div>
    <div class="note">${esc((l.place||{}).label||"")}${d!=null?` · ${Math.round(d)} km ${esc(T("away"))}`:""}</div>
    <div class="note">${esc(rd<=0?T("Ready now"):T("Ready")+" "+nice(l.ready))} · ${esc(T(l.delivery||""))}</div>
    <button class="buyNow" data-id="${esc(l.id)}">${esc(T("Buy"))}</button></article>`}).join(""):`<p class="note">${esc(T("No crops for sale match your search."))}</p>`;
  const buys=S.directSales.filter(x=>x.buyerId===me).sort((a,b)=>(b.created||0)-(a.created||0));
  $("myBuys").innerHTML=buys.length?buys.map(x=>`<div class="status"><svg viewBox="0 0 120 120" width="52" height="52">${ring(100,100,x.status==="released"?"#7fc46a":"#f2b705","")}</svg><div><b>${esc(cn(x.crop))} · ${esc(kg(x.kg))} · ${esc(R(x.goods))}</b><div class="note">${esc(x.farmerName||"")} · ${esc(T("ref"))} ${esc(x.ref)}</div>${x.status==="released"?`<div>${esc(T("Done. The farmer has been paid."))}</div>`:`<button class="recv" data-id="${esc(x.id)}" style="margin-top:6px">${esc(T("I received it. Pay the farmer"))}</button>`}</div></div>`).join(""):`<p class="note">${esc(T("You haven't bought anything yet."))}</p>`;
}
$("shopList").addEventListener("click",e=>{const b=e.target.closest(".buyNow");if(!b)return;const l=S.listings.find(x=>x.id===b.dataset.id);if(!l)return;
  if(!need("member",T("Sign up or log in to buy. You get 7 days of full access, free.")))return;
  if(l.farmerId===me){openModal(mhead(T("This is your own listing"))+`<p>${esc(T("You can't buy your own crop."))}</p>`);return}
  let q=Math.max(l.minKg||1,Math.min(l.kgLeft,1000));
  openModal(mhead(cn(l.crop))+`<p class="note">${esc(l.farmerName||"")} · ${esc((l.place||{}).label||"")} · ${esc(R2(l.price))}/kg</p>
    <label for="bqV">${esc(T("How many kilograms?"))}</label><div class="step"><button id="bqM" aria-label="Less">−</button><input id="bqV" type="number" inputmode="numeric" min="${l.minKg||1}" max="${l.kgLeft}" value="${q}"><button id="bqP" aria-label="More">+</button></div>
    <div class="quick" id="bqQ"><button data-v="${l.minKg||100}">${esc(T("Minimum"))}</button><button data-v="${l.kgLeft}">${esc(T("Everything"))} (${esc(kg(l.kgLeft))})</button></div>
    <div class="okb" id="bqSum" style="margin-top:12px"></div><div class="msg bad" id="bqMsg"></div><button id="bqGo" style="width:100%;margin-top:12px">${esc(T("Go to checkout"))}</button>`);
  const upd=()=>{$("bqV").value=q;const r=buyerRate(q*l.price,"eft");$("bqSum").textContent=`${kg(q)} × ${R2(l.price)} = ${R(q*l.price)} + ${r}% ${T("HarvestPool service fee")} = ${R(q*l.price*(1+r/100))}.`};upd();
  $("bqV").oninput=e=>{q=Math.round(+e.target.value||0);const r=buyerRate(q*l.price,"eft");$("bqSum").textContent=`${kg(q)} × ${R2(l.price)} = ${R(q*l.price)} + ${r}% ${T("HarvestPool service fee")} = ${R(q*l.price*(1+r/100))}.`};
  $("bqM").onclick=()=>{q=Math.max(l.minKg||1,q-100);upd()};$("bqP").onclick=()=>{q=Math.min(l.kgLeft,q+100);upd()};
  $("bqQ").onclick=e=>{const b=e.target.closest("button");if(b){q=+b.dataset.v;upd()}};
  $("bqGo").onclick=()=>{if(q<(l.minKg||1)){$("bqMsg").textContent=T("The farmer's smallest order is")+" "+kg(l.minKg);return}if(q>l.kgLeft){$("bqMsg").textContent=T("Only")+" "+kg(l.kgLeft)+" "+T("available");return}
    checkout({title:`${kg(q)} ${cn(l.crop)} · ${l.farmerName||""}`,goods:q*l.price,feeBase:q*l.price,kind:"direct",meta:{listingId:l.id,kg:q},lines:[[`${kg(q)} × ${R2(l.price)}`,q*l.price]],note:T("Your money is held in escrow until you confirm you received the crop."),
      onPaid:async rec=>{const fresh=S.listings.find(x=>x.id===l.id)||l;const left=Math.max(0,(+fresh.kgLeft||0)-q);
        await put("directSales",uid("d"),{listingId:l.id,farmerId:l.farmerId,farmerName:l.farmerName||"",buyerId:me,buyerName:(member()||{}).name||"",crop:l.crop,kg:q,price:l.price,goods:r2(q*l.price),ref:rec.ref,status:"escrow",created:Date.now()});
        await patch("listings",l.id,{kgLeft:left,status:left<=0?"sold":"open"})}})};
});
$("myBuys").addEventListener("click",async e=>{const b=e.target.closest(".recv");if(!b)return;b.disabled=true;try{await patch("directSales",b.dataset.id,{status:"released",releasedAt:Date.now()})}catch(err){b.disabled=false}});

/* ===== SPOIL CLOCK ===== */
let CC={crop:"avocado",store:"amb",otherName:"",otherDays:0};
{const d=new Date();d.setDate(d.getDate()-3);$("cDate").value=ymd(d)}
function renderClockPick(){
  $("cCrops").innerHTML=cropGrid("ccG",CC.crop,44);bindCropGrid("ccG",k=>{CC.crop=k;renderClockPick();renderClock()});
  $("cStore").innerHTML=[["amb","Shade, no cooling"],["cool","Clay cooler or sealed bag"],["cold","Cold room"],["other","Other"]].map(([v,l])=>`<button data-v="${v}" class="${CC.store===v?"on":""}">${esc(T(l))}</button>`).join("");
  $("cStoreOther").hidden=CC.store!=="other";
}
$("cStore").onclick=e=>{const b=e.target.closest("button");if(!b)return;CC.store=b.dataset.v;renderClockPick();if(CC.store==="other")$("cStoreName").focus();renderClock()};
$("cStoreName").oninput=e=>{CC.otherName=clean(e.target.value,40);renderClock()};
$("cStoreDays").oninput=e=>{CC.otherDays=Math.max(0,+e.target.value||0);renderClock()};
["cKg","cDate"].forEach(i=>$(i).addEventListener("input",renderClock));
let clock={};
function renderClock(){
  const c=getCrop(CC.crop),k=+$("cKg").value||0,age=Math.max(0,days($("cDate").value||today(),today()));
  const life=Math.max(1,CC.store==="other"?(CC.otherDays||c.amb):c[CC.store]),remain=Math.max(0,life-age),q=Math.max(0,1-(age/life)**2),val=k*c.p;
  $("cRing").innerHTML=ring(remain,life,remain/life>.5?"#2c8a4a":remain/life>.2?"#f2b705":"#d6452b",remain+"d");
  $("cDays").textContent=remain+" "+T("days left");
  $("cSub").textContent=`${cn(CC.crop)}: ${T("about")} ${life} ${T("days in")} ${CC.store==="other"?(CC.otherName||T("your storage")):T("this storage")}. ${T("Best kept at")} ${c.t}. ${T("Picked")} ${age} ${T("days ago.")}`;
  $("cVal").innerHTML=`${esc(T("Worth about"))} <b>${R(val*q)}</b> ${esc(T("now"))}. <span style="color:var(--rust);font-weight:700">${R(val*(1-q))} ${esc(T("already lost to ageing."))}</span>${c.custom?`<div class="note">${esc(T("Custom crop: shelf life and price are rough guesses."))}</div>`:""}`;
  const ps=S.pools.filter(p=>p.status==="open"&&p.crop===CC.crop).map(p=>({p,d:days(today(),p.window),f:fill(p)})).filter(x=>x.d>=0&&x.f.left>0).sort((a,b)=>a.d-b.d);
  const fit=ps.find(x=>x.d<=remain*.85),coldLeft=Math.max(0,c.cold-age),fitCold=CC.store!=="cold"&&ps.find(x=>x.d<=coldLeft*.85);
  let rec;
  if(fit)rec=`<b>${esc(T("Join an order."))}</b> ${esc(fit.p.buyer)} ${esc(T("wants it in"))} ${fit.d} ${esc(T("days at"))} ${esc(R2(fit.p.price))}/kg. ${esc(T("Your crop will last. You'd get about"))} ${R(Math.min(k,fit.f.left)*fit.p.price)}.`;
  else if(fitCold)rec=`<b>${esc(T("Book a cold room, then join an order."))}</b> ${esc(T("Cold storage gives you about"))} ${coldLeft} ${esc(T("days, enough for"))} ${esc(fitCold.p.buyer)}.`;
  else if(remain<=Math.max(2,life*.25))rec=`<b>${esc(T("Sell to processors now."))}</b> ${esc(T("Not enough time left for fresh buyers. Processors can use it for"))} ${esc(c.sec)}.`;
  else rec=`<b>${esc(T("Sell fresh nearby within"))} ${remain} ${esc(T("days"))}</b>, ${esc(T("or cool it to"))} ${esc(c.t)} ${esc(T("to wait for a buyer."))}`;
  $("cRec").innerHTML=rec;clock={crop:CC.crop,kg:k,c,q};
}
$("cHear").onclick=()=>say($("cDays").textContent+". "+$("cVal").innerText+" "+$("cRec").innerText);
$("cSec").onclick=async()=>{const m=$("cMsg");m.className="msg bad";
  if(!need("member",T("Create a free account to sell to processors.")))return;
  const f=farmer(me);if(!f||!f.hash){m.textContent=T("First save your farm record on the Farmer page.");return}
  if(!(clock.kg>0))return;const price=+(clock.c.p*.35*Math.max(.3,clock.q)).toFixed(2);
  try{await put("seconds",uid("x"),{crop:clock.crop,kg:clock.kg,price,farmerId:me,use:clock.c.sec,status:"open",created:Date.now()});m.className="msg";m.textContent=T("Listed for processors at")+" "+R2(price)+"/kg."}catch(e){m.textContent=T("Couldn't list. Try again.")}};
function renderStorage(){
  $("stList").innerHTML=S.storage.length?S.storage.map(s=>{const used=S.bookings.filter(b=>b.storageId===s.id).reduce((a,b)=>a+(+b.pallets||0),0),free=Math.max(0,s.pallets-used);
    return`<div class="st-item"><svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="10" width="36" height="30" rx="4" fill="#4fb0c6"/><path d="M24 16v18M16 20l16 10M32 20L16 30" stroke="#fff" stroke-width="2.5"/></svg><div><b>${esc(s.name)}</b><div class="note">${esc(s.region)} · ${esc(s.temp)} · ${esc(free)} ${esc(T("pallets free"))} · ${esc(R2(s.rate))}/${esc(T("pallet/day"))}</div></div><button class="book" data-id="${esc(s.id)}" ${free?"":"disabled"}>${esc(T("Book"))}</button></div>`}).join(""):`<p class="note">${esc(T("No cold rooms listed yet."))}</p>`;
}
$("stList").addEventListener("click",e=>{const b=e.target.closest(".book");if(!b)return;const s=S.storage.find(x=>x.id===b.dataset.id),k=+$("cKg").value||500,pallets=Math.max(1,Math.ceil(k/500)),d=14,goods=pallets*d*s.rate;
  checkout({title:s.name,goods,kind:"storage",note:T("The cold room pays HarvestPool's commission, so you pay only the room rate."),meta:{storageId:s.id,pallets,days:d},lines:[[`${pallets} ${T("pallets")} × ${d} ${T("days")} × ${R2(s.rate)}`,goods]],onPaid:async rec=>{await put("bookings",uid("b"),{storageId:s.id,farmerId:me,pallets,days:d,rate:s.rate,crop:CC.crop,kg:k,ref:rec.ref,created:Date.now()});CC.store="cold";renderClockPick();renderClock();$("sMsg").className="msg";$("sMsg").textContent=`${T("Booked")} ${pallets} ${T("pallets for 14 days at")} ${s.name}.`}})});
$("sLocBox").innerHTML=locHTML("sLoc",T("Address"));bindLoc("sLoc");
$("sGo").onclick=async()=>{const L=LOC.sLoc||{},s={name:clean($("sName").value),region:L.label||"",lat:r2(L.lat),lng:r2(L.lng),temp:clean($("sTemp").value,30)||"2–8 °C",pallets:Math.round(+$("sPal").value),rate:+$("sRate").value,owner:me,created:Date.now()},m=$("sMsg");
  if(!need("member",T("Create a free account to list your cold room.")))return;
  if(!s.name||!s.region||!(s.pallets>0)||!(s.rate>0)){m.className="msg bad";m.textContent=T("Fill in name, address, pallets and rate.");return}
  try{await put("storage",uid("s"),s);m.className="msg";m.textContent=T("Listed. Farmers can book it now.");["sName","sTemp","sPal","sRate","sLoc"].forEach(i=>$(i).value="");LOC.sLoc=null;drawMap("sLoc")}catch(e){m.className="msg bad";m.textContent=T("Couldn't list. Try again.")}};

/* ===== PLANS ===== */
let planGroup="farmer";
const SEC=[["Secure sign-in","Your identity comes from a verified sign-in on your device. There are no HarvestPool passwords to steal or guess.","At launch: phone number plus a one-time SMS or WhatsApp code, with optional fingerprint unlock."],["Private by default","Phone numbers and exact farm locations are stored privately. Only you can read them. Public records show your area to about 1 km.","Data handled under POPIA, South Africa's privacy law, with consent recorded at sign-up."],["Only you can change your records","Database rules let each member change only their own profile and farm record. Fees can only be changed by the platform owner.","Every write is checked by the server, not just by the app."],["Money held in escrow","The buyer's deposit is held until the goods pass inspection, then released to the farms.","At launch: a licensed payment provider and an escrow partner bank. HarvestPool never stores card numbers."],["Tamper-evident records","Farm records, deal steps and receipts are sealed with SHA-256 fingerprints, each linked to the one before.","Anyone can check that a record hasn't been changed after the fact."],["Safe app code","Everything people type is treated as plain text, never code. Inputs are length-limited and checked.","Encrypted HTTPS everywhere, with regular security testing before launch."]];
function renderPlans(){
  $("planSeg").innerHTML=[["farmer","Farmers"],["buyer","Buyers"],["partner","Storage and processors"]].map(([k,l])=>`<button data-g="${k}" class="${planGroup===k?"on":""}">${esc(T(l))}</button>`).join("");
  const a=member();
  $("planCards").innerHTML=PLANS[planGroup].map(p=>{const cur=a&&a.plan===p.k;return`<div class="plan ${p.hot?"hot":""}">${p.hot?`<span class="chip" style="background:var(--maize);color:#1b1400;align-self:flex-start">${esc(T("Most popular"))}</span>`:""}<h3 style="margin:0">${esc(T(p.n))}</h3><div class="pp">${p.p?R(p.p):esc(T("Free"))}<small>${p.p?" / "+esc(T("month")):""}</small></div>${p.p?`<div class="note">${R(p.p*10)} / ${esc(T("year"))}</div>`:""}<ul>${p.f.map(x=>`<li>${esc(T(x))}</li>`).join("")}</ul>
    ${IOS_APP&&a&&p.p?(cur&&access()==="paid"?`<span class="chip">${esc(T("Your plan"))}</span>`:""):`<button class="${p.hot?"":"ghost"} pick" data-k="${p.k}" ${cur&&access()==="paid"?"disabled":""}>${esc(!a?T("Start 7 days free"):cur&&access()==="paid"?T("Your plan"):p.p?T("Choose"):T("Switch to free"))}</button>`}</div>`}).join("");
  {const F=F_();const rows=[
    ["Farmers",F.farmer+"%",T("Only when you're paid.")+" "+T("Free on sales under")+" "+R(F.small)+". "+T("Never more than")+" "+R(F.cap)+" "+T("a sale.")+" "+T("No fee on sales to processors."),T("A fresh produce market takes about 12.5%: 5% for the market and 7.5% for the agent. Here you keep about R10 more of every R100.")],
    ["Buyers",F.buyer+"%",T("Added at checkout.")+" "+(F.buyer-.5)+"% "+T("on orders over R250,000")+", "+(F.buyer-1)+"% "+T("over R1 million")+". "+T("Business plan")+" −0.5%, "+T("Exporter plan")+" −1%. +"+F.card+"% "+T("by card."),T("Pays for escrow protection, one contract instead of many farms, inspection, and proof of origin for importers. Sourcing trips and middlemen cost far more.")],
    ["Cold rooms",F.storage+"%",T("Commission on bookings, taken from the room's payout. Farmers pay only the room rate."),T("Fills empty space the room is already paying to keep cold.")]];
   const mk=R(87500),hp=R(farmerNet(100000));
   $("feeTable").innerHTML=rows.map(([w,p,d,y])=>`<div class="fz"><b>${esc(T(w))}</b><span class="pc2">${esc(p)}</span><div>${esc(d)}</div><div class="why2">${esc(y)}</div></div>`).join("")+
   `<div class="panel"><b>${esc(T("What a farmer receives from a R100,000 sale"))}</b><div class="cmp"><div>${esc(T("Fresh produce market"))} <b>${mk}</b><span style="display:block;height:22px;border-radius:6px;width:87.5%;background:var(--mute);margin-top:4px"></span></div><div>HarvestPool <b>${hp}</b><span style="display:block;height:22px;border-radius:6px;width:${(farmerNet(100000)/1000).toFixed(1)}%;background:var(--good);margin-top:4px"></span></div></div></div>`}
  $("secList2").innerHTML=SEC.map(([h,a,b])=>`<div><b>${esc(T(h))}</b>${esc(T(a))}<div class="note" style="margin-top:6px">${esc(T(b))}</div></div>`).join("");
}
$("planSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;planGroup=b.dataset.g;renderPlans()};
$("planCards").onclick=e=>{const b=e.target.closest(".pick");if(!b)return;if(!member()){openAuth("signup",T("Start with 7 days of full access, free."));return}buyPlan(b.dataset.k)};

/* ===== GUIDED TOUR ===== */
const TOURS={
 farmer:[
  {v:"start",el:".roles .role:first-child",t:"Sell with other farms",d:"Tap I grow food to join a group order. Many small farms fill one big order together and everyone gets the same price."},
  {v:"start",el:"#board",t:"Buyers looking for food",d:"These are live orders. Each colour in the bar is a farm that has joined. Swipe to see more, and press Hear to listen."},
  {v:"farmer",el:"#fw",t:"Answer with pictures",d:"Say who you are, pin your farm on the map, and answer yes or no about how you farm. A higher farm score unlocks better buyers."},
  {v:"farmer",el:"#fw",t:"See what you'll earn",d:"Pick your crop, how much and when it's ready. HarvestPool shows the buyers that fit and exactly what you'll get after fees."},
  {v:"sell",el:"#sw",t:"Or sell on my own",d:"Prefer your own price? Put your crop in the Farm shop. Buyers pay into escrow, and you're paid when they confirm."},
  {v:"preserve",el:".clock",t:"Don't let it spoil",d:"The spoil clock shows how many days your crop has left, then suggests a buyer, a cold room or a processor before it goes off."},
  {v:"farmer",el:"#fab",t:"Talk instead of typing",d:"Press the microphone and speak in your own language. The helper finds buyers for you, and nothing is sold until you tap Confirm."},
  {v:"farmer",el:"#lang",t:"Your language",d:"Change the language here at any time. isiZulu, Afrikaans and Sesotho are built in."},
  {v:"farmer",el:"#acct",t:"Start free",d:"Sign up with your phone number to get 7 days of full access, with no card needed."}],
 buyer:[
  {v:"start",el:".roles .role.b",t:"Buy from many farms at once",d:"Tap I buy food to post an order. Small farms join until your order is full."},
  {v:"buyer",el:"#bw",t:"Three taps to order",d:"Pick a crop, then the amount, delivery place and date, then your price and farm standard. You pay nothing until the order is full."},
  {v:"buyer",el:"#supply",t:"See who's ready to sell",d:"Farmers list crops before harvest. Tap Order to build an order around what's ready."},
  {v:"shop",el:"#shopList",t:"Or buy straight from one farm",d:"The Farm shop shows each farmer's own price, distance and farm score. Your money is held until you confirm you received the goods."},
  {v:"buyer",el:"#orders",t:"One button for the next step",d:"Pay the deposit when the order is full, confirm delivery after inspection, then release the balance. Pay in rand or your own currency."},
  {v:"buyer",el:"#tPool",open:1,t:"Proof of origin",d:"Copy a pack showing every farm, its field and each step of the deal. Importers and EU rules ask for this."},
  {v:"plans",el:"#feeTable",t:"Clear, fair fees",d:"Buyers pay a 3% service fee at checkout, less on big orders and Business plans. There are no hidden costs."},
  {v:"buyer",el:"#fab",t:"Ask the helper",d:"Say what you need, for example 20 tonnes of oranges for Europe next month, and the helper sets up the order for you to confirm."},
  {v:"buyer",el:"#acct",t:"Start free",d:"Sign up with your phone number to get 7 days of full access, with no card needed."}]
};
TOURS.all=[...TOURS.farmer.slice(0,-1),...TOURS.buyer.slice(1,-2),{v:"plans",el:"#planCards",t:"Plans for everyone",d:"Free plans cover the basics. Pro and Business unlock the helper, photo checks, proof packs and unlimited orders."},TOURS.farmer[TOURS.farmer.length-1]];
let TOUR=null,tI=0,tPrevFocus=null;
function tourTarget(st){
  const mob=matchMedia("(max-width:760px)").matches;
  const els=[...document.querySelectorAll(st.el)].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==="fixed");
  if(st.el==="#lang"&&mob&&!els.length)return null;
  return els[0]||null;
}
function startTour(kind){
  $("tourToast").hidden=true;ls.set("hp_toured","1");closeModal();$("sheet").classList.remove("on");
  if(!kind){tPrevFocus=document.activeElement;showChooser();return}
  TOUR=TOURS[kind];tI=0;$("tour").hidden=false;tourStep();
}
function showChooser(){
  $("tour").hidden=false;$("tHole").className="hole none";
  const c=$("tCard");c.style.top="50%";c.style.transform="translate(-50%,-50%)";
  c.innerHTML=`<div class="tstep">${esc(T("Take a tour"))}</div><h3 id="tTitle">${esc(T("What would you like to learn?"))}</h3><p>${esc(T("Pick one. It takes about a minute, and you can stop at any time."))}</p>
  <div class="choices"><button data-k="farmer">${icon("citrus",36)}<span><b>${esc(T("I grow food"))}</b><br><span class="note">${esc(T("Selling, prices, saving your crop"))}</span></span></button>
  <button data-k="buyer">${icon("tomato",36)}<span><b>${esc(T("I buy food"))}</b><br><span class="note">${esc(T("Ordering, paying safely, proof of origin"))}</span></span></button>
  <button data-k="all">${icon("other",36)}<span><b>${esc(T("Show me everything"))}</b><br><span class="note">${esc(T("The full tour, about 3 minutes"))}</span></span></button></div>
  <div class="tnav" style="margin-top:12px"><button class="skip" id="tSkip">${esc(T("Not now"))}</button></div>`;
  c.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>startTour(b.dataset.k));$("tSkip").onclick=endTour;c.querySelector("[data-k]").focus();
}
function endTour(){TOUR=null;$("tour").hidden=true;try{tts&&tts.stop&&tts.stop()}catch(e){}if(tPrevFocus&&tPrevFocus.focus)tPrevFocus.focus()}
function tourStep(){
  const st=TOUR[tI];const want="#"+st.v;
  if((location.hash||"#start")!==want){location.hash=want}
  setTimeout(()=>{if(st.open){const d=document.querySelector(st.el);const det=d&&d.closest("details");if(det)det.open=true}const el=tourTarget(st);if(el&&getComputedStyle(el).position!=="fixed"&&!el.closest("header .top")){const tall=el.getBoundingClientRect().height>innerHeight*.5;el.scrollIntoView({block:tall?"start":"center"})}setTimeout(()=>placeTour(),260)},120);
  const c=$("tCard"),last=tI===TOUR.length-1;
  c.innerHTML=`<div class="tstep">${esc(T("Step"))} ${tI+1} / ${TOUR.length}</div><h3 id="tTitle">${esc(T(st.t))}</h3><p id="tText">${esc(T(st.d))}</p>
  <div class="tdots">${TOUR.map((_,i)=>`<i class="${i<=tI?"on":""}"></i>`).join("")}</div>
  <div class="tnav"><button class="skip" id="tSkip">${esc(T(last?"Close":"Skip tour"))}</button><div class="grp">${tts?`<button class="ghost" id="tHear" aria-label="${esc(T("Hear"))}">${esc(T("Hear"))}</button>`:""}${tI?`<button class="ghost" id="tBack">${esc(T("Back"))}</button>`:""}<button id="tNext">${esc(T(last?"Finish":"Next"))}</button></div></div>`;
  $("tSkip").onclick=endTour;$("tNext").onclick=()=>{if(last){endTour();if(!member())openAuth("signup",T("You've seen how it works. Start your 7 days of full access, free."))}else{tI++;tourStep()}};
  if($("tBack"))$("tBack").onclick=()=>{tI--;tourStep()};
  if($("tHear"))$("tHear").onclick=()=>say(T(st.t)+". "+T(st.d));
  $("tNext").focus();
}
function placeTour(){
  if(!TOUR)return;const st=TOUR[tI],el=tourTarget(st),hole=$("tHole"),c=$("tCard");
  c.style.transform="translateX(-50%)";
  if(!el){hole.className="hole none";c.style.top=Math.max(16,(innerHeight-c.offsetHeight)/2)+"px";return}
  const r=el.getBoundingClientRect(),pad=6,top=Math.max(4,r.top-pad),left=Math.max(4,r.left-pad),w=Math.min(innerWidth-8,r.width+pad*2);let hgt=Math.min(innerHeight-8-top,r.height+pad*2);
  const chh=c.offsetHeight;if(top+hgt>innerHeight-chh-28&&top<innerHeight-chh-28-80)hgt=Math.max(80,innerHeight-chh-28-top);
  hole.className="hole";Object.assign(hole.style,{top:top+"px",left:left+"px",width:w+"px",height:hgt+"px"});
  const ch=c.offsetHeight,below=innerHeight-(top+hgt),above=top;
  let y;if(below>=ch+20)y=top+hgt+12;else if(above>=ch+20)y=top-ch-12;else y=innerHeight-ch-16;
  c.style.top=Math.min(innerHeight-ch-12,Math.max(12,y))+"px";
}
addEventListener("resize",()=>{if(TOUR)placeTour()});
addEventListener("scroll",()=>{if(TOUR)placeTour()},{passive:true});
document.addEventListener("keydown",e=>{if($("tour").hidden)return;if(e.key==="Escape"){e.stopPropagation();endTour()}if(TOUR&&e.key==="ArrowRight"&&$("tNext"))$("tNext").click();if(TOUR&&e.key==="ArrowLeft"&&$("tBack"))$("tBack").click()},true);
$("tour").querySelector(".blk").addEventListener("click",e=>e.stopPropagation());
$("tourBtn").onclick=()=>startTour();
$("toastGo").onclick=()=>startTour();$("toastNo").onclick=()=>{$("tourToast").hidden=true;ls.set("hp_toured","1")};
setTimeout(()=>{if(!ls.get("hp_toured")&&$("tour").hidden&&!$("modal").classList.contains("on"))$("tourToast").hidden=false},2500);

/* ===== MOBILE: more menu & install ===== */
let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e});
const isStandalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function installApp(){
  if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.finally(()=>{deferredInstall=null;closeModal()});return}
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  openModal(mhead(T("Install the app"))+(isStandalone()?`<p>${esc(T("HarvestPool is already installed on this device."))}</p>`:
    `<p>${esc(T("Add HarvestPool to your home screen. It opens like an app, even with a weak signal."))}</p><ol>${(ios?["Tap the Share button at the bottom of Safari.","Choose Add to Home Screen.","Tap Add."]:["Tap ⋮ at the top of your browser.","Choose Install app or Add to Home screen.","Tap Install."]).map(x=>`<li>${esc(T(x))}</li>`).join("")}</ol>${PLATFORM==="server"?"":`<p class="note">${esc(T("Installing works on HarvestPool's own website, not inside this preview."))}</p>`}`));
}
const MORE=[["#farmer","Group orders",'<path d="M3 17h18M5 17V9l7-4 7 4v8"/>'],["#preserve","Save my crop",'<circle cx="12" cy="13" r="7"/><path d="M12 9v4l3 2M9 3h6"/>'],["#plans","Plans and fees",'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16"/>'],["#why","Why HarvestPool",'<circle cx="12" cy="12" r="9"/><path d="M12 16v-1M12 12c0-2 3-2 3-4.5S13 4 12 4"/>'],["#owner","Platform",'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>']];
$("moreBtn").onclick=()=>{
  openModal(mhead(T("More"))+`<div class="mlist">${MORE.map(([h,l,p])=>`<a href="${h}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>${esc(T(l))}</a>`).join("")}
  <button type="button" id="mAcct"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>${esc(member()?T("My account"):T("Sign up / Log in"))}</button>
  <button type="button" id="mLang"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>${esc(T("Language"))}: ${esc(LANG)}</button>
  <button type="button" id="mTour"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg>${esc(T("Take a tour"))}</button>
  ${NATIVE?"":`<button type="button" id="mInst"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 7v8M9 12l3 3 3-3"/></svg>${esc(T("Install the app"))}</button>`}</div>`);
  $("mbox").querySelectorAll(".mlist a").forEach(a=>a.addEventListener("click",()=>closeModal()));
  $("mAcct").onclick=()=>{closeModal();member()?openAccount():openAuth(ACC?"login":"signup")};
  $("mLang").onclick=()=>{closeModal();window.scrollTo({top:0,behavior:"smooth"});setTimeout(()=>$("lang").focus(),300)};
  if($("mInst"))$("mInst").onclick=()=>installApp();
  $("mTour").onclick=()=>{closeModal();startTour()};
};

/* ===== OWNER ===== */
let feeTimer;
const FEEFIELDS=[["buyer","Buyer service fee %",0,10,.5],["card","Extra when paying by card %",0,5,.5],["farmer","Farmer fee %",0,10,.5],["cap","Farmer fee cap per sale (R)",0,100000,100],["small","No farmer fee on sales under (R)",0,100000,500],["storage","Cold-room commission %",0,30,1]];
function renderOwner(){
  const can=isOwner||mode==="demo",F=F_();
  if(!$("fee_buyer")){$("fees").innerHTML=FEEFIELDS.map(([k,l,a,b,st])=>`<label for="fee_${k}">${esc(l)}</label><input id="fee_${k}" type="number" min="${a}" max="${b}" step="${st}">`).join("")+`<p class="note" id="feeNote"></p>`;
    $("fees").addEventListener("input",e=>{const k=e.target.id.replace("fee_","");if(!(k in FEE_DEFAULT))return;const v=+e.target.value;if(!isFinite(v)||v<0)return;S.fees={...F_(),[k]:v};renderBA();renderSim();renderShare();clearTimeout(feeTimer);feeTimer=setTimeout(()=>{if(db)db.doc("settings/fees").set({...F_()}).catch(()=>{$("feeNote").textContent="Only the platform owner can change fees."});else saveLocal()},700)})}
  FEEFIELDS.forEach(([k])=>{const i=$("fee_"+k);if(document.activeElement!==i)i.value=F[k];i.disabled=!can});
  $("feeNote").textContent=can?"Changes apply to new checkouts.":"Only the platform owner can change fees.";
  const pays=S.payments,buyerFees=pays.reduce((s,p)=>s+(+p.fee||0),0),subs=pays.filter(p=>p.kind==="plan").reduce((s,p)=>s+(+p.total||0),0);
  const stor=pays.filter(p=>p.kind==="storage").reduce((s,p)=>s+(+p.goods||0)*F.storage/100,0);
  const farmFees=S.pools.filter(p=>p.status==="paid").reduce((s,p)=>s+pledgesOf(p.id).reduce((t,l)=>t+farmerFee(l.kg*p.price),0),0)+S.directSales.filter(d=>d.status==="released").reduce((s,d)=>s+farmerFee(+d.goods||0),0);
  const processing=pays.reduce((s,p)=>s+(+p.total||0)*(p.method==="card"?.032:.015),0);
  const held=S.pools.filter(p=>p.status==="locked"||p.status==="delivered").reduce((s,p)=>s+money(p).dep,0)+S.directSales.filter(d=>d.status==="escrow").reduce((s,d)=>s+(+d.goods||0),0);
  const gmv=S.pools.filter(p=>p.status==="paid").reduce((s,p)=>s+value(p),0)+S.directSales.filter(d=>d.status==="released").reduce((s,d)=>s+(+d.goods||0),0);
  const mem=S.members,trials=mem.filter(m=>(m.trialEnds||0)>Date.now()&&!((m.paidUntil||0)>Date.now())).length,paid=mem.filter(m=>(m.paidUntil||0)>Date.now()).length;
  const gross=buyerFees+farmFees+stor+subs;
  $("oHead").textContent=`${T("You've earned")} ${R(gross)} ${T("without touching a crate.")}`;
  $("kpis").innerHTML=[["lead","Total earned",R(gross)],["","Buyer service fees",R(buyerFees)],["","Farmer fees",R(farmFees)],["","Cold-room commission",R(stor)],["","Subscriptions",R(subs)],["","Estimated payment costs","−"+R(processing)],["","Held in escrow now",R(held)],["","Trade completed",R(gmv)],["","Members",`${mem.length} · ${trials} on trial · ${paid} paying`]].map(([c,l,v])=>`<div class="kpi ${c}"><div class="note" style="${c?"color:inherit":""}">${esc(l)}</div><div class="big" style="${l==="Members"?"font-size:20px":""}">${esc(v)}</div></div>`).join("");
  renderShare();loadRequests();
  if($("adminTools"))$("adminTools").hidden=!(PLATFORM==="server"&&isOwner);
  $("payList").innerHTML=[...pays].sort((a,b)=>(b.created||0)-(a.created||0)).slice(0,6).map(p=>`<div class="row" style="justify-content:space-between;font-size:14px;border-bottom:1px solid var(--line);padding:6px 0"><span>${esc(p.ref)} · ${esc(p.kind||"")}</span><span><b>${esc(R2(p.total||0))}</b>${p.currency&&p.currency!=="ZAR"?` (${esc(p.currency)} ${esc(p.totalInCurrency)})`:""}${+p.fee?` · fee ${esc(R2(p.fee))}`:""}</span></div>`).join("")||`<p class="note">${esc(T("No payments yet."))}</p>`;
  renderSim();
}
let REQS=[],reqSub=false;
async function loadRequests(){
  if(!(isOwner||mode==="demo"))return;
  try{
    if(PLATFORM==="server"){REQS=(await api("GET","api/requests")).requests||[];renderRequests()}
    else if(db){if(!reqSub){reqSub=true;db.collection("dataRequests").onSnapshot(sn=>{REQS=sn.docs.map(d=>({...d.data(),id:d.id}));renderRequests()},()=>{})}}
    else{REQS=JSON.parse(ls.get("hp_requests")||"[]").map((r,i)=>({...r,id:"l"+i}));renderRequests()}
  }catch(e){}
}
function renderRequests(){
  const el=$("reqList");if(!el)return;const open=REQS.filter(r=>r.status!=="done").sort((a,b)=>(a.due||0)-(b.due||0));
  el.innerHTML=open.length?open.map(r=>{const left=Math.ceil(((r.due||0)-Date.now())/864e5);return`<div class="st-item" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${esc((REQ_TYPES.find(t=>t[0]===r.type)||[,r.type])[1])}</b> · ${esc(r.name||r.uid||"")}<div class="note">${esc(r.text||"")}</div><div class="note" style="${left<7?"color:var(--rust);font-weight:700":""}">Reply due in ${left} days (${new Date(r.due).toLocaleDateString("en-ZA")})</div></div><button class="ghost reqDone" data-id="${esc(r.id)}">Mark answered</button></div>`}).join(""):`<p class="note">No open requests.</p>`;
}
document.addEventListener("click",async e=>{const b=e.target.closest(".reqDone");if(!b)return;b.disabled=true;try{
  if(PLATFORM==="server"){await api("POST","api/requests/update",{id:b.dataset.id,status:"done"});loadRequests()}
  else if(db){await db.doc("dataRequests/"+b.dataset.id).update({status:"done",doneAt:Date.now()})}
  else{const a=JSON.parse(ls.get("hp_requests")||"[]");const i=+b.dataset.id.slice(1);if(a[i])a[i].status="done";ls.set("hp_requests",JSON.stringify(a));loadRequests()}}catch(err){b.disabled=false}});
function renderShare(){const F=F_();$("share").innerHTML=`On a R100 000 sale paid by bank: the buyer pays <b>${R(100000*(1+F.buyer/100))}</b>, the farmer receives <b>${R(farmerNet(100000))}</b>, and you keep about <b>${R(100000*F.buyer/100+farmerFee(100000)-100000*(1+F.buyer/100)*.015)}</b> after a 1.5% bank-payment cost. Through a fresh produce market, the same farmer would receive about R87 500.`}
function renderSim(){
  const F=F_(),n=+$("sim1").value||0,t=+$("sim2").value||0,p=+$("sim3").value||0,pro=(+$("sim4").value||0)/100,biz=+$("sim5").value||0;
  const gmv=n*t*1000*p,bf=gmv*F.buyer/100,ff=gmv*F.farmer/100*.85,fs=n*pro*79*12,bs=biz*1299*12,proc=gmv*(1+F.buyer/100)*.0175;
  const rows=[["Buyer service fees",bf],["Farmer fees",ff],["Farmer Pro",fs],["Buyer Business",bs]],mx=Math.max(1,...rows.map(r=>r[1]));
  $("simBars").innerHTML=rows.map(([l,v])=>`<div class="br"><span style="background:none;height:auto">${esc(T(l))}</span><span style="width:${(v/mx*100).toFixed(1)}%"></span><b>${R(v)}</b></div>`).join("")+`<div class="br"><span style="background:none;height:auto">${esc(T("Payment costs"))}</span><span style="width:${(proc/mx*100).toFixed(1)}%;background:var(--rust)"></span><b>−${R(proc)}</b></div><div class="br"><b>${esc(T("Per year, after payment costs"))}</b><span style="background:none"></span><b style="font-size:22px">${R(bf+ff+fs+bs-proc)}</b></div>`;
  $("simNote").textContent=`Trade: ${R(gmv)} a year. Assumes 85% of sales are big enough for the farmer fee, and payment costs of about 1.75% (mostly bank payments). Planning figures, not a forecast.`;
}
["sim1","sim2","sim3","sim4","sim5"].forEach(i=>$(i).addEventListener("input",renderSim));

$("revokeAll")&&($("revokeAll").onclick=async()=>{const m=$("adminMsg");if(!$("revokeAll").dataset.sure){$("revokeAll").dataset.sure="1";$("revokeAll").textContent="Tap again to log everyone out";return}
  try{await api("POST","api/admin/revoke-sessions",{});m.textContent="Everyone has been logged out, including you.";setTimeout(()=>location.reload(),1500)}catch(e){m.textContent="Couldn't do that: "+(e.message||e.code)}});
$("auditBtn")&&($("auditBtn").onclick=async()=>{const m=$("auditList");try{const r=await api("GET","api/admin/audit");HOLD=r.hold||null;holdUI();m.innerHTML=(r.events||[]).slice(-60).reverse().map(x=>`<div class="note" style="border-bottom:1px solid var(--line);padding:4px 0">${esc(new Date(x.t).toLocaleString("en-ZA"))} · <b>${esc(x.e)}</b> · ${esc(x.u||"-")} · ${esc(x.ok===false?"failed":"ok")}</div>`).join("")||"No events yet."}catch(e){m.textContent="Couldn't load the log."}});

let HOLD=null;const holdUI=()=>{const b=$("holdBtn");if(b)b.textContent=HOLD?"Stop preserving evidence (on since "+new Date(HOLD.since).toLocaleDateString("en-ZA")+")":"Preserve evidence"};
$("holdBtn")&&($("holdBtn").onclick=async()=>{const m=$("adminMsg");
  try{const r=await api("POST","api/admin/hold",{on:!HOLD,reason:"Incident under investigation"});HOLD=r.hold;holdUI();m.textContent=HOLD?"Evidence is being preserved. Nothing will be deleted automatically.":"Automatic deletion is back on."}catch(e){m.textContent="Couldn't do that: "+(e.message||e.code)}});
$("footPriv").onclick=e=>{e.preventDefault();openPrivacy()};
if(LEGAL.ioEmail&&!/\[/.test(LEGAL.ioEmail))$("footIO").href="mailto:"+LEGAL.ioEmail;else $("footIO").href="privacy.html#contact";

/* ===== HELPER ===== */
let chat=[],role="farmer",voice=false,listening=false,busy=false;
const SUGG={farmer:["I have 3 tonnes of avocados ready in January","How long will my tomatoes last?","Where can I store my crop?","How is my sale going?"],buyer:["I need 20 tonnes of oranges for Europe next month","Which farmers have mangoes?","How does payment work?"]};
async function openSheet(r){if(!need("pro",T("The voice helper is part of the Pro plans and your free trial.")))return;if(!(await aiConsent()))return;role=r||role;$("sheet").classList.add("on");if(!chat.length)addBub("bot",T(role==="buyer"?"Hi! Tell me what you want to buy, how much and by when. I'll set up the order.":"Hi! Tell me what you're growing, how much and when it's ready. I'll find you a buyer."));renderSugg();setTimeout(()=>$("cIn").focus(),50)}
$("fab").onclick=()=>openSheet(location.hash==="#buyer"?"buyer":"farmer");
$("closeSheet").onclick=()=>$("sheet").classList.remove("on");
$("voiceOn").onclick=()=>{voice=!voice;$("voiceOn").setAttribute("aria-pressed",voice);$("voiceOn").textContent=T(voice?"Read aloud: on":"Read aloud: off");if(!voice&&tts)tts.stop()};
function renderSugg(){$("sugg").innerHTML=SUGG[role].map(s=>`<button>${esc(T(s))}</button>`).join("")}
$("sugg").onclick=e=>{const b=e.target.closest("button");if(b){$("cIn").value=b.textContent;send()}};
function addBub(who,text){const d=document.createElement("div");d.className="bub"+(who==="me"?" me":"");d.textContent=text;$("chat").appendChild(d);$("chat").scrollTop=1e9;return d}
function addProp(kind,data){
  const d=document.createElement("div");d.className="prop";
  const t=kind==="sale"?`${T("Join order")}: ${cn(data.p.crop)} · ${kg(data.kg)} → ${data.p.buyer}. ${T("You get about")} ${R(data.kg*data.p.price)}.`:`${T("New order")}: ${data.tonnes} t ${cn(data.crop)} ${T("at")} ${R2(data.price)}/kg → ${T(data.market)}, ${T("by")} ${nice(data.window)}.`;
  d.innerHTML=`<b></b><div class="row"><button class="yes">${esc(T("Confirm"))}</button><button class="ghost no">${esc(T("Cancel"))}</button></div>`;d.querySelector("b").textContent=t;
  d.querySelector(".no").onclick=()=>d.remove();
  d.querySelector(".yes").onclick=async()=>{d.querySelectorAll("button").forEach(b=>b.disabled=true);try{
    if(kind==="sale"){const f=farmer(me);await put("pledges",uid("l"),{poolId:data.p.id,farmerId:me,kg:data.kg,hash:f.hash,created:Date.now()})}
    else await postOrder({...data,buyer:data.buyer||BW.name||(member()||{}).name||"Buyer"});
    d.innerHTML=`<b>✓ ${esc(T("Done"))}</b>`}catch(e){d.querySelectorAll("button").forEach(b=>b.disabled=false)}};
  $("chat").appendChild(d);$("chat").scrollTop=1e9;
}
const CROPENUM=Object.keys(CROPS);
const TOOLS=[
 {name:"find_buyer_orders",description:"List open buyer orders, optionally for one crop key (or 'x:Name' for other crops).",inputSchema:{type:"object",properties:{crop:{type:"string"}}},
  execute:({crop})=>S.pools.filter(p=>p.status==="open"&&(!crop||p.crop===crop)).map(p=>{const f=fill(p);return{order_id:p.id,crop:p.crop,buyer:p.buyer,market:p.market,deliver_to:p.deliverTo||"",price_per_kg:p.price,kg_still_needed:f.left,percent_full:Math.round(f.pct),deliver_by:p.window,min_farm_score:p.minScore||0}})},
 {name:"my_account",description:"The person's account, plan, trial days left, farm record and sales.",inputSchema:{type:"object",properties:{}},
  execute:()=>{const f=farmer(me),a=member()||{};return{plan:a.plan,access:access(),trial_days_left:trialDays(),buyer_service_fee_percent:buyerRate(0,"eft"),card_extra_percent:F_().card,farmer_fee:`${F_().farmer}% of each sale, none under R${F_().small}, max R${F_().cap} per sale`,has_farm_record:!!(f&&f.hash),farm_score:f&&f.score,region:f&&f.region,sales:S.pledges.filter(l=>l.farmerId===me).map(l=>{const p=S.pools.find(x=>x.id===l.poolId)||{};return{crop:p.crop,kg:l.kg,buyer:p.buyer,status:p.status,expected_rand:Math.round(l.kg*(p.price||0))}})}}},
 {name:"shelf_life",description:"How many days a crop has left. storage: none, cooler or cold.",inputSchema:{type:"object",properties:{crop:{type:"string"},days_since_picked:{type:"number"},storage:{type:"string",enum:["none","cooler","cold"]}},required:["crop"]},
  execute:({crop,days_since_picked=0,storage="none"})=>{const c=getCrop(crop);const life=c[{none:"amb",cooler:"cool",cold:"cold"}[storage]||"amb"];return{days_left:Math.max(0,life-days_since_picked),best_temperature:c.t,days_left_in_cold_room:Math.max(0,c.cold-days_since_picked),processor_uses:c.sec,rough_guess:!!c.custom}}},
 {name:"cold_storage",description:"Cold rooms with free space.",inputSchema:{type:"object",properties:{}},execute:()=>S.storage.map(s=>({name:s.name,region:s.region,temperature:s.temp,pallets:s.pallets,rand_per_pallet_per_day:s.rate}))},
 {name:"find_town",description:"Look up a South African town or a world port by name to get its province and coordinates.",inputSchema:{type:"object",properties:{name:{type:"string"}},required:["name"]},execute:({name})=>PLACES.filter(p=>p.name.toLowerCase().includes(String(name).toLowerCase())).slice(0,5)},
 {name:"farmers_ready",description:"Crops farmers have listed as ready to sell.",inputSchema:{type:"object",properties:{crop:{type:"string"}}},execute:({crop})=>S.listings.filter(l=>!crop||l.crop===crop).map(l=>({crop:l.crop,kg:l.kg,ready:l.ready,region:(farmer(l.farmerId)||{}).region,farm_score:(farmer(l.farmerId)||{}).score}))},
 {name:"propose_sale",description:"Show the farmer a Confirm button to join a buyer order. Nothing happens until they tap Confirm.",inputSchema:{type:"object",properties:{order_id:{type:"string"},kg:{type:"number"}},required:["order_id","kg"]},
  execute:({order_id,kg:k})=>{const p=S.pools.find(x=>x.id===order_id),f=farmer(me);if(!p||p.status!=="open")throw new Error("Order not open");if(!f||!f.hash)return{shown:false,reason:"The farmer must first save a farm record on the Farmer page."};if((f.score||0)<(p.minScore||0))return{shown:false,reason:`Farm score ${f.score} is below this buyer's minimum ${p.minScore}.`};const take=Math.max(1,Math.min(Math.round(k),fill(p).left));addProp("sale",{p,kg:take});return{shown:true,kg:take}}},
 {name:"propose_order",description:"Show the buyer a Confirm button to post a new order. market can be any country or region. Nothing happens until they tap Confirm.",inputSchema:{type:"object",properties:{crop:{type:"string",description:"crop key like citrus, or 'x:Name' for other crops"},tonnes:{type:"number"},price_per_kg:{type:"number"},market:{type:"string"},deliver_to:{type:"string"},deliver_by:{type:"string",description:"YYYY-MM-DD"},buyer_name:{type:"string"}},required:["crop","tonnes","market","deliver_by"]},
  execute:({crop,tonnes,price_per_kg,market,deliver_to,deliver_by,buyer_name})=>{addProp("order",{crop,tonnes:Math.max(1,Math.round(tonnes)),price:price_per_kg||getCrop(crop).p,market:clean(market,60),deliverTo:clean(deliver_to||"",120),window:deliver_by,minScore:40,buyer:clean(buyer_name||"")});return{shown:true}}}
];
async function send(){
  const text=clean($("cIn").value,600);if(!text||busy)return;
  if(!sample){addBub("bot",T("The helper isn't available in this view. Use the steps on the page instead."));return}
  $("cIn").value="";addBub("me",text);chat.push({role:"user",content:text});busy=true;$("cSend").disabled=true;
  const bot=addBub("bot","…");
  const sys=`You are the HarvestPool helper in a phone app for South African small farmers and food buyers. The person is a ${role}. Today is ${today()}. Their chosen app language is ${LANG}. Crop keys: ${CROPENUM.join(", ")}; other crops use "x:Name".
Rules: reply in the language the person writes in (or ${LANG} if unclear). Very simple words, at most 3 short sentences. Use the tools for every fact; never invent buyers or prices. 1 tonne = 1000 kg; a crate of fruit is about 15 kg. Farmers pay a ${F_().farmer}% fee only when paid (none on sales under R${F_().small}, max R${F_().cap} per sale); buyers pay a ${fee()}% service fee at checkout (less on big orders and paid buyer plans, +${F_().card}% by card). To sell call propose_sale; to post an order call propose_order. The person must tap Confirm, so never say it is done. If a farmer has no farm record, tell them to tap "I grow food" first. Money in rand (R). Never ask for card numbers, PINs or passwords.`;
  const msgs=chat.slice(-12).map((m,i)=>i===0?{role:"user",content:sys+"\n\nPerson: "+m.content}:m);
  if(msgs[0].role!=="user")msgs.shift();
  try{const r=await sample(msgs,{tools:TOOLS,cache:false,onText:({text})=>{bot.textContent=text}});bot.textContent=r.text;chat.push({role:"assistant",content:r.text});if(voice)say(r.text)}
  catch(e){bot.textContent=e.code==="rate_limited"?T("Too many requests. Try again in a minute."):T("Sorry, something went wrong. Try again.");chat.pop()}
  busy=false;$("cSend").disabled=false;
}
$("cSend").onclick=send;$("cIn").addEventListener("keydown",e=>{if(e.key==="Enter")send()});
$("cMic").onclick=()=>{if(!dict)return;if(listening){dict.stop().catch(()=>{});return}dict.start().catch(e=>{if(e&&e.code==="not_granted")$("cMic").hidden=true})};

/* ===== views ===== */
const VIEWS=["why","farmer","sell","buyer","shop","preserve","plans","owner"];
function route(e){const v=(location.hash||"#start").slice(1);const ok=VIEWS.includes(v)?v:null;
  document.querySelectorAll("section.view").forEach(s=>s.classList.toggle("on",s.id==="v-"+(ok||"why")));
  document.querySelectorAll("nav.tabs a").forEach(a=>a.classList.toggle("on",a.dataset.v===(ok||"why")));
  const bv=ok==="farmer"?"sell":ok;document.querySelectorAll("#bnav a").forEach(a=>a.classList.toggle("on",a.dataset.v===(bv||"start")));
  if(e&&v==="start")window.scrollTo({top:0,behavior:"smooth"});
  document.body.dataset.view=ok||"start";const mob=matchMedia("(max-width:760px)").matches;
  if(e){if(mob)window.scrollTo({top:0});else if(ok)document.querySelector("nav.tabs").scrollIntoView({behavior:"smooth"})}}
window.addEventListener("hashchange",route);

let rq=null;
function renderAll(){
  if(MODEMSG&&$("mode")&&!/…$/.test($("mode").textContent))$("mode").textContent=T(MODEMSG);
  const a=S.members.find(m=>m.id===me);if(a)ACC=a;
  renderAcct();renderBoard();renderWhy();
  if(!$("fw").contains(document.activeElement))renderFW();else renderOffers();
  if(!$("bw").contains(document.activeElement))renderBW();
  if(!$("sw").contains(document.activeElement))renderSW();renderMyShop();renderShop();
  renderMySales();renderSupply();renderOrders();renderTrace();renderSeconds();
  if(!$("cCrops").contains(document.activeElement))renderClockPick();renderClock();renderStorage();renderPlans();renderOwner()}
const later=()=>{if(rq)return;rq=requestAnimationFrame(()=>{rq=null;renderAll()})};
function loadDemo(){
  PLATFORM="local";let saved=null;try{saved=JSON.parse(ls.get("hp_local")||"null")}catch(e){}
  Object.assign(S,JSON.parse(JSON.stringify(DEMO)));if(saved){COLS_ALL.forEach(c=>{if(Array.isArray(saved[c]))S[c]=saved[c]});if(saved.fees)S.fees=saved.fees}
  mode="demo";setMode("Demo on this device · your changes are saved here only");
  if(!tts){tts=browserTTS()}if(!dict)bindDict(browserDict());renderAll()}
function startLive(source){
  mode="live";COLS_ALL.forEach(c=>S[c]=[]);
  setMode(source==="server"?"Live · connected to HarvestPool":"Live · everyone viewing sees the same orders");
  COLS_ALL.forEach(col=>db.collection(col).onSnapshot(snap=>{S[col]=snap.docs.map(d=>({...d.data(),id:d.id}));later()},()=>{}));
  db.doc("settings/fx").onSnapshot(s=>{if(s.exists){const d=s.data(),o={};for(const k in d)if(FX[k]&&+d[k]>0)o[k]=+d[k];S.fx=o}},()=>{});
  db.doc("settings/fees").onSnapshot(s=>{if(s.exists){S.fees={...s.data()}}later()},()=>{});
}
/* --- standalone server adapters --- */
function serverDB(){
  const cache={},subs={},dsubs={};
  const snapOf=col=>({docs:Object.values(cache[col]||{}).map(d=>({id:d.id,data:()=>d})),metadata:{fromCache:false}});
  const dsnap=p=>{const[c,id]=p.split("/");const d=(cache[c]||{})[id];return{exists:!!d,data:()=>d}};
  const emit=c=>{(subs[c]||[]).forEach(f=>f(snapOf(c)));Object.keys(dsubs).filter(p=>p.startsWith(c+"/")).forEach(p=>dsubs[p].forEach(f=>f(dsnap(p))))};
  async function load(){const r=await api("GET","api/state");for(const c in r.state){cache[c]={};for(const d of r.state[c])cache[c][d.id]=d}Object.keys(cache).forEach(emit)}
  let es=null;const connect=()=>{es=new EventSource(apiUrl("api/events")+(TOKEN?"?token="+encodeURIComponent(TOKEN):""));es.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
    if(m.type==="doc"){cache[m.col]=cache[m.col]||{};if(m.deleted)delete cache[m.col][m.id];else cache[m.col][m.id]=m.data;emit(m.col)}if(m.type==="reload")load().catch(()=>{})};
    es.onerror=()=>{setMode("Reconnecting…")};es.onopen=()=>{setMode("Live · connected to HarvestPool")}};
  const relink=()=>{try{es&&es.close()}catch(x){}for(const c in cache)cache[c]={};return load().then(connect).catch(()=>{})};
  return{ready:load().then(connect),reload:load,relink,
    collection:c=>({onSnapshot(cb){(subs[c]=subs[c]||[]).push(cb);cb(snapOf(c))}}),
    doc:p=>({set:data=>api("POST","api/doc",{path:p,op:"set",data}),update:data=>api("POST","api/doc",{path:p,op:"update",data}),onSnapshot(cb){(dsubs[p]=dsubs[p]||[]).push(cb);cb(dsnap(p))}})};
}
const b64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const[h,d]=String(r.result).split(",");res([h.slice(5,h.indexOf(";")),d])};r.onerror=rej;r.readAsDataURL(blob)});
function serverSample(){
  const fn=async(input,opts={})=>{
    const messages=typeof input==="string"?[{role:"user",content:input}]:input.map(m=>({role:m.role,content:m.content}));
    if(opts.images&&opts.images.length){const imgs=await Promise.all(opts.images.map(b64));const last=messages[messages.length-1];last.content=[...imgs.map(([mt,d])=>({type:"image",source:{type:"base64",media_type:mt,data:d}})),{type:"text",text:String(last.content)}]}
    const tools=(opts.tools||[]).map(t=>({name:t.name,description:t.description,input_schema:t.inputSchema||{type:"object",properties:{}}}));
    for(let i=0;i<6;i++){const r=await api("POST","api/ai",{messages,tools});const content=r.content||[];const text=content.filter(c=>c.type==="text").map(c=>c.text).join("");
      const uses=content.filter(c=>c.type==="tool_use");if(!uses.length){if(opts.onText)opts.onText({text});return{text,truncated:r.stop_reason==="max_tokens"}}
      messages.push({role:"assistant",content});const results=[];
      for(const u of uses){const t=(opts.tools||[]).find(x=>x.name===u.name);let out;try{out=t?await t.execute(u.input||{}):{error:"unknown tool"}}catch(e){out={error:String(e&&e.message||e)}}results.push({type:"tool_result",tool_use_id:u.id,content:JSON.stringify(out??null).slice(0,8000)})}
      messages.push({role:"user",content:results})}
    return{text:""}};
  fn.json=async(p,o)=>{const r=await fn(String(p)+"\n\nReply with the JSON only.",o);const m=r.text.match(/[\[{][\s\S]*[\]}]/);if(!m)throw{code:"bad_json",message:"No JSON"};return JSON.parse(m[0])};
  fn.limits=async()=>({images:true});return fn;
}
async function bootServer(info){
  PLATFORM="server";SERVER=info;me=info.user?info.user.id:"guest";isOwner=!!(info.user&&info.user.admin);
  tts=browserTTS();bindDict(browserDict());if(info.ai)sample=serverSample();
  db=serverDB();try{await db.ready}catch(e){setMode("Couldn't reach the HarvestPool server.");return}
  startLive("server");
  langOpts();if(LANG!=="English")setLang(LANG);
  if(!NATIVE&&!API_BASE&&"serviceWorker" in navigator){navigator.serviceWorker.register("sw.js").catch(()=>{})}
}

langOpts();
window.HP_STRINGS=()=>[...new Set([...[...document.querySelectorAll("[data-t],[data-tp]")].map(e=>e.dataset.en),...seen])];
renderAll();route();
(async()=>{
  // 1) standalone HarvestPool server (own hosting, no Claude login)
  try{const r=await fetch(apiUrl("api/me"),{credentials:API_BASE?"omit":"same-origin",headers:apiHeaders(false)});if(r.ok){const j=await r.json();if(j&&j.server){await bootServer(j);return}}}catch(e){}
  // 2) inside Claude
  const cl=window.claude;if(!cl||!cl.use){loadDemo();if(LANG!=="English")setLang(LANG);return}
  PLATFORM="claude";
  cl.use("sample").then(s=>{sample=s;langOpts();if(LANG!=="English")setLang(LANG)}).catch(()=>{});
  cl.use("tts").then(t=>{tts=t||browserTTS();renderAll()}).catch(()=>{});
  cl.use("dictation").then(d=>bindDict(d||browserDict())).catch(()=>{});
  const timer=setTimeout(()=>{if(mode!=="live"){loadDemo()}},10000);
  try{userCap=await cl.use("user");if(userCap){const id=await userCap.id();if(id)me=id;isOwner=!!(await userCap.isOwner())}}catch(e){}
  try{db=await cl.use("db")}catch(e){db=null}
  clearTimeout(timer);
  if(!db||!userCap){db=null;loadDemo();if(LANG!=="English")setLang(LANG);return}
  startLive("claude");
})();
}
