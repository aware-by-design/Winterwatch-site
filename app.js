"use strict";(()=>{const k=window.WINTERWATCH_LESSONS,I=window.WINTERWATCH_SOURCES,kt=window.
WINTERWATCH_DATES,ha=window.WINTERWATCH_ARTWORK||{},fa=window.WINTERWATCH_LESSON_VISUALS||
{},D=window.WINTERWATCH_ENGINE,S=window.WINTERWATCH_GAMES,le=window.WINTERWATCH_COUNTRIES,
Ae=window.WINTERWATCH_JURISDICTIONS,o=(e,t=document)=>t.querySelector(e),H=(e,t=document)=>[
...t.querySelectorAll(e)],l=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;",
"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),De=e=>{try{if(typeof e!="st\
ring"||/[\u0000-\u0020\u007f]/.test(e))return"#";const t=new URL(e);return t.protocol===
"https:"&&!t.username&&!t.password?t.href:"#"}catch{return"#"}},m=(e,t)=>{const a=I[e];
return`<a href="${l(De(a.url))}" target="_blank" rel="noopener noreferrer">${l(t||
a.title)} ↗</a>`},Te=D.empty,J="winterwatch-2026-progress-v3";let E="ready",Q=null,
Xe=!1,M=0,ce=!1;function ga(e){if(typeof e!="string"||e.length>12e3)throw Error(
"Invalid progress record");const t=JSON.parse(e);if(!t||t.version!==3)throw Error(
"Unsupported progress record");const a=D.restore(t);return a.generation=Number.isSafeInteger(
t.generation)&&t.generation>0?t.generation:0,a}function Ee(){const e=localStorage.
getItem(J);if(e===null)return{raw:e,progress:Te(),generation:0,status:"ready"};try{
const t=ga(e);return{raw:e,progress:t,generation:t.generation,status:t.opened.length?
"saved":"ready"}}catch{return{raw:e,progress:Te(),generation:0,status:"corrupt"}}}
function ba(){try{const e=Ee();return M=e.generation,Q=e.raw,E=e.status,e.progress}catch{
return E="unavailable",Te()}}function At(e){const t=globalThis.navigator?.locks;
return t?t.request(J,e):new Promise((a,n)=>{const s=indexedDB.open(J+"-lock",1);
s.onupgradeneeded=()=>s.result.createObjectStore("writers"),s.onerror=()=>n(s.error),
s.onsuccess=()=>{const i=s.result,r=i.transaction("writers","readwrite");r.oncomplete=
()=>{i.close(),a()},r.onabort=()=>{i.close(),n(r.error||Error("Write interrupted"))},
r.objectStore("writers").count().onsuccess=()=>{try{e()}catch(c){r.abort(),n(c)}}}})}
function Ze(e,t){const a=t?e.progress:D.mergeProgress(e.progress,D.snapshot(d)),
n=JSON.stringify(D.snapshot(d))!==JSON.stringify(D.snapshot(a)),{audience:s,country:i,
context:r,ambience:c}=d;M=e.generation,Q=e.raw,E=e.status,Object.assign(d,a,{audience:s,
country:i,context:r,ambience:c}),(n||t)&&(t&&(V={},z=null),clearTimeout(de),W=[],
Se=new Set(G().filter(u=>u.earned).map(u=>u.id)),N(),o("#lessonDialog").open?(v=
D.firstUnsolved(d,g),R()):o("#infoDialog").open&&O==="progress"&&sa()),oe()}function Dt(){
try{const e=Ee();if(e.raw===Q)return;Ze(e,e.generation!==M||e.raw===null||e.status===
"corrupt")}catch{E="unavailable",oe()}}function ma(){const e=D.snapshot(d),t=M;if(ce||
!e.opened.length)return;const a=n=>JSON.stringify(t?{...n,generation:t}:n);a(e)!==
Q&&At(()=>{const n=Ee();if(ce||t!==M)return;if(n.generation!==t||n.raw===null&&Q!==
null){Ze(n,!0);return}const s=D.mergeProgress(n.progress,e),i=a(D.snapshot(s));i!==
n.raw&&localStorage.setItem(J,i),Xe=!1,Ze({raw:i,progress:s,generation:t,status:"\
saved"},!1)}).catch(()=>{E="unavailable",oe(),Xe||(Xe=!0,A("Progress could not b\
e saved. Check whether this browser allows site storage."))})}async function ya(){
ce=!0;try{await At(()=>{const e=Ee(),t=e.generation===Number.MAX_SAFE_INTEGER?1:
e.generation+1,a=JSON.stringify({version:3,generation:t});localStorage.setItem(J,
a),Q=a,M=t,E="ready"})}catch{E="unavailable"}finally{ce=!1}}function Tt(){return E===
"saved"?"Saved in this browser":E==="ready"?"Progress saves in this browser":E===
"corrupt"?"Saved progress could not be read":"Not saved · browser storage unavai\
lable"}function Et(){return E==="unavailable"?"This browser is not saving progre\
ss. Allow site storage to keep it after reload.":E==="corrupt"?"The saved record\
 could not be read. New progress can be saved; Reset progress removes the unread\
able record.":"Completed quests and decisions, reading bonuses and streak dates/\
counts are saved only in this browser."}let d=ba(),Se=new Set(G().filter(e=>e.earned).
map(e=>e.id)),W=[],de=null,Ke=null,Je=null;function St(){const e=document.activeElement;
if(e?.closest?.("#lessonDialog"))return Ke;if(e?.closest?.("#infoDialog"))return Je;
if(e?.closest?.("#mainNav")&&window.matchMedia("(max-width: 800px)").matches)return{
element:o("#menuToggle")};const t=Number(e?.dataset?.door);return Number.isInteger(
t)&&t>=1&&t<=24?{selector:`[data-door="${t}"]`}:{element:e}}function j(e){const t=e?.
selector?o(e.selector):e?.element;t&&t!==document.body&&t.isConnected!==!1&&(!t.
getClientRects||t.getClientRects().length)?t.focus({preventScroll:!0}):o("#calen\
darTitle").focus({preventScroll:!0})}function ue(e,t=!1){o(".site-header").classList.
toggle("menu-open",e),o("#menuToggle").setAttribute("aria-expanded",String(e)),t&&
o("#menuToggle").focus()}function Ct(){ue(!1),location.hash="#calendar";const e=o(
"#calendarTitle");e.scrollIntoView?.({block:"start"}),e.focus({preventScroll:!0})}
const T=o("#tourDialog");let xt=null,Ce=0;function Qe(e){const t=H("[data-tour-s\
tep]",T),a=t[e];if(!a)return;Ce=e,t.forEach((s,i)=>{s.hidden=i!==e}),o("#tourCou\
nt").textContent=String(e+1)+" of "+t.length;const n=o("#tourProgress");n.max=t.
length,n.value=e+1,o("#tourTip").textContent=a.dataset.tourTip,o("[data-tour-bac\
k]",T).disabled=e===0,o("[data-tour-next]",T).textContent=e===t.length-1?"Finish":
"Next",T.scrollTop=0,T.open&&o("h3",a).focus({preventScroll:!0})}function va(e){
!T||T.open||(w(),xt={element:e},T.returnValue="",T.showModal(),Qe(0))}let et="al\
l",g=null,C="play",q=d.audience==="everyone"?"technical":d.audience,v=0,V={},z=null,
O="",Rt=null,wa=null,y=null,xe="",Re=null;const tt={cyber:"Cybersecurity",ai:"AI\
 & agents",privacy:"Privacy",governance:"Rules & standards",ot:"Connected world"},
ee="This content has been developed using AI tools by members of the ENISA Ad Ho\
c Working Group (ARCH AHWG) to support awareness-raising and cyber hygiene initi\
atives. It does not constitute official ENISA guidance or formal regulatory advi\
ce.",pe="https://www.enisa.europa.eu/topics/awareness-and-cyber-hygiene/ar-in-a-\
box";function $a(){return`<div class="publisher-card"><img src="assets/winterwat\
ch-mark.svg" alt="" width="40" height="40"><p><b>${l(ee)}</b><br><a href="${pe}"\
 target="_blank" rel="noopener noreferrer">Learn more about AR-in-a-Box →</a></p\
></div>`}const ka=(e=new Date)=>{const t=new Intl.DateTimeFormat("en-GB",{timeZone:"\
Etc/GMT-1",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(e);return Object.
fromEntries(t.map(a=>[a.type,a.value]))},te=(e=new Date)=>{const t=ka(e);return`${t.
year}-${t.month}-${t.day}`};let It=null,ae=!1;function Nt(e=new Date){const t=Object.
fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Etc/GMT-1",year:"numeric",
month:"2-digit",day:"2-digit"}).formatToParts(e).map(r=>[r.type,r.value])),a=Date.
UTC(Number(t.year),Number(t.month)-1,Number(t.day)),n=Date.UTC(2026,11,1),s=Date.
UTC(2026,11,24);if(a<n)return{phase:"before",day:0,remaining:24,untilStart:Math.
round((n-a)/864e5)};if(a>s)return{phase:"after",day:24,remaining:0,untilStart:0};
const i=Number(t.day);return{phase:"during",day:i,remaining:24-i,untilStart:0}}const Lt=(e=new Date)=>new Date(
e.getTime()-9*36e5),ne=(e=new Date)=>te(Lt(e)),Ie=(e=new Date)=>Nt(Lt(e));function Aa(e=new Date){
const t=ne(e);return new Date(Date.parse(t+"T08:00:00Z")+864e5)}function Pt(e,t=new Date){
return te(e)===te(t)?"Come back at 09:00 CET.":"Come back tomorrow at 09:00 CET."}
function at(e=new Date){const t=e.getTime();return k.filter(a=>Date.UTC(2026,11,
a.id,8)>=t)}function he(e,t){return Object.freeze({src:"assets/ambassador-"+e+".\
webp",alt:"NESTOR "+t+" on the Awareness Raising Ambassador badge. Cybersecurity\
. Powered by ENISA."})}const Da=he("family","in adult and child forms"),Mt=Object.
freeze([he("adult-female","in adult female form wearing a burgundy sweater"),he(
"adult-male","in adult male form wearing a green sweater"),he("child-female","in\
 child female form with a red sweater and pink flower"),he("child-male","in chil\
d male form wearing a blue sweater")]),Ta={1:"Explore how exposed refrigeration \
controls can affect everyday services. Choose the first response, useful warning\
 signs and safer supplier access.",2:"Practise choosing an AI supplier. Ask abou\
t data, security evidence, responsibilities, incident support and a usable exit.",
3:"Follow a stolen integration token across connected services. Decide what to r\
evoke, what to investigate and what to ask a supplier.",4:"Discover how a depend\
ency can expose build secrets. Practise reducing access, reconstructing the chai\
n and responding to an affected release.",5:"Learn why a patch is only part of r\
ecovery. Look for persistence and choose the steps needed before returning a ser\
vice to use."};function Ea(e=new Date){const t=Ie(e),a=t.phase==="during"?k.find(
n=>n.id===t.day):null;return{...t,lesson:a,host:a?Mt[(a.id-1)%Mt.length]:Da,brief:a?
Ta[a.id]||a.takeaway:""}}function Sa(e=new Date){const t=Ea(e),a=t.lesson,n=(r,c)=>{
const u=o(r);u&&u.textContent!==c&&(u.textContent=c)};n("#adventReminderKicker",
a?`DAY ${a.id} · LEARN WITH NESTOR`:t.phase==="after"?"KEEP LEARNING WITH NESTO\
R":"A DAILY HELLO FROM NESTOR"),n("#adventTitleMain",a?a.title:t.phase==="after"?
"Keep your good habits.":"A little reminder.");const s=o("#adventTitleAccent");s&&
(s.hidden=!!a),n("#adventTitleAccent",t.phase==="after"?"A wiser year ahead.":"A\
 wiser December."),n("#adventReminderBrief",a?t.brief:t.phase==="after"?"NESTOR \
is here for a refresher. Revisit any day or finish missed lessons at your own pa\
ce.":"Meet NESTOR in different forms. One guide, one useful habit and ten minute\
s of festive learning each day."),n("#nestorRibbonKicker",a?`DAY ${a.id} WITH NE\
STOR`:"ONE NESTOR. MANY FORMS."),n("#nestorRibbonDate",a?`${a.id} December 2026`:
"1–24 December 2026");const i=o("#adventHostImage");i&&i.getAttribute("src")!==
t.host.src&&(window.WINTERWATCH_PORTRAIT?.select(t.host.src),i.setAttribute("src",
t.host.src),i.setAttribute("alt",t.host.alt))}function fe(e=new Date){Sa(e);const t=Nt(
e),a=Math.max(0,24-d.completed.length),n=at(e),s=(u,p)=>{const h=o(u),f=String(p);
h&&h.textContent!==f&&(h.textContent=f)},i=t.phase==="before"?"Starts 1 December":
t.phase==="after"?"Advent complete":`Day ${t.day} of 24`,r=t.phase==="before"?"A\
dvent days ahead":t.phase==="during"?"Days remaining after today":"Advent days r\
emaining";s("#adventCurrentDay",i),s("#adventDaysRemaining",t.remaining),s("#adv\
entRemainingLabel",r),s("#adventQuestsRemaining",a),s("#adventTiming",t.phase===
"before"?`${t.untilStart} ${t.untilStart===1?"day":"days"} until Day 1 · 1–24 De\
cember 2026 · CET.`:t.phase==="after"?Ie(e).phase==="during"?"The final Advent \
door is released. All 24 lessons are available.":"All 24 lessons are available. \
Revisit any day or finish missed lessons at your own pace.":`${t.day===24?"The f\
inal Advent day is here.":`Today is Day ${t.day}.`} Doors unlock at 09:00 CET; q\
uest progress is separate.`);const c=o("[data-download-advent-reminders]");c&&(c.
disabled=ae||n.length===0,c.setAttribute("aria-disabled",String(c.disabled)),c.setAttribute(
"aria-busy",String(ae)),c.textContent=ae?"Preparing reminders…":n.length?`Add ${n.
length} daily ${n.length===1?"reminder":"reminders"}`:"2026 reminders have ended"),
s("#adventStatusAnnouncement",`${i}. ${t.remaining} Advent ${t.remaining===1?"da\
y":"days"} remaining${t.phase==="during"?" after today":""}. ${a} ${a===1?"quest":
"quests"} left to complete.`)}function Ot(){const e=new Date;fe(e),lt(),clearTimeout(
It),It=setTimeout(Ot,6e4-e.getTime()%6e4)}function _(){ma(),oe();const e=G().filter(
t=>t.earned&&!Se.has(t.id));for(const t of e)Se.add(t.id);e.length&&(W.push(...e),
Ht())}function Ht(){clearTimeout(de),de=setTimeout(()=>{const e=W;W=[],na(e)},3200)}
function nt(){return D.xp(d)}function A(e){o("#toast").textContent=e;const t=o("\
dialog[open] [data-dialog-status]");t&&(t.textContent=e),o("#toast").classList.add(
"show"),clearTimeout(Rt),Rt=setTimeout(()=>o("#toast").classList.remove("show"),
3200)}function Ne(e=new Date){const t=Ie(e);return{...t,releasedThrough:t.phase===
"before"?0:t.day}}function ge(e,t=new Date){return e>(window.WINTERWATCH_PUBLISHED_THROUGH??
24)?!1:Number.isInteger(e)&&e>=1&&e<=24&&Number.isFinite(t.getTime())&&t.getTime()>=
Date.UTC(2026,11,e,8)}function x(e,t=new Date){return ge(e,t)}function Wt(e=new Date){
const t=Ne(e);return t.day>(window.WINTERWATCH_PUBLISHED_THROUGH??24)?"Refresh t\
he calendar for the latest published door. Earlier released lessons stay availab\
le.":t.phase==="before"?"Our first door opens on 1 December 2026 at 09:00 CET. S\
ee you then!":ge(24,e)&&d.completed.length===24?"You did it! All 24 days are com\
plete. You can revisit any lesson whenever you like.":t.phase==="during"&&t.day<
24?`${t.day===1?"Day 1 is ready.":`Doors 1–${t.day} are available.`} You can p\
lay any released lesson, including days you missed. ${Pt(Aa(e),e)} Day ${t.day+1}\
 opens on ${t.day+1} December 2026.`:"All 24 doors are available. Play any misse\
d lesson or revisit a reviewed day at your own pace."}function Le(e,t=new Date){
if(!Number.isInteger(e)||e<1||e>24||!Number.isFinite(t.getTime()))return"";const a=Math.
max(0,Math.ceil((Date.UTC(2026,11,e,8)-t.getTime())/1e3));if(!a&&e>(window.WINTERWATCH_PUBLISHED_THROUGH??
24))return"Refresh the calendar for the latest published door.";if(!a)return"Thi\
s door is ready to open.";const n=Math.floor(a/86400),s=i=>String(i).padStart(2,
"0");return`Come back in: ${n} ${n===1?"day":"days"} ${s(Math.floor(a%86400/3600))}\
:${s(Math.floor(a%3600/60))}:${s(a%60)}.`}function Ut(e,t=new Date){const a=Ne(t);
return ge(e,t)?`Day ${e} is available. You can play this lesson now.`:`${a.phase===
"during"&&e===a.day+1?Pt(new Date(Date.UTC(2026,11,e,8)),t)+" ":""}Day ${e} open\
s on ${e} December 2026 at 09:00 CET. ${Le(e,t)} All released lessons remain ava\
ilable.`}function st(e,t=new Date){const a=x(e,t),n=a?`Day ${e} is now open. Clo\
se this note to explore it.`:Ut(e,t),s=o("#doorLockMessage");if(s.textContent=n,
a){s.innerHTML=`<p id="doorLockSchedule">${l(n)}</p>`;return}const i=Le(e,t),r=n.
split(i);if(r.length!==2)return;const c=i.replace(/^Come back in: /,"").replace(
/\.$/,"");s.innerHTML=`<p id="doorLockSchedule">${l(r[0].trim())}</p><div class=\
"locked-countdown"><span>Come back in:</span> <strong role="timer" aria-live="of\
f">${l(c)}</strong></div><p>${l(r[1].trim())}</p>`}function se(){if(clearTimeout(
Re),Re=null,document.hidden)return;(o("#doorLockDialog").open&&!x(Pe)||xe==="loc\
ked"&&y!==null)&&(Re=setTimeout(Ca,1e3-new Date().getTime()%1e3))}function Ca(){
const e=new Date;if(o("#doorLockDialog").open&&st(Pe,e),xe==="locked")if(x(y,e))
N();else{const t=o("#santaCountdown");t&&(t.textContent=Le(y,e))}rt!==ne(e)&&lt(),
se()}let ot=null,Pe=null;function it(e){w();const t=o("#doorLockDialog");if(Pe=e,
!t.open){const a=document.activeElement,n=Number(a?.dataset?.door);ot=Number.isInteger(
n)&&n>=1&&n<=24?{selector:`[data-door="${n}"]`}:{element:a}}st(e),o("#doorLockLi\
sten").dataset.listen=String(e),o("#doorLockListen").setAttribute("aria-label",`\
Listen to the Day ${e} opening message`),t.open||t.showModal(),o("#doorLockAckno\
wledge").focus({preventScroll:!0}),se()}function xa(){if(o("#lessonDialog").open){
const e=ot?.element;e?.isConnected!==!1&&e?.closest?.("#lessonDialog")?e.focus({
preventScroll:!0}):o("#lessonDialog [data-close]")?.focus({preventScroll:!0})}else
o("#infoDialog").open?o("#infoDialog [data-close-info]")?.focus({preventScroll:!0}):
j(ot)}let rt="";function lt(){if(o("#holidayDialog").open&&!qt()&&o("#holidayDia\
log").close(),o("#welcomeDialog").open&&!Me()&&o("#welcomeDialog").close(),o("#d\
oorLockDialog").open&&st(Pe),o("#nestorDoorMessage").textContent=Wt(),rt===ne()){
Oe();return}const e=Number(document.activeElement?.dataset?.door);N(),o("#lesson\
Dialog").open&&!x(g)?(o("#lessonDialog").close(),it(g)):Number.isInteger(e)&&e>=
1&&e<=24&&o(`[data-door="${e}"]`)?.focus({preventScroll:!0}),Oe()}function U(){return x(
g)?!0:(o("#lessonDialog").open&&o("#lessonDialog").close(),it(g),!1)}function oe(){
const e=nt(),t=d.completed.length,a=Tt(),n=`${e.toLocaleString()} XP`,s=`${t} of\
 24 quests`;o("#navCount").textContent=n,o(".progress-button small").textContent=
`${s} · ${a}`,o("#progressRing").style.setProperty("--progress",`${e/24}%`),o("\
#progressButton").setAttribute("aria-label",`View progress: ${n}, ${s} complete`),
o("#calendarProgress")&&(o("#calendarProgressCount").textContent=`${s} complete`,
o("#calendarProgressXp").textContent=n,o("#calendarProgressBar").value=t,o("#cal\
endarProgressStorage").textContent=a),fe()}const Ra=e=>{const t={tree:'<path d="\
M32 5 18 23h8L13 39h11L9 55h46L40 39h11L38 23h8L32 5Z"/><path d="M29 55v8h6v-8M3\
2 15v29"/><path d="m23 30 9 5 9-5m-22 15 13 5 14-5"/><circle cx="32" cy="8" r="2\
"/>',gift:'<path d="M10 30h44v29H10zM6 21h52v10H6zM28 21h8v38"/><path d="M32 21C\
9 23 10 4 21 9c6 2 11 12 11 12Zm0 0C55 23 54 4 43 9c-6 2-11 12-11 12Z"/><path d=\
"m31 21-9 13m11-13 9 13"/>',snowflake:'<path d="M32 5v54M8.6 18.5l46.8 27M8.6 45\
.5l46.8-27M24 10l8 8 8-8M24 54l8-8 8 8M10 28l11-3-3-11M54 36l-11 3 3 11M18 50l3-\
11-11-3M46 14l-3 11 11 3"/><circle cx="32" cy="32" r="7"/>',bell:'<path d="M15 4\
6h34l-6-8V26c0-9-5-15-11-15s-11 6-11 15v12l-6 8ZM12 47h40M26 50c0 8 12 8 12 0M29\
 11V7h6v4"/><path d="M17 16c-5 4-7 8-7 14m37-14c5 4 7 8 7 14M21 41h23"/>',mug:'<\
path d="M13 25h32v23c0 11-32 11-32 0V25ZM45 29h5c13 0 10 18-5 18M9 58h41M22 17c-\
6-7 6-8 0-15m11 15c-6-7 6-8 0-15"/><path d="m23 37 6 6 9-12"/>',shield:'<path d=\
"M32 5 52 14v19c0 16-20 27-20 27S12 49 12 33V14L32 5Z"/><path d="m23 32 7 7 13-1\
7M32 11l14 7v15c0 10-14 20-14 20"/><path d="m7 8 2 4 4 1-4 1-2 4-1-4-4-1 4-1Z"/>',
key:'<circle cx="24" cy="23" r="13"/><circle cx="24" cy="23" r="5"/><path d="m33\
 33 21 21-6 6-7-7 3-3-6-6-3 3-8-8M15 7l-3-5m-6 15-5-1m43 1 6-2"/>',star:'<path d\
="m32 5 7 19 20 1-16 13 5 20-16-11-17 11 6-20L5 25l20-1L32 5Z"/><path d="m32 18 \
4 11 12 1-9 7 2 11-9-6-10 6 3-11-9-7 12-1 4-11Z"/>',clock:'<circle cx="32" cy="3\
5" r="22"/><circle cx="32" cy="35" r="17"/><path d="M32 22v14l9 6M26 7h12M32 7v6\
M50 15l4-4M14 15l-4-4"/>',sparkle:'<path d="M31 5c3 16 7 20 22 25-15 4-19 9-22 2\
6-4-17-8-22-23-26 15-5 19-9 23-25Z"/><path d="M51 2c1 7 3 10 9 12-6 2-8 5-9 11-2\
-6-4-9-10-11 6-2 8-5 10-12ZM12 46c1 5 3 7 7 8-4 1-6 3-7 8-1-5-3-7-7-8 4-1 6-3 7-\
8Z"/>'};return`<svg viewBox="0 0 64 66" fill="none" stroke="currentColor" stroke\
-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t[e]||
t.star}</svg>`};function Ia(e,t=new Date){if(!k.find(i=>i.id===e))return{status:"\
empty"};if(!x(e,t))return{id:e,status:"locked",done:0};const n=d.completed.includes(
e),s=d.opened.includes(e);return{id:e,status:n?"reviewed":s?"in-progress":"not-s\
tarted",done:s?Math.min(3,(d.solved[e]||[]).length):0}}function Ft(){const e=document.
activeElement,t=!!e?.closest?.("#santaListContent"),a=e?.id==="santaDayPicker"?"\
#santaDayPicker":e?.hasAttribute?.("data-listen-santa")?"[data-listen-santa]":"[\
data-open]",n=new Date,s=k.filter(f=>x(f.id,n)),i=d.opened.filter(f=>x(f,n));k.some(
f=>f.id===y)||(y=i[i.length-1]||Ne(n).releasedThrough||1);const r=Ia(y,n),c=k.find(
f=>f.id===y);xe=r.status;const u={locked:"UPCOMING DOOR","not-started":"NOT OPEN\
ED YET","in-progress":"LESSON IN PROGRESS",reviewed:"REVIEWED"}[r.status];let p="";
if(r.status==="locked")p=`<h3>A new habit awaits.</h3><p>Day ${y} opens on ${y} \
December 2026 at 09:00 CET.</p><p id="santaCountdown" class="santa-countdown" ro\
le="timer" aria-live="off">${l(Le(y,n))}</p><p>Play any released door while you \
wait.</p><button type="button" class="button button-green" data-open="${y}">Open\
ing details for Day ${y}</button>`;else if(r.status==="reviewed"){const f=S[y].habit,
P=f.filter(b=>/^Do:/i.test(b)).map(b=>b.replace(/^Do:\s*/i,"")),$=f.filter(b=>/^Do not:/i.
test(b)).map(b=>b.replace(/^Do not:\s*/i,""));p=`<h3>${l(c.short)}</h3><section \
class="santa-habits"><h4><span aria-hidden="true">✓</span> Nice habits</h4><ul>${P.
map(b=>`<li>${l(b)}</li>`).join("")}</ul><h4><span aria-hidden="true">×</span> N\
aughty traps</h4><ul>${$.map(b=>`<li>${l(b)}</li>`).join("")}</ul></section><p c\
lass="santa-signoff">Even Santa verifies twice.</p><button type="button" class="\
button button-green" data-open="${y}">Revisit Day ${y}</button>`}else{const f=r.
status==="in-progress";p=`<h3>${l(c.short)}</h3>${f?`<p class="santa-progress">${r.
done} of 3 decisions complete</p><progress max="3" value="${r.done}" aria-label=\
"Day ${y} decisions complete">${r.done} of 3</progress><p>${l(E==="saved"?"Your \
progress is saved on this device.":Et())}</p>`:"<p>This door is still ready for \
you. Open it whenever you’re ready.</p>"}<div class="santa-waiting"><h4>Your h\
abit recap is waiting.</h4><p>Finish the lesson to reveal its Nice habits and Na\
ughty traps.</p></div><button type="button" class="button button-green" data-ope\
n="${y}">${f?"Continue":"Open"} Day ${y}</button>`}o("#santaListContent").innerHTML=
`<label class="santa-picker" for="santaDayPicker">Choose a door<select id="santa\
DayPicker" data-santa-select>${k.map(f=>`<option value="${f.id}" ${f.id===y?"sel\
ected":""}>Day ${f.id} · ${x(f.id,n)?d.completed.includes(f.id)?"reviewed":d.opened.
includes(f.id)?"in progress":"ready":"upcoming"}</option>`).join("")}</select></\
label><p class="santa-day"><span aria-hidden="true">${String(y).padStart(2,"0")}\
</span> Day ${y} · ${l(u)}</p>${p}<button type="button" class="santa-listen" da\
ta-listen-santa data-listen="${y}" aria-label="Listen to Day ${y}" aria-pressed=\
"false">${we("Listen")}</button>`;for(const f of H("[data-chalet-day]"))f.classList.
toggle("is-santa-selected",Number(f.dataset.chaletDay)===y);const h=o("#santaDay\
Picker");h&&(h.value=String(y)),o("#santaStatusAnnouncement").textContent=`Santa\
’s list: Day ${y}, ${u.toLowerCase()}.`,t&&(o(a,o("#santaListContent"))||o("#s\
antaDayPicker"))?.focus({preventScroll:!0}),se()}function Na(e){const t=e.contexts??
S[e.id]?.contexts;return d.context==="all"||t?.includes(d.context)}function La(e){
return Object.fromEntries(["all",...Object.keys(tt)].map(t=>[t,e.filter(a=>t==="\
all"||a.category===t).length]))}function N(){w();const e=k.filter(Na);for(const[
n,s]of Object.entries(La(e))){const i=o(`[data-category="${n}"] [data-category-c\
ount]`);i&&(i.textContent=n==="all"?String(s):`(${s})`)}const t=Ne();y===null&&(y=
d.opened.filter(n=>x(n)).slice(-1)[0]||t.releasedThrough||1);const a=e.filter(n=>et===
"all"||n.category===et);o("#doorsGrid").innerHTML=a.map(n=>{const s=x(n.id),i=!s,
r=s&&d.opened.includes(n.id),c=s&&d.completed.includes(n.id),u=t.phase==="during"&&
t.day===n.id,p=d.audience==="everyone"?S[n.id]?.role||"Upcoming door":`${d.audience}\
 perspective`,h=c?"completed":i?"upcoming":u?"today":r?"opened":"available",f=c?
d.readings.includes(n.id)?"Reviewed · source bonus earned":"Reviewed · lesson c\
omplete":"Opened · lesson to finish",P=`Opens ${n.id} Dec · 09:00 CET`,$=c?"Re\
viewed":r?"In progress":i?"Upcoming":u?"Today’s door":"Ready to open",b=i?Ut(n.
id):r||c?`${f}. ${p}.`:"Open this lesson.",Tn=String(n.id).padStart(2,"0"),pa=`t\
one-${(n.id-1)%8}`;return`<div class="door-card ${pa}${n.id===y?" is-santa-selec\
ted":""}${i?" is-upcoming":""}" data-chalet-day="${n.id}">
        <button class="advent-door ${pa}${r||c?" is-unwrapped":""}${u&&!c?" is-t\
oday":""}${i?" is-upcoming":""}" data-door="${n.id}" data-door-status="${h}" typ\
e="button"
          aria-label="Day ${n.id}: ${l(n.short)}. ${l(b)}" title="${l(i?P:n.title)}\
"${i?' aria-disabled="true"':""}>
          <span class="chalet-door-number">${Tn}</span>
          <span class="chalet-door-title">${l(n.short)}</span>
          <span class="chalet-door-state">${c?'<span aria-hidden="true">✓</span>\
 ':""}${$}</span>
        </button>
        <button type="button" class="door-listen" data-listen="${n.id}" aria-lab\
el="Listen to Day ${n.id}" aria-pressed="false">${we("Listen")}</button>
      </div>`}).join(""),Ft(),o("#emptyState").hidden=a.length>0,o("#announcer").
textContent=`${a.length} lessons shown`,o("#modeLabel").textContent=t.phase==="b\
efore"?"A daily December tradition.":t.phase==="during"?`Day ${t.day} of 24 · da\
ily unlock at 09:00 CET.`:"All 24 lessons are available.",o("#modeDetail").textContent=
"Released lessons stay available. A new door opens at 09:00 CET.",o("#nestorDoor\
Message").textContent=Wt(),o("#contextFilter").value=d.context,rt=ne(),H("[data-\
audience]").forEach(n=>{const s=n.dataset.audience===d.audience;n.classList.toggle(
"active",s),n.setAttribute("aria-pressed",s)})}function X(e){if(w(),!k.find(s=>s.
id===e))return;if(y=e,Ft(),!x(e)){it(e),!o("#lessonDialog").open&&/^#day=/.test(
location.hash)&&history.replaceState(null,"","#calendar");return}o("#lessonDialo\
g").open||(Ke=St()),o("#welcomeDialog").open&&o("#welcomeDialog").close(),o("#ho\
lidayDialog").open&&ct==="christmas"&&o("#holidayDialog").close(),ue(!1);const a=d.
opened.includes(e);a||(d.opened.push(e),_(),A("+10 XP · A little wiser already.")),
o("#infoDialog").open&&o("#infoDialog").close(),g=e,C="play",v=D.firstUnsolved(d,
e),z=null,q=d.audience==="everyone"?"technical":d.audience,R(),o("#lessonDialog").
open||o("#lessonDialog").showModal(),history.replaceState(null,"",`#day=${e}`),N(),
e===24&&!Yt?ut():e===1&&!a&&!dt&&Me()&&Vt()}let Yt=!1,Gt=!1,be=null,ct="lesson",
dt=!1,Bt=null,jt=!1;function Me(e=new Date){const t=Ie(e);return t.phase==="duri\
ng"&&t.day===1&&ge(1,e)}function qt(e=ct,t=new Date){return e==="christmas"?te(t)===
"2026-12-25"&&ge(24,t):e==="lesson"&&g===24&&o("#lessonDialog").open&&x(24,t)}function ut(e="\
lesson"){if(!qt(e))return;w();const t=o("#holidayDialog");t.open||(be=document.activeElement),
ct=e,Yt=!0,te()==="2026-12-25"&&(Gt=!0),o("#holidayKicker").textContent=e==="chr\
istmas"?"25 DECEMBER · A FESTIVE HELLO FROM NESTOR":"DAY 24 · A FESTIVE HELLO F\
ROM NESTOR",o("#holidayAcknowledge").textContent=e==="christmas"?"Continue the c\
alendar":"Back to Day 24",t.open||t.showModal(),t.scrollTop=0,o("#holidayClose").
focus({preventScroll:!0})}function Pa(){o("#lessonDialog").open?be?.isConnected!==
!1&&be?.closest?.("#lessonDialog")?be.focus({preventScroll:!0}):o("#lessonDialog\
 [data-holiday-greeting]")?.focus({preventScroll:!0}):j({element:be})}function Vt(){
if(!Me())return;w();const e=o("#welcomeDialog");e.open||(Bt=document.activeElement),
dt=!0,e.open||e.showModal(),e.scrollTop=0,o("#welcomeClose").focus({preventScroll:!0})}
function Ma(){o("#lessonDialog").open?o("#lessonDialog [data-close]")?.focus({preventScroll:!0}):
j({element:Bt})}function Oe(){if(!(!jt||T?.open||["#lessonDialog","#infoDialog",
"#doorLockDialog","#holidayDialog","#welcomeDialog","#accessibilityDialog"].some(
e=>o(e).open))){if(te()==="2026-12-25"&&!Gt){ut("christmas");return}Me()&&!dt&&!d.
opened.includes(1)&&!d.completed.includes(1)&&Vt()}}function Z(){queueMicrotask(
Oe)}function Oa(e){return typeof e=="string"&&/^assets\/lessons\/[a-z0-9-]+\.webp$/.
test(e)?e:""}function F(e){const t=fa[e.id],a=t&&ha[t.artwork];return a&&Oa(a.src)?
{...t,...a}:null}function Ha(e){const t=F(e);return t?`<figure class="lesson-vis\
ual"><div class="lesson-visual-image"><img src="${l(t.src)}" alt="${l(t.alt)}" w\
idth="1536" height="1024" decoding="async"><span class="artwork-label">ILLUSTRAT\
IVE ARTWORK</span></div><figcaption><div class="lab-kicker">SEE THE LESSON</div>\
<p class="visual-caption">${l(t.caption)}</p><dl>${[["The risk",t.risk],["The si\
gnal",t.signal],["Your action",t.action]].map(([a,n])=>`<div><dt>${a}</dt><dd>${l(
n)}</dd></div>`).join("")}</dl><small>AI-generated concept scene, not an inciden\
t photograph.</small></figcaption></figure>`:""}function Wa(e){const t=F(e);return t?
`<div class="illustrated-card-hint"><img src="${l(t.src)}" alt="${l(t.alt)}" wid\
th="93" height="62" loading="lazy"><span>Your lesson illustration is included in\
 both card formats.<small>Square: 1080 × 1080 · Status: 1080 × 1920 · labelled A\
I-generated.</small></span></div>`:""}const Ua=Math.floor(Math.random()*4294967296)||
1;function He(e,t){const a=Array.from({length:e},(n,s)=>s);t=(t^Ua)>>>0||1,t=Math.
imul(t^t>>>16,73244475)>>>0,t=Math.imul(t^t>>>16,73244475)>>>0,t=(t^t>>>16)>>>0||
1;for(let n=e-1;n>0;n--){t^=t<<13,t^=t>>>17,t^=t<<5;const s=Math.floor((t>>>0)/4294967296*
(n+1));[a[n],a[s]]=[a[s],a[n]]}return a}function zt(e,t){return He(e.options.length,
t)}function Fa(e,t){const a=He(e,t);return e>1&&a.every((n,s)=>n===s)&&([a[0],a[1]]=
[a[1],a[0]]),a}function Y(e,t,a=!1){const n=`${e}-${t}`,s=S[e].steps[t];if(!V[n]){
const i=!a&&d.solved[e]?.includes(t);V[n]={selected:[],order:s.kind==="order"?Fa(
s.items.length,e*97+t*19):[],habits:s.kind==="habits"?s.cards.map(r=>null):[],hint:!1,
response:null,result:i?{correct:!0,earned:0,revisit:!0}:null}}return V[n]}function Ya(e){
return`<div class="framework-notes"><span>CONNECT THE LESSON</span>${S[e.id].frameworks.
map(t=>`<div><b>${m(t.source,t.code)}</b><p>${l(t.why)}</p></div>`).join("")}</d\
iv>`}function Ga(e,t){if(!t.result)return"";{const a=t.result,n=a.correct?'<butt\
on class="button button-green" data-next-stage>Continue →</button>':'<button c\
lass="button button-green" data-retry-step>Try again →</button>';return`<div c\
lass="decision-feedback" role="status" tabindex="-1"><p>${l(a.feedback||(a.correct?
"Decision completed.":"Try again."))}</p>${n}</div>`}}function Ba(e){const t=S[e.
id],a=F(e),n=d.completed.includes(e.id),s=d.readings.includes(e.id),i=`<div clas\
s="game-stage-track" aria-label="Daily decision progress">${t.steps.map(($,b)=>`\
<button data-stage="${b}" ${b>D.firstUnsolved(d,e.id)?"disabled":""} class="${d.
solved[e.id]?.includes(b)?"solved":""} ${v===b?"current":""}"><span>${d.solved[e.
id]?.includes(b)?"✦":String(b+1).padStart(2,"0")}</span><small>${l(["Understan\
d","Decide","Protect"][b])}</small></button>`).join("")}<div><b>${me(e.id)}</b><\
small>/100 XP</small></div></div>`,r=`<div class="game-cover">${a?`<img src="${l(
a.src)}" alt="${l(a.alt)}" width="400" height="267" decoding="async">`:""}<div><\
span class="game-role">${l(t.role)}</span><p>${l(t.setup)}</p><small>Illustrativ\
e choices with feedback · source facts in the case file</small></div></div>`;if(v>=
3&&n)return`${i}<section class="day-reward" data-day-reward tabindex="-1"><div c\
lass="reward-wreath" aria-hidden="true"><span>✦</span><i></i><i></i><i></i></div\
><div class="lab-kicker">DAY ${e.id} PROTECTED · ${s?"100":"80"} XP</div><h3>Yo\
u made the decisions.<br>Now make the habit stick.</h3><p>${l(e.takeaway)}</p><d\
iv class="reward-habits">${t.habit.map($=>`<p>${l($)}</p>`).join("")}</div><div \
class="reward-buttons"><button class="button button-green" data-tab="sources">${s?
"Revisit your source bonus":"Unwrap the reading bonus · +20 XP"} →</button><but\
ton class="button button-soft" data-replay-day>Replay decisions</button></div><b\
utton class="subtle-button" data-celebrate="day">Replay the celebration ✧</butto\
n></section>${Ya(e)}`;const c=Math.min(v,2),u=t.steps[c],p=Y(e.id,c),h=!!p.result;
let f="";const P={select:"Check my decision",order:"Check the sequence",habits:"\
Check my habits"}[u.kind];return u.kind==="choice"&&(f=`<div class="decision-opt\
ions">${zt(u,e.id*13+c*7).map(($,b)=>`<button data-game-choice="${$}" ${h?"disab\
led":""} class="${h&&p.response===$?"chosen":""}"><span>${String.fromCharCode(65+
b)}</span><span class="decision-option-text">${l(u.options[$].text)}</span><i ar\
ia-hidden="true">↗</i></button>`).join("")}</div>`),u.kind==="select"&&(f=`<p \
class="interaction-hint">Choose every useful option, then check your decision.</\
p><div class="evidence-options">${He(u.options.length,e.id*13+c*7).map($=>`<butt\
on role="checkbox" aria-checked="${p.selected.includes($)}" data-evidence-option\
="${$}" ${h?"disabled":""}><span>${p.selected.includes($)?"✓":"+"}</span>${l(u.
options[$].text)}</button>`).join("")}</div>`),u.kind==="order"&&(f=`<p class="i\
nteraction-hint">Move the cards into sequence. The arrow controls also work with\
 a keyboard.</p><ol class="sequence-cards">${p.order.map(($,b)=>`<li><span class\
="sequence-position">${b+1}</span><p>${l(u.items[$].text)}</p><div><button data-\
order-from="${b}" data-order-direction="-1" ${h||b===0?"disabled":""} aria-label\
="Move item ${b+1} up">↑</button><button data-order-from="${b}" data-order-dir\
ection="1" ${h||b===p.order.length-1?"disabled":""} aria-label="Move item ${b+1}\
 down">↓</button></div></li>`).join("")}</ol>`),u.kind==="habits"&&(f=`<p clas\
s="interaction-hint">Mark each move as a habit to do or a habit to avoid.</p><di\
v class="habit-round">${He(u.cards.length,e.id*71+c*29).map($=>{const b=u.cards[$];
return`<div><p>${l(b.text)}</p><div role="group" aria-label="${l(b.text)}"><butt\
on data-habit-index="${$}" data-habit-value="do" aria-pressed="${p.habits[$]===!0}\
" ${h?"disabled":""}>Do ✓</button><button data-habit-index="${$}" data-habit-v\
alue="avoid" aria-pressed="${p.habits[$]===!1}" ${h?"disabled":""}>Do not ×</but\
ton></div></div>`}).join("")}</div>`),`${i}${r}<section class="decision-round"><\
div class="decision-kicker"><span>DECISION ${c+1} OF 3</span><b>${d.solved[e.id]?.
includes(c)?"20 XP earned":"20 XP to discover"}</b></div><h3 tabindex="-1" data-\
decision-title>${l(u.title)}</h3><p>${l(u.body)}</p>${f}${h?"":`<div class="deci\
sion-actions">${P?`<button type="button" class="button button-green check-decisi\
on" data-check-step>${l(P)} →</button>`:""}<button type="button" class="clue-b\
utton" data-game-hint aria-expanded="${!!p.hint}" aria-controls="gameClue">${p.hint?
"Hide the clue":"A little clue?"} ✧</button></div><div class="game-clue" id="gam\
eClue" ${p.hint?"":"hidden"}>${l(u.hint)}</div>`}${Ga(u,p)}${window.WINTERWATCH_GRADER?
"":'<p role="status">Answer checking is unavailable in this view. You can explor\
e the questions, briefing and playbook.</p>'}</section><p class="game-reassuranc\
e">Try, learn and try again. A wrong answer does not remove earned points.</p>`}
async function _t(e,t,a){if(!window.WINTERWATCH_GRADER)return A("Answer checking\
 is currently unavailable. You can still explore the briefing and playbook."),null;
try{const n=await window.WINTERWATCH_GRADER(e,t,a);if(typeof n?.correct!="boolea\
n"||typeof n.feedback!="string")throw Error();return n}catch{return A("Answer ch\
ecking is unavailable. Please try again later."),null}}async function Xt(e){const t=k.
find(i=>i.id===g);if(!t||v>2||!U())return;const a=S[t.id].steps[v],n=Y(t.id,v);if(n.
result)return;const s=a.kind==="choice"?e:a.kind==="select"?n.selected:a.kind===
"order"?n.order:n.habits;if(!(a.kind==="choice"&&(!Number.isInteger(s)||s<0||s>=
a.options.length))){if(a.kind==="habits"&&s.some(i=>typeof i!="boolean")){A("Cla\
ssify each habit before checking.");return}if(a.kind==="select"&&!s.length){A("C\
hoose the evidence you would use.");return}n.response=Array.isArray(s)?[...s]:s;
{if(n.pending)return;n.pending=!0;const i=v,r=M,c=await _t(t.id,i,n.response);if(n.
pending=!1,!c||g!==t.id||v!==i||M!==r||!U()||V[t.id+"-"+i]!==n)return;n.result={
...D.recordStep(d,t.id,i,c.correct),feedback:c.feedback}}n.result.completed&&D.recordLearningDay(
d,ne()),_(),R(),N(),o(".decision-feedback")?.focus({preventScroll:!0}),n.result.
completed?pt("day"):n.result.earned&&A(`+${n.result.earned} XP · Decision unlock\
ed.`)}}function ja(){U()&&(v=Math.min(3,v+1),R(),o("#lessonDialog").scrollTop=0,
v===3?o("[data-day-reward]")?.focus({preventScroll:!0}):o("[data-decision-title]")?.
focus({preventScroll:!0}))}function qa(e){const t=S[e.id].reading,a=I[t.source],
n=d.readings.includes(e.id);return`<section class="reading-quest ${n?"reading-wo\
n":""}"><div class="reading-quest-top"><span class="reading-book" aria-hidden="t\
rue">▱</span><div><div class="lab-kicker">THE EVIDENCE BONUS · 20 XP</div><h3>${n?
"One source. A little more wisdom.":"Go one layer deeper."}</h3></div><b>${n?"✓ \
UNLOCKED":"+20 XP"}</b></div><p>${l(t.locator)} · ${m(t.source,"Open the primar\
y source")}</p>${a.excerpt?`<blockquote>“${l(a.excerpt)}”<cite>${l(a.excerptAt||
a.org)}</cite></blockquote>`:""}<p class="reading-question">${l(t.question)}</p>\
<div class="reading-options">${zt(t,e.id*43).map(s=>`<button data-reading-answer\
="${s}" ${n?"disabled":""} class="">${l(t.options[s].text)}</button>`).join("")}\
</div><div class="reading-feedback" role="status" tabindex="-1">${n?"✦ Evidence \
bonus earned. "+l(z||"Reading completed."):z?l(z):"Read, connect the evidence an\
d choose the best answer. Points reward the answer, not a claim that an external\
 page was read."}</div>${n?'<button class="subtle-button" data-celebrate="readin\
g">Replay the reading celebration ✧</button>':""}</section>`}async function Va(e){
const t=k.find(s=>s.id===g);if(!t||!U())return;const a=S[t.id].reading;let n;{const s=M,
i=await _t(t.id,3,e);if(!i||g!==t.id||s!==M||!U())return;n=D.recordReading(d,t.id,
i.correct),z=i.feedback}n.earned&&(_(),N()),R(),o(".reading-feedback")?.focus({preventScroll:!0}),
n.earned&&pt("reading")}function pt(e,t=!1){if(!["day","reading"].includes(e)||(W.
length&&Ht(),A(t?"Celebration replayed · your earned points stay the same.":e===
"day"?`Day ${g} complete · ${me(g)} XP earned.`:"Evidence bonus unlocked · +20 \
XP."),re()))return;const a=document.createElement("div");a.className=`celebratio\
n-layer ${e==="reading"?"reading-celebration":"day-celebration"}`,a.setAttribute(
"aria-hidden","true"),a.innerHTML=`<div class="celebration-emblem">${e==="readin\
g"?"▱":"✦"}<span>${e==="reading"?"A LITTLE MORE WISDOM":"DAY "+g+" PROTECTED"}\
</span></div>${Array.from({length:e==="reading"?9:22},(n,s)=>`<i style="--x:${5+
s*37%90}%;--size:${14+s%4*7}px;--delay:${s%6*45}ms">${s%3===0?"✧":s%3===1?"❄":
"✦"}</i>`).join("")}`,H(".celebration-layer").forEach(n=>n.remove()),(o("#less\
onDialog").open?o("#lessonDialog"):document.body).append(a),setTimeout(()=>a.remove(),
e==="reading"?2e3:2600)}function za(e){const t=S[e.id].legal||[];return t.length?
`<div class="legal-brief"><div class="lab-kicker">FROM THE RULE TO THE DECISION<\
/div>${t.map(a=>`<article><b>${m(a.source,a.article)}</b><blockquote>“${l(a.excerpt)}\
”</blockquote><p>${l(a.meaning)}</p></article>`).join("")}<small>Short excerpt\
s need the full article, legal role, national context and current application da\
te.</small></div>`:""}function _a(){return'<section class="jurisdiction-atlas" a\
ria-label="Country training profiles"><div class="atlas-heading"><div><div class\
="lab-kicker">EXPLORE THE JURISDICTION</div><h3>One world. Different duties.</h3\
></div><span class="publisher-name">ENISA ARCH-AHWG</span></div><img src="assets\
/training-jurisdictions.svg" width="900" height="400" alt="World overview and Eu\
rope detail highlighting Belgium, Finland, France, Germany, Ireland, Italy, Neth\
erlands and Spain."><p>Eight detailed NIS2 profiles. All 27 EU countries can be \
selected using the tiles or list; this does not detect your location or determin\
e which law applies.</p><p class="source-note">Generalised boundaries: <a href="\
https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noope\
ner noreferrer">Natural Earth, public domain ↗</a>. Highlighting shows this edit\
ion’s coverage, not legal status.</p></section>'}function ht(e=!1){return`<div\
 class="country-prompt"><h3>Choose your country to find official contacts.</h3><\
p>Select a country on the map or in the list. Then match the incident to the rou\
te below and confirm the responsible authority, entity and sector. Your choice s\
tays in this page; it does not detect your location.</p></div><label class="coun\
try-select">Country for this exercise <select data-country-select><option value=\
"" disabled ${d.country?"":"selected"}>Select your country…</option>${Ae.map(t=>`\
<option value="${t.id}" ${t.id===d.country?"selected":""}>${l(t.name)}</option>`).
join("")}</select></label><details class="country-atlas-inline" ${e?"open":""}><\
summary>About the eight detailed country profiles</summary>${_a()}</details>`}function ft(){
const e=Ae.find(a=>a.id===d.country),t=le.find(a=>a.id===d.country);return e?`<s\
ection class="country-card"><p class="country-selection-status" role="status">Sh\
owing contact routes for <b>${l(e.name)}</b>.</p><h3>Match the issue to the resp\
onsible party.</h3>${t?"":`<p>This edition has no detailed NIS2 profile for ${l(
e.name)}. Use the official directories below to find its current authorities; no\
 national commencement or deadline is assumed.</p>`}<div class="stakeholder-card\
s"><article><b>Cyber incident · national CSIRT / competent authority</b><p>${t?
`${l(t.authority)}. <a href="${l(De(t.report))}" target="_blank" rel="noopener n\
oreferrer">${l(t.reportLabel)} ↗</a>`:`${m("csirts","Open the national CSIRT d\
irectory")} and find ${l(e.name)}`}. Confirm the designated reporting channel, s\
ignificance threshold and entity scope.</p></article><article><b>Personal-data b\
reach · competent DPA</b><p>${t?`<a href="${l(De(t.privacy))}" target="_blank" \
rel="noopener noreferrer">${l(t.privacyLabel)} ↗</a>`:`${m("dpas","Open the ED\
PB authority directory")} and find ${l(e.name)}`}. Confirm competence for the co\
ntroller and any cross-border processing; a processor informs its controller.</p\
></article><article><b>Financial services · sector authority</b><p>Covered finan\
cial entities use their competent authority’s DORA process${t?.financial?` · <\
a href="${l(De(t.financial))}" target="_blank" rel="noopener noreferrer">${l(t.financialLabel)}\
 ↗</a>`:""}. Confirm the entity’s supervisor and current reporting procedure.<\
/p></article><article><b>Connected product · manufacturer reporting</b><p>Applic\
able manufacturers follow the ${m("cra","CRA Single Reporting Platform guidance")}\
. Assess the product role and reporting trigger separately.</p></article><articl\
e><b>AI issue · designated national authority</b><p>${m("aiNational","Open AI A\
ct national resources")} and select ${l(e.name)}. Check the AI use, operator rol\
e and current competent authority.</p></article><article><b>Suspected crime · na\
tional police</b><p>${m("police","Find national cybercrime reporting routes")} f\
or ${l(e.name)}. Europol’s directory points to national routes; it is not a publ\
ic incident-reporting desk.</p></article></div><p class="source-note">Country se\
lection does not decide entity scope, DPA competence or every applicable reporti\
ng duty. More than one route may apply. Confirm recipients from official sources\
 before sharing sensitive information.</p></section>`:'<section class="country-c\
ard"><h3>Choose a country to view contact routes.</h3><p>No jurisdiction is assu\
med. For a cross-border organisation, involve privacy / legal to establish the c\
ompetent authorities.</p></section>'}function Zt(){const e=le.find(t=>t.id===d.country);
return e?`${ft()}<section class="country-card"><div class="country-card-heading"\
><span>${l(e.status)}</span><h3>${l(e.name)} · NIS2 profile</h3>${e.effective?`\
<p>National NIS2 commencement: <b>${yt(e.effective)}</b></p>`:"<p>Check for a cu\
rrent enacted NIS2 commencement date in the official sources.</p>"}</div><p>${l(
e.note)}</p>${e.milestones.length?`<div class="national-milestones">${e.milestones.
map(t=>`<div><time>${yt(t.date)}</time><b>${l(t.name)}</b><p>${l(t.detail)} ${m(
t.source,"Source")}</p></div>`).join("")}</div>`:""}<p class="source-note">${m(e.
source,"Read the national source")}. Verify current scope, enactment and later c\
hanges before relying on these dates.</p></section>`:ft()}function Xa(e){const t=F(
e);return`<div class="incident-process"><div class="lab-kicker">NIST SP 800-61 R\
EV. 3 · CSF 2.0</div><h3>Follow the incident. Keep learning.</h3><p>Detect, Resp\
ond and Recover describe incident handling. Govern, Identify and Protect support\
 preparation; improvement feeds every part. These are connected functions, not s\
ix mandatory steps in a line.</p><div class="process-cards"><article><b>01 · DET\
ECT</b><p>${l(t?.signal||"Connect relevant identity, service and data signals.")}\
</p></article><article><b>02 · RESPOND</b><p>Scope the impact, preserve evidence\
, contain affected authority and coordinate the right stakeholders.</p></article\
><article><b>03 · RECOVER</b><p>Restore a trusted, tested workflow; monitor it a\
nd communicate the recovery state.</p></article></div><p class="improve-note"><b\
>↻ Improve:</b> review the missed signal, the handoff and the control. Assign an\
d verify a corrective action. ${m("nistIR","Read the framework")}</p></div>`}function Za(e){
return`<details class="stakeholder-guide" open><summary>Who needs to be involved\
?</summary><div>${ht()}${ft()}<div class="stakeholder-cards"><article><b>Your te\
am</b><p>Incident lead, security, operations, business owner and privacy / legal\
. Record times, impact, decisions and unknowns.</p></article><article><b>Custome\
rs and suppliers</b><p>Use agreed security contacts, escalation and evidence arr\
angements. A processor informs its controller without undue delay where Article \
33(2) applies. ${m("gdpr","GDPR roles")}</p></article></div><p class="source-not\
e">Facts and assistance can be shared before the root cause is final. Use secure\
 channels and minimise unnecessary personal data or secrets.</p></div></details>`}
function Ka(e){return C==="play"||C==="mission"?Ba(e):C==="briefing"?`<button ty\
pe="button" class="briefing-listen" data-listen-panel aria-pressed="false">${we(
"Listen to this briefing")}</button>${Ha(e)}<div class="briefing-layout"><div><h\
3>What happened?</h3><p>${l(e.summary)}</p><h4>What went wrong or could go wrong\
?</h4><p>${l(e.failure)}</p><p class="source-note">Evidence: ${e.sources.slice(0,
2).map(t=>m(t,I[t].org)).join(" · ")}. Operational actions below are training r\
ecommendations.</p></div><aside class="takeaway"><div class="eyebrow">YOUR TAKEA\
WAY</div><h3>${l(e.takeaway)}</h3><p>Small actions, shared across teams. Earn up\
 to <b>100 XP</b> with this lesson.</p><button class="mission-link" data-tab="pl\
ay">Play the decisions →</button></aside></div><div class="lens-switch" role="gr\
oup" aria-label="Choose lesson perspective">${["technical","business","operation\
s"].map(t=>`<button data-lens="${t}" class="${t===q?"active":""}" aria-pressed="${t===
q}">${t[0].toUpperCase()+t.slice(1)}</button>`).join("")}</div><div class="lens-\
card"><b>FOR ${l(q.toUpperCase())} TEAMS</b><p>${l(e.lenses[q])}</p></div>`:C===
"timeline"?`<h3>The moments that matter.</h3><ol class="timeline">${e.timeline.map(
([t,a])=>`<li><time>${l(t)}</time><p>${l(a)}</p></li>`).join("")}</ol><div class\
="fact-callout">${/fictional/i.test(e.kind)?"This is an invented training scenar\
io.":e.kind.includes("workshop")||e.kind.includes("practice")||e.kind.includes("\
Everyday")?"Workflow moments and verified source dates are distinguished above.":
"Dates describe the cited case or legal milestone, not a live incident feed."}</\
div>`:C==="lab"?`<div class="lab-kicker">CONFIGURE · OBSERVE · VALIDATE</div><h3\
>Make the control testable.</h3><p>Tool-agnostic recipe for your SIEM, identity,\
 endpoint, network or governance workflow. Field names below are illustrative; m\
ap them to your own telemetry and permissions.</p><ol class="config-list">${e.steps.
map(t=>`<li>${l(t)}</li>`).join("")}</ol><div class="code-header"><span>ILLUSTRA\
TIVE LOGIC · NOT A DROP-IN RULE</span><button class="copy-button" data-copy-rule\
>Copy</button></div><pre class="code-block">${l(e.logic)}</pre>${e.hunt?`<h4>${l(
e.hunt.title)}</h4><p>${l(e.hunt.setup)}</p><div class="code-header"><span>READ-\
ONLY KQL · TUNE BEFORE ALERTING</span><button class="copy-button" data-copy-hunt\
>Copy</button></div><pre class="code-block">${l(e.hunt.code)}</pre>`:""}<div cla\
ss="lab-meta"><div><h4>Safe validation</h4><p>${l(e.test)}</p></div><div><h4>Tun\
ing & visibility limits</h4><p>${l(e.noise)}</p></div></div><div class="fact-cal\
lout lab-callout">Use written authorisation, agreed scope and synthetic data. Va\
lidate telemetry and thresholds before enabling blocking. Product-specific deplo\
yment steps must follow current vendor documentation.</div>`:C==="playbook"?`${Xa(
e)}${Za(e)}<h3>A calm plan for a difficult moment.</h3><p>Adapt the sequence to \
your incident severity and safety needs. Record times, decisions, evidence and u\
nknowns.</p><ol class="playbook-list">${e.response.map(t=>{const[a,...n]=t.split(
" · ");return`<li><b>${l(a)}</b><p>${l(n.join(" · "))}</p></li>`}).join("")}</\
ol><div class="response-footer"><p>Consider customer / supplier contracts, data \
protection, sector rules and criminal reporting separately.</p><div class="playb\
ook-downloads"><button class="button button-green" data-download-playbook>Downlo\
ad Christmas playbook (PDF) ↓</button><button class="subtle-button" data-downloa\
d-playbook-text>Plain-text version ↓</button><small>A4 PDF · public lesson conte\
nt · no learner progress</small></div></div><button class="subtle-button" data-r\
eporting>Authority routes & reporting clocks →</button>`:`${qa(e)}${za(e)}<h3>\
Read more. Make the connection.</h3><p>Primary sources and official guidance. Di\
stinguish reported evidence, provider assessments, legal duties and our training\
 recommendations.</p><ul class="source-list">${e.sources.map(t=>{const a=I[t];return`\
<li>${m(t)}<small>${l(a.org)} · ${l(a.kind)}</small>${a.excerpt?`<blockquote>“${l(
a.excerpt)}”<cite>${l(a.excerptAt||a.org)}</cite></blockquote>`:""}<p><b>Read \
& reflect:</b> ${l(a.activity)}</p></li>`}).join("")}</ul><p class="source-note"\
>ISO excerpts come only from public overview pages; the licensed standards are n\
eeded for exact requirements. Legal scope, national procedures and later changes\
 need checking for an actual organisation.</p><div class="share-box"><div class=\
"lab-kicker">GOOD IDEAS ARE BETTER SHARED</div><h3>Send a little wisdom.</h3>${Wa(
e)}<label class="share-label" for="shareDraft">Public lesson post</label><textar\
ea id="shareDraft" rows="7" readonly autocomplete="off" spellcheck="false">${l(Ue(
e))}</textarea><div class="share-actions"><button class="button button-green" da\
ta-linkedin>in &nbsp; LinkedIn ↗</button><button data-copy-post>Copy post</butto\
n><button data-card="square">Square card ↓</button><button data-card="status">St\
atus card ↓</button><button data-native-share>Share…</button></div><p class="sou\
rce-note">Sharing uses public lesson content only. The post is copied first, the\
n LinkedIn opens this public lesson. If a popup is blocked, use the link below. \
Edit it in your social app. Source and social platforms handle visits under thei\
r own privacy terms. Nothing posts automatically.</p><p class="source-note"><a h\
ref="${l(Kt(e))}" target="_blank" rel="noopener noreferrer">Open LinkedIn after \
copying the post ↗</a></p></div>`}function me(e){return D.dayXp(d,e)}function R(){
w();const e=k.find(a=>a.id===g);if(!e||!U())return;const t=d.completed.includes(
e.id);o("#lessonContent").innerHTML=`<p class="sr-only" data-dialog-status role=\
"status" aria-live="polite"></p><div class="modal-heading"><button class="close-\
dialog" data-close aria-label="Close lesson">×</button><div class="modal-topline\
">DAY ${String(e.id).padStart(2,"0")} / 24 <span>·</span> ${l(tt[e.category].toUpperCase())}\
<span class="status-badge">${l(e.kind)}</span></div><h2 id="lessonTitle">${l(e.title)}\
</h2><div class="lesson-access-tools"><button type="button" data-listen-panel ar\
ia-pressed="false">${we("Listen")}</button><button type="button" data-accessibil\
ity aria-label="Accessibility" aria-haspopup="dialog" aria-controls="accessibili\
tyDialog"><svg class="control-icon accessibility-icon" viewBox="0 0 24 24" fill=\
"none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-li\
nejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="1\
0"/><circle cx="12" cy="7" r="1" fill="currentColor"/><path d="m7 10 5 1 5-1m-5 \
1v5m0-2-3 4m3-4 3 4"/></svg><span class="accessibility-label">Accessibility</spa\
n></button></div><p class="listen-status" data-listen-status role="status" aria-\
live="polite"></p><p>${l(e.takeaway)} <span class="lesson-duration">${e.minutes}\
 min · ${me(e.id)} / 100 XP</span></p>${e.id===24?'<button type="button" class=\
"holiday-replay" data-holiday-greeting>Nestor’s holiday hello</button>':""}</d\
iv><div class="lesson-tabs" role="tablist" aria-label="Lesson sections">${[["pla\
y","Play the day"],["briefing","Case file"],["timeline","The story"],["lab","Def\
end"],["playbook","Respond"],["sources","Read & earn"]].map(([a,n])=>`<button ro\
le="tab" id="tab-${a}" aria-controls="lessonPanel" aria-selected="${C===a}" tabi\
ndex="${C===a?"0":"-1"}" data-tab="${a}" class="${C===a?"active":""}">${n}${a===
"play"&&t?" ✓":a==="sources"&&d.readings.includes(e.id)?" ✦":""}</button>`).
join("")}</div><div class="tab-content" id="lessonPanel" role="tabpanel" aria-la\
belledby="tab-${C}" tabindex="0">${Ka(e)}</div><div class="modal-footer"><button\
 class="complete-button ${t?"done":""}" data-return-game>${t?"✦ Day protected · "+
me(e.id)+" XP":"→ Resume the decisions"}</button><div class="day-navigation"><\
button data-prev ${e.id===1?"disabled":""} aria-label="Previous day"><span class\
="day-nav-arrow" aria-hidden="true">←</span></button><small><strong>Day ${e.id}\
</strong> of 24</small><button data-next ${e.id===24?"disabled":""} aria-label="\
Next day"><span>Next</span><span class="day-nav-arrow" aria-hidden="true">→</spa\
n></button></div></div>`}function ye(e){U()&&(e==="mission"&&(e="play"),["play",
"briefing","timeline","lab","playbook","sources"].includes(e)&&(C=e,R(),o("#less\
onDialog").scrollTop=0,o(`[role="tab"][data-tab="${e}"]`).focus({preventScroll:!0})))}
const gt="https://aware-by-design.github.io/Winterwatch-site/",We=e=>`${gt}#day=${e}`,
Kt=e=>"https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(
We(e.id));function Ue(e){return`Day ${e.id}/24 · Winterwatch Cyber & AI Advent

${e.title}

Today’s takeaway: ${e.takeaway}

One action: ${e.lenses[d.audience==="everyone"?"operations":d.audience]}

${/fictional/i.test(e.kind)?"Fictional training scenario, informed by "+I[e.sources[0]].
org+".":`Source: ${I[e.sources[0]].org}.`}
${I[e.sources[0]].url}

Play this lesson: ${We(e.id)}

#CyberSecurity #AI #Privacy #Winterwatch

${ee}
Learn more about AR-in-a-Box: ${pe}`}async function Fe(e,t="Copied."){try{return await navigator.
clipboard.writeText(e),A(t),!0}catch{return A("Clipboard unavailable. Select and\
 copy the text shown."),!1}}function bt(e,t){const a=URL.createObjectURL(e),n=document.
createElement("a");n.href=a,n.download=t,document.body.append(n),n.click(),n.remove(),
setTimeout(()=>URL.revokeObjectURL(a),3e4)}function Jt(e,t){bt(new Blob([e],{type:"\
text/calendar;charset=utf-8"}),t)}function Ja(e){return Number.isInteger(e)&&e>=
1&&e<=24?`assets/playbooks/winterwatch-day-${String(e).padStart(2,"0")}-playbook\
.pdf?edition=ai-attribution-20261125`:""}function Qa(e){const t=Ja(e?.id);if(!t){
A("Playbook unavailable.");return}const a=document.createElement("a");a.href=t,a.
download=t.split("/").pop().split("?")[0],document.body.append(a),a.click(),a.remove(),
A("Your Christmas PDF playbook download is ready.")}function en(e){return`WINTER\
WATCH · DAY ${e.id}
${e.title}

${e.kind}

BRIEFING
${e.summary}

TAKEAWAY
${e.takeaway}

TECHNICAL
${e.lenses.technical}

BUSINESS
${e.lenses.business}

OPERATIONS
${e.lenses.operations}

CONTROL RECIPE (illustrative; map to your telemetry)
${e.steps.map((t,a)=>`${a+1}. ${t}`).join(`
`)}

${e.logic}

SAFE VALIDATION
${e.test}

LIMITATIONS
${e.noise}

PLAYBOOK
${e.response.map((t,a)=>`${a+1}. ${t}`).join(`
`)}

LEARNING DECISIONS
${S[e.id].steps.map((t,a)=>`${a+1}. ${t.title}: ${t.success}`).join(`
`)}

READ MORE
${e.sources.map(t=>`${I[t].title}
${I[t].url}
Activity: ${I[t].activity}`).join(`

`)}

Training recommendations are separate from source findings. Confirm current lega\
l scope and product documentation. Test only with explicit authorisation and agr\
eed scope.

${ee}
Learn more about AR-in-a-Box: ${pe}
`}const Ye=new Map;function Qt(e){const t=F(e);return t?(Ye.has(t.src)||Ye.set(t.
src,new Promise(a=>{const n=new Image;n.decoding="async",n.onload=()=>a(n),n.onerror=
()=>{Ye.delete(t.src),a(null)},n.src=t.src})),Ye.get(t.src)):Promise.resolve(null)}
function tn(e,t,a){const n=[];let s="";for(const i of String(t).split(/\s+/)){const r=s?
s+" "+i:i;s&&e.measureText(r).width>a?(n.push(s),s=i):s=r}return s&&n.push(s),n}
function L(e,t,a,{size:n=24,minSize:s=16,family:i="Arial",color:r="#e8e5ce",spacing:c=1.25}={}){
let u=n,p;do{if(e.font=`${u}px ${i}`,p=tn(e,t,a.w),p.length*u*c<=a.h||u<=s)break;
u-=1}while(u>=s);const h=Math.max(1,Math.floor(a.h/(u*c)));if(p.length>h){p=p.slice(
0,h);let f=p[h-1];for(;f&&e.measureText(f+"…").width>a.w;)f=f.slice(0,-1);p[h-
1]=f+"…"}e.fillStyle=r,e.textBaseline="top",p.forEach((f,P)=>e.fillText(f,a.x,
a.y+P*u*c))}function an(e,t,a){const n=Math.min(a.w/t.naturalWidth,a.h/t.naturalHeight),
s=t.naturalWidth*n,i=t.naturalHeight*n;e.drawImage(t,a.x+(a.w-s)/2,a.y+(a.h-i)/2,
s,i)}function ea(e,t,a,n,{size:s=18,color:i="#c9d2bc",tracking:r=6,family:c="Ari\
al"}={}){e.font=`${s}px ${c}`,e.fillStyle=i,e.textBaseline="top";let u=a;for(const p of t)
e.fillText(p,u,n),u+=e.measureText(p).width+r}function nn(e){return e==="status"?
{height:1920,headerY:103,subY:150,dayY:252,title:{x:90,y:340,w:900,h:245},image:{
x:80,y:650,w:920,h:615},creditY:1290,takeawayLabelY:1344,takeaway:{x:95,y:1380,w:890,
h:180},actionLabelY:1598,action:{x:95,y:1630,w:890,h:83},source:{x:95,y:1725,w:890,
h:50},reviewY:1780,tagsY:1843}:{height:1080,headerY:73,subY:117,dayY:188,title:{
x:80,y:250,w:920,h:154},image:{x:80,y:425,w:470,h:315},creditY:756,takeawayLabelY:443,
takeaway:{x:585,y:481,w:415,h:245},actionLabelY:794,action:{x:80,y:822,w:920,h:55},
source:{x:80,y:885,w:920,h:43},reviewY:937,tagsY:1003}}async function sn(e,t){const a=nn(
t),n=F(e),s=await Qt(e);if(n&&!s)return null;const i=document.createElement("can\
vas");i.width=1080,i.height=a.height;const r=i.getContext("2d");if(!r)return null;
r.fillStyle="#163c31",r.fillRect(0,0,1080,i.height);const c=r.createRadialGradient(
920,i.height*.8,5,500,i.height*.5,1e3);c.addColorStop(0,"#31523c"),c.addColorStop(
1,"#12372e"),r.fillStyle=c,r.fillRect(0,0,1080,i.height),r.strokeStyle="#b6a06b",
r.lineWidth=2,r.strokeRect(38,38,1004,i.height-76),r.strokeRect(48,48,984,i.height-
96);const u=t==="status"?90:80;ea(r,"✳ WINTERWATCH",u,a.headerY,{size:26,color:"\
#bda16a",tracking:8}),ea(r,"A CYBER & AI ADVENT",u,a.subY,{size:18,color:"#c9d2b\
c",tracking:6}),L(r,`DAY ${String(e.id).padStart(2,"0")} / 24     ·     ${tt[e.
category].toUpperCase()}`,{x:u,y:a.dayY,w:920,h:35},{size:22,minSize:18,color:"#\
c3a56c"}),L(r,e.title,a.title,{size:t==="status"?80:58,minSize:t==="status"?58:42,
family:"Georgia",color:"#f5eedc",spacing:1.12}),s&&an(r,s,a.image),L(r,"AI-gener\
ated concept · not incident evidence",{x:a.image.x,y:a.creditY,w:920,h:26},{size:t===
"status"?15:14,minSize:13,color:"#b9c9aa"}),L(r,"THE TAKEAWAY",{x:a.takeaway.x,y:a.
takeawayLabelY,w:a.takeaway.w,h:25},{size:14,minSize:13,color:"#c5ad71"}),L(r,e.
takeaway,a.takeaway,{size:t==="status"?43:34,minSize:25,family:"Georgia",color:"\
#e8e5ce",spacing:1.25}),L(r,"ONE ACTION TO TAKE",{x:a.action.x,y:a.actionLabelY,
w:920,h:24},{size:13,minSize:12,color:"#c5ad71"}),L(r,n?.action||e.takeaway,a.action,
{size:t==="status"?26:22,minSize:18,color:"#c6d5bd"});const p=/fictional/i.test(
e.kind)?"Fictional training scenario":"Public learning card";return L(r,`SOURCE:\
 ${I[e.sources[0]].org} · ${p}`,a.source,{size:t==="status"?18:16,minSize:13,color:"\
#c0af7e"}),L(r,ee,{x:a.source.x,y:a.reviewY,w:a.source.w,h:a.tagsY-a.reviewY-3},
{size:18,minSize:16,spacing:1.15,color:"#c6d5bd"}),L(r,`Play: aware-by-design.gi\
thub.io/Winterwatch-site/#day=${e.id}`,{x:a.action.x,y:a.tagsY,w:920,h:28},{size:t===
"status"?18:16,minSize:14,color:"#dfcea5"}),new Promise(h=>i.toBlob(h,"image/png"))}
async function mt(e,t=!1){const a=k.find(i=>i.id===g);if(!a)return;const n=await sn(
a,e);if(!n){A("Card export could not complete. Copy the post instead.");return}const s=new File(
[n],`winterwatch-day-${String(a.id).padStart(2,"0")}-${e}.png`,{type:"image/png"});
if(t&&navigator.canShare?.({files:[s]}))try{await navigator.share({files:[s],title:a.
title,text:Ue(a)});return}catch(i){if(i.name==="AbortError")return}bt(n,s.name),
A(e==="status"?"1080 × 1920 status card downloaded.":"1080 × 1080 social card d\
ownloaded.")}function ie(e,t,a){w(),o("#infoDialog").open||(Je=St()),ue(!1),O="",
o("#lessonDialog").open&&o("#lessonDialog").close(),o("#infoContent").innerHTML=
`<p class="sr-only" data-dialog-status role="status" aria-live="polite"></p><div\
 class="modal-heading"><button class="close-dialog" data-close-info aria-label="\
Close panel">×</button><div class="eyebrow">THE WINTERWATCH FIELD NOTES</div><h2\
 id="infoTitle">${l(e)}</h2><p>${l(t)}</p></div><div class="guide-content">${a}<\
/div>`,o("#infoDialog").showModal(),o("#infoDialog").scrollTop=0}function on(){ie(
"Learn by making the decision.","Three decisions, one useful habit, and an evide\
nce bonus behind every pair of doors.",'<div class="guide-game-loop"><article><s\
pan>01 · ENTER THE STORY</span><h3>Take a role.</h3><p>Become a customer, suppli\
er, employee, responder or person at home. Read the situation and what is at sta\
ke.</p></article><article><span>02 · MAKE THE MOVES</span><h3>See the consequenc\
e.</h3><p>Choose actions, sort an attack sequence, select evidence or classify h\
abits. Feedback explains why a decision helps or fails. You can try again.</p></\
article><article><span>03 · GO TO THE SOURCE</span><h3>Earn a little more wisdom\
.</h3><p>Answer a source question, explore the relevant article or framework, an\
d take a practical habit into everyday life.</p></article></div><h3>Choose a pla\
ce to start.</h3><div class="starter-games"><button data-open="2">I buy or manag\
e a service <span>Customer–supplier decisions →</span></button><button data-open\
="7">I want to follow a real attack <span>The Binance chain →</span></button><bu\
tton data-open="8">I work with money or approvals <span>The DNB impersonation at\
tempt →</span></button><button data-open="12">I use AI in everyday life <span>Pr\
ivacy and reliable answers →</span></button><button data-open="20">I build or de\
ploy AI <span>An OWASP financial-assistant case →</span></button></div><h3>How t\
he points work.</h3><p>Open a day’s lesson for 10 XP. Resolve each of its three \
decision rounds for 20 XP. Completing the day adds 10 XP and a celebration: 80 X\
P for the day’s work. Answer the source question for another 20 XP and a reading\
 celebration. There are 2,400 XP to explore.</p><p>Wrong answers explain the ris\
k and let you retry. Replaying a won round never adds duplicate points. Progress\
, XP, badges and your learning streak stay on this device across reloads when br\
owser storage is available. They are learning rewards, not proof of compliance o\
r professional certification.</p><div class="guide-actions"><button class="butto\
n button-green" data-progress>View progress</button><button class="button button\
-soft" data-dates>Countries, dates & duties →</button></div>')}function ta(){ie(
"Dates and duties, in context.","EU milestones and eight national NIS2 profiles.",
`<p>Choose a country, then check the entity, sector, role and current source. En\
acted law, phased duty, proposal and voluntary framework are different kinds of \
information.</p>${ht(!0)}${Zt()}<h3>The EU milestones.</h3><div class="milestone\
-list">${kt.map(e=>`<article><time>${yt(e.date)}</time><div><b>${l(e.name)}</b><\
p>${l(e.detail)} ${m(e.source,"Official source")}</p></div></article>`).join("")}\
</div><p class="source-note">The AI dates follow the current amended Commission \
timeline. GDPR, DORA and applicable national cyber duties can already apply; a l\
ater AI or product milestone is not a general grace period.</p><h3>Match the ins\
trument to the decision.</h3><div class="duty-cards"><article><b>${m("gdpr","GDP\
R · Articles 5, 28, 32–34")}</b><p>Purpose, roles, processor arrangements, se\
curity, breach assessment and people’s risk.</p></article><article><b>${m("nis",
"NIS2 · Articles 21 and 23")}</b><p>Applicable entity risk management, direct s\
uppliers, significance and national reporting routes.</p></article><article><b>${m(
"dora","DORA · Articles 28–30")}</b><p>Covered financial entities, ICT provid\
ers, evidence, incident assistance and exit arrangements.</p></article><article>\
<b>${m("craLaw","CRA · reporting and Annex I")}</b><p>Product role, vulnerabili\
ty handling, lifecycle support and phased requirements.</p></article><article><b\
>${m("aiLaw","AI Act · current text and Article 50")}</b><p>Provider / deployer\
 role, intended use, risk category, transparency and current transitions.</p></a\
rticle></div><h3>Frameworks help organise the work.</h3><p>${m("nistIR","NIST in\
cident response")}, ${m("csf","CSF 2.0")}, ${m("rmf","AI RMF")}, ${m("owaspApi",
"OWASP API Security")}, ${m("owaspPrompt","OWASP GenAI")} and ${m("enisaGuide","\
ENISA guidance")} support different parts of the decisions. ISO management stand\
ards remain linked in the case sources.</p><div class="guide-actions"><button cl\
ass="button button-green" data-export-dates ${d.country?"":"disabled"}>${le.some(
e=>e.id===d.country)?"Download EU + selected-country milestones":"Download EU mi\
lestones"} ↓</button><button class="subtle-button" data-open="17">Play the dates\
 challenge →</button></div>`),O="dates"}function yt(e){return new Intl.DateTimeFormat(
"en-GB",{timeZone:"Etc/GMT-1",day:"2-digit",month:"short",year:"numeric"}).format(
new Date(e+"T12:00:00Z"))}function aa(){ie("The right people. The right clock.",
"Training reference · reporting duties can overlap and depend on scope.",`${ht(
!0)}${Zt()}<h3>Preserve evidence. Involve the incident lead early.</h3><p>Record\
 awareness and classification times, facts, affected services, known impact, unc\
ertainty, containment and assistance required. Involve security, privacy / legal\
, operations, supplier owners and communications. Verify recipients and secure c\
hannels from official sources.</p><div class="report-table" role="region" aria-l\
abel="Incident reporting reference" tabindex="0"><table><caption class="sr-only"\
>Incident routes, triggers and timing references</caption><thead><tr><th scope="\
col">Route</th><th scope="col">Trigger / recipient</th><th scope="col">Timing re\
ference</th></tr></thead><tbody><tr><td>${m("gdpr","GDPR Art. 33–34")}</td><td\
>Controller → competent DPA for a reportable personal-data breach. Processor → c\
ontroller without undue delay.</td><td>Without undue delay and, where feasible, \
within 72h of awareness, unless the breach is unlikely to pose a risk to people’\
s rights and freedoms. High-risk individual communication: without undue delay; \
separate conditions and exceptions.</td></tr><tr><td>${m("nis","NIS2 Art. 23")}<\
/td><td>In-scope significant incident → national CSIRT / competent authority und\
er national rules.</td><td>24h early warning; 72h notification; final within one\
 month after notification. Trust-service and ongoing-incident exceptions apply.<\
/td></tr><tr><td>${m("doraClock","DORA reporting RTS")}</td><td>Covered financia\
l entity → competent authority for a major ICT-related incident.</td><td>Initial\
: as early as possible, within 4h of major classification and normally within 24\
h of awareness. If the incident is classified as major more than 24h after aware\
ness, notify within 4h of classification under Article 5(2). Intermediate: withi\
n 72h of initial notification. Final: within 1 month of the intermediate report \
or its latest update. See Article 5(4)–(6) for weekend and bank holiday rules, e\
xclusions and authority decisions.</td></tr><tr><td>${m("cra","CRA reporting")}<\
/td><td>Applicable manufacturer → Single Reporting Platform.</td><td>24h early w\
arning; 72h full notification. Final: exploited vulnerability ≤14 days after a c\
orrective measure is available; severe incident within a month of the 72h notifi\
cation.</td></tr></tbody></table></div><p class="source-note">These are timing r\
eferences, not a decision that a particular incident is reportable. Do not wait \
until a maximum deadline when a duty requires action without undue delay.</p><h3\
>Find the correct channel.</h3><ul><li>${m("csirts","National CSIRT directory")}\
: assistance and current national routing. Confirm the designated NIS2 endpoint.\
</li><li>${m("dpas","EDPB national authority directory")}: identify the competen\
t DPA and its breach-reporting process.</li><li>${m("cra","CRA Single Reporting \
Platform guidance")}: follow the official platform link.</li><li>Financial secto\
r: use your competent authority’s DORA process. Suspected crime: involve the inc\
ident lead and appropriate national law enforcement; urgent physical danger foll\
ows local emergency procedures.</li></ul><h3>A small reporting drill.</h3><p>Fic\
tional scenario: the controller becomes aware of a reportable breach at <b>10:00\
 CET on 6 November 2026</b>. Which is the 72-hour reference point?</p><div class\
="drill-options"><button data-clock-answer="wrong">7 November, 10:00</button><bu\
tton data-clock-answer="right">9 November, 10:00</button><button data-clock-answ\
er="wrong">After the forensic report is finished</button></div><p id="clockFeedb\
ack" role="status">The legal duty still says without undue delay. Use this as a \
calculation exercise.</p><div class="fact-callout">Agree authority participation\
 before a test. Use marked drafts or an agreed exercise channel; never submit a \
fictitious incident as a real notification.</div><div class="guide-actions"><but\
ton class="button button-green" data-open="22">Open the reporting quest →</butto\
n><button class="subtle-button" data-dates>Milestone dates →</button></div>`),
O="reporting"}function G(){const e=d.completed,t=a=>e.filter(n=>k[n-1].category===
a).length;return[{id:"first-spark",name:"First spark",desc:"Unwrap your first do\
or",earned:d.opened.length>0,icon:"✧",art:"sparkle"},{id:"first-quest",name:"F\
irst shield",desc:"Complete your first quest",earned:e.length>=1,icon:"✓",art:"\
shield"},{id:"habit-builder",name:"Habit builder",desc:"Complete 5 quests",earned:e.
length>=5,icon:"✦",art:"tree"},{id:"weekly-watcher",name:"Weekly watcher",desc:"\
Complete 7 quests",earned:e.length>=7,icon:"✳",art:"star"},{id:"halfway",name:"\
Halfway guardian",desc:"Complete 12 quests",earned:e.length>=12,icon:"◇",art:"\
gift"},{id:"all-quests",name:"Calendar defender",desc:"Complete all 24 quests",earned:e.
length===24,icon:"♜",art:"shield"},{id:"agent-guardian",name:"Agent guardian",
desc:"Complete 3 AI quests",earned:t("ai")>=3,icon:"✳",art:"key"},{id:"privacy\
-keeper",name:"Privacy keeper",desc:"Complete all 4 privacy quests",earned:t("pr\
ivacy")>=4,icon:"◇",art:"key"},{id:"supplier-ally",name:"Supplier ally",desc:"\
Complete 3 quests involving suppliers",earned:e.filter(a=>S[a]?.contexts.includes(
"supplier")).length>=3,icon:"⌘",art:"shield"},{id:"evidence-explorer",name:"Ev\
idence explorer",desc:"Earn 6 source bonuses",earned:d.readings.length>=6,icon:"\
▱",art:"mug"},{id:"deep-reader",name:"Deep reader",desc:"Earn all 24 source bo\
nuses",earned:d.readings.length===24,icon:"▱",art:"star"},{id:"connected-guard\
ian",name:"Connected-world guardian",desc:"Complete both connected-world quests",
earned:t("ot")===2,icon:"❄",art:"snowflake"},{id:"three-day-streak",name:"Thre\
e-day flame",desc:"Reach a 3-day learning streak",earned:(d.streak?.best||0)>=3,
icon:"✧",art:"bell"},{id:"seven-day-streak",name:"Seven-day beacon",desc:"Reac\
h a 7-day learning streak",earned:(d.streak?.best||0)>=7,icon:"✦",art:"tree"},
{id:"winterwatch-champion",name:"Winterwatch champion",desc:"Complete every ques\
t and source bonus",earned:e.length===24&&d.readings.length===24,icon:"♜",art:"\
gift"}]}function na(e,t=!1){const a=e.filter(p=>G().some(h=>h.id===p.id&&h.earned));
if(!a.length||(W=W.filter(p=>!a.some(h=>h.id===p.id)),W.length||clearTimeout(de),
A(`${t?"Badge celebration replayed":"Badge unlocked"}: ${a.map(p=>p.name).join("\
, ")}.`),re()))return;const n=document.createElement("div");n.className="celebra\
tion-layer badge-celebration",n.setAttribute("aria-hidden","true");const s=document.
createElement("div");s.className="badge-reward";const i=document.createElement("\
span");i.className="badge-reward-symbol",i.textContent=a[0].icon,s.append(i);const r=document.
createElement("strong");r.textContent=t?"YOUR MILESTONE":"MILESTONE UNLOCKED",s.
append(r);const c=document.createElement("h3");c.textContent=a[0].name,s.append(
c);const u=document.createElement("p");u.textContent=a.length>1?`Plus ${a.length-
1} more milestone${a.length>2?"s":""}. Find them in Your progress.`:a[0].desc,s.
append(u),n.append(s),H(".celebration-layer").forEach(p=>p.remove()),(o("#lesson\
Dialog").open?o("#lessonDialog"):o("#infoDialog").open?o("#infoDialog"):document.
body).append(n),setTimeout(()=>n.remove(),2600)}function sa(){ie("Your progress.",
Tt(),`<div class="progress-stats"><div class="progress-stat"><strong>${nt().toLocaleString()}\
</strong><span>of 2,400 XP</span></div><div class="progress-stat"><strong>${d.completed.
length}<small>/24</small></strong><span>quests complete</span></div><div class="\
progress-stat"><strong>${d.readings.length}<small>/24</small></strong><span>sour\
ce bonuses earned</span></div><div class="progress-stat"><strong>${D.streakCount(
d,ne())}</strong><span>day learning streak</span></div></div><p class="streak-no\
te">Complete a new quest on consecutive learning days to build your streak. Lear\
ning days begin at 09:00 CET. Best streak: <b>${d.streak.best} day${d.streak.best===
1?"":"s"}</b>. Saved streaks survive reloads.</p><div class="xp-track"><span sty\
le="width:${nt()/24}%"></span></div><p class="reading-progress">${Object.values(
d.solved).reduce((e,t)=>e+t.length,0)} / 72 decision rounds resolved</p><h3>A ma\
ntelpiece of milestones.</h3><p>${G().filter(e=>e.earned).length} of ${G().length}\
 badges unlocked. ${E==="unavailable"?"Browser storage must be available to keep\
 earned badges.":"Milestones stay earned when you return."}</p><div class="badge\
s-grid">${G().map(e=>`<article class="badge ${e.earned?"earned":""}"><span class\
="badge-art" aria-hidden="true">${Ra(e.art)}</span><b>${l(e.name)}</b><small>${e.
earned?"Unlocked · ":"Not yet earned · "}${l(e.desc)}</small>${e.earned?`<butt\
on class="subtle-button" data-badge-celebrate="${e.id}" aria-label="Replay celeb\
ration for ${l(e.name)}">Celebrate again ✦</button>`:""}</article>`).join("")}\
</div><h3>Choose your next discovery.</h3><div class="completion-list">${k.map(e=>`\
<button class="${d.completed.includes(e.id)?"done":""}" data-open="${e.id}"><spa\
n>${String(e.id).padStart(2,"0")}</span>${l(e.short)}<small>${me(e.id)} XP</smal\
l></button>`).join("")}</div><p class="source-note">${l(Et())} Progress is not u\
ploaded or included in shared lessons. Browser settings control retention; clear\
ing site data or using another browser starts a fresh journey.</p><div class="gu\
ide-actions progress-close-actions"><button type="button" class="button button-g\
reen" data-close-info>Close progress</button></div>`),O="progress",o("#infoDialo\
g [data-close-info]")?.setAttribute("aria-label","Close progress")}function rn(){
ie("Reset all your progress?","This cannot be undone.",'<p>This clears saved que\
sts, XP, reading bonuses, badges and streaks from this browser.</p><div class="g\
uide-actions reset-confirm-actions"><button type="button" class="button button-s\
oft" data-cancel-reset>Cancel</button><button type="button" class="button button\
-green" data-confirm-reset>Yes, reset my progress</button></div>'),O="reset-conf\
irm",o("#infoDialog [data-cancel-reset]")?.focus({preventScroll:!0})}function ln(){
ie("A little wonder. A useful habit.","Cybersecurity, AI and privacy belong to e\
veryone who builds, leads or keeps things running.",`
      <h3>Contact and feedback</h3><p>For content corrections and accessibility \
feedback, <a href="https://github.com/aware-by-design/Winterwatch-site/issues" t\
arget="_blank" rel="noopener noreferrer">contact the calendar maintainers throug\
h public GitHub issues ↗</a>. Reports are visible immediately. Include the page \
or door and leave out personal information and quiz solutions. For security find\
ings, <a href="https://github.com/aware-by-design/Winterwatch-site/security/advi\
sories/new" target="_blank" rel="noopener noreferrer">report a vulnerability pri\
vately on GitHub</a>.</p>
      <h3>24 doors. Three perspectives.</h3>
      <p>Explore real cyber incidents and fictional training scenarios from tech\
nical, business and operations perspectives. Check the date and official source \
before applying guidance.</p>
      <h3>Learn without an account.</h3>
      <p>Winterwatch uses no analytics or advertising trackers. Quiz answers sta\
y in your browser. Progress is saved there when browser storage is available. Us\
e <strong>Reset progress</strong> on the calendar to clear your saved progress.<\
/p>
      <h3>When you follow a link.</h3>
      <p>External sites handle visits under their own terms. GitHub Pages hosts \
Winterwatch and logs and stores visitors’ IP addresses for security purposes. Wi\
nterwatch has no access to those visitor logs. <a href="https://docs.github.com/\
en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection"\
 target="_blank" rel="noopener noreferrer">GitHub Pages data collection ↗</a> · \
<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-\
privacy-statement" target="_blank" rel="noopener noreferrer">GitHub privacy stat\
ement ↗</a></p>
      <div class="guide-actions"><button class="subtle-button" data-guide>Field \
guide →</button></div>${$a()}`)}function cn(){const e=["BEGIN:VCALENDAR","VERS\
ION:2.0","PRODID:-//Winterwatch//2026 milestones//EN","CALSCALE:GREGORIAN"],t=s=>s.
replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;"),
a=le.find(s=>s.id===d.country),n=[...kt.map(s=>({...s,scope:"EU"})),...(a?.milestones||
[]).map(s=>({...s,scope:a.name}))];for(const[s,i]of n.entries()){const r=new Date(
i.date+"T12:00:00Z");r.setUTCDate(r.getUTCDate()+1),e.push("BEGIN:VEVENT",`UID:w\
interwatch-${d.country}-${i.date}-${s}@calendar.local`,"DTSTAMP:20261106T000000Z",
`DTSTART;VALUE=DATE:${i.date.replaceAll("-","")}`,`DTEND;VALUE=DATE:${r.toISOString().
slice(0,10).replaceAll("-","")}`,`SUMMARY:${t(i.scope+" · "+i.name)}`,`DESCRIPT\
ION:${t(i.detail+" Confirm the applicable entity, cohort, role and current law. \
This is a learning milestone, not an organisation-specific deadline. "+I[i.source].
url)}`,"END:VEVENT")}return e.push("END:VCALENDAR"),oa(e)}function oa(e){const t=new TextEncoder;
return e.map(n=>{if(/^[\x20-\x7e]*$/.test(n)){const c=[n.slice(0,74)];for(let u=74;u<
n.length;u+=73)c.push(" "+n.slice(u,u+73));return c.join(`\r
`)}let s="",i="",r=0;for(const c of n){const u=t.encode(c).length;r+u>74&&(s+=i+
`\r
 `,i="",r=1),i+=c,r+=u}return s+i}).join(`\r
`)+`\r
`}function vt(e){return e?.type==="image/jpeg"&&typeof e.data=="string"&&e.data.
length>0&&e.data.length<=14e3&&e.data.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(
e.data)}const ia="Make three practical decisions with NESTOR, then choose a habi\
t to practise.";function dn(e,t=null){const a=String(e.id).padStart(2,"0"),n=l(e.
short),s=vt(t)?`<p style="margin:18px 0 5px"><img src="data:image/jpeg;base64,${t.
data}" alt="" width="600" height="225" style="display:block;width:100%;height:au\
to;border:0;border-radius:6px"></p>
         <p style="margin:0 0 14px;font-size:12px">AI-assisted conceptual illust\
ration; not incident evidence.</p>`:"";return`<div lang="en" style="max-width:60\
0px;margin:0 auto;background:#f8f6ef;color:#173d31;border:1px solid #cbd7c2;bord\
er-radius:14px;font-family:Arial,Helvetica,sans-serif;line-height:1.5">
      <div style="padding:22px 24px;background:#173d31;color:#fff8e6;border-radi\
us:13px 13px 0 0">
        <p style="margin:0 0 5px;color:#e8ca8e;font-size:13px;font-weight:bold;l\
etter-spacing:1px">DAY ${a} WITH NESTOR</p>
        <h1 style="margin:0;color:#fff8e6;font:normal 28px/1.25 Georgia,serif">O\
ne day. One useful habit.</h1>
      </div>
      <div style="padding:20px 24px">
        <p style="margin:0 0 14px;font-size:14px;font-weight:bold">${e.id} Decem\
ber 2026 · 09:00–09:10 CET</p>
        <a href="${We(e.id)}" aria-label="Open door ${e.id} · ${n}" style="disp\
lay:block;position:relative;padding:15px 14px;color:#374b3d;background:#dfe3d8;b\
order:4px double #987337;border-radius:9px;text-align:center;text-decoration:non\
e">
          <span aria-hidden="true" style="position:absolute;top:9px;right:10px;w\
idth:9px;height:9px;border:1px solid #8b682e;background:#d5ab60;border-radius:50\
%"></span>
          <span style="display:block;font:normal 36px/1.1 Georgia,serif">${a}</s\
pan>
          <strong style="display:block;margin-top:4px;font:bold 23px/1.3 Georgia\
,serif">${n}</strong>
          <span style="display:block;margin-top:6px;font-size:14px;text-decorati\
on:underline">Open door ${e.id}</span>
        </a>
        <div style="margin:16px 0;padding:12px 14px;background:#e9efdf;border-le\
ft:4px solid #bfa26b;border-radius:5px">
          <p style="margin:0 0 4px;font-size:13px;font-weight:bold">YOUR DAILY C\
HALLENGE</p>
          <p style="margin:0">${ia}</p>
        </div>
        <p style="margin:0 0 18px"><a href="${gt}" style="color:#173d31;text-dec\
oration:underline">View the full Winterwatch calendar</a></p>
        ${s}
        <div style="border-top:1px solid #cbd7c2;padding-top:12px;font-size:12px\
">
          <p style="margin:0 0 6px">${l(ee)}</p>
          <a href="${pe}" style="color:#173d31;text-decoration:underline">Learn \
more about AR-in-a-Box</a>
        </div>
      </div>
    </div>`}function un(e,t,a=600){const n=document.createElement("canvas");n.width=
a,n.height=Math.round(a*.375);const s=n.getContext("2d");if(!s)return null;s.scale(
a/600,a/600);const i=t.naturalWidth||t.width,r=t.naturalHeight||t.height,c=Math.
max(600/i,225/r),u=i*c,p=r*c;s.fillStyle="#173d31",s.fillRect(0,0,600,225),s.drawImage(
t,600-u,(225-p)/2,u,p);const h=s.createLinearGradient(0,0,600,0);return h.addColorStop(
0,"#12352b"),h.addColorStop(.66,"#12352bf5"),h.addColorStop(.84,"#12352b80"),h.addColorStop(
1,"#12352b00"),s.fillStyle=h,s.fillRect(0,0,600,225),s.fillStyle="#e8ca8e",s.fillRect(
27,22,30,2),s.font="bold 14px Arial",s.textBaseline="top",s.fillText(`DAY ${String(
e.id).padStart(2,"0")} WITH NESTOR`,27,34),L(s,e.short,{x:27,y:64,w:367,h:103},{
size:29,minSize:22,family:"Georgia",color:"#fff8e6",spacing:1.12}),s.fillStyle="\
#e8ca8e",s.font="14px Arial",s.fillText(`${e.id} DECEMBER 2026  ·  10 MINUTES`,
27,189),n}function pn(e=new Date,t=new Map){const a=i=>String(i).replace(/\\/g,"\
\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;"),n=at(
e);if(!n.length)return"";const s=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//ENI\
SA ARCH-AHWG//Winterwatch Advent 2026//EN","CALSCALE:GREGORIAN","METHOD:PUBLISH",
"X-WR-CALNAME:Winterwatch Advent 2026","X-WR-TIMEZONE:CET"];for(const i of n){const r=String(
i.id).padStart(2,"0"),c=`202612${r}`,u=t.get(i.id),p=We(i.id),h=[`Day ${i.id} wi\
th Nestor · ${i.short}`,`Open door ${i.id}: ${p}
Full Winterwatch calendar: ${gt}`,`${i.id} December 2026 · 09:00–09:10 CET. ${ia}`,
...vt(u)?["AI-assisted conceptual illustration; not incident evidence."]:[],`${ee}\

Learn more about AR-in-a-Box: ${pe}`].join(`

`);s.push("BEGIN:VEVENT",`UID:winterwatch-arch-ahwg-2026-day-${r}@calendar.local`,
"DTSTAMP:20261127T000000Z",`DTSTART:${c}T080000Z`,`DTEND:${c}T081000Z`,`SUMMARY:${a(
`Winterwatch with Nestor · Day ${i.id}: ${i.short}`)}`,`URL:${p}`,`DESCRIPTION:${a(
h)}`),vt(u)&&s.push(`IMAGE;DISPLAY=FULLSIZE;FMTTYPE=image/jpeg;ENCODING=BASE64;V\
ALUE=BINARY:${u.data}`),s.push(`X-ALT-DESC;FMTTYPE=text/html:${a(dn(i,u))}`,"TRA\
NSP:TRANSPARENT","STATUS:CONFIRMED","SEQUENCE:7","BEGIN:VALARM","ACTION:DISPLAY",
"TRIGGER:PT0M",`DESCRIPTION:${a(`Winterwatch door ${i.id}: ${i.short}`)}`,"END:V\
ALARM","END:VEVENT")}return s.push("END:VCALENDAR"),oa(s)}const Ge=new Map;async function hn(e){
const t=F(e);if(!t)return null;const a=`${e.id}:${t.src}:${e.short}`;Ge.has(a)||
Ge.set(a,(async()=>{let s;try{const i=await Promise.race([Qt(e),new Promise(r=>{
s=setTimeout(()=>r(null),8e3)})]);if(!i)return null;for(const r of[600,480]){const c=un(
e,i,r);if(!c)return null;for(const u of[.82,.7,.56,.42]){const p=c.toDataURL("im\
age/jpeg",u);if(p.startsWith("data:image/jpeg;base64,")&&p.length-23<=14e3)return{
type:"image/jpeg",data:p.slice(23)}}}return null}catch{return null}finally{clearTimeout(
s)}})());const n=await Ge.get(a);return n||Ge.delete(a),n}async function fn(){if(ae)
return;const e=new Date,t=at(e),a=t.length;if(!a){A("The 2026 reminder schedule \
has ended. All 24 lessons remain available.");return}ae=!0,fe(e);try{const n=await Promise.
all(t.map(async r=>[r.id,await hn(r)])),s=new Map(n.filter(([,r])=>r));Jt(pn(e,s),
"winterwatch-advent-2026-reminders.ics");const i=t.some(r=>F(r)&&!s.has(r.id));A(
`${a} daily ${a===1?"reminder":"reminders"} downloaded.${i?" Some images could n\
ot be included.":""}`)}finally{ae=!1,fe()}}function gn(){if(!Ae.some(e=>e.id===d.
country)){A("Choose a country first.");return}Jt(cn(),`winterwatch-eu-${d.country}\
-milestones.ics`),A(le.some(e=>e.id===d.country)?"EU and selected-country milest\
ones downloaded. Review applicability before adding them.":"EU milestones downlo\
aded. This country has no detailed national milestone profile in this edition.")}
const wt=window.WINTERWATCH_DISPLAY;let{textSize:Be,highContrast:je,easierReading:qe,
pauseAnimations:Ve}=wt.read(),ra=null,ve=0,ze="",la=null;const bn={advent:"the d\
aily welcome",welcome:"the welcome message",holiday:"the holiday message"},re=()=>Ve||
window.matchMedia("(prefers-reduced-motion: reduce)").matches;function we(e){return`\
<svg class="control-icon speaker-icon" viewBox="0 0 24 24" fill="none" stroke="c\
urrentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" a\
ria-hidden="true" focusable="false"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M\
15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg><span>${l(e)}</span>`}function ca(e,t){
const a=e.hasAttribute("data-listen-panel")&&e.classList.contains("briefing-list\
en");if(e.setAttribute("aria-pressed",String(t)),e.innerHTML=we(t?"Stop listenin\
g":a?"Listen to this briefing":"Listen"),e.hasAttribute("data-listen-message")){
e.setAttribute("aria-label",(t?"Stop listening to ":"Listen to ")+bn[e.dataset.listenMessage]);
return}const n=Number(e.dataset.listen);e.setAttribute("aria-label",Number.isInteger(
n)&&n>=1&&n<=24?`${t?"Stop listening to":"Listen to"} Day ${n}${e.id==="doorLock\
Listen"?" opening message":""}`:t?"Stop listening":a?"Listen to this briefing":"\
Listen to this lesson section")}function w(){ve++,ze="",la=null;try{window.speechSynthesis?.
cancel()}catch{}H("[data-listen],[data-listen-panel],[data-listen-message]").forEach(
e=>{ca(e,!1)})}function $e(e,t){const a=e.closest?.("dialog")?.querySelector("[d\
ata-listen-status]");a?a.textContent=t:t&&A(t)}function K(...e){const t=[],a='[h\
idden],[inert],[aria-hidden="true"],.sr-only,svg,script,style,progress,[data-lis\
ten],[data-listen-panel],[data-listen-message],[data-listen-status],.lesson-acce\
ss-tools,.close-dialog';function n(s){if(s.nodeType===3){t.push(s.nodeValue);return}
if(s.nodeType!==1||s.matches(a))return;const i=window.getComputedStyle(s);if(i.display===
"none"||i.visibility!=="visible")return;const r=i.display!=="inline"&&i.display!==
"contents";if(r&&t.push(`
`),s.tagName==="BR")t.push(`
`);else if(s.tagName==="SELECT")t.push(s.selectedOptions[0]?.textContent||"");else if(s.
tagName==="TEXTAREA")s.readOnly&&t.push(s.value);else if(s.tagName==="DETAILS"&&
!s.open){const c=s.querySelector(":scope > summary");c&&n(c)}else for(const c of s.
childNodes)n(c);r&&t.push(`
`)}for(const s of e)s&&(n(s),t.push(`
`));return t.join("").split(/\n+/).map(s=>s.replace(/\s+/g," ").trim()).filter(Boolean).
join(`
`)}function mn(e){const t=/\b(premium|enhanced|natural|neural)\b/i,a=/\b(albert|bahh|bells|boing|bubbles|cellos|deranged|hysterical|jester|organ|trinoids|whisper|wobble|zarvox)\b/i,
n=s=>(t.test(s.name)?4:0)+(/^en[-_]gb$/i.test(s.lang)?2:0)+(s.default?1:0);try{return e.
getVoices().filter(i=>i.localService===!0&&/^en([-_]|$)/i.test(i.lang)&&!a.test(
i.name)).sort((i,r)=>n(r)-n(i))[0]}catch{return}}function yn(e){const a=[],n=typeof Intl.
Segmenter=="function"?new Intl.Segmenter("en",{granularity:"sentence"}):null;for(const s of e.
split(/\n+/)){const i=s.trim().replace(/\s+·\s+/g,". ");if(!i)continue;const r=n?
Array.from(n.segment(i),c=>c.segment):[i];for(let c of r){for(c=c.trim(),/[.!?…;:,][”’"')\]]*$/.
test(c)||(c+=".");c.length>180;){const h=[...c.slice(0,180).matchAll(/[,;:]\s/g)].
at(-1),f=c.lastIndexOf(" ",180),P=h&&h.index>=180/2?h.index+1:f>0?f:180;a.push(c.
slice(0,P)),c=c.slice(P).trimStart()}c&&a.push(c)}}return a}function ke(e,t,a){if(ze===
t){w();return}w(),$e(a,"");const n=window.speechSynthesis,s=window.SpeechSynthesisUtterance;
if(!n||typeof s!="function"){$e(a,"Read aloud is not available in this browser. \
You can use your device’s screen reader.");return}const i=mn(n);if(!i){$e(a,"N\
o English device voice is ready. Enable an English offline voice in your device \
settings, then try Listen again.");return}const r=yn(e);if(!r.length)return;ze=t,
ca(a,!0);const c=ve,u=()=>{if(c!==ve)return;const p=r.shift();if(!p){w();return}
const h=new s(p);la=h,h.voice=i,h.lang=i.lang,h.rate=.88,h.pitch=.96,h.volume=.9,
h.onend=()=>{c===ve&&u()},h.onerror=()=>{c===ve&&(w(),$e(a,"Your device could no\
t read this text. Please try again or use a screen reader."))};try{n.speak(h)}catch{
w(),$e(a,"Read aloud is unavailable on this device.")}};u()}function vn(e,t){if(t.
id==="doorLockListen"){ke(K(o(".door-lock-banner")),"lock-"+e,t);return}const a=o(
`[data-door="${e}"]`);a&&ke("Day "+K(a).replace(/^0(?=\d\b)/,""),"door-"+e,t)}function wn(e){
ke(K(o(".santa-scroll")),"santa-"+y+"-"+xe,e)}function $n(e){if(!o("#lessonDialo\
g").open||!U())return;const t=e.classList.contains("briefing-listen"),a=o("#less\
onPanel"),n=t?K(a):K(o("#lessonContent .modal-heading"),o('#lessonContent [aria-\
selected="true"]'),a);ke(n,(t?"briefing-":"panel-")+g+"-"+C,e)}function kn(e){const t=e.
dataset.listenMessage,a=t==="advent"?K(o("#adventWelcomeCopy"),o(".nestor-day-ri\
bbon")):K(o(t==="welcome"?"#welcomeDialog .holiday-copy":"#holidayDialog .holida\
y-copy"));ke(a,"message-"+t,e)}function B(e=!1){const t={textSize:Be,highContrast:je,
easierReading:qe,pauseAnimations:Ve};wt.apply(t,window.matchMedia("(prefers-redu\
ced-motion: reduce)").matches),e===!0&&wt.save(t),o("#accessTextSize").value=Be,
o("#accessContrast").checked=je,o("#accessReading").checked=qe,o("#accessMotion").
checked=re(),o("#accessMotion").disabled=window.matchMedia("(prefers-reduced-mot\
ion: reduce)").matches,_e()}function An(){w(),Be="normal",je=!1,qe=!1,Ve=!1,d.ambience=
!0,B(!0),o("#accessibilityStatus").textContent=re()?"Accessibility settings rese\
t. Your device’s reduced-motion preference keeps animations paused.":"Accessib\
ility settings reset. Animations are allowed again."}function Dn(){w();const e=o(
"#accessibilityDialog");e.open||(ra={element:document.activeElement},B(),e.showModal(),
o("#accessibilityClose").focus({preventScroll:!0}))}function $t(){const e=o(".he\
ro")?.getBoundingClientRect();e&&Number.isFinite(e.height)&&e.height>0&&o("#snow").
style.setProperty("--snow-distance",`${e.height+40}px`)}function _e(){const e=d.
ambience&&!re();document.body.classList.toggle("pause-animations",re()),o(".hero").
classList.toggle("paused",!e),o("#snow").classList.toggle("paused",!e),o("#snow").
hidden=!e,o("#ambienceButton").setAttribute("aria-pressed",String(e)),o("#ambien\
ceText").textContent=e?"Snow on":"Still & cosy",o("#ambienceIcon").textContent=e?
"❄":"✧"}o("#snow").innerHTML=Array.from({length:104},(e,t)=>`<span style="--\
x:${t*37.17%100}%;--s:${1+t%5}px;--o:${.22+t%6*.1};--d:${8+t%15}s;--delay:-${t%29}\
s;--drift:${-24+t%61}px"></span>`).join(""),document.addEventListener("click",async e=>{
ze&&e.target.closest("#lessonPanel summary")&&w();const t=e.target.closest("butt\
on,a");if(t){if(t.hasAttribute("data-tour-open")){va(t);return}if(t.closest?.("#\
tourDialog")){t.hasAttribute("data-tour-close")?T.close():t.hasAttribute("data-t\
our-play")?T.close("calendar"):t.hasAttribute("data-tour-back")?Qe(Ce-1):t.hasAttribute(
"data-tour-next")&&(Ce+1===H("[data-tour-step]",T).length?T.close():Qe(Ce+1));return}
if(t.hasAttribute("data-accessibility")){Dn();return}if(t.hasAttribute("data-res\
et-accessibility")){An();return}if(t.hasAttribute("data-close-accessibility")){o(
"#accessibilityDialog").close();return}if(t.hasAttribute("data-listen-message")){
kn(t);return}if(t.hasAttribute("data-listen-santa")){wn(t);return}if(t.hasAttribute(
"data-listen")){vn(Number(t.dataset.listen),t);return}if(t.hasAttribute("data-li\
sten-panel")){$n(t);return}if(t.closest?.("#lessonDialog")&&!t.hasAttribute("dat\
a-close")&&!U()){e.preventDefault();return}if(t.closest?.("#mainNav")&&t.getAttribute(
"href")==="#calendar"){e.preventDefault(),Ct();return}if(t.hasAttribute("data-cl\
ose-door-lock")){o("#doorLockDialog").close();return}if(t.hasAttribute("data-clo\
se-holiday")){o("#holidayDialog").close();return}if(t.hasAttribute("data-close-w\
elcome")){o("#welcomeDialog").close();return}if(t.hasAttribute("data-welcome-sta\
rt")){o("#welcomeDialog").close(),X(1);return}if(t.hasAttribute("data-holiday-gr\
eeting")){ut();return}if(t.id==="menuToggle"){ue(o("#menuToggle").getAttribute("\
aria-expanded")!=="true");return}if(t.hasAttribute("data-game-choice")){Xt(Number(
t.dataset.gameChoice));return}if(t.hasAttribute("data-evidence-option")){const a=S[g]?.
steps[v],n=Number(t.dataset.evidenceOption);if(a?.kind!=="select"||!Number.isInteger(
n)||n<0||n>=a.options.length)return;const s=Y(g,v);if(s.result)return;s.selected=
s.selected.includes(n)?s.selected.filter(i=>i!==n):[...s.selected,n],R(),o(`[dat\
a-evidence-option="${n}"]`)?.focus({preventScroll:!0});return}if(t.hasAttribute(
"data-order-from")){const a=Y(g,v),n=Number(t.dataset.orderFrom),s=Number(t.dataset.
orderDirection),i=n+s;if(a.result||!Number.isInteger(n)||![-1,1].includes(s)||n<
0||n>=a.order.length||i<0||i>=a.order.length)return;[a.order[n],a.order[i]]=[a.order[i],
a.order[n]],R(),o(`[data-order-from="${i}"]:not(:disabled)`)?.focus({preventScroll:!0});
return}if(t.hasAttribute("data-habit-index")){const a=Number(t.dataset.habitIndex),
n=S[g]?.steps[v];if(n?.kind!=="habits"||!Number.isInteger(a)||a<0||a>=n.cards.length||
!["do","avoid"].includes(t.dataset.habitValue))return;const s=Y(g,v);if(s.result)
return;s.habits[a]=t.dataset.habitValue==="do",R(),o(`[data-habit-index="${a}"][\
data-habit-value="${t.dataset.habitValue}"]`)?.focus({preventScroll:!0});return}
if(t.hasAttribute("data-check-step")){Xt();return}if(t.hasAttribute("data-next-s\
tage")){v<=2&&d.solved[g]?.includes(v)&&ja();return}if(t.hasAttribute("data-retr\
y-step")){const a=Y(g,v);a.result=null,a.response=null,R(),o("[data-decision-tit\
le]")?.focus({preventScroll:!0});return}if(t.hasAttribute("data-game-hint")){const a=Y(
g,v);a.hint=!a.hint,R(),o("[data-game-hint]")?.focus({preventScroll:!0});return}
if(t.hasAttribute("data-stage")){const a=Number(t.dataset.stage);Number.isInteger(
a)&&a>=0&&a<=2&&a<=D.firstUnsolved(d,g)&&(v=a,ye("play"));return}if(t.hasAttribute(
"data-return-game")){v=D.firstUnsolved(d,g),ye("play");return}if(t.hasAttribute(
"data-replay-day")){for(let a=0;a<3;a++)delete V[`${g}-${a}`],Y(g,a,!0);v=0,ye("\
play");return}if(t.hasAttribute("data-reading-answer")){Va(Number(t.dataset.readingAnswer));
return}if(t.dataset.badgeCelebrate){const a=G().find(n=>n.id===t.dataset.badgeCelebrate&&
n.earned);a&&na([a],!0);return}if(t.dataset.celebrate){(t.dataset.celebrate==="d\
ay"&&d.completed.includes(g)||t.dataset.celebrate==="reading"&&d.readings.includes(
g))&&pt(t.dataset.celebrate,!0);return}if(t.dataset.door){X(Number(t.dataset.door));
return}if(t.dataset.open){X(Number(t.dataset.open),!1);return}if(t.hasAttribute(
"data-audience")){d.audience=t.dataset.audience,_(),N();return}if(t.hasAttribute(
"data-category")){et=t.dataset.category,H("[data-category]").forEach(a=>{const n=a===
t;a.classList.toggle("active",n),a.setAttribute("aria-pressed",n)}),N();return}if(t.
hasAttribute("data-close")){o("#lessonDialog").close();return}if(t.hasAttribute(
"data-close-info")){o("#infoDialog").close();return}if(t.dataset.tab){ye(t.dataset.
tab);return}if(t.dataset.lens&&["technical","business","operations"].includes(t.
dataset.lens)){q=t.dataset.lens,R(),o(`[data-lens="${q}"]`)?.focus({preventScroll:!0});
return}if(t.hasAttribute("data-prev")){X(g-1,!1);return}if(t.hasAttribute("data-\
next")){X(g+1,!1);return}if(t.hasAttribute("data-copy-hunt")){await Fe(k[g-1].hunt.
code,"Read-only hunting example copied. Verify host coverage and tune first.");return}
if(t.hasAttribute("data-copy-rule")){await Fe(k[g-1].logic,"Illustrative logic c\
opied. Map fields before use.");return}if(t.hasAttribute("data-download-playbook")){
Qa(k.find(a=>a.id===g));return}if(t.hasAttribute("data-download-playbook-text")){
bt(new Blob([en(k[g-1])],{type:"text/plain;charset=utf-8"}),`winterwatch-day-${String(
g).padStart(2,"0")}-playbook.txt`),A("Plain-text playbook downloaded.");return}if(t.
hasAttribute("data-copy-post")){await Fe(Ue(k[g-1]),"Post copied. Ready to paste\
 into your social app.");return}if(t.hasAttribute("data-linkedin")){const a=k[g-
1];await Fe(Ue(a),"Lesson post copied. Paste it into your LinkedIn post.")&&window.
open(Kt(a),"_blank","noopener,noreferrer");return}if(t.dataset.card==="square"){
await mt("square");return}if(t.dataset.card==="status"){await mt("status");return}
if(t.hasAttribute("data-native-share")){await mt("status",!0);return}if(t.dataset.
country){da(t.dataset.country);return}if(t.hasAttribute("data-guide")){on();return}
if(t.hasAttribute("data-dates")){ta();return}if(t.hasAttribute("data-reporting")){
aa();return}if(t.hasAttribute("data-progress")||t.id==="progressButton"){sa();return}
if(t.hasAttribute("data-about")){ln();return}if(t.hasAttribute("data-download-ad\
vent-reminders")){await fn();return}if(t.hasAttribute("data-export-dates")){gn();
return}if(t.hasAttribute("data-reset-progress")){rn();return}if(t.hasAttribute("\
data-cancel-reset")){O==="reset-confirm"&&o("#infoDialog").close();return}if(t.hasAttribute(
"data-confirm-reset")){if(ce||!o("#infoDialog").open||O!=="reset-confirm")return;
await ya();const{audience:a,country:n,context:s,ambience:i}=d;d={...Te(),audience:a,
country:n,context:s,ambience:i},V={},z=null,clearTimeout(de),W=[],Se=new Set,oe(),
N(),_e(),o("#infoDialog").close(),A(E==="unavailable"?"Progress reset in this pa\
ge; check browser storage to clear the saved record.":"Saved progress cleared. A\
 fresh December awaits.");return}if(t.dataset.clockAnswer){o("#clockFeedback").textContent=
t.dataset.clockAnswer==="right"?"✓ Correct: 9 November 2026 at 10:00 CET. Assess\
 and report without undue delay; do not wait for the reference limit.":"Try agai\
n. Add 72 hours to the awareness time; the forensic report does not start this c\
lock.";return}t.id==="ambienceButton"&&(d.ambience=!d.ambience,_(),_e())}});function da(e,t=!1){
const a=Ae.find(c=>c.id===e);if(!a)return;const n=a.id,s=o("#lessonDialog").open?
o("#lessonDialog"):o("#infoDialog").open?o("#infoDialog"):document,i=!!o(".count\
ry-atlas-inline",s)?.open;d.country=n,_(),o("#lessonDialog").open?R():O==="dates"?
ta():O==="reporting"&&aa(),i&&o(".country-atlas-inline",s)?.setAttribute("open",
""),o(t?"[data-country-select]":`[data-country="${n}"]`,s)?.focus({preventScroll:!0})}
document.addEventListener("change",e=>{if(e.target.id==="santaDayPicker"){const t=Number(
e.target.value);k.some(a=>a.id===t)&&(y=t,w(),N(),o("#santaDayPicker")?.focus({preventScroll:!0}));
return}if(e.target.id==="accessTextSize"&&["normal","larger","largest"].includes(
e.target.value)){Be=e.target.value,B(!0);return}if(e.target.id==="accessMotion"){
Ve=e.target.checked,B(!0);return}if(e.target.id==="accessContrast"){je=e.target.
checked,B(!0);return}if(e.target.id==="accessReading"){qe=e.target.checked,B(!0);
return}e.target.matches("[data-country-select]")&&da(e.target.value,!0),e.target.
id==="contextFilter"&&["all","customer","supplier","work","home","finance"].includes(
e.target.value)&&(d.context=e.target.value,_(),N())}),o("#accessibilityDialog").
addEventListener("close",()=>{o("#accessibilityDialog").open||(j(ra),Z())}),o("#\
lessonDialog").addEventListener("cancel",w),o("#doorLockDialog").addEventListener(
"close",()=>{o("#doorLockDialog").open||(w(),xa(),Z(),se())}),o("#holidayDialog").
addEventListener("close",()=>{o("#holidayDialog").open||(w(),Pa(),Z())}),o("#wel\
comeDialog").addEventListener("close",()=>{o("#welcomeDialog").open||(w(),Ma(),Z())}),
o("#lessonDialog").addEventListener("close",()=>{o("#lessonDialog").open||(w(),/^#day=/.
test(location.hash)&&history.replaceState(null,"","#calendar"),clearTimeout(wa),
o("#infoDialog").open||j(Ke),Z())}),o("#infoDialog").addEventListener("close",()=>{
!o("#infoDialog").open&&!o("#lessonDialog").open&&j(Je),Z()}),T?.addEventListener(
"close",()=>{T.open||(T.returnValue==="calendar"?Ct():j(xt),Z())});for(const e of[
o("#lessonDialog"),o("#infoDialog"),o("#doorLockDialog"),o("#holidayDialog"),o("\
#welcomeDialog"),o("#accessibilityDialog"),T])e?.addEventListener("click",t=>{if(t.
target===e){const a=e.getBoundingClientRect();(t.clientX<a.left||t.clientX>a.right||
t.clientY<a.top||t.clientY>a.bottom)&&e.close()}});document.addEventListener("ke\
ydown",e=>{if(e.key==="Escape"&&o("#menuToggle").getAttribute("aria-expanded")===
"true"){ue(!1,!0);return}if(e.target.matches('[role="tab"]')&&["ArrowRight","Arr\
owLeft","Home","End"].includes(e.key)){e.preventDefault();const t=H('[role="tab"\
]');let a=t.indexOf(e.target);a=e.key==="Home"?0:e.key==="End"?t.length-1:(a+(e.
key==="ArrowRight"?1:-1)+t.length)%t.length;const n=t[a].dataset.tab;ye(n),o(`[r\
ole="tab"][data-tab="${n}"]`).focus()}}),window.addEventListener("storage",e=>{if(!(e.
key!==J&&e.key!==null)){try{if(e.storageArea&&e.storageArea!==localStorage)return}catch{
return}Dt()}}),window.addEventListener("pageshow",Dt),window.addEventListener("h\
ashchange",()=>{const e=location.hash.match(/^#day=(\d{1,2})$/);e&&X(Number(e[1]),
!1)}),window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("ch\
ange",B),window.addEventListener("resize",$t),window.addEventListener("pagehide",
w),document.addEventListener("visibilitychange",()=>{document.hidden&&(w(),clearTimeout(
Re)),document.hidden||(fe(),lt(),se())}),B(),N(),oe(),$t(),_e(),Ot(),se(),typeof window.
ResizeObserver=="function"&&new window.ResizeObserver($t).observe(o(".hero"));const ua=location.
hash.match(/^#day=(\d{1,2})$/);ua&&X(Number(ua[1]),!1),jt=!0,Oe()})();
