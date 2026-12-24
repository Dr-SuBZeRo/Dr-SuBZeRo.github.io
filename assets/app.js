const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const inr=(n,d=2)=>"₹"+n.toLocaleString("en-IN",{maximumFractionDigits:d,minimumFractionDigits:d});
const root=document.documentElement;
/* theme: auto (system) / light / dark, animated toggle */
const mqTheme=matchMedia("(prefers-color-scheme: light)");
let themePref=localStorage.themePref||localStorage.theme||"auto";
const themeBtn=$("#theme");
function applyTheme(){const resolved=themePref==="auto"?(mqTheme.matches?"light":"dark"):themePref;
root.dataset.theme=resolved;root.dataset.themePref=themePref;
if(themeBtn){themeBtn.innerHTML='<span class="th-orb" aria-hidden="true"></span><span class="th-rays" aria-hidden="true"></span><span class="th-label" aria-hidden="true">'+themePref+'</span>';
themeBtn.setAttribute("aria-label","Colour theme: "+themePref+". Activate to change.");
themeBtn.title="Theme: "+themePref+" (tap: auto / light / dark)"}}
applyTheme();
mqTheme.addEventListener?.("change",()=>{if(themePref==="auto")applyTheme()});
themeBtn?.addEventListener("click",()=>{themePref=themePref==="auto"?"light":themePref==="light"?"dark":"auto";
localStorage.themePref=themePref;localStorage.removeItem("theme");applyTheme()});
$("#burger")?.addEventListener("click",()=>$("#links").classList.toggle("open"));
$("#year")&&($("#year").textContent=new Date().getFullYear());

const words=["pharmacies","retailers","shopkeepers","families","clinics"];let wi=0;
if($("#rot"))setInterval(()=>{const el=$("#rot");el.style.opacity=0;setTimeout(()=>{wi=(wi+1)%words.length;el.textContent=words[wi];el.style.opacity=1},300)},2600);

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");
e.target.querySelectorAll?.("[data-count]").forEach(el=>{const t=+el.dataset.count;let n=0;el.textContent=0;
if(t===0)return;const iv=setInterval(()=>{n++;el.textContent=n;if(n>=t)clearInterval(iv)},180)});
io.unobserve(e.target)}),{threshold:.18});
$$(".reveal,.stats").forEach(el=>io.observe(el));

$$(".chip").forEach(c=>c.onclick=()=>{$$(".chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");
$$(".app[data-st]").forEach(a=>a.classList.toggle("hide",c.dataset.f!=="all"&&a.dataset.st!==c.dataset.f))});

if(matchMedia("(hover:hover)").matches)$$(".app").forEach(card=>{
card.addEventListener("mousemove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
card.style.transform=`perspective(900px) rotateX(${-y*10}deg) rotateY(${x*10}deg) translateY(-6px) scale(1.02)`});
card.addEventListener("mouseleave",()=>card.style.transform="")});

/* MargiQ working model */
function margiq(){if(!$("#ptr"))return;
const ptr=+$("#ptr").value,mrp=+$("#mrp").value,gst=+$("#gst").value,buy=+$("#buy").value,free=+$("#free").value,disc=+$("#disc").value;
$("#v-ptr").textContent=inr(ptr);$("#v-mrp").textContent=inr(mrp);$("#v-gst").textContent=gst+"%";
$("#v-buy").textContent=buy;$("#v-free").textContent=free;$("#v-disc").textContent=disc+"%";
const units=buy+free,cost=ptr*(1-disc/100)*buy/units,net=mrp/(1+gst/100),profit=net-cost;
$("#r-cost").textContent=inr(cost);$("#r-units").textContent=units+" units";
$("#r-net").textContent=inr(net);$("#r-profit").textContent=inr(profit);
$("#r-margin").textContent=(net?profit/net*100:0).toFixed(1)+"%";
$("#r-profit").style.color=profit>=0?"var(--acc2)":"#e06c5c";}
["ptr","mrp","gst","buy","free","disc"].forEach(id=>$("#"+id)?.addEventListener("input",margiq));margiq();

/* CashQ working model */
if($("#denoms")){const DEN=[500,200,100,50,20,10,5,2,1],counts={};
$("#denoms").innerHTML=DEN.map(d=>`<div class="denom"><b>₹${d}</b><div class="ctl">
<button data-d="${d}" data-s="-1" aria-label="Remove one ₹${d}">−</button><span id="c-${d}">0</span>
<button data-d="${d}" data-s="1" aria-label="Add one ₹${d}">+</button></div></div>`).join("");
const cash=()=>$("#cash-total").textContent="₹"+DEN.reduce((s,d)=>s+d*(counts[d]||0),0).toLocaleString("en-IN");
$$(".denom button").forEach(b=>b.onclick=()=>{const d=b.dataset.d;counts[d]=Math.max(0,(counts[d]||0)+ +b.dataset.s);$("#c-"+d).textContent=counts[d];cash()});
$("#cash-reset")?.addEventListener("click",()=>{DEN.forEach(d=>{counts[d]=0;$("#c-"+d).textContent=0});cash()});}

/* WalletQ budget model */
function wallet(){if(!$("#inc"))return;
const inc=+$("#inc").value,rent=+$("#rent").value,food=+$("#food").value,other=+$("#other").value;
$("#v-inc").textContent=inr(inc,0);$("#v-rent").textContent=inr(rent,0);$("#v-food").textContent=inr(food,0);$("#v-other").textContent=inr(other,0);
const left=inc-rent-food-other,rate=inc?left/inc*100:0;
$("#w-left").textContent=inr(left,0);$("#w-rate").textContent=rate.toFixed(1)+"%";
$("#w-bar").style.width=Math.max(0,Math.min(100,rate))+"%";
$("#w-msg").textContent=left<0?"Spending more than you earn — WalletQ would flag this early.":rate>=20?"Healthy savings rate. Keep it boring, keep it automatic.":"A start. Small, regular saving beats occasional big plans.";}
["inc","rent","food","other"].forEach(id=>$("#"+id)?.addEventListener("input",wallet));wallet();

/* CertQ preview model */
function cert(){if(!$("#cert-name"))return;
const name=$("#cert-name").value.trim()||"—",type=$("#cert-type").value,days=+$("#cert-days").value;
$("#v-days").textContent=days+(days===1?" day":" days");
$("#cert-title").textContent=type;$("#cert-pname").textContent=name;
$("#cert-line").textContent=days>0?`is advised rest for ${days} day${days===1?"":"s"}`:"is medically fit";}
["cert-name","cert-type","cert-days"].forEach(id=>$("#"+id)?.addEventListener("input",cert));cert();

addEventListener("scroll",()=>{const h=document.documentElement;
$("#progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100||0)+"%";
$("#top")?.classList.toggle("show",h.scrollTop>700)},{passive:true});
$("#top")?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));

/* terminal typing */
if($("#typed")){const lines=["git push origin main","./gradlew assembleRelease","git commit -m \"ship it, free for everyone\"","gh release create v2.3.1"];
let li=0,ci=0,del=false;const el=$("#typed");
(function tick(){const s=lines[li];el.textContent=s.slice(0,ci);
if(!del){ci++;if(ci>s.length){del=true;return setTimeout(tick,1700)}}
else{ci--;if(ci===0){del=false;li=(li+1)%lines.length}}
setTimeout(tick,del?26:58)})();}

/* contribution graph */
if($("#graph")){const g=$("#graph");let seed=42;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
for(let i=0;i<7*46;i++){const c=document.createElement("i");const r=rnd();
c.className=r>.93?"g4":r>.8?"g3":r>.62?"g2":r>.42?"g1":"";c.style.animationDelay=(i%46)*18+"ms";g.appendChild(c)}}

/* copy clone command */
$$(".copy").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent="copied ✓";
setTimeout(()=>b.textContent="copy",1600)}catch{b.textContent="select & copy"}});

/* ===== Animation pack v2 ===== */
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* boot sequence, once per session */
if(!reduced&&!sessionStorage.booted){sessionStorage.booted=1;
const b=document.createElement("div");b.id="boot";
b.innerHTML=`<div class="box"><p>$ whoami</p><p style="animation-delay:.18s">subzero — independent android developer, india</p>
<p style="animation-delay:.38s">$ ls ~/apps</p><p style="animation-delay:.56s">MargiQ/&nbsp; CashQ/&nbsp; WalletQ/&nbsp; CertQ/</p>
<p style="animation-delay:.74s">$ ./start --open-source --no-ads --no-trackers</p>
<div class="bar2"><i></i></div></div>`;
document.body.appendChild(b);
setTimeout(()=>b.classList.add("done"),1500);setTimeout(()=>b.remove(),2200);
b.addEventListener("click",()=>b.classList.add("done"));}

/* code rain background */
if(!reduced){const cv=document.createElement("canvas");cv.id="coderain";document.body.prepend(cv);
const ctx=cv.getContext("2d");let W,H,cols,drops;
const chars="{}<>/;=$#⎇★λ01ktfunval".split("");
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;cols=Math.floor(W/26);drops=Array(cols).fill(0).map(()=>Math.random()*40)}
size();addEventListener("resize",size);
setInterval(()=>{if(document.hidden||document.body.classList.contains("idle"))return;ctx.fillStyle=getComputedStyle(document.body).getPropertyValue("--bg");ctx.globalAlpha=.16;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
ctx.font="14px 'JetBrains Mono',monospace";ctx.fillStyle=root.dataset.theme==="light"?"#2e8b57":"#57c98a";
drops.forEach((y,i)=>{ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*26,y*22);
drops[i]=y*22>H&&Math.random()>.976?0:y+1})},70);}

/* cursor glow + PC tilt + magnetic buttons */
if(matchMedia("(hover:hover)").matches&&!reduced){
const glow=document.createElement("div");glow.id="glow";document.body.appendChild(glow);
addEventListener("mousemove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"});
const pc=$(".pc");
pc?.addEventListener("mousemove",e=>{const r=pc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
pc.style.animation="none";pc.style.transform=`perspective(1100px) rotateX(${-y*4}deg) rotateY(${x*5}deg)`});
pc?.addEventListener("mouseleave",()=>{pc.style.transform="";pc.style.animation=""});
$$(".btn.solid").forEach(btn=>{btn.addEventListener("mousemove",e=>{const r=btn.getBoundingClientRect();
btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.14}px,${(e.clientY-r.top-r.height/2)*.22-2}px)`});
btn.addEventListener("mouseleave",()=>btn.style.transform="")});}

/* headline word reveal */
$$("h1").forEach(h=>{let i=0;const walk=node=>{[...node.childNodes].forEach(n=>{
if(n.nodeType===3){const frag=document.createDocumentFragment();
n.textContent.split(/(\s+)/).forEach(part=>{if(part.trim()){const s=document.createElement("span");
s.className="w";s.textContent=part;s.style.animationDelay=(i++*90)+"ms";frag.appendChild(s)}
else frag.appendChild(document.createTextNode(part))});node.replaceChild(frag,n)}
else if(n.nodeType===1)walk(n)})};walk(h)});

/* section in-view (headings, commits) */
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("inview")}),{threshold:.16});
$$("section").forEach(s=>sio.observe(s));

/* live IST clock in PC status bar */
const sb=$(".statusbar");
if(sb){const c=document.createElement("span");c.id="clock";sb.appendChild(c);
const tick=()=>c.textContent=new Date().toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit"})+" IST";
tick();setInterval(tick,1000);}

/* keyboard: t = theme, g = github, ? = hint */
const hint=document.createElement("div");hint.className="kbdhint";
hint.textContent="keys:  t theme · g github · ↑ top";document.body.appendChild(hint);
setTimeout(()=>hint.classList.add("show"),2600);setTimeout(()=>hint.classList.remove("show"),7600);
addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
if(e.key==="t")$("#theme")?.click();
if(e.key==="g")open("https://github.com/Dr-SuBZeRo","_blank");
if(e.key==="?"){hint.classList.add("show");setTimeout(()=>hint.classList.remove("show"),4000)}});

/* logo scramble on hover */
$$(".logo").forEach(logo=>{const orig=logo.innerHTML,chars="!<>-_\\/[]{}=+*^?#";let iv=null;
const stop=()=>{if(iv){clearInterval(iv);iv=null}logo.innerHTML=orig};
logo.addEventListener("mouseenter",()=>{if(iv)return;let frame=0;
iv=setInterval(()=>{const ava=logo.querySelector(".logo-ava")?.outerHTML||"";
logo.innerHTML=ava+"SuBZeRo".split("").map((c,i)=>
i<frame/2?c:chars[Math.floor(Math.random()*chars.length)]).join("");
if(++frame>16)stop()},34)});
logo.addEventListener("mouseleave",stop)});

/* ===== Animation pack v3 ===== */
/* custom cursor */
if(matchMedia("(hover:hover)").matches&&!reduced){const cur=document.createElement("div");cur.id="cursor";document.body.appendChild(cur);
addEventListener("mousemove",e=>{cur.style.left=e.clientX+"px";cur.style.top=e.clientY+"px"});
$$("a,button,input,summary,.chip").forEach(el=>{el.addEventListener("mouseenter",()=>cur.classList.add("big"));
el.addEventListener("mouseleave",()=>cur.classList.remove("big"))});}

/* card spotlight follows mouse */
$$(".app,.feat").forEach(card=>card.addEventListener("mousemove",e=>{const r=card.getBoundingClientRect();
card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%")}));

/* floating tech badges in hero */
const hero=$(".hero");
if(hero&&!reduced){[["Kotlin","6%","12%"],["Jetpack Compose","72%","6%"],["⎇ main","84%","46%"],["★ open source","58%","88%"],["Room DB","3%","78%"]]
.forEach(([t,x,y],i)=>{const s=document.createElement("span");s.className="badge-float";s.textContent=t;
s.style.left=x;s.style.top=y;s.style.animationDelay=(-i*1.3)+"s";hero.appendChild(s)});}

/* interactive terminal */
const term=$(".term");
if(term){const out=document.createElement("div");out.className="termout";term.appendChild(out);
const line=document.createElement("div");line.className="termline";
line.innerHTML=`<span class="prompt">$</span><input aria-label="Terminal — type help" placeholder="type 'help' and press Enter" autocomplete="off" spellcheck="false">`;
term.appendChild(line);const inp=line.querySelector("input");
const print=t=>{const p=document.createElement("p");p.textContent=t;out.appendChild(p);out.scrollTop=out.scrollHeight};
const cmds={help:"commands: apps · margiq · cashq · walletq · certq · github · about · theme · whoami · clear",
apps:"MargiQ/  CashQ/  WalletQ/  CertQ/  — all free, all open source",
whoami:"subzero — independent android developer, india. no ads. no trackers.",
sudo:"nice try. this PC runs on open source and chai.",
coffee:"☕ brewing… BUILD SUCCESSFUL in 3m 12s",
clear:""};
inp.addEventListener("keydown",e=>{if(e.key!=="Enter")return;const raw=inp.value.trim(),c=raw.toLowerCase();inp.value="";
print("$ "+raw);
if(c==="clear"){out.innerHTML="";return}
if(["margiq","cashq","walletq","certq"].includes(c)){print("opening "+c+"…");setTimeout(()=>location.href="/products/"+c+"/index.html",650);return}
if(c==="github"){print("opening github.com/Dr-SuBZeRo…");setTimeout(()=>open("https://github.com/Dr-SuBZeRo","_blank"),500);return}
if(c==="about"){setTimeout(()=>location.href="/about/index.html",500);print("opening about…");return}
if(c==="theme"){$("#theme")?.click();print("theme toggled");return}
print(cmds[c]||("command not found: "+c+" — try 'help'"));});
term.addEventListener("click",()=>inp.focus());}

/* animated git branch graph in GitHub panel */
const commits=$(".commits");
if(commits){const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
svg.setAttribute("viewBox","0 0 520 86");svg.classList.add("branchsvg");
svg.innerHTML=`<path d="M10 68 H510" stroke="#57c98a"/>
<path class="b2" d="M90 68 C150 68 150 22 220 22 H360 C420 22 420 68 470 68" stroke="#d8b25c"/>
<path class="b3" d="M180 68 C230 68 230 44 290 44 H400" stroke="#8fd0ff"/>
${[10,90,180,290,360,470].map((x,i)=>`<circle cx="${x}" cy="${i===4?22:i===3?44:68}" r="7" stroke="${i%2?"#d8b25c":"#57c98a"}"/>`).join("")}
<text x="10" y="84" fill="#8aa695" font-size="11" font-family="monospace">main</text>
<text x="330" y="14" fill="#d8b25c" font-size="11" font-family="monospace">feature/margiq</text>`;
commits.after(svg);}

/* star burst on download clicks */
$$('a[href*="releases"]').forEach(a=>a.addEventListener("click",e=>{
for(let i=0;i<16;i++){const s=document.createElement("span");s.className="star";s.textContent="★";
s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";
const ang=Math.random()*Math.PI*2,dist=60+Math.random()*110;
s.style.setProperty("--dx",Math.cos(ang)*dist+"px");s.style.setProperty("--dy",Math.sin(ang)*dist-50+"px");
document.body.appendChild(s);setTimeout(()=>s.remove(),1050)}}));

/* result number pop */
const big=$(".result .big");
if(big)new MutationObserver(()=>{big.classList.add("pop");setTimeout(()=>big.classList.remove("pop"),180)})
.observe(big,{childList:true,characterData:true,subtree:true});

/* eyebrow scramble when scrolled into view */
const chars="!<>-_\\/[]{}=+*^?#01";
const eio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting||reduced)return;eio.unobserve(en.target);
const el=en.target,orig=el.textContent;let f=0;
const iv=setInterval(()=>{el.textContent=orig.split("").map((c,i)=>c===" "?" ":i<f/2?c:chars[Math.floor(Math.random()*chars.length)]).join("");
if(++f>orig.length*2){clearInterval(iv);el.textContent=orig}},28)}),{threshold:.6});
$$("section .eyebrow").forEach(el=>eio.observe(el));

/* page-transition wipe for internal links */
if(!reduced){const wipe=document.createElement("div");wipe.id="wipe";wipe.textContent="$ cd …";document.body.appendChild(wipe);
$$('a[href$=".html"],a[href$="/"]').forEach(a=>a.addEventListener("click",e=>{
if(e.metaKey||e.ctrlKey||a.target==="_blank")return;e.preventDefault();
wipe.textContent="$ cd "+(a.getAttribute("href").replace(/index\.html$/,"")||"~");
wipe.classList.add("go");setTimeout(()=>location.href=a.href,430)}));}

/* konami easter egg */
let keys=[];const seq=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
addEventListener("keydown",e=>{keys=[...keys,e.key].slice(-10);
if(seq.every((k,i)=>keys[i]===k)){document.body.classList.toggle("party");
const h=$(".kbdhint");if(h){h.textContent="🎉 party mode — same code again to stop";h.classList.add("show");
setTimeout(()=>h.classList.remove("show"),4000)}}});

/* ===== Animation pack v4 ===== */
const APPS4=[
{name:"MargiQ",slug:"margiq",tag:"Know your cost. Own your margin.",icon:"https://raw.githubusercontent.com/Dr-SuBZeRo/MargiQ/main/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png",
code:`<span class="ln">1</span> <span class="cm">// MargiQ — true stock cost</span>\n<span class="ln">2</span> <span class="kw">val</span> units = buy + free\n<span class="ln">3</span> <span class="kw">val</span> trueCost = ptr * (1 - discount) * buy / units\n<span class="ln">4</span> <span class="kw">val</span> net = mrp / (1 + gst)\n<span class="ln">5</span> <span class="kw">val</span> margin = (net - trueCost) / net`},
{name:"CashQ",slug:"cashq",tag:"Count the till in seconds.",icon:"https://raw.githubusercontent.com/Dr-SuBZeRo/CashQ/main/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png",
code:`<span class="ln">1</span> <span class="cm">// CashQ — denomination engine</span>\n<span class="ln">2</span> <span class="kw">val</span> notes = listOf(500, 200, 100, 50, 20, 10)\n<span class="ln">3</span> <span class="kw">val</span> total = notes.sumOf { it * count[it] }\n<span class="ln">4</span> session.save(total) <span class="cm">// offline</span>`},
{name:"WalletQ",slug:"walletq",tag:"Your money. Your data. Your control.",icon:"https://raw.githubusercontent.com/Dr-SuBZeRo/WalletQ/main/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png",
code:`<span class="ln">1</span> <span class="cm">// WalletQ — double-entry ledger</span>\n<span class="ln">2</span> ledger.post(debit = expenses, credit = bank)\n<span class="ln">3</span> <span class="kw">val</span> balance = accounts.sumOf { it.balance }\n<span class="ln">4</span> backup.encrypt(key) <span class="cm">// your key, your file</span>`},
{name:"CertQ",slug:"certq",tag:"Certificates, without the paperwork pile.",icon:"https://raw.githubusercontent.com/Dr-SuBZeRo/CertQ/main/assets/branding/icon/icon.png",
code:`<span class="ln">1</span> <span class="cm">// CertQ — certificate workflow</span>\n<span class="ln">2</span> <span class="kw">val</span> cert = workflow(type).fill(patient)\n<span class="ln">3</span> pdf.render(cert, doctor.signature)\n<span class="ln">4</span> <span class="cm">// patient data never leaves the device</span>`}];

/* editor tabs cycle real code per app */
const tabs=$$(".tabs span"),codeEl=$(".code code");
if(tabs.length&&codeEl){let ti=0;
const show=i=>{ti=i;tabs.forEach((t,j)=>t.classList.toggle("on",j===i%tabs.length));
codeEl.parentElement.style.opacity=0;
setTimeout(()=>{codeEl.innerHTML=APPS4[i%4].code;codeEl.parentElement.style.opacity=1},220)};
tabs.forEach((t,i)=>t.addEventListener("click",()=>show(i)));
if(!reduced)setInterval(()=>{if(!document.hidden)show(ti+1)},5200);}

/* phone mockup cycling apps, tap to open */
if(hero){const ph=document.createElement("div");ph.className="phone";ph.title="Tap to open this app";
ph.innerHTML=`<div class="notch"></div><div class="pswap"><img alt=""><h3></h3><p class="ptag"></p>
<div class="skel"><i></i></div><div class="skel"><i style="animation-delay:-1s"></i></div><div class="skel"><i style="animation-delay:-2s"></i></div></div>
<div class="dots">${APPS4.map(()=>"<i></i>").join("")}</div>`;
hero.appendChild(ph);let pi=0;
const pshow=i=>{pi=i%4;const a=APPS4[pi],box=ph.querySelector(".pswap");
box.classList.remove("swap");void box.offsetWidth;box.classList.add("swap");
ph.querySelector("img").src=a.icon;ph.querySelector("h3").textContent=a.name;
ph.querySelector(".ptag").textContent=a.tag;
ph.querySelectorAll(".dots i").forEach((d,j)=>d.classList.toggle("on",j===pi))};
pshow(0);if(!reduced)setInterval(()=>{if(!document.hidden)pshow(pi+1)},3400);
ph.addEventListener("click",()=>location.href="/products/"+APPS4[pi].slug+"/index.html");}

/* command palette Ctrl/Cmd+K */
const PAGES=[["Home","index.html","~"],["All apps","products/index.html","~/products"],
...APPS4.map(a=>[a.name,"products/"+a.slug+"/index.html","~/products/"+a.slug]),
...APPS4.map(a=>["Download "+a.name,"products/"+a.slug+"/downloads/index.html","apk"]),
["About me","about/index.html","~/about"],["Privacy policies","privacy.html","~/privacy"],
["GitHub ↗","https://github.com/Dr-SuBZeRo","external"]];
const pal=document.createElement("div");pal.id="palette";
pal.innerHTML=`<div class="box"><input placeholder="> jump to…  (try 'margiq')" aria-label="Command palette"><div class="list"></div></div>`;
document.body.appendChild(pal);
const pin=pal.querySelector("input"),plist=pal.querySelector(".list");let sel=0,shown=PAGES;
const base="/";
const render=()=>{plist.innerHTML=shown.map((p,i)=>`<div class="item ${i===sel?"sel":""}" data-i="${i}"><span>${p[0]}</span><small>${p[2]}</small></div>`).join("");
plist.querySelectorAll(".item").forEach(el=>el.onclick=()=>go(+el.dataset.i))};
const go=i=>{const url=shown[i][1];location.href=url.startsWith("http")?url:base+url};
pin.addEventListener("input",()=>{const q=pin.value.toLowerCase();
shown=PAGES.filter(p=>p[0].toLowerCase().includes(q));sel=0;render()});
pin.addEventListener("keydown",e=>{if(e.key==="ArrowDown"){sel=Math.min(sel+1,shown.length-1);render();e.preventDefault()}
if(e.key==="ArrowUp"){sel=Math.max(sel-1,0);render();e.preventDefault()}
if(e.key==="Enter"&&shown[sel])go(sel);if(e.key==="Escape")pal.classList.remove("open")});
pal.addEventListener("click",e=>{if(e.target===pal)pal.classList.remove("open")});
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();
pal.classList.toggle("open");shown=PAGES;sel=0;pin.value="";render();pin.focus()}});

/* build toasts */
if(!reduced){const msgs=["✓ BUILD SUCCESSFUL — MargiQ v2.3.1","⎇ pushed to main · Dr-SuBZeRo","★ open source · fork it, read it, ship it","✓ 0 trackers detected in this build","☕ independent dev status: caffeinated"];
let mi=0;const toast=document.createElement("div");toast.className="toast";document.body.appendChild(toast);
const cycle=()=>{toast.textContent=msgs[mi++%msgs.length];toast.classList.add("show");
setTimeout(()=>toast.classList.remove("show"),3400)};
setTimeout(()=>{cycle();setInterval(cycle,11000)},5200);}

/* mouse trail of code chars */
if(matchMedia("(hover:hover)").matches&&!reduced){let last=0;
addEventListener("mousemove",e=>{const now=Date.now();if(now-last<90)return;last=now;
const s=document.createElement("span");s.className="trail";
s.textContent="{}<>/;=$★⎇"[Math.floor(Math.random()*9)];
s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";document.body.appendChild(s);
setTimeout(()=>s.remove(),920)});}

/* draggable floating badges */
$$(".badge-float").forEach(b=>{b.addEventListener("pointerdown",e=>{b.setPointerCapture(e.pointerId);
const r=b.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;b.style.animation="none";
const move=ev=>{b.style.left=(ev.clientX-dx)+"px";b.style.top=(ev.clientY-dy)+"px";b.style.position="fixed"};
const up=()=>{removeEventListener("pointermove",move);removeEventListener("pointerup",up)};
addEventListener("pointermove",move);addEventListener("pointerup",up)})});

/* scroll minimap + parallax */
const secs=$$("section");
if(secs.length>1){const mm=document.createElement("div");mm.id="minimap";
mm.innerHTML=secs.map(()=>"<i></i>").join("");document.body.appendChild(mm);
const mio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)
mm.querySelectorAll("i").forEach((d,i)=>d.classList.toggle("on",secs[i]===en.target))}),{threshold:.35});
secs.forEach(s=>mio.observe(s));}
if(!reduced)addEventListener("scroll",()=>{const y=scrollY;
/* hero heading: no scroll parallax (overlapped lede on phone and desktop) */
const pc2=$(".pc");if(pc2)pc2.style.translate=(y<900&&innerWidth>760&&matchMedia("(hover:hover)").matches)?`0 ${y*-.05}px`:""},{passive:true});
addEventListener("resize",()=>{if(innerWidth<=760||!matchMedia("(hover:hover)").matches){
const pc2=$(".pc");if(pc2)pc2.style.translate=""}},{passive:true});

/* ===== Animation pack v5: desktop OS ===== */
/* scroll progress: reuses the existing #progress element and its handler above */

/* taskbar dock with app icons, sound toggle, live clock */
const tbBase="/";
const tb=document.createElement("nav");tb.id="taskbar";tb.setAttribute("aria-label","Dock");
tb.innerHTML=APPS4.map(a=>`<a href="${tbBase}products/${a.slug}/index.html" title="${a.name}"><img src="${a.icon}" alt="">${a.name}</a>`).join("")+
`<a href="${tbBase}about/index.html"><span class="tb-ico">⌂</span>About</a>
<a href="https://github.com/Dr-SuBZeRo" target="_blank" rel="noopener"><span class="tb-ico">⎇</span>GitHub</a>
<button id="snd" title="Toggle UI sounds"><span class="tb-ico">♪</span>sound</button>
<span class="tb-clock" id="tbclock"></span>`;
document.body.appendChild(tb);
const normPath=p=>p.replace(/index\.html$/,"").replace(/\/?$/,"/");
tb.querySelectorAll("a[href^='/']").forEach(a=>{if(normPath(location.pathname)===normPath(new URL(a.href).pathname)){a.classList.add("on");a.setAttribute("aria-current","page")}});
const tickClock=()=>{const el=document.getElementById("tbclock");
if(el)el.innerHTML=new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Kolkata"})+"<br>IST"};
tickClock();let clockTimer=setInterval(tickClock,20000);
document.addEventListener("visibilitychange",()=>{clearInterval(clockTimer);
if(!document.hidden){tickClock();clockTimer=setInterval(tickClock,20000)}});

/* synthesized UI sounds (off until toggled) */
let audioCtx=null,soundOn=false;
const blip=f=>{if(!soundOn||!audioCtx)return;const o=audioCtx.createOscillator(),g=audioCtx.createGain();
o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.06,audioCtx.currentTime);
g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.16);
o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.17)};
document.getElementById("snd").addEventListener("click",function(){
soundOn=!soundOn;if(soundOn&&!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
this.querySelector(".tb-ico").textContent=soundOn?"♫":"♪";blip(880);setTimeout(()=>blip(1320),90)});
document.addEventListener("click",e=>{if(e.target.closest(".btn,#taskbar a"))blip(660)});

/* window controls: close / minimize / maximize actually work */
const pcEl=$(".pc");
if(pcEl){const labels=["Close window","Minimize window","Maximize window"];
const dots=[...pcEl.querySelectorAll(".winbar i")].map((dot,i)=>{
const btn=document.createElement("button");btn.type="button";btn.className="winbtn";
btn.setAttribute("aria-label",labels[i]);btn.title=labels[i];
dot.replaceWith(btn);return btn});
if(dots[0])dots[0].addEventListener("click",()=>{pcEl.classList.add("gone");
setTimeout(()=>pcEl.classList.remove("gone"),2600)});
if(dots[1]){dots[1].setAttribute("aria-expanded","true");
dots[1].addEventListener("click",()=>{const min=pcEl.classList.toggle("min");
dots[1].setAttribute("aria-expanded",String(!min))})}
if(dots[2]){dots[2].setAttribute("aria-pressed","false");
dots[2].addEventListener("click",()=>{const max=pcEl.classList.toggle("max");
dots[2].setAttribute("aria-pressed",String(max))})}}

/* constellation canvas in hero — git-graph particles, mouse attracts */
if(hero&&!reduced){const cv=document.createElement("canvas");cv.id="constellation";hero.prepend(cv);
const ctx=cv.getContext("2d");let W,H,pts=[],mx=-999,my=-999;
const resize=()=>{W=cv.width=hero.offsetWidth;H=cv.height=hero.offsetHeight;
pts=Array.from({length:Math.min(70,W/16)},()=>({x:Math.random()*W,y:Math.random()*H,
vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45}))};
resize();addEventListener("resize",resize);
hero.addEventListener("mousemove",e=>{const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
hero.addEventListener("mouseleave",()=>{mx=my=-999});
let rafId=null;
function draw(){if(document.body.classList.contains("idle")){rafId=requestAnimationFrame(draw);return}ctx.clearRect(0,0,W,H);
pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;
const dx=mx-p.x,dy=my-p.y,d=Math.hypot(dx,dy);
if(d<150&&d>1){p.x+=dx/d*.7;p.y+=dy/d*.7}
if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1});
for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
if(d<125){ctx.strokeStyle=root.dataset.theme==="light"?`rgba(23,114,69,${(1-d/125)*.45})`:`rgba(88,180,120,${(1-d/125)*.4})`;ctx.beginPath();
ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
pts.forEach(p=>{ctx.fillStyle=root.dataset.theme==="light"?"#b8860b":"#d8b25c";ctx.beginPath();ctx.arc(p.x,p.y,2,0,7);ctx.fill()});
rafId=requestAnimationFrame(draw)}
const startLoop=()=>{if(rafId===null&&!document.hidden)rafId=requestAnimationFrame(draw)};
const stopLoop=()=>{if(rafId!==null){cancelAnimationFrame(rafId);rafId=null}};
document.addEventListener("visibilitychange",()=>document.hidden?stopLoop():startLoop());
startLoop();}

/* heading letter stagger */
if(!reduced)$$("h2").forEach(h=>{if(h.children.length)return;
h.innerHTML=[...h.textContent].map((c,i)=>c===" "?" ":`<span class="ltr" style="animation-delay:${i*26}ms">${c}</span>`).join("")});
const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ltr-in");hio.unobserve(e.target)}}),{threshold:.4});
$$("h2").forEach(h=>hio.observe(h));

/* gradient blobs in sections */
if(!reduced)$$("section").forEach((s,i)=>{const b=document.createElement("div");b.className="blob";
const size=240+((i*67)%180);b.style.cssText=`width:${size}px;height:${size}px;${i%2?"right:-90px":"left:-90px"};top:${(i*23)%55}%;
background:${i%2?"#2e8b57":"#d8b25c"};animation-delay:${-i*2.4}s`;s.prepend(b)});

/* gravity: press f, floating badges fall and bounce */
addEventListener("keydown",e=>{if(e.key.toLowerCase()!=="f"||/input|textarea/i.test(document.activeElement.tagName))return;
$$(".badge-float").forEach(b=>{const r=b.getBoundingClientRect();
b.classList.add("falling");b.style.animation="none";b.style.position="fixed";
b.style.left=r.left+"px";b.style.top=r.top+"px";let y=r.top,v=0;
const floor=innerHeight-r.height-110;
(function fall(){v+=.9;y+=v;if(y>=floor){y=floor;v*=-.55;if(Math.abs(v)<1.4){b.style.top=y+"px";return}}
b.style.top=y+"px";requestAnimationFrame(fall)})()})});

/* live GitHub stars into hero stats */
const statEls=$$(".stats b");
if(statEls.length>=4){Promise.all(APPS4.map(a=>
fetch("https://api.github.com/repos/Dr-SuBZeRo/"+a.name).then(r=>r.ok?r.json():null).catch(()=>null)))
.then(rs=>{const stars=rs.reduce((n,r)=>n+(r?r.stargazers_count||0:0),0);
if(stars>0){const wrap=statEls[0].closest(".stats");
const div=document.createElement("div");div.className="stat";
div.innerHTML="<b>0</b><span>★ on GitHub (live)</span>";wrap.appendChild(div);
const el=div.querySelector("b");
let n=0;const iv=setInterval(()=>{n+=Math.max(1,Math.ceil(stars/24));
if(n>=stars){n=stars;clearInterval(iv)}el.textContent=n},45)}}).catch(()=>{})}

/* ===== Device-adaptive layer: phone / tablet / Windows / Mac / Android / iOS ===== */
(function(){
const ua=navigator.userAgent||"";
const os=/Android/i.test(ua)?"android":/iPhone|iPad|iPod/i.test(ua)?"ios":/Macintosh|Mac OS/i.test(ua)?"mac":/Windows/i.test(ua)?"windows":"linux";
document.body.classList.add("dev-"+os);document.body.dataset.os=os;
const sizeClass=()=>{const w=innerWidth,touch=matchMedia("(pointer:coarse)").matches;
const s=w<640?"phone":w<1100?"tablet":"desktop";
document.body.classList.remove("size-phone","size-tablet","size-desktop");
document.body.classList.add("size-"+s);if(touch)document.body.classList.add("touch");
document.body.dataset.size=s;
document.body.classList.toggle("lite",w<640||(navigator.hardwareConcurrency||8)<=4)};
sizeClass();addEventListener("resize",sizeClass,{passive:true});
/* terminal chrome speaks the visitor's OS */
const titles={android:"adb shell — subzero@android: ~/apps",ios:"subzero@iphone: ~/apps — zsh",
windows:"Windows PowerShell — C:\\Users\\SuBZeRo\\android",mac:"subzero@macbook: ~/android — zsh",linux:"subzero@india: ~/android — zsh"};
const wt=document.querySelector(".pc .winbar span");if(wt)wt.textContent=titles[os];
const prompts={android:"$ adb shell",windows:"PS C:\\android>",mac:"subzero@macbook %",ios:"iphone %",linux:"$"};
$$(".termline>span").forEach(p=>p.textContent=prompts[os]);
/* phone mockup gets a native status bar */
const ph=document.querySelector(".phone");
if(ph&&(os==="android"||os==="ios")){const sb=document.createElement("div");sb.className="phone-status";
const time=new Date().toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:false});
sb.innerHTML=os==="android"?`<span>${time}</span><span class="ps-icons">5G ▂▄▆ 🔋</span>`:`<span>${time}</span><span class="ps-pill"></span><span class="ps-icons">▂▄▆ 🔋</span>`;
ph.prepend(sb)}
/* dock label per OS */
const tb=document.getElementById("taskbar");
if(tb)tb.setAttribute("aria-label",os==="windows"?"Taskbar":os==="mac"?"Dock":os==="android"?"Android dock":"App dock");
})();

/* idle guard: pause decorative animation after 45s without interaction (prevents GPU glitch/scale drift on phones) */
(()=>{let last=Date.now();const wake=()=>{last=Date.now();document.body.classList.remove("idle")};
["pointerdown","pointermove","touchstart","keydown","scroll","wheel"].forEach(e=>addEventListener(e,wake,{passive:true}));
setInterval(()=>{if(Date.now()-last>45000)document.body.classList.add("idle")},5000);})();
