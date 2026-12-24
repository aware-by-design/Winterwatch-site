"use strict";(()=>{const D=window.WINTERWATCH_LESSONS,N=window.WINTERWATCH_SOURCES,At=window.
WINTERWATCH_DATES,fa=window.WINTERWATCH_ARTWORK||{},ba=window.WINTERWATCH_LESSON_VISUALS||
{},v=window.WINTERWATCH_ENGINE,S=window.WINTERWATCH_GAMES,ue=window.WINTERWATCH_COUNTRIES,
Te=window.WINTERWATCH_JURISDICTIONS,o=(e,t=document)=>t.querySelector(e),W=(e,t=document)=>[
...t.querySelectorAll(e)],c=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;",
"<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ee=e=>{try{if(typeof e!="st\
ring"||/[\u0000-\u0020\u007f]/.test(e))return"#";const t=new URL(e);return t.protocol===
"https:"&&!t.username&&!t.password?t.href:"#"}catch{return"#"}},m=(e,t)=>{const a=N[e];
return`<a href="${c(Ee(a.url))}" target="_blank" rel="noopener noreferrer">${c(t||
a.title)} ↗</a>`},Se=v.empty,q="winterwatch-2026-progress-v3";let E="ready",F=null,
Ce=!1,L=0,te=!1;function ma(e){if(typeof e!="string"||e.length>12e3)throw Error(
"Invalid progress record");const t=JSON.parse(e);if(!t||t.version!==3)throw Error(
"Unsupported progress record");const a=v.restore(t);return a.generation=Number.isSafeInteger(
t.generation)&&t.generation>0?t.generation:0,a}function pe(){const e=localStorage.
getItem(q);if(e===null)return{raw:e,progress:Se(),generation:0,status:"ready"};try{
const t=ma(e);return{raw:e,progress:t,generation:t.generation,status:t.opened.length?
"saved":"ready"}}catch{return{raw:e,progress:Se(),generation:0,status:"corrupt"}}}
function ya(){try{const e=pe();return L=e.generation,F=e.raw,E=e.status,e.progress}catch{
return E="unavailable",Se()}}function Je(e){const t=globalThis.navigator?.locks;
return t?t.request(q,e):new Promise((a,n)=>{const s=indexedDB.open(q+"-lock",1);
s.onupgradeneeded=()=>s.result.createObjectStore("writers"),s.onerror=()=>n(s.error),
s.onsuccess=()=>{const r=s.result,i=r.transaction("writers","readwrite");i.oncomplete=
()=>{r.close(),a()},i.onabort=()=>{r.close(),n(i.error||Error("Write interrupted"))},
i.objectStore("writers").count().onsuccess=()=>{try{e()}catch(d){i.abort(),n(d)}}}})}
function ae(e,t){const a=t?e.progress:v.mergeProgress(e.progress,v.snapshot(l)),
n=JSON.stringify(v.snapshot(l))!==JSON.stringify(v.snapshot(a)),{audience:s,country:r,
context:i,ambience:d}=l;L=e.generation,F=e.raw,E=e.status,Object.assign(l,a,{audience:s,
country:r,context:i,ambience:d}),(n||t)&&(t&&(_={},X=null),clearTimeout(he),H=[],
xe=new Set(G().filter(u=>u.earned).map(u=>u.id)),P(),o("#lessonDialog").open?(w=
v.firstUnsolved(l,f),I()):o("#infoDialog").open&&C==="progress"&&ra()),ce()}function Dt(){
try{const e=pe();if(e.raw===F)return;ae(e,e.generation!==L||e.raw===null||e.status===
"corrupt")}catch{E="unavailable",ce()}}function va(){const e=v.snapshot(l),t=L;if(te||
!e.opened.length)return;const a=n=>JSON.stringify(t?{...n,generation:t}:n);a(e)!==
F&&Je(()=>{const n=pe();if(te||t!==L)return;if(n.generation!==t||n.raw===null&&F!==
null){ae(n,!0);return}const s=v.mergeProgress(n.progress,e),r=a(v.snapshot(s));r!==
n.raw&&localStorage.setItem(q,r),Ce=!1,ae({raw:r,progress:s,generation:t,status:"\
saved"},!1)}).catch(()=>{E="unavailable",ce(),Ce||(Ce=!0,$("Progress could not b\
e saved. Check whether this browser allows site storage."))})}const Tt=4096;function Et(e){
return JSON.stringify({format:"winterwatch-2026",progress:v.snapshot(e)})}function wa(e,t=new Date){
if(typeof e!="string"||e.length>Tt)throw Error("Invalid progress backup");const a=JSON.
parse(e),n=v.restore(a?.progress);if(e!==Et(n)||!n.opened.length||n.opened.some(
s=>!x(s,t))||n.streak.lastDay&&n.streak.lastDay>Z(t))throw Error("Invalid progre\
ss backup");return v.snapshot(n)}function $a(){if(!l.opened.length)return;const e=Et(
l);Ge(new Blob([e],{type:"application/json"}),"winterwatch-2026-progress.json"),
$("Progress backup downloaded.")}async function ka(e){const t=L;let a;try{if(e.size<
1||e.size>Tt)throw Error("Invalid progress backup size");const r=new TextDecoder(
"utf-8",{fatal:!0,ignoreBOM:!0}).decode(await e.arrayBuffer());a=wa(r)}catch{$("\
This file is not a valid Winterwatch progress backup for the doors available her\
e.");return}const n=()=>!te&&L===t;let s=!1;try{await Je(()=>{if(!n())return;const r=pe();
if(r.generation!==t||r.raw===null&&F!==null){ae(r,!0);return}const i=v.mergeProgress(
r.progress,v.snapshot(l)),d=v.mergeProgress(i,a),u=v.snapshot(d),p=JSON.stringify(
t?{...u,generation:t}:u);p!==r.raw&&localStorage.setItem(q,p),Ce=!1,ae({raw:p,progress:d,
generation:t,status:"saved"},!1),s=!0})}catch{if(n()){const r=v.mergeProgress(l,
a);ae({raw:F,progress:r,generation:t,status:"unavailable"},!1),s=!0}}C==="progre\
ss"&&o("[data-restore-progress]")?.focus({preventScroll:!0}),$(s?E==="saved"?"Pr\
ogress restored and saved in this browser.":"Progress restored for this visit. K\
eep your backup because this browser could not save it.":"Progress changed while\
 the file was open. Choose the backup again to restore it.")}async function Aa(){
te=!0;try{await Je(()=>{const e=pe(),t=e.generation===Number.MAX_SAFE_INTEGER?1:
e.generation+1,a=JSON.stringify({version:3,generation:t});localStorage.setItem(q,
a),F=a,L=t,E="ready"})}catch{E="unavailable"}finally{te=!1}}function St(){return E===
"saved"?"Saved in this browser":E==="ready"?"Progress saves in this browser":E===
"corrupt"?"Saved progress could not be read":"Not saved · browser storage unavai\
lable"}function Ct(){return E==="unavailable"?"This browser is not saving progre\
ss. Allow site storage to keep it after reload.":E==="corrupt"?"The saved record\
 could not be read. New progress can be saved; Reset progress removes the unread\
able record.":"Completed quests and decisions, reading bonuses and streak dates/\
counts are saved only in this browser."}let l=ya(),xe=new Set(G().filter(e=>e.earned).
map(e=>e.id)),H=[],he=null,Qe=null,et=null;function xt(){const e=document.activeElement;
if(e?.closest?.("#lessonDialog"))return Qe;if(e?.closest?.("#infoDialog"))return et;
if(e?.closest?.("#mainNav")&&window.matchMedia("(max-width: 800px)").matches)return{
element:o("#menuToggle")};const t=Number(e?.dataset?.door);return Number.isInteger(
t)&&t>=1&&t<=24?{selector:`[data-door="${t}"]`}:{element:e}}function V(e){const t=e?.
selector?o(e.selector):e?.element;t&&t!==document.body&&t.isConnected!==!1&&(!t.
getClientRects||t.getClientRects().length)?t.focus({preventScroll:!0}):o("#calen\
darTitle").focus({preventScroll:!0})}function ge(e,t=!1){o(".site-header").classList.
toggle("menu-open",e),o("#menuToggle").setAttribute("aria-expanded",String(e)),t&&
o("#menuToggle").focus()}function Rt(){ge(!1),location.hash="#calendar";const e=o(
"#calendarTitle");e.scrollIntoView?.({block:"start"}),e.focus({preventScroll:!0})}
const T=o("#tourDialog");let It=null,Re=0;function tt(e){const t=W("[data-tour-s\
tep]",T),a=t[e];if(!a)return;Re=e,t.forEach((s,r)=>{s.hidden=r!==e}),o("#tourCou\
nt").textContent=String(e+1)+" of "+t.length;const n=o("#tourProgress");n.max=t.
length,n.value=e+1,o("#tourTip").textContent=a.dataset.tourTip,o("[data-tour-bac\
k]",T).disabled=e===0,o("[data-tour-next]",T).textContent=e===t.length-1?"Finish":
"Next",T.scrollTop=0,T.open&&o("h3",a).focus({preventScroll:!0})}function Da(e){
!T||T.open||(k(),It={element:e},T.returnValue="",T.showModal(),tt(0))}let at="al\
l",f=null,R="play",z=l.audience==="everyone"?"technical":l.audience,w=0,_={},X=null,
C="",Nt=null,Ta=null,y=null,Ie="",Ne=null;const nt={cyber:"Cybersecurity",ai:"AI\
 & agents",privacy:"Privacy",governance:"Rules & standards",ot:"Connected world"},
ne="This content has been developed using AI tools by members of the ENISA Ad Ho\
c Working Group (ARCH AHWG) to support awareness-raising and cyber hygiene initi\
atives. It does not constitute official ENISA guidance or formal regulatory advi\
ce.",fe="https://www.enisa.europa.eu/topics/awareness-and-cyber-hygiene/ar-in-a-\
box";function Ea(){return`<div class="publisher-card"><img src="assets/winterwat\
ch-mark.svg" alt="" width="40" height="40"><p><b>${c(ne)}</b><br><a href="${fe}"\
 target="_blank" rel="noopener noreferrer">Learn more about AR-in-a-Box →</a></p\
></div>`}const Sa=(e=new Date)=>{const t=new Intl.DateTimeFormat("en-GB",{timeZone:"\
Etc/GMT-1",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(e);return Object.
fromEntries(t.map(a=>[a.type,a.value]))},se=(e=new Date)=>{const t=Sa(e);return`${t.
year}-${t.month}-${t.day}`};let Lt=null,oe=!1;function Pt(e=new Date){const t=Object.
fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Etc/GMT-1",year:"numeric",
month:"2-digit",day:"2-digit"}).formatToParts(e).map(i=>[i.type,i.value])),a=Date.
UTC(Number(t.year),Number(t.month)-1,Number(t.day)),n=Date.UTC(2026,11,1),s=Date.
UTC(2026,11,24);if(a<n)return{phase:"before",day:0,remaining:24,untilStart:Math.
round((n-a)/864e5)};if(a>s)return{phase:"after",day:24,remaining:0,untilStart:0};
const r=Number(t.day);return{phase:"during",day:r,remaining:24-r,untilStart:0}}const Ot=(e=new Date)=>new Date(
e.getTime()-9*36e5),Z=(e=new Date)=>se(Ot(e)),Le=(e=new Date)=>Pt(Ot(e));function Ca(e=new Date){
const t=Z(e);return new Date(Date.parse(t+"T08:00:00Z")+864e5)}function Mt(e,t=new Date){
return se(e)===se(t)?"Come back at 09:00 CET.":"Come back tomorrow at 09:00 CET."}
function st(e=new Date){const t=e.getTime();return D.filter(a=>Date.UTC(2026,11,
a.id,8)>=t)}function be(e,t){return Object.freeze({src:"assets/ambassador-"+e+".\
webp",alt:"NESTOR "+t+" on the Awareness Raising Ambassador badge. Cybersecurity\
. Powered by ENISA."})}const xa=be("family","in adult and child forms"),Wt=Object.
freeze([be("adult-female","in adult female form wearing a burgundy sweater"),be(
"adult-male","in adult male form wearing a green sweater"),be("child-female","in\
 child female form with a red sweater and pink flower"),be("child-male","in chil\
d male form wearing a blue sweater")]),Ra={1:"Explore how exposed refrigeration \
controls can affect everyday services. Choose the first response, useful warning\
 signs and safer supplier access.",2:"Practise choosing an AI supplier. Ask abou\
t data, security evidence, responsibilities, incident support and a usable exit.",
3:"Follow a stolen integration token across connected services. Decide what to r\
evoke, what to investigate and what to ask a supplier.",4:"Discover how a depend\
ency can expose build secrets. Practise reducing access, reconstructing the chai\
n and responding to an affected release.",5:"Learn why a patch is only part of r\
ecovery. Look for persistence and choose the steps needed before returning a ser\
vice to use.",6:"Investigate an unusual successful login. Practise protecting id\
entities, spotting suspicious data access and asking your provider useful questi\
ons.",7:"Trace the reported Binance attack across several handoffs. Find opportu\
nities to interrupt the chain and check whether containment is complete.",8:"Exa\
mine an impersonation attempt involving a CFO on screen. Choose an independent w\
ay to verify the action and apply the habit at home.",9:"Explore how AI assistan\
ce can connect attack steps. Separate evidence from assessment, join warning sig\
nals and choose a proportionate response.",10:"See how untrusted instructions ca\
n reach an assistant’s tools. Practise limiting permissions and protecting the b\
oundary around sensitive actions.",11:"Explore an identity story that looks conv\
incing. Compare independent evidence and choose fair checks that protect people \
and their data.",12:"Practise pausing before sharing information with AI. Minimi\
se sensitive inputs, check outputs and choose a safer family-photo habit.",13:"W\
ork through a suspected personal-data breach. Identify who needs to know, record\
 awareness and prepare useful notification information.",14:"Explore NIS2 scope,\
 national reporting routes and incident decisions. Practise finding the right au\
thority and keeping reporting responsibilities clear.",15:"Turn supplier promise\
s into practical resilience. Explore contract responsibilities, continuity evide\
nce and distinct incident-reporting timestamps.",16:"Ask how connected products \
stay secure after purchase. Explore support, updates, manufacturer practices and\
 the calendar used in the lesson.",17:"Practise classifying an AI use case befor\
e assigning a deadline. Work through the lesson’s dated timeline and distinguish\
 different milestones.",18:"Practise recognising when a person should step in. E\
xplore useful AI learning, human decision boundaries and how to recheck a change\
d assistant.",19:"Investigate a fictional invoice-access problem. Distinguish si\
gning in from permission to view a record and choose a responsible reporting rou\
te.",20:"Work through a fictional bank assistant reading a poisoned document. Se\
parate information from instructions and limit what the assistant can do.",21:"C\
onnect warning signs around sensitive data. Explore a published case and practis\
e choosing an accountable escalation and a useful provider update.",22:"Prepare \
an incident handoff before it is needed. Match stakeholders to their roles and c\
hoose a rehearsal with clear scope and authorisation.",23:"Turn an advisory into\
 a practical coverage check. Connect it to your assets, suppliers, controls and \
the person responsible for action.",24:"Bring the season’s habits together in ev\
eryday decisions about family payments, work assistants and supplier alerts. Cho\
ose one habit to carry forward."};function Ia(e=new Date){const t=Le(e),a=t.phase===
"during"?D.find(n=>n.id===t.day):null;return{...t,lesson:a,host:a?Wt[(a.id-1)%Wt.
length]:xa,brief:a?Ra[a.id]||a.takeaway:""}}function Na(e=new Date){const t=Ia(e),
a=t.lesson,n=(i,d)=>{const u=o(i);u&&u.textContent!==d&&(u.textContent=d)};n("#a\
dventReminderKicker",a?`DAY ${a.id} · LEARN WITH NESTOR`:t.phase==="after"?"KEE\
P LEARNING WITH NESTOR":"A DAILY HELLO FROM NESTOR"),n("#adventTitleMain",a?a.title:
t.phase==="after"?"Keep your good habits.":"A little reminder.");const s=o("#adv\
entTitleAccent");s&&(s.hidden=!!a),n("#adventTitleAccent",t.phase==="after"?"A w\
iser year ahead.":"A wiser December."),n("#adventReminderBrief",a?t.brief:t.phase===
"after"?"NESTOR is here for a refresher. Revisit any day or finish missed lesson\
s at your own pace.":"Meet NESTOR in different forms. One guide, one useful habi\
t and ten minutes of festive learning each day."),n("#nestorRibbonKicker",a?`DAY\
 ${a.id} WITH NESTOR`:"ONE NESTOR. MANY FORMS."),n("#nestorRibbonDate",a?`${a.id}\
 December 2026`:"1–24 December 2026");const r=o("#adventHostImage");r&&r.getAttribute(
"src")!==t.host.src&&(window.WINTERWATCH_PORTRAIT?.select(t.host.src),r.setAttribute(
"src",t.host.src),r.setAttribute("alt",t.host.alt))}function me(e=new Date){Na(e);
const t=Pt(e),a=Math.max(0,24-l.completed.length),n=st(e),s=(u,p)=>{const h=o(u),
g=String(p);h&&h.textContent!==g&&(h.textContent=g)},r=t.phase==="before"?"Start\
s 1 December":t.phase==="after"?"Advent complete":`Day ${t.day} of 24`,i=t.phase===
"before"?"Advent days ahead":t.phase==="during"?"Days remaining after today":"Ad\
vent days remaining";s("#adventCurrentDay",r),s("#adventDaysRemaining",t.remaining),
s("#adventRemainingLabel",i),s("#adventQuestsRemaining",a),s("#adventTiming",t.phase===
"before"?`${t.untilStart} ${t.untilStart===1?"day":"days"} until Day 1 · 1–24 De\
cember 2026 · CET.`:t.phase==="after"?Le(e).phase==="during"?"The final Advent \
door is released. All 24 lessons are available.":"All 24 lessons are available. \
Revisit any day or finish missed lessons at your own pace.":`${t.day===24?"The f\
inal Advent day is here.":`Today is Day ${t.day}.`} Doors unlock at 09:00 CET; q\
uest progress is separate.`);const d=o("[data-download-advent-reminders]");d&&(d.
disabled=oe||n.length===0,d.setAttribute("aria-disabled",String(d.disabled)),d.setAttribute(
"aria-busy",String(oe)),d.textContent=oe?"Preparing reminders…":n.length?`Add ${n.
length} daily ${n.length===1?"reminder":"reminders"}`:"2026 reminders have ended"),
s("#adventStatusAnnouncement",`${r}. ${t.remaining} Advent ${t.remaining===1?"da\
y":"days"} remaining${t.phase==="during"?" after today":""}. ${a} ${a===1?"quest":
"quests"} left to complete.`)}function Ht(){const e=new Date;me(e),dt(),clearTimeout(
Lt),Lt=setTimeout(Ht,6e4-e.getTime()%6e4)}function K(){va(),ce();const e=G().filter(
t=>t.earned&&!xe.has(t.id));for(const t of e)xe.add(t.id);e.length&&(H.push(...e),
Ut())}function Ut(){clearTimeout(he),he=setTimeout(()=>{const e=H;H=[],oa(e)},3200)}
function ot(){return v.xp(l)}function $(e){o("#toast").textContent=e;const t=o("\
dialog[open] [data-dialog-status]");t&&(t.textContent=e),o("#toast").classList.add(
"show"),clearTimeout(Nt),Nt=setTimeout(()=>o("#toast").classList.remove("show"),
3200)}function Pe(e=new Date){const t=Le(e);return{...t,releasedThrough:t.phase===
"before"?0:t.day}}function re(e,t=new Date){return e>(window.WINTERWATCH_PUBLISHED_THROUGH??
24)?!1:Number.isInteger(e)&&e>=1&&e<=24&&Number.isFinite(t.getTime())&&t.getTime()>=
Date.UTC(2026,11,e,8)}function x(e,t=new Date){return re(e,t)}function Ft(e=new Date){
const t=Pe(e);return t.day>(window.WINTERWATCH_PUBLISHED_THROUGH??24)?"Refresh t\
he calendar for the latest published door. Earlier released lessons stay availab\
le.":t.phase==="before"?"Our first door opens on 1 December 2026 at 09:00 CET. S\
ee you then!":re(24,e)&&l.completed.length===24?"You did it! All 24 days are com\
plete. You can revisit any lesson whenever you like.":t.phase==="during"&&t.day<
24?`${t.day===1?"Day 1 is ready.":`Doors 1–${t.day} are available.`} You can p\
lay any released lesson, including days you missed. ${Mt(Ca(e),e)} Day ${t.day+1}\
 opens on ${t.day+1} December 2026.`:"All 24 doors are available. Play any misse\
d lesson or revisit a reviewed day at your own pace."}function Oe(e,t=new Date){
if(!Number.isInteger(e)||e<1||e>24||!Number.isFinite(t.getTime()))return"";const a=Math.
max(0,Math.ceil((Date.UTC(2026,11,e,8)-t.getTime())/1e3));if(!a&&e>(window.WINTERWATCH_PUBLISHED_THROUGH??
24))return"Refresh the calendar for the latest published door.";if(!a)return"Thi\
s door is ready to open.";const n=Math.floor(a/86400),s=r=>String(r).padStart(2,
"0");return`Come back in: ${n} ${n===1?"day":"days"} ${s(Math.floor(a%86400/3600))}\
:${s(Math.floor(a%3600/60))}:${s(a%60)}.`}function Bt(e,t=new Date){const a=Pe(t);
return re(e,t)?`Day ${e} is available. You can play this lesson now.`:`${a.phase===
"during"&&e===a.day+1?Mt(new Date(Date.UTC(2026,11,e,8)),t)+" ":""}Day ${e} open\
s on ${e} December 2026 at 09:00 CET. ${Oe(e,t)} All released lessons remain ava\
ilable.`}function rt(e,t=new Date){const a=x(e,t),n=a?`Day ${e} is now open. Clo\
se this note to explore it.`:Bt(e,t),s=o("#doorLockMessage");if(s.textContent=n,
a){s.innerHTML=`<p id="doorLockSchedule">${c(n)}</p>`;return}const r=Oe(e,t),i=n.
split(r);if(i.length!==2)return;const d=r.replace(/^Come back in: /,"").replace(
/\.$/,"");s.innerHTML=`<p id="doorLockSchedule">${c(i[0].trim())}</p><div class=\
"locked-countdown"><span>Come back in:</span> <strong role="timer" aria-live="of\
f">${c(d)}</strong></div><p>${c(i[1].trim())}</p>`}function ie(){if(clearTimeout(
Ne),Ne=null,document.hidden)return;(o("#doorLockDialog").open&&!x(Me)||Ie==="loc\
ked"&&y!==null)&&(Ne=setTimeout(La,1e3-new Date().getTime()%1e3))}function La(){
const e=new Date;if(o("#doorLockDialog").open&&rt(Me,e),Ie==="locked")if(x(y,e))
P();else{const t=o("#santaCountdown");t&&(t.textContent=Oe(y,e))}lt!==Z(e)&&dt(),
ie()}let it=null,Me=null;function ct(e){k();const t=o("#doorLockDialog");if(Me=e,
!t.open){const a=document.activeElement,n=Number(a?.dataset?.door);it=Number.isInteger(
n)&&n>=1&&n<=24?{selector:`[data-door="${n}"]`}:{element:a}}rt(e),o("#doorLockLi\
sten").dataset.listen=String(e),o("#doorLockListen").setAttribute("aria-label",`\
Listen to the Day ${e} opening message`),t.open||t.showModal(),o("#doorLockAckno\
wledge").focus({preventScroll:!0}),ie()}function Pa(){if(o("#lessonDialog").open){
const e=it?.element;e?.isConnected!==!1&&e?.closest?.("#lessonDialog")?e.focus({
preventScroll:!0}):o("#lessonDialog [data-close]")?.focus({preventScroll:!0})}else
o("#infoDialog").open?o("#infoDialog [data-close-info]")?.focus({preventScroll:!0}):
V(it)}let lt="";function dt(){if(o("#holidayDialog").open&&!zt()&&o("#holidayDia\
log").close(),o("#welcomeDialog").open&&!We()&&o("#welcomeDialog").close(),o("#d\
oorLockDialog").open&&rt(Me),o("#nestorDoorMessage").textContent=Ft(),lt===Z()){
He();return}const e=Number(document.activeElement?.dataset?.door);P(),o("#lesson\
Dialog").open&&!x(f)?(o("#lessonDialog").close(),ct(f)):Number.isInteger(e)&&e>=
1&&e<=24&&o(`[data-door="${e}"]`)?.focus({preventScroll:!0}),He()}function U(){return x(
f)?!0:(o("#lessonDialog").open&&o("#lessonDialog").close(),ct(f),!1)}function ce(){
const e=ot(),t=l.completed.length,a=St(),n=`${e.toLocaleString()} XP`,s=`${t} of\
 24 quests`;o("#navCount").textContent=n,o(".progress-button small").textContent=
`${s} · ${a}`,o("#progressRing").style.setProperty("--progress",`${e/24}%`),o("\
#progressButton").setAttribute("aria-label",`View progress: ${n}, ${s} complete`),
o("#calendarProgress")&&(o("#calendarProgressCount").textContent=`${s} complete`,
o("#calendarProgressXp").textContent=n,o("#calendarProgressBar").value=t,o("#cal\
endarProgressStorage").textContent=a),me()}const Oa=e=>{const t={tree:'<path d="\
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
t.star}</svg>`};function Ma(e,t=new Date){if(!D.find(r=>r.id===e))return{status:"\
empty"};if(!x(e,t))return{id:e,status:"locked",done:0};const n=l.completed.includes(
e),s=l.opened.includes(e);return{id:e,status:n?"reviewed":s?"in-progress":"not-s\
tarted",done:s?Math.min(3,(l.solved[e]||[]).length):0}}function Yt(){const e=document.
activeElement,t=!!e?.closest?.("#santaListContent"),a=e?.id==="santaDayPicker"?"\
#santaDayPicker":e?.hasAttribute?.("data-listen-santa")?"[data-listen-santa]":"[\
data-open]",n=new Date,s=D.filter(g=>x(g.id,n)),r=l.opened.filter(g=>x(g,n));D.some(
g=>g.id===y)||(y=r[r.length-1]||Pe(n).releasedThrough||1);const i=Ma(y,n),d=D.find(
g=>g.id===y);Ie=i.status;const u={locked:"UPCOMING DOOR","not-started":"NOT OPEN\
ED YET","in-progress":"LESSON IN PROGRESS",reviewed:"REVIEWED"}[i.status];let p="";
if(i.status==="locked")p=`<h3>A new habit awaits.</h3><p>Day ${y} opens on ${y} \
December 2026 at 09:00 CET.</p><p id="santaCountdown" class="santa-countdown" ro\
le="timer" aria-live="off">${c(Oe(y,n))}</p><p>Play any released door while you \
wait.</p><button type="button" class="button button-green" data-open="${y}">Open\
ing details for Day ${y}</button>`;else if(i.status==="reviewed"){const g=S[y].habit,
M=g.filter(b=>/^Do:/i.test(b)).map(b=>b.replace(/^Do:\s*/i,"")),A=g.filter(b=>/^Do not:/i.
test(b)).map(b=>b.replace(/^Do not:\s*/i,""));p=`<h3>${c(d.short)}</h3><section \
class="santa-habits"><h4><span aria-hidden="true">✓</span> Nice habits</h4><ul>${M.
map(b=>`<li>${c(b)}</li>`).join("")}</ul><h4><span aria-hidden="true">×</span> N\
aughty traps</h4><ul>${A.map(b=>`<li>${c(b)}</li>`).join("")}</ul></section><p c\
lass="santa-signoff">Even Santa verifies twice.</p><button type="button" class="\
button button-green" data-open="${y}">Revisit Day ${y}</button>`}else{const g=i.
status==="in-progress";p=`<h3>${c(d.short)}</h3>${g?`<p class="santa-progress">${i.
done} of 3 decisions complete</p><progress max="3" value="${i.done}" aria-label=\
"Day ${y} decisions complete">${i.done} of 3</progress><p>${c(E==="saved"?"Your \
progress is saved on this device.":Ct())}</p>`:"<p>This door is still ready for \
you. Open it whenever you’re ready.</p>"}<div class="santa-waiting"><h4>Your h\
abit recap is waiting.</h4><p>Finish the lesson to reveal its Nice habits and Na\
ughty traps.</p></div><button type="button" class="button button-green" data-ope\
n="${y}">${g?"Continue":"Open"} Day ${y}</button>`}o("#santaListContent").innerHTML=
`<label class="santa-picker" for="santaDayPicker">Choose a door<select id="santa\
DayPicker" data-santa-select>${D.map(g=>`<option value="${g.id}" ${g.id===y?"sel\
ected":""}>Day ${g.id} · ${x(g.id,n)?l.completed.includes(g.id)?"reviewed":l.opened.
includes(g.id)?"in progress":"ready":"upcoming"}</option>`).join("")}</select></\
label><p class="santa-day"><span aria-hidden="true">${String(y).padStart(2,"0")}\
</span> Day ${y} · ${c(u)}</p>${p}<button type="button" class="santa-listen" da\
ta-listen-santa data-listen="${y}" aria-label="Listen to Day ${y}" aria-pressed=\
"false">${ke("Listen")}</button>`;for(const g of W("[data-chalet-day]"))g.classList.
toggle("is-santa-selected",Number(g.dataset.chaletDay)===y);const h=o("#santaDay\
Picker");h&&(h.value=String(y)),o("#santaStatusAnnouncement").textContent=`Santa\
’s list: Day ${y}, ${u.toLowerCase()}.`,t&&(o(a,o("#santaListContent"))||o("#s\
antaDayPicker"))?.focus({preventScroll:!0}),ie()}function Wa(e){const t=e.contexts??
S[e.id]?.contexts;return l.context==="all"||t?.includes(l.context)}function Ha(e){
return Object.fromEntries(["all",...Object.keys(nt)].map(t=>[t,e.filter(a=>t==="\
all"||a.category===t).length]))}function P(){const e=o("#feedbackInvite");e&&(e.
hidden=!re(24)),k();const t=D.filter(Wa);for(const[s,r]of Object.entries(Ha(t))){
const i=o(`[data-category="${s}"] [data-category-count]`);i&&(i.textContent=s===
"all"?String(r):`(${r})`)}const a=Pe();y===null&&(y=l.opened.filter(s=>x(s)).slice(
-1)[0]||a.releasedThrough||1);const n=t.filter(s=>at==="all"||s.category===at);o(
"#doorsGrid").innerHTML=n.map(s=>{const r=x(s.id),i=!r,d=r&&l.opened.includes(s.
id),u=r&&l.completed.includes(s.id),p=a.phase==="during"&&a.day===s.id,h=l.audience===
"everyone"?S[s.id]?.role||"Upcoming door":`${l.audience} perspective`,g=u?"compl\
eted":i?"upcoming":p?"today":d?"opened":"available",M=u?l.readings.includes(s.id)?
"Reviewed · source bonus earned":"Reviewed · lesson complete":"Opened · lesson\
 to finish",A=`Opens ${s.id} Dec · 09:00 CET`,b=u?"Reviewed":d?"In progress":i?
"Upcoming":p?"Today’s door":"Ready to open",Rn=i?Bt(s.id):d||u?`${M}. ${h}.`:"\
Open this lesson.",In=String(s.id).padStart(2,"0"),ga=`tone-${(s.id-1)%8}`;return`\
<div class="door-card ${ga}${s.id===y?" is-santa-selected":""}${i?" is-upcoming":
""}" data-chalet-day="${s.id}">
        <button class="advent-door ${ga}${d||u?" is-unwrapped":""}${p&&!u?" is-t\
oday":""}${i?" is-upcoming":""}" data-door="${s.id}" data-door-status="${g}" typ\
e="button"
          aria-label="Day ${s.id}: ${c(s.short)}. ${c(Rn)}" title="${c(i?A:s.title)}\
"${i?' aria-disabled="true"':""}>
          <span class="chalet-door-number">${In}</span>
          <span class="chalet-door-title">${c(s.short)}</span>
          <span class="chalet-door-state">${u?'<span aria-hidden="true">✓</span>\
 ':""}${b}</span>
        </button>
        <button type="button" class="door-listen" data-listen="${s.id}" aria-lab\
el="Listen to Day ${s.id}" aria-pressed="false">${ke("Listen")}</button>
      </div>`}).join(""),Yt(),o("#emptyState").hidden=n.length>0,o("#announcer").
textContent=`${n.length} lessons shown`,o("#modeLabel").textContent=a.phase==="b\
efore"?"A daily December tradition.":a.phase==="during"?`Day ${a.day} of 24 · da\
ily unlock at 09:00 CET.`:"All 24 lessons are available.",o("#modeDetail").textContent=
"Released lessons stay available. A new door opens at 09:00 CET.",o("#nestorDoor\
Message").textContent=Ft(),o("#contextFilter").value=l.context,lt=Z(),W("[data-a\
udience]").forEach(s=>{const r=s.dataset.audience===l.audience;s.classList.toggle(
"active",r),s.setAttribute("aria-pressed",r)})}function J(e){if(k(),!D.find(s=>s.
id===e))return;if(y=e,Yt(),!x(e)){ct(e),!o("#lessonDialog").open&&/^#day=/.test(
location.hash)&&history.replaceState(null,"","#calendar");return}o("#lessonDialo\
g").open||(Qe=xt()),o("#welcomeDialog").open&&o("#welcomeDialog").close(),o("#ho\
lidayDialog").open&&ut==="christmas"&&o("#holidayDialog").close(),ge(!1);const a=l.
opened.includes(e);a||(l.opened.push(e),K(),$("+10 XP · A little wiser already.")),
o("#infoDialog").open&&o("#infoDialog").close(),f=e,R="play",w=v.firstUnsolved(l,
e),X=null,z=l.audience==="everyone"?"technical":l.audience,I(),o("#lessonDialog").
open||o("#lessonDialog").showModal(),history.replaceState(null,"",`#day=${e}`),P(),
e===24&&!Gt?ht():e===1&&!a&&!pt&&We()&&_t()}let Gt=!1,jt=!1,ye=null,ut="lesson",
pt=!1,qt=null,Vt=!1;function We(e=new Date){const t=Le(e);return t.phase==="duri\
ng"&&t.day===1&&re(1,e)}function zt(e=ut,t=new Date){return e==="christmas"?se(t)===
"2026-12-25"&&re(24,t):e==="lesson"&&f===24&&o("#lessonDialog").open&&x(24,t)}function ht(e="\
lesson"){if(!zt(e))return;k();const t=o("#holidayDialog");t.open||(ye=document.activeElement),
ut=e,Gt=!0,se()==="2026-12-25"&&(jt=!0),o("#holidayKicker").textContent=e==="chr\
istmas"?"25 DECEMBER · A FESTIVE HELLO FROM NESTOR":"DAY 24 · A FESTIVE HELLO F\
ROM NESTOR",o("#holidayAcknowledge").textContent=e==="christmas"?"Continue the c\
alendar":"Back to Day 24",t.open||t.showModal(),t.scrollTop=0,o("#holidayClose").
focus({preventScroll:!0})}function Ua(){o("#lessonDialog").open?ye?.isConnected!==
!1&&ye?.closest?.("#lessonDialog")?ye.focus({preventScroll:!0}):o("#lessonDialog\
 [data-holiday-greeting]")?.focus({preventScroll:!0}):V({element:ye})}function _t(){
if(!We())return;k();const e=o("#welcomeDialog");e.open||(qt=document.activeElement),
pt=!0,e.open||e.showModal(),e.scrollTop=0,o("#welcomeClose").focus({preventScroll:!0})}
function Fa(){o("#lessonDialog").open?o("#lessonDialog [data-close]")?.focus({preventScroll:!0}):
V({element:qt})}function He(){if(!(!Vt||T?.open||["#lessonDialog","#infoDialog",
"#doorLockDialog","#holidayDialog","#welcomeDialog","#accessibilityDialog"].some(
e=>o(e).open))){if(se()==="2026-12-25"&&!jt){ht("christmas");return}We()&&!pt&&!l.
opened.includes(1)&&!l.completed.includes(1)&&_t()}}function Q(){queueMicrotask(
He)}function Ba(e){return typeof e=="string"&&/^assets\/lessons\/[a-z0-9-]+\.webp$/.
test(e)?e:""}function B(e){const t=ba[e.id],a=t&&fa[t.artwork];return a&&Ba(a.src)?
{...t,...a}:null}function Ya(e){const t=B(e);return t?`<figure class="lesson-vis\
ual"><div class="lesson-visual-image"><img src="${c(t.src)}" alt="${c(t.alt)}" w\
idth="1536" height="1024" decoding="async"><span class="artwork-label">ILLUSTRAT\
IVE ARTWORK</span></div><figcaption><div class="lab-kicker">SEE THE LESSON</div>\
<p class="visual-caption">${c(t.caption)}</p><dl>${[["The risk",t.risk],["The si\
gnal",t.signal],["Your action",t.action]].map(([a,n])=>`<div><dt>${a}</dt><dd>${c(
n)}</dd></div>`).join("")}</dl><small>AI-generated concept scene, not an inciden\
t photograph.</small></figcaption></figure>`:""}function Ga(e){const t=B(e);return t?
`<div class="illustrated-card-hint"><img src="${c(t.src)}" alt="${c(t.alt)}" wid\
th="93" height="62" loading="lazy"><span>Your lesson illustration is included in\
 both card formats.<small>Square: 1080 × 1080 · Status: 1080 × 1920 · labelled A\
I-generated.</small></span></div>`:""}const ja=Math.floor(Math.random()*4294967296)||
1;function Ue(e,t){const a=Array.from({length:e},(n,s)=>s);t=(t^ja)>>>0||1,t=Math.
imul(t^t>>>16,73244475)>>>0,t=Math.imul(t^t>>>16,73244475)>>>0,t=(t^t>>>16)>>>0||
1;for(let n=e-1;n>0;n--){t^=t<<13,t^=t>>>17,t^=t<<5;const s=Math.floor((t>>>0)/4294967296*
(n+1));[a[n],a[s]]=[a[s],a[n]]}return a}function Xt(e,t){return Ue(e.options.length,
t)}function qa(e,t){const a=Ue(e,t);return e>1&&a.every((n,s)=>n===s)&&([a[0],a[1]]=
[a[1],a[0]]),a}function Y(e,t,a=!1){const n=`${e}-${t}`,s=S[e].steps[t];if(!_[n]){
const r=!a&&l.solved[e]?.includes(t);_[n]={selected:[],order:s.kind==="order"?qa(
s.items.length,e*97+t*19):[],habits:s.kind==="habits"?s.cards.map(i=>null):[],hint:!1,
response:null,result:r?{correct:!0,earned:0,revisit:!0}:null}}return _[n]}function Va(e){
return`<div class="framework-notes"><span>CONNECT THE LESSON</span>${S[e.id].frameworks.
map(t=>`<div><b>${m(t.source,t.code)}</b><p>${c(t.why)}</p></div>`).join("")}</d\
iv>`}function za(e,t){if(!t.result)return"";{const a=t.result,n=a.correct?'<butt\
on class="button button-green" data-next-stage>Continue →</button>':'<button c\
lass="button button-green" data-retry-step>Try again →</button>';return`<div c\
lass="decision-feedback" role="status" tabindex="-1"><p>${c(a.feedback||(a.correct?
"Decision completed.":"Try again."))}</p>${n}</div>`}}function _a(e){const t=S[e.
id],a=B(e),n=l.completed.includes(e.id),s=l.readings.includes(e.id),r=`<div clas\
s="game-stage-track" aria-label="Daily decision progress">${t.steps.map((A,b)=>`\
<button data-stage="${b}" ${b>v.firstUnsolved(l,e.id)?"disabled":""} class="${l.
solved[e.id]?.includes(b)?"solved":""} ${w===b?"current":""}"><span>${l.solved[e.
id]?.includes(b)?"✦":String(b+1).padStart(2,"0")}</span><small>${c(["Understan\
d","Decide","Protect"][b])}</small></button>`).join("")}<div><b>${ve(e.id)}</b><\
small>/100 XP</small></div></div>`,i=`<div class="game-cover">${a?`<img src="${c(
a.src)}" alt="${c(a.alt)}" width="400" height="267" decoding="async">`:""}<div><\
span class="game-role">${c(t.role)}</span><p>${c(t.setup)}</p><small>Illustrativ\
e choices with feedback · source facts in the case file</small></div></div>`;if(w>=
3&&n)return`${r}<section class="day-reward" data-day-reward tabindex="-1"><div c\
lass="reward-wreath" aria-hidden="true"><span>✦</span><i></i><i></i><i></i></div\
><div class="lab-kicker">DAY ${e.id} PROTECTED · ${s?"100":"80"} XP</div><h3>Yo\
u made the decisions.<br>Now make the habit stick.</h3><p>${c(e.takeaway)}</p><d\
iv class="reward-habits">${t.habit.map(A=>`<p>${c(A)}</p>`).join("")}</div><div \
class="reward-buttons"><button class="button button-green" data-tab="sources">${s?
"Revisit your source bonus":"Unwrap the reading bonus · +20 XP"} →</button><but\
ton class="button button-soft" data-replay-day>Replay decisions</button></div><b\
utton class="subtle-button" data-celebrate="day">Replay the celebration ✧</butto\
n></section>${Va(e)}`;const d=Math.min(w,2),u=t.steps[d],p=Y(e.id,d),h=!!p.result;
let g="";const M={select:"Check my decision",order:"Check the sequence",habits:"\
Check my habits"}[u.kind];return u.kind==="choice"&&(g=`<div class="decision-opt\
ions">${Xt(u,e.id*13+d*7).map((A,b)=>`<button data-game-choice="${A}" ${h?"disab\
led":""} class="${h&&p.response===A?"chosen":""}"><span>${String.fromCharCode(65+
b)}</span><span class="decision-option-text">${c(u.options[A].text)}</span><i ar\
ia-hidden="true">↗</i></button>`).join("")}</div>`),u.kind==="select"&&(g=`<p \
class="interaction-hint">Choose every useful option, then check your decision.</\
p><div class="evidence-options">${Ue(u.options.length,e.id*13+d*7).map(A=>`<butt\
on role="checkbox" aria-checked="${p.selected.includes(A)}" data-evidence-option\
="${A}" ${h?"disabled":""}><span>${p.selected.includes(A)?"✓":"+"}</span>${c(u.
options[A].text)}</button>`).join("")}</div>`),u.kind==="order"&&(g=`<p class="i\
nteraction-hint">Move the cards into sequence. The arrow controls also work with\
 a keyboard.</p><ol class="sequence-cards">${p.order.map((A,b)=>`<li><span class\
="sequence-position">${b+1}</span><p>${c(u.items[A].text)}</p><div><button data-\
order-from="${b}" data-order-direction="-1" ${h||b===0?"disabled":""} aria-label\
="Move item ${b+1} up">↑</button><button data-order-from="${b}" data-order-dir\
ection="1" ${h||b===p.order.length-1?"disabled":""} aria-label="Move item ${b+1}\
 down">↓</button></div></li>`).join("")}</ol>`),u.kind==="habits"&&(g=`<p clas\
s="interaction-hint">Mark each move as a habit to do or a habit to avoid.</p><di\
v class="habit-round">${Ue(u.cards.length,e.id*71+d*29).map(A=>{const b=u.cards[A];
return`<div><p>${c(b.text)}</p><div role="group" aria-label="${c(b.text)}"><butt\
on data-habit-index="${A}" data-habit-value="do" aria-pressed="${p.habits[A]===!0}\
" ${h?"disabled":""}>Do ✓</button><button data-habit-index="${A}" data-habit-v\
alue="avoid" aria-pressed="${p.habits[A]===!1}" ${h?"disabled":""}>Do not ×</but\
ton></div></div>`}).join("")}</div>`),`${r}${i}<section class="decision-round"><\
div class="decision-kicker"><span>DECISION ${d+1} OF 3</span><b>${l.solved[e.id]?.
includes(d)?"20 XP earned":"20 XP to discover"}</b></div><h3 tabindex="-1" data-\
decision-title>${c(u.title)}</h3><p>${c(u.body)}</p>${g}${h?"":`<div class="deci\
sion-actions">${M?`<button type="button" class="button button-green check-decisi\
on" data-check-step>${c(M)} →</button>`:""}<button type="button" class="clue-b\
utton" data-game-hint aria-expanded="${!!p.hint}" aria-controls="gameClue">${p.hint?
"Hide the clue":"A little clue?"} ✧</button></div><div class="game-clue" id="gam\
eClue" ${p.hint?"":"hidden"}>${c(u.hint)}</div>`}${za(u,p)}${window.WINTERWATCH_GRADER?
"":'<p role="status">Answer checking is unavailable in this view. You can explor\
e the questions, briefing and playbook.</p>'}</section><p class="game-reassuranc\
e">Try, learn and try again. A wrong answer does not remove earned points.</p>`}
async function Zt(e,t,a){if(!window.WINTERWATCH_GRADER)return $("Answer checking\
 is currently unavailable. You can still explore the briefing and playbook."),null;
try{const n=await window.WINTERWATCH_GRADER(e,t,a);if(typeof n?.correct!="boolea\
n"||typeof n.feedback!="string")throw Error();return n}catch{return $("Answer ch\
ecking is unavailable. Please try again later."),null}}async function Kt(e){const t=D.
find(r=>r.id===f);if(!t||w>2||!U())return;const a=S[t.id].steps[w],n=Y(t.id,w);if(n.
result)return;const s=a.kind==="choice"?e:a.kind==="select"?n.selected:a.kind===
"order"?n.order:n.habits;if(!(a.kind==="choice"&&(!Number.isInteger(s)||s<0||s>=
a.options.length))){if(a.kind==="habits"&&s.some(r=>typeof r!="boolean")){$("Cla\
ssify each habit before checking.");return}if(a.kind==="select"&&!s.length){$("C\
hoose the evidence you would use.");return}n.response=Array.isArray(s)?[...s]:s;
{if(n.pending)return;n.pending=!0;const r=w,i=L,d=await Zt(t.id,r,n.response);if(n.
pending=!1,!d||f!==t.id||w!==r||L!==i||!U()||_[t.id+"-"+r]!==n)return;n.result={
...v.recordStep(l,t.id,r,d.correct),feedback:d.feedback}}n.result.completed&&v.recordLearningDay(
l,Z()),K(),I(),P(),o(".decision-feedback")?.focus({preventScroll:!0}),n.result.completed?
gt("day"):n.result.earned&&$(`+${n.result.earned} XP · Decision unlocked.`)}}function Xa(){
U()&&(w=Math.min(3,w+1),I(),o("#lessonDialog").scrollTop=0,w===3?o("[data-day-re\
ward]")?.focus({preventScroll:!0}):o("[data-decision-title]")?.focus({preventScroll:!0}))}
function Za(e){const t=S[e.id].reading,a=N[t.source],n=l.readings.includes(e.id);
return`<section class="reading-quest ${n?"reading-won":""}"><div class="reading-\
quest-top"><span class="reading-book" aria-hidden="true">▱</span><div><div class\
="lab-kicker">THE EVIDENCE BONUS · 20 XP</div><h3>${n?"One source. A little mor\
e wisdom.":"Go one layer deeper."}</h3></div><b>${n?"✓ UNLOCKED":"+20 XP"}</b>\
</div><p>${c(t.locator)} · ${m(t.source,"Open the primary source")}</p>${a.excerpt?
`<blockquote>“${c(a.excerpt)}”<cite>${c(a.excerptAt||a.org)}</cite></blockqu\
ote>`:""}<p class="reading-question">${c(t.question)}</p><div class="reading-opt\
ions">${Xt(t,e.id*43).map(s=>`<button data-reading-answer="${s}" ${n?"disabled":
""} class="">${c(t.options[s].text)}</button>`).join("")}</div><div class="readi\
ng-feedback" role="status" tabindex="-1">${n?"✦ Evidence bonus earned. "+c(X||
"Reading completed."):X?c(X):"Read, connect the evidence and choose the best ans\
wer. Points reward the answer, not a claim that an external page was read."}</di\
v>${n?'<button class="subtle-button" data-celebrate="reading">Replay the reading\
 celebration ✧</button>':""}</section>`}async function Ka(e){const t=D.find(s=>s.
id===f);if(!t||!U())return;const a=S[t.id].reading;let n;{const s=L,r=await Zt(t.
id,3,e);if(!r||f!==t.id||s!==L||!U())return;n=v.recordReading(l,t.id,r.correct),
X=r.feedback}n.earned&&(K(),P()),I(),o(".reading-feedback")?.focus({preventScroll:!0}),
n.earned&&gt("reading")}function gt(e,t=!1){if(!["day","reading"].includes(e)||(H.
length&&Ut(),$(t?"Celebration replayed · your earned points stay the same.":e===
"day"?`Day ${f} complete · ${ve(f)} XP earned.`:"Evidence bonus unlocked · +20 \
XP."),de()))return;const a=document.createElement("div");a.className=`celebratio\
n-layer ${e==="reading"?"reading-celebration":"day-celebration"}`,a.setAttribute(
"aria-hidden","true"),a.innerHTML=`<div class="celebration-emblem">${e==="readin\
g"?"▱":"✦"}<span>${e==="reading"?"A LITTLE MORE WISDOM":"DAY "+f+" PROTECTED"}\
</span></div>${Array.from({length:e==="reading"?9:22},(n,s)=>`<i style="--x:${5+
s*37%90}%;--size:${14+s%4*7}px;--delay:${s%6*45}ms">${s%3===0?"✧":s%3===1?"❄":
"✦"}</i>`).join("")}`,W(".celebration-layer").forEach(n=>n.remove()),(o("#less\
onDialog").open?o("#lessonDialog"):document.body).append(a),setTimeout(()=>a.remove(),
e==="reading"?2e3:2600)}function Ja(e){const t=S[e.id].legal||[];return t.length?
`<div class="legal-brief"><div class="lab-kicker">FROM THE RULE TO THE DECISION<\
/div>${t.map(a=>`<article><b>${m(a.source,a.article)}</b><blockquote>“${c(a.excerpt)}\
”</blockquote><p>${c(a.meaning)}</p></article>`).join("")}<small>Short excerpt\
s need the full article, legal role, national context and current application da\
te.</small></div>`:""}function Qa(){return'<section class="jurisdiction-atlas" a\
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
ion’s coverage, not legal status.</p></section>'}function ft(e=!1){return`<div\
 class="country-prompt"><h3>Choose your country to find official contacts.</h3><\
p>Select a country on the map or in the list. Then match the incident to the rou\
te below and confirm the responsible authority, entity and sector. Your choice s\
tays in this page; it does not detect your location.</p></div><label class="coun\
try-select">Country for this exercise <select data-country-select><option value=\
"" disabled ${l.country?"":"selected"}>Select your country…</option>${Te.map(t=>`\
<option value="${t.id}" ${t.id===l.country?"selected":""}>${c(t.name)}</option>`).
join("")}</select></label><details class="country-atlas-inline" ${e?"open":""}><\
summary>About the eight detailed country profiles</summary>${Qa()}</details>`}function bt(){
const e=Te.find(a=>a.id===l.country),t=ue.find(a=>a.id===l.country);return e?`<s\
ection class="country-card"><p class="country-selection-status" role="status">Sh\
owing contact routes for <b>${c(e.name)}</b>.</p><h3>Match the issue to the resp\
onsible party.</h3>${t?"":`<p>This edition has no detailed NIS2 profile for ${c(
e.name)}. Use the official directories below to find its current authorities; no\
 national commencement or deadline is assumed.</p>`}<div class="stakeholder-card\
s"><article><b>Cyber incident · national CSIRT / competent authority</b><p>${t?
`${c(t.authority)}. <a href="${c(Ee(t.report))}" target="_blank" rel="noopener n\
oreferrer">${c(t.reportLabel)} ↗</a>`:`${m("csirts","Open the national CSIRT d\
irectory")} and find ${c(e.name)}`}. Confirm the designated reporting channel, s\
ignificance threshold and entity scope.</p></article><article><b>Personal-data b\
reach · competent DPA</b><p>${t?`<a href="${c(Ee(t.privacy))}" target="_blank" \
rel="noopener noreferrer">${c(t.privacyLabel)} ↗</a>`:`${m("dpas","Open the ED\
PB authority directory")} and find ${c(e.name)}`}. Confirm competence for the co\
ntroller and any cross-border processing; a processor informs its controller.</p\
></article><article><b>Financial services · sector authority</b><p>Covered finan\
cial entities use their competent authority’s DORA process${t?.financial?` · <\
a href="${c(Ee(t.financial))}" target="_blank" rel="noopener noreferrer">${c(t.financialLabel)}\
 ↗</a>`:""}. Confirm the entity’s supervisor and current reporting procedure.<\
/p></article><article><b>Connected product · manufacturer reporting</b><p>Applic\
able manufacturers follow the ${m("cra","CRA Single Reporting Platform guidance")}\
. Assess the product role and reporting trigger separately.</p></article><articl\
e><b>AI issue · designated national authority</b><p>${m("aiNational","Open AI A\
ct national resources")} and select ${c(e.name)}. Check the AI use, operator rol\
e and current competent authority.</p></article><article><b>Suspected crime · na\
tional police</b><p>${m("police","Find national cybercrime reporting routes")} f\
or ${c(e.name)}. Europol’s directory points to national routes; it is not a publ\
ic incident-reporting desk.</p></article></div><p class="source-note">Country se\
lection does not decide entity scope, DPA competence or every applicable reporti\
ng duty. More than one route may apply. Confirm recipients from official sources\
 before sharing sensitive information.</p></section>`:'<section class="country-c\
ard"><h3>Choose a country to view contact routes.</h3><p>No jurisdiction is assu\
med. For a cross-border organisation, involve privacy / legal to establish the c\
ompetent authorities.</p></section>'}function Jt(){const e=ue.find(t=>t.id===l.country);
return e?`${bt()}<section class="country-card"><div class="country-card-heading"\
><span>${c(e.status)}</span><h3>${c(e.name)} · NIS2 profile</h3>${e.effective?`\
<p>National NIS2 commencement: <b>${vt(e.effective)}</b></p>`:"<p>Check for a cu\
rrent enacted NIS2 commencement date in the official sources.</p>"}</div><p>${c(
e.note)}</p>${e.milestones.length?`<div class="national-milestones">${e.milestones.
map(t=>`<div><time>${vt(t.date)}</time><b>${c(t.name)}</b><p>${c(t.detail)} ${m(
t.source,"Source")}</p></div>`).join("")}</div>`:""}<p class="source-note">${m(e.
source,"Read the national source")}. Verify current scope, enactment and later c\
hanges before relying on these dates.</p></section>`:bt()}function en(e){const t=B(
e);return`<div class="incident-process"><div class="lab-kicker">NIST SP 800-61 R\
EV. 3 · CSF 2.0</div><h3>Follow the incident. Keep learning.</h3><p>Detect, Resp\
ond and Recover describe incident handling. Govern, Identify and Protect support\
 preparation; improvement feeds every part. These are connected functions, not s\
ix mandatory steps in a line.</p><div class="process-cards"><article><b>01 · DET\
ECT</b><p>${c(t?.signal||"Connect relevant identity, service and data signals.")}\
</p></article><article><b>02 · RESPOND</b><p>Scope the impact, preserve evidence\
, contain affected authority and coordinate the right stakeholders.</p></article\
><article><b>03 · RECOVER</b><p>Restore a trusted, tested workflow; monitor it a\
nd communicate the recovery state.</p></article></div><p class="improve-note"><b\
>↻ Improve:</b> review the missed signal, the handoff and the control. Assign an\
d verify a corrective action. ${m("nistIR","Read the framework")}</p></div>`}function tn(e){
return`<details class="stakeholder-guide" open><summary>Who needs to be involved\
?</summary><div>${ft()}${bt()}<div class="stakeholder-cards"><article><b>Your te\
am</b><p>Incident lead, security, operations, business owner and privacy / legal\
. Record times, impact, decisions and unknowns.</p></article><article><b>Custome\
rs and suppliers</b><p>Use agreed security contacts, escalation and evidence arr\
angements. A processor informs its controller without undue delay where Article \
33(2) applies. ${m("gdpr","GDPR roles")}</p></article></div><p class="source-not\
e">Facts and assistance can be shared before the root cause is final. Use secure\
 channels and minimise unnecessary personal data or secrets.</p></div></details>`}
function an(e){return R==="play"||R==="mission"?_a(e):R==="briefing"?`<button ty\
pe="button" class="briefing-listen" data-listen-panel aria-pressed="false">${ke(
"Listen to this briefing")}</button>${Ya(e)}<div class="briefing-layout"><div><h\
3>What happened?</h3><p>${c(e.summary)}</p><h4>What went wrong or could go wrong\
?</h4><p>${c(e.failure)}</p><p class="source-note">Evidence: ${e.sources.slice(0,
2).map(t=>m(t,N[t].org)).join(" · ")}. Operational actions below are training r\
ecommendations.</p></div><aside class="takeaway"><div class="eyebrow">YOUR TAKEA\
WAY</div><h3>${c(e.takeaway)}</h3><p>Small actions, shared across teams. Earn up\
 to <b>100 XP</b> with this lesson.</p><button class="mission-link" data-tab="pl\
ay">Play the decisions →</button></aside></div><div class="lens-switch" role="gr\
oup" aria-label="Choose lesson perspective">${["technical","business","operation\
s"].map(t=>`<button data-lens="${t}" class="${t===z?"active":""}" aria-pressed="${t===
z}">${t[0].toUpperCase()+t.slice(1)}</button>`).join("")}</div><div class="lens-\
card"><b>FOR ${c(z.toUpperCase())} TEAMS</b><p>${c(e.lenses[z])}</p></div>`:R===
"timeline"?`<h3>The moments that matter.</h3><ol class="timeline">${e.timeline.map(
([t,a])=>`<li><time>${c(t)}</time><p>${c(a)}</p></li>`).join("")}</ol><div class\
="fact-callout">${/fictional/i.test(e.kind)?"This is an invented training scenar\
io.":e.kind.includes("workshop")||e.kind.includes("practice")||e.kind.includes("\
Everyday")?"Workflow moments and verified source dates are distinguished above.":
"Dates describe the cited case or legal milestone, not a live incident feed."}</\
div>`:R==="lab"?`<div class="lab-kicker">CONFIGURE · OBSERVE · VALIDATE</div><h3\
>Make the control testable.</h3><p>Tool-agnostic recipe for your SIEM, identity,\
 endpoint, network or governance workflow. Field names below are illustrative; m\
ap them to your own telemetry and permissions.</p><ol class="config-list">${e.steps.
map(t=>`<li>${c(t)}</li>`).join("")}</ol><div class="code-header"><span>ILLUSTRA\
TIVE LOGIC · NOT A DROP-IN RULE</span><button class="copy-button" data-copy-rule\
>Copy</button></div><pre class="code-block">${c(e.logic)}</pre>${e.hunt?`<h4>${c(
e.hunt.title)}</h4><p>${c(e.hunt.setup)}</p><div class="code-header"><span>READ-\
ONLY KQL · TUNE BEFORE ALERTING</span><button class="copy-button" data-copy-hunt\
>Copy</button></div><pre class="code-block">${c(e.hunt.code)}</pre>`:""}<div cla\
ss="lab-meta"><div><h4>Safe validation</h4><p>${c(e.test)}</p></div><div><h4>Tun\
ing & visibility limits</h4><p>${c(e.noise)}</p></div></div><div class="fact-cal\
lout lab-callout">Use written authorisation, agreed scope and synthetic data. Va\
lidate telemetry and thresholds before enabling blocking. Product-specific deplo\
yment steps must follow current vendor documentation.</div>`:R==="playbook"?`${en(
e)}${tn(e)}<h3>A calm plan for a difficult moment.</h3><p>Adapt the sequence to \
your incident severity and safety needs. Record times, decisions, evidence and u\
nknowns.</p><ol class="playbook-list">${e.response.map(t=>{const[a,...n]=t.split(
" · ");return`<li><b>${c(a)}</b><p>${c(n.join(" · "))}</p></li>`}).join("")}</\
ol><div class="response-footer"><p>Consider customer / supplier contracts, data \
protection, sector rules and criminal reporting separately.</p><div class="playb\
ook-downloads"><button class="button button-green" data-download-playbook>Downlo\
ad Christmas playbook (PDF) ↓</button><button class="subtle-button" data-downloa\
d-playbook-text>Plain-text version ↓</button><small>A4 PDF · public lesson conte\
nt · no learner progress</small></div></div><button class="subtle-button" data-r\
eporting>Authority routes & reporting clocks →</button>`:`${Za(e)}${Ja(e)}<h3>\
Read more. Make the connection.</h3><p>Primary sources and official guidance. Di\
stinguish reported evidence, provider assessments, legal duties and our training\
 recommendations.</p><ul class="source-list">${e.sources.map(t=>{const a=N[t];return`\
<li>${m(t)}<small>${c(a.org)} · ${c(a.kind)}</small>${a.excerpt?`<blockquote>“${c(
a.excerpt)}”<cite>${c(a.excerptAt||a.org)}</cite></blockquote>`:""}<p><b>Read \
& reflect:</b> ${c(a.activity)}</p></li>`}).join("")}</ul><p class="source-note"\
>ISO excerpts come only from public overview pages; the licensed standards are n\
eeded for exact requirements. Legal scope, national procedures and later changes\
 need checking for an actual organisation.</p><div class="share-box"><div class=\
"lab-kicker">GOOD IDEAS ARE BETTER SHARED</div><h3>Send a little wisdom.</h3>${Ga(
e)}<label class="share-label" for="shareDraft">Public lesson post</label><textar\
ea id="shareDraft" rows="7" readonly autocomplete="off" spellcheck="false">${c(Be(
e))}</textarea><div class="share-actions"><button class="button button-green" da\
ta-linkedin>in &nbsp; LinkedIn ↗</button><button data-copy-post>Copy post</butto\
n><button data-card="square">Square card ↓</button><button data-card="status">St\
atus card ↓</button><button data-native-share>Share…</button></div><p class="sou\
rce-note">Sharing uses public lesson content only. The post is copied first, the\
n LinkedIn opens this public lesson. If a popup is blocked, use the link below. \
Edit it in your social app. Source and social platforms handle visits under thei\
r own privacy terms. Nothing posts automatically.</p><p class="source-note"><a h\
ref="${c(Qt(e))}" target="_blank" rel="noopener noreferrer">Open LinkedIn after \
copying the post ↗</a></p></div>`}function ve(e){return v.dayXp(l,e)}function I(){
k();const e=D.find(a=>a.id===f);if(!e||!U())return;const t=l.completed.includes(
e.id);o("#lessonContent").innerHTML=`<p class="sr-only" data-dialog-status role=\
"status" aria-live="polite"></p><div class="modal-heading"><button class="close-\
dialog" data-close aria-label="Close lesson">×</button><div class="modal-topline\
">DAY ${String(e.id).padStart(2,"0")} / 24 <span>·</span> ${c(nt[e.category].toUpperCase())}\
<span class="status-badge">${c(e.kind)}</span></div><h2 id="lessonTitle">${c(e.title)}\
</h2><div class="lesson-access-tools"><button type="button" data-listen-panel ar\
ia-pressed="false">${ke("Listen")}</button><button type="button" data-accessibil\
ity aria-label="Accessibility" aria-haspopup="dialog" aria-controls="accessibili\
tyDialog"><svg class="control-icon accessibility-icon" viewBox="0 0 24 24" fill=\
"none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-li\
nejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="1\
0"/><circle cx="12" cy="7" r="1" fill="currentColor"/><path d="m7 10 5 1 5-1m-5 \
1v5m0-2-3 4m3-4 3 4"/></svg><span class="accessibility-label">Accessibility</spa\
n></button></div><p class="listen-status" data-listen-status role="status" aria-\
live="polite"></p><p>${c(e.takeaway)} <span class="lesson-duration">${e.minutes}\
 min · ${ve(e.id)} / 100 XP</span></p>${e.id===24?'<button type="button" class=\
"holiday-replay" data-holiday-greeting>Nestor’s holiday hello</button>':""}</d\
iv><div class="lesson-tabs" role="tablist" aria-label="Lesson sections">${[["pla\
y","Play the day"],["briefing","Case file"],["timeline","The story"],["lab","Def\
end"],["playbook","Respond"],["sources","Read & earn"]].map(([a,n])=>`<button ro\
le="tab" id="tab-${a}" aria-controls="lessonPanel" aria-selected="${R===a}" tabi\
ndex="${R===a?"0":"-1"}" data-tab="${a}" class="${R===a?"active":""}">${n}${a===
"play"&&t?" ✓":a==="sources"&&l.readings.includes(e.id)?" ✦":""}</button>`).
join("")}</div><div class="tab-content" id="lessonPanel" role="tabpanel" aria-la\
belledby="tab-${R}" tabindex="0">${an(e)}</div><div class="modal-footer"><button\
 class="complete-button ${t?"done":""}" data-return-game>${t?"✦ Day protected · "+
ve(e.id)+" XP":"→ Resume the decisions"}</button><div class="day-navigation"><\
button data-prev ${e.id===1?"disabled":""} aria-label="Previous day"><span class\
="day-nav-arrow" aria-hidden="true">←</span></button><small><strong>Day ${e.id}\
</strong> of 24</small><button data-next ${e.id===24?"disabled":""} aria-label="\
Next day"><span>Next</span><span class="day-nav-arrow" aria-hidden="true">→</spa\
n></button></div></div>`}function we(e){U()&&(e==="mission"&&(e="play"),["play",
"briefing","timeline","lab","playbook","sources"].includes(e)&&(R=e,I(),o("#less\
onDialog").scrollTop=0,o(`[role="tab"][data-tab="${e}"]`).focus({preventScroll:!0})))}
const mt="https://aware-by-design.github.io/Winterwatch-site/",Fe=e=>`${mt}#day=${e}`,
Qt=e=>"https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(
Fe(e.id));function Be(e){return`Day ${e.id}/24 · Winterwatch Cyber & AI Advent

${e.title}

Today’s takeaway: ${e.takeaway}

One action: ${e.lenses[l.audience==="everyone"?"operations":l.audience]}

${/fictional/i.test(e.kind)?"Fictional training scenario, informed by "+N[e.sources[0]].
org+".":`Source: ${N[e.sources[0]].org}.`}
${N[e.sources[0]].url}

Play this lesson: ${Fe(e.id)}

#CyberSecurity #AI #Privacy #Winterwatch

${ne}
Learn more about AR-in-a-Box: ${fe}`}async function Ye(e,t="Copied."){try{return await navigator.
clipboard.writeText(e),$(t),!0}catch{return $("Clipboard unavailable. Select and\
 copy the text shown."),!1}}function Ge(e,t){const a=URL.createObjectURL(e),n=document.
createElement("a");n.href=a,n.download=t,document.body.append(n),n.click(),n.remove(),
setTimeout(()=>URL.revokeObjectURL(a),3e4)}function ea(e,t){Ge(new Blob([e],{type:"\
text/calendar;charset=utf-8"}),t)}function nn(e){return Number.isInteger(e)&&e>=
1&&e<=24?`assets/playbooks/winterwatch-day-${String(e).padStart(2,"0")}-playbook\
.pdf?edition=ai-attribution-20261125`:""}function sn(e){const t=nn(e?.id);if(!t){
$("Playbook unavailable.");return}const a=document.createElement("a");a.href=t,a.
download=t.split("/").pop().split("?")[0],document.body.append(a),a.click(),a.remove(),
$("Your Christmas PDF playbook download is ready.")}function on(e){return`WINTER\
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
${e.sources.map(t=>`${N[t].title}
${N[t].url}
Activity: ${N[t].activity}`).join(`

`)}

Training recommendations are separate from source findings. Confirm current lega\
l scope and product documentation. Test only with explicit authorisation and agr\
eed scope.

${ne}
Learn more about AR-in-a-Box: ${fe}
`}const je=new Map;function ta(e){const t=B(e);return t?(je.has(t.src)||je.set(t.
src,new Promise(a=>{const n=new Image;n.decoding="async",n.onload=()=>a(n),n.onerror=
()=>{je.delete(t.src),a(null)},n.src=t.src})),je.get(t.src)):Promise.resolve(null)}
function rn(e,t,a){const n=[];let s="";for(const r of String(t).split(/\s+/)){const i=s?
s+" "+r:r;s&&e.measureText(i).width>a?(n.push(s),s=r):s=i}return s&&n.push(s),n}
function O(e,t,a,{size:n=24,minSize:s=16,family:r="Arial",color:i="#e8e5ce",spacing:d=1.25}={}){
let u=n,p;do{if(e.font=`${u}px ${r}`,p=rn(e,t,a.w),p.length*u*d<=a.h||u<=s)break;
u-=1}while(u>=s);const h=Math.max(1,Math.floor(a.h/(u*d)));if(p.length>h){p=p.slice(
0,h);let g=p[h-1];for(;g&&e.measureText(g+"…").width>a.w;)g=g.slice(0,-1);p[h-
1]=g+"…"}e.fillStyle=i,e.textBaseline="top",p.forEach((g,M)=>e.fillText(g,a.x,
a.y+M*u*d))}function cn(e,t,a){const n=Math.min(a.w/t.naturalWidth,a.h/t.naturalHeight),
s=t.naturalWidth*n,r=t.naturalHeight*n;e.drawImage(t,a.x+(a.w-s)/2,a.y+(a.h-r)/2,
s,r)}function aa(e,t,a,n,{size:s=18,color:r="#c9d2bc",tracking:i=6,family:d="Ari\
al"}={}){e.font=`${s}px ${d}`,e.fillStyle=r,e.textBaseline="top";let u=a;for(const p of t)
e.fillText(p,u,n),u+=e.measureText(p).width+i}function ln(e){return e==="status"?
{height:1920,headerY:103,subY:150,dayY:252,title:{x:90,y:340,w:900,h:245},image:{
x:80,y:650,w:920,h:615},creditY:1290,takeawayLabelY:1344,takeaway:{x:95,y:1380,w:890,
h:180},actionLabelY:1598,action:{x:95,y:1630,w:890,h:83},source:{x:95,y:1725,w:890,
h:50},reviewY:1780,tagsY:1843}:{height:1080,headerY:73,subY:117,dayY:188,title:{
x:80,y:250,w:920,h:154},image:{x:80,y:425,w:470,h:315},creditY:756,takeawayLabelY:443,
takeaway:{x:585,y:481,w:415,h:245},actionLabelY:794,action:{x:80,y:822,w:920,h:55},
source:{x:80,y:885,w:920,h:43},reviewY:937,tagsY:1003}}async function dn(e,t){const a=ln(
t),n=B(e),s=await ta(e);if(n&&!s)return null;const r=document.createElement("can\
vas");r.width=1080,r.height=a.height;const i=r.getContext("2d");if(!i)return null;
i.fillStyle="#163c31",i.fillRect(0,0,1080,r.height);const d=i.createRadialGradient(
920,r.height*.8,5,500,r.height*.5,1e3);d.addColorStop(0,"#31523c"),d.addColorStop(
1,"#12372e"),i.fillStyle=d,i.fillRect(0,0,1080,r.height),i.strokeStyle="#b6a06b",
i.lineWidth=2,i.strokeRect(38,38,1004,r.height-76),i.strokeRect(48,48,984,r.height-
96);const u=t==="status"?90:80;aa(i,"✳ WINTERWATCH",u,a.headerY,{size:26,color:"\
#bda16a",tracking:8}),aa(i,"A CYBER & AI ADVENT",u,a.subY,{size:18,color:"#c9d2b\
c",tracking:6}),O(i,`DAY ${String(e.id).padStart(2,"0")} / 24     ·     ${nt[e.
category].toUpperCase()}`,{x:u,y:a.dayY,w:920,h:35},{size:22,minSize:18,color:"#\
c3a56c"}),O(i,e.title,a.title,{size:t==="status"?80:58,minSize:t==="status"?58:42,
family:"Georgia",color:"#f5eedc",spacing:1.12}),s&&cn(i,s,a.image),O(i,"AI-gener\
ated concept · not incident evidence",{x:a.image.x,y:a.creditY,w:920,h:26},{size:t===
"status"?15:14,minSize:13,color:"#b9c9aa"}),O(i,"THE TAKEAWAY",{x:a.takeaway.x,y:a.
takeawayLabelY,w:a.takeaway.w,h:25},{size:14,minSize:13,color:"#c5ad71"}),O(i,e.
takeaway,a.takeaway,{size:t==="status"?43:34,minSize:25,family:"Georgia",color:"\
#e8e5ce",spacing:1.25}),O(i,"ONE ACTION TO TAKE",{x:a.action.x,y:a.actionLabelY,
w:920,h:24},{size:13,minSize:12,color:"#c5ad71"}),O(i,n?.action||e.takeaway,a.action,
{size:t==="status"?26:22,minSize:18,color:"#c6d5bd"});const p=/fictional/i.test(
e.kind)?"Fictional training scenario":"Public learning card";return O(i,`SOURCE:\
 ${N[e.sources[0]].org} · ${p}`,a.source,{size:t==="status"?18:16,minSize:13,color:"\
#c0af7e"}),O(i,ne,{x:a.source.x,y:a.reviewY,w:a.source.w,h:a.tagsY-a.reviewY-3},
{size:18,minSize:16,spacing:1.15,color:"#c6d5bd"}),O(i,`Play: aware-by-design.gi\
thub.io/Winterwatch-site/#day=${e.id}`,{x:a.action.x,y:a.tagsY,w:920,h:28},{size:t===
"status"?18:16,minSize:14,color:"#dfcea5"}),new Promise(h=>r.toBlob(h,"image/png"))}
async function yt(e,t=!1){const a=D.find(r=>r.id===f);if(!a)return;const n=await dn(
a,e);if(!n){$("Card export could not complete. Copy the post instead.");return}const s=new File(
[n],`winterwatch-day-${String(a.id).padStart(2,"0")}-${e}.png`,{type:"image/png"});
if(t&&navigator.canShare?.({files:[s]}))try{await navigator.share({files:[s],title:a.
title,text:Be(a)});return}catch(r){if(r.name==="AbortError")return}Ge(n,s.name),
$(e==="status"?"1080 × 1920 status card downloaded.":"1080 × 1080 social card d\
ownloaded.")}function le(e,t,a){k(),o("#infoDialog").open||(et=xt()),ge(!1),C="",
o("#lessonDialog").open&&o("#lessonDialog").close(),o("#infoContent").innerHTML=
`<p class="sr-only" data-dialog-status role="status" aria-live="polite"></p><div\
 class="modal-heading"><button class="close-dialog" data-close-info aria-label="\
Close panel">×</button><div class="eyebrow">THE WINTERWATCH FIELD NOTES</div><h2\
 id="infoTitle">${c(e)}</h2><p>${c(t)}</p></div><div class="guide-content">${a}<\
/div>`,o("#infoDialog").showModal(),o("#infoDialog").scrollTop=0}function un(){le(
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
-soft" data-dates>Countries, dates & duties →</button></div>')}function na(){le(
"Dates and duties, in context.","EU milestones and eight national NIS2 profiles.",
`<p>Choose a country, then check the entity, sector, role and current source. En\
acted law, phased duty, proposal and voluntary framework are different kinds of \
information.</p>${ft(!0)}${Jt()}<h3>The EU milestones.</h3><div class="milestone\
-list">${At.map(e=>`<article><time>${vt(e.date)}</time><div><b>${c(e.name)}</b><\
p>${c(e.detail)} ${m(e.source,"Official source")}</p></div></article>`).join("")}\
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
ass="button button-green" data-export-dates ${l.country?"":"disabled"}>${ue.some(
e=>e.id===l.country)?"Download EU + selected-country milestones":"Download EU mi\
lestones"} ↓</button><button class="subtle-button" data-open="17">Play the dates\
 challenge →</button></div>`),C="dates"}function vt(e){return new Intl.DateTimeFormat(
"en-GB",{timeZone:"Etc/GMT-1",day:"2-digit",month:"short",year:"numeric"}).format(
new Date(e+"T12:00:00Z"))}function sa(){le("The right people. The right clock.",
"Training reference · reporting duties can overlap and depend on scope.",`${ft(
!0)}${Jt()}<h3>Preserve evidence. Involve the incident lead early.</h3><p>Record\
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
C="reporting"}function G(){const e=l.completed,t=a=>e.filter(n=>D[n-1].category===
a).length;return[{id:"first-spark",name:"First spark",desc:"Unwrap your first do\
or",earned:l.opened.length>0,icon:"✧",art:"sparkle"},{id:"first-quest",name:"F\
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
idence explorer",desc:"Earn 6 source bonuses",earned:l.readings.length>=6,icon:"\
▱",art:"mug"},{id:"deep-reader",name:"Deep reader",desc:"Earn all 24 source bo\
nuses",earned:l.readings.length===24,icon:"▱",art:"star"},{id:"connected-guard\
ian",name:"Connected-world guardian",desc:"Complete both connected-world quests",
earned:t("ot")===2,icon:"❄",art:"snowflake"},{id:"three-day-streak",name:"Thre\
e-day flame",desc:"Reach a 3-day learning streak",earned:(l.streak?.best||0)>=3,
icon:"✧",art:"bell"},{id:"seven-day-streak",name:"Seven-day beacon",desc:"Reac\
h a 7-day learning streak",earned:(l.streak?.best||0)>=7,icon:"✦",art:"tree"},
{id:"winterwatch-champion",name:"Winterwatch champion",desc:"Complete every ques\
t and source bonus",earned:e.length===24&&l.readings.length===24,icon:"♜",art:"\
gift"}]}function oa(e,t=!1){const a=e.filter(p=>G().some(h=>h.id===p.id&&h.earned));
if(!a.length||(H=H.filter(p=>!a.some(h=>h.id===p.id)),H.length||clearTimeout(he),
$(`${t?"Badge celebration replayed":"Badge unlocked"}: ${a.map(p=>p.name).join("\
, ")}.`),de()))return;const n=document.createElement("div");n.className="celebra\
tion-layer badge-celebration",n.setAttribute("aria-hidden","true");const s=document.
createElement("div");s.className="badge-reward";const r=document.createElement("\
span");r.className="badge-reward-symbol",r.textContent=a[0].icon,s.append(r);const i=document.
createElement("strong");i.textContent=t?"YOUR MILESTONE":"MILESTONE UNLOCKED",s.
append(i);const d=document.createElement("h3");d.textContent=a[0].name,s.append(
d);const u=document.createElement("p");u.textContent=a.length>1?`Plus ${a.length-
1} more milestone${a.length>2?"s":""}. Find them in Your progress.`:a[0].desc,s.
append(u),n.append(s),W(".celebration-layer").forEach(p=>p.remove()),(o("#lesson\
Dialog").open?o("#lessonDialog"):o("#infoDialog").open?o("#infoDialog"):document.
body).append(n),setTimeout(()=>n.remove(),2600)}function ra(){le("Your progress.",
St(),`<div class="progress-stats"><div class="progress-stat"><strong>${ot().toLocaleString()}\
</strong><span>of 2,400 XP</span></div><div class="progress-stat"><strong>${l.completed.
length}<small>/24</small></strong><span>quests complete</span></div><div class="\
progress-stat"><strong>${l.readings.length}<small>/24</small></strong><span>sour\
ce bonuses earned</span></div><div class="progress-stat"><strong>${v.streakCount(
l,Z())}</strong><span>day learning streak</span></div></div><p class="streak-not\
e">Complete a new quest on consecutive learning days to build your streak. Learn\
ing days begin at 09:00 CET. Best streak: <b>${l.streak.best} day${l.streak.best===
1?"":"s"}</b>. Saved streaks survive reloads.</p><div class="xp-track"><span sty\
le="width:${ot()/24}%"></span></div><p class="reading-progress">${Object.values(
l.solved).reduce((e,t)=>e+t.length,0)} / 72 decision rounds resolved</p><h3>A ma\
ntelpiece of milestones.</h3><p>${G().filter(e=>e.earned).length} of ${G().length}\
 badges unlocked. ${E==="unavailable"?"Browser storage must be available to keep\
 earned badges.":"Milestones stay earned when you return."}</p><div class="badge\
s-grid">${G().map(e=>`<article class="badge ${e.earned?"earned":""}"><span class\
="badge-art" aria-hidden="true">${Oa(e.art)}</span><b>${c(e.name)}</b><small>${e.
earned?"Unlocked · ":"Not yet earned · "}${c(e.desc)}</small>${e.earned?`<butt\
on class="subtle-button" data-badge-celebrate="${e.id}" aria-label="Replay celeb\
ration for ${c(e.name)}">Celebrate again ✦</button>`:""}</article>`).join("")}\
</div><h3>Choose your next discovery.</h3><div class="completion-list">${D.map(e=>`\
<button class="${l.completed.includes(e.id)?"done":""}" data-open="${e.id}"><spa\
n>${String(e.id).padStart(2,"0")}</span>${c(e.short)}<small>${ve(e.id)} XP</smal\
l></button>`).join("")}</div><p class="source-note">${c(Ct())} Download a backup\
 to move progress to another device. Restore opens the file in this browser and \
combines its progress with yours.</p><div class="guide-actions progress-close-ac\
tions"><button type="button" class="button button-soft" data-download-progress ${l.
opened.length?"":"disabled"}>Download progress</button><button type="button" cla\
ss="button button-soft" data-restore-progress>Restore progress</button><input ty\
pe="file" accept=".json,application/json" id="progressBackupFile" hidden><button\
 type="button" class="button button-green" data-close-info>Close progress</butto\
n></div>`),C="progress",o("#infoDialog [data-close-info]")?.setAttribute("aria-l\
abel","Close progress")}function pn(){le("Reset all your progress?","This cannot\
 be undone.",'<p>This clears saved quests, XP, reading bonuses, badges and strea\
ks from this browser.</p><div class="guide-actions reset-confirm-actions"><butto\
n type="button" class="button button-soft" data-cancel-reset>Cancel</button><but\
ton type="button" class="button button-green" data-confirm-reset>Yes, reset my p\
rogress</button></div>'),C="reset-confirm",o("#infoDialog [data-cancel-reset]")?.
focus({preventScroll:!0})}function hn(){le("A little wonder. A useful habit.","C\
ybersecurity, AI and privacy belong to everyone who builds, leads or keeps thing\
s running.",`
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
      <p>Winterwatch uses no analytics or advertising trackers. The optional fee\
dback survey opens in a separate tab. Your calendar progress is never sent to it\
. You can save a draft in that browser for seven days. Submitted answers are sto\
red as private GitHub issues. Quiz answers stay in your browser. Progress is sav\
ed there when browser storage is available. Use <strong>Reset progress</strong> \
on the calendar to clear your saved progress.</p>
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
guide →</button></div>${Ea()}`)}function gn(){const e=["BEGIN:VCALENDAR","VERS\
ION:2.0","PRODID:-//Winterwatch//2026 milestones//EN","CALSCALE:GREGORIAN"],t=s=>s.
replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;"),
a=ue.find(s=>s.id===l.country),n=[...At.map(s=>({...s,scope:"EU"})),...(a?.milestones||
[]).map(s=>({...s,scope:a.name}))];for(const[s,r]of n.entries()){const i=new Date(
r.date+"T12:00:00Z");i.setUTCDate(i.getUTCDate()+1),e.push("BEGIN:VEVENT",`UID:w\
interwatch-${l.country}-${r.date}-${s}@calendar.local`,"DTSTAMP:20261106T000000Z",
`DTSTART;VALUE=DATE:${r.date.replaceAll("-","")}`,`DTEND;VALUE=DATE:${i.toISOString().
slice(0,10).replaceAll("-","")}`,`SUMMARY:${t(r.scope+" · "+r.name)}`,`DESCRIPT\
ION:${t(r.detail+" Confirm the applicable entity, cohort, role and current law. \
This is a learning milestone, not an organisation-specific deadline. "+N[r.source].
url)}`,"END:VEVENT")}return e.push("END:VCALENDAR"),ia(e)}function ia(e){const t=new TextEncoder;
return e.map(n=>{if(/^[\x20-\x7e]*$/.test(n)){const d=[n.slice(0,74)];for(let u=74;u<
n.length;u+=73)d.push(" "+n.slice(u,u+73));return d.join(`\r
`)}let s="",r="",i=0;for(const d of n){const u=t.encode(d).length;i+u>74&&(s+=r+
`\r
 `,r="",i=1),r+=d,i+=u}return s+r}).join(`\r
`)+`\r
`}function wt(e){return e?.type==="image/jpeg"&&typeof e.data=="string"&&e.data.
length>0&&e.data.length<=14e3&&e.data.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(
e.data)}const ca="Make three practical decisions with NESTOR, then choose a habi\
t to practise.";function fn(e,t=null){const a=String(e.id).padStart(2,"0"),n=c(e.
short),s=wt(t)?`<p style="margin:18px 0 5px"><img src="data:image/jpeg;base64,${t.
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
        <a href="${Fe(e.id)}" aria-label="Open door ${e.id} · ${n}" style="disp\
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
          <p style="margin:0">${ca}</p>
        </div>
        <p style="margin:0 0 18px"><a href="${mt}" style="color:#173d31;text-dec\
oration:underline">View the full Winterwatch calendar</a></p>
        ${s}
        <div style="border-top:1px solid #cbd7c2;padding-top:12px;font-size:12px\
">
          <p style="margin:0 0 6px">${c(ne)}</p>
          <a href="${fe}" style="color:#173d31;text-decoration:underline">Learn \
more about AR-in-a-Box</a>
        </div>
      </div>
    </div>`}function bn(e,t,a=600){const n=document.createElement("canvas");n.width=
a,n.height=Math.round(a*.375);const s=n.getContext("2d");if(!s)return null;s.scale(
a/600,a/600);const r=t.naturalWidth||t.width,i=t.naturalHeight||t.height,d=Math.
max(600/r,225/i),u=r*d,p=i*d;s.fillStyle="#173d31",s.fillRect(0,0,600,225),s.drawImage(
t,600-u,(225-p)/2,u,p);const h=s.createLinearGradient(0,0,600,0);return h.addColorStop(
0,"#12352b"),h.addColorStop(.66,"#12352bf5"),h.addColorStop(.84,"#12352b80"),h.addColorStop(
1,"#12352b00"),s.fillStyle=h,s.fillRect(0,0,600,225),s.fillStyle="#e8ca8e",s.fillRect(
27,22,30,2),s.font="bold 14px Arial",s.textBaseline="top",s.fillText(`DAY ${String(
e.id).padStart(2,"0")} WITH NESTOR`,27,34),O(s,e.short,{x:27,y:64,w:367,h:103},{
size:29,minSize:22,family:"Georgia",color:"#fff8e6",spacing:1.12}),s.fillStyle="\
#e8ca8e",s.font="14px Arial",s.fillText(`${e.id} DECEMBER 2026  ·  10 MINUTES`,
27,189),n}function mn(e=new Date,t=new Map){const a=r=>String(r).replace(/\\/g,"\
\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;"),n=st(
e);if(!n.length)return"";const s=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//ENI\
SA ARCH-AHWG//Winterwatch Advent 2026//EN","CALSCALE:GREGORIAN","METHOD:PUBLISH",
"X-WR-CALNAME:Winterwatch Advent 2026","X-WR-TIMEZONE:CET"];for(const r of n){const i=String(
r.id).padStart(2,"0"),d=`202612${i}`,u=t.get(r.id),p=Fe(r.id),h=[`Day ${r.id} wi\
th Nestor · ${r.short}`,`Open door ${r.id}: ${p}
Full Winterwatch calendar: ${mt}`,`${r.id} December 2026 · 09:00–09:10 CET. ${ca}`,
...wt(u)?["AI-assisted conceptual illustration; not incident evidence."]:[],`${ne}\

Learn more about AR-in-a-Box: ${fe}`].join(`

`);s.push("BEGIN:VEVENT",`UID:winterwatch-arch-ahwg-2026-day-${i}@calendar.local`,
"DTSTAMP:20261127T000000Z",`DTSTART:${d}T080000Z`,`DTEND:${d}T081000Z`,`SUMMARY:${a(
`Winterwatch with Nestor · Day ${r.id}: ${r.short}`)}`,`URL:${p}`,`DESCRIPTION:${a(
h)}`),wt(u)&&s.push(`IMAGE;DISPLAY=FULLSIZE;FMTTYPE=image/jpeg;ENCODING=BASE64;V\
ALUE=BINARY:${u.data}`),s.push(`X-ALT-DESC;FMTTYPE=text/html:${a(fn(r,u))}`,"TRA\
NSP:TRANSPARENT","STATUS:CONFIRMED","SEQUENCE:7","BEGIN:VALARM","ACTION:DISPLAY",
"TRIGGER:PT0M",`DESCRIPTION:${a(`Winterwatch door ${r.id}: ${r.short}`)}`,"END:V\
ALARM","END:VEVENT")}return s.push("END:VCALENDAR"),ia(s)}const qe=new Map;async function yn(e){
const t=B(e);if(!t)return null;const a=`${e.id}:${t.src}:${e.short}`;qe.has(a)||
qe.set(a,(async()=>{let s;try{const r=await Promise.race([ta(e),new Promise(i=>{
s=setTimeout(()=>i(null),8e3)})]);if(!r)return null;for(const i of[600,480]){const d=bn(
e,r,i);if(!d)return null;for(const u of[.82,.7,.56,.42]){const p=d.toDataURL("im\
age/jpeg",u);if(p.startsWith("data:image/jpeg;base64,")&&p.length-23<=14e3)return{
type:"image/jpeg",data:p.slice(23)}}}return null}catch{return null}finally{clearTimeout(
s)}})());const n=await qe.get(a);return n||qe.delete(a),n}async function vn(){if(oe)
return;const e=new Date,t=st(e),a=t.length;if(!a){$("The 2026 reminder schedule \
has ended. All 24 lessons remain available.");return}oe=!0,me(e);try{const n=await Promise.
all(t.map(async i=>[i.id,await yn(i)])),s=new Map(n.filter(([,i])=>i));ea(mn(e,s),
"winterwatch-advent-2026-reminders.ics");const r=t.some(i=>B(i)&&!s.has(i.id));$(
`${a} daily ${a===1?"reminder":"reminders"} downloaded.${r?" Some images could n\
ot be included.":""}`)}finally{oe=!1,me()}}function wn(){if(!Te.some(e=>e.id===l.
country)){$("Choose a country first.");return}ea(gn(),`winterwatch-eu-${l.country}\
-milestones.ics`),$(ue.some(e=>e.id===l.country)?"EU and selected-country milest\
ones downloaded. Review applicability before adding them.":"EU milestones downlo\
aded. This country has no detailed national milestone profile in this edition.")}
const $t=window.WINTERWATCH_DISPLAY;let{textSize:Ve,highContrast:ze,easierReading:_e,
pauseAnimations:Xe}=$t.read(),la=null,$e=0,Ze="",da=null;const $n={advent:"the d\
aily welcome",welcome:"the welcome message",holiday:"the holiday message"},de=()=>Xe||
window.matchMedia("(prefers-reduced-motion: reduce)").matches;function ke(e){return`\
<svg class="control-icon speaker-icon" viewBox="0 0 24 24" fill="none" stroke="c\
urrentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" a\
ria-hidden="true" focusable="false"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M\
15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg><span>${c(e)}</span>`}function ua(e,t){
const a=e.hasAttribute("data-listen-panel")&&e.classList.contains("briefing-list\
en");if(e.setAttribute("aria-pressed",String(t)),e.innerHTML=ke(t?"Stop listenin\
g":a?"Listen to this briefing":"Listen"),e.hasAttribute("data-listen-message")){
e.setAttribute("aria-label",(t?"Stop listening to ":"Listen to ")+$n[e.dataset.listenMessage]);
return}const n=Number(e.dataset.listen);e.setAttribute("aria-label",Number.isInteger(
n)&&n>=1&&n<=24?`${t?"Stop listening to":"Listen to"} Day ${n}${e.id==="doorLock\
Listen"?" opening message":""}`:t?"Stop listening":a?"Listen to this briefing":"\
Listen to this lesson section")}function k(){$e++,Ze="",da=null;try{window.speechSynthesis?.
cancel()}catch{}W("[data-listen],[data-listen-panel],[data-listen-message]").forEach(
e=>{ua(e,!1)})}function Ae(e,t){const a=e.closest?.("dialog")?.querySelector("[d\
ata-listen-status]");a?a.textContent=t:t&&$(t)}function ee(...e){const t=[],a='[\
hidden],[inert],[aria-hidden="true"],.sr-only,svg,script,style,progress,[data-li\
sten],[data-listen-panel],[data-listen-message],[data-listen-status],.lesson-acc\
ess-tools,.close-dialog';function n(s){if(s.nodeType===3){t.push(s.nodeValue);return}
if(s.nodeType!==1||s.matches(a))return;const r=window.getComputedStyle(s);if(r.display===
"none"||r.visibility!=="visible")return;const i=r.display!=="inline"&&r.display!==
"contents";if(i&&t.push(`
`),s.tagName==="BR")t.push(`
`);else if(s.tagName==="SELECT")t.push(s.selectedOptions[0]?.textContent||"");else if(s.
tagName==="TEXTAREA")s.readOnly&&t.push(s.value);else if(s.tagName==="DETAILS"&&
!s.open){const d=s.querySelector(":scope > summary");d&&n(d)}else for(const d of s.
childNodes)n(d);i&&t.push(`
`)}for(const s of e)s&&(n(s),t.push(`
`));return t.join("").split(/\n+/).map(s=>s.replace(/\s+/g," ").trim()).filter(Boolean).
join(`
`)}function kn(e){const t=/\b(premium|enhanced|natural|neural)\b/i,a=/\b(albert|bahh|bells|boing|bubbles|cellos|deranged|hysterical|jester|organ|trinoids|whisper|wobble|zarvox)\b/i,
n=s=>(t.test(s.name)?4:0)+(/^en[-_]gb$/i.test(s.lang)?2:0)+(s.default?1:0);try{return e.
getVoices().filter(r=>r.localService===!0&&/^en([-_]|$)/i.test(r.lang)&&!a.test(
r.name)).sort((r,i)=>n(i)-n(r))[0]}catch{return}}function An(e){const a=[],n=typeof Intl.
Segmenter=="function"?new Intl.Segmenter("en",{granularity:"sentence"}):null;for(const s of e.
split(/\n+/)){const r=s.trim().replace(/\s+·\s+/g,". ");if(!r)continue;const i=n?
Array.from(n.segment(r),d=>d.segment):[r];for(let d of i){for(d=d.trim(),/[.!?…;:,][”’"')\]]*$/.
test(d)||(d+=".");d.length>180;){const h=[...d.slice(0,180).matchAll(/[,;:]\s/g)].
at(-1),g=d.lastIndexOf(" ",180),M=h&&h.index>=180/2?h.index+1:g>0?g:180;a.push(d.
slice(0,M)),d=d.slice(M).trimStart()}d&&a.push(d)}}return a}function De(e,t,a){if(Ze===
t){k();return}k(),Ae(a,"");const n=window.speechSynthesis,s=window.SpeechSynthesisUtterance;
if(!n||typeof s!="function"){Ae(a,"Read aloud is not available in this browser. \
You can use your device’s screen reader.");return}const r=kn(n);if(!r){Ae(a,"N\
o English device voice is ready. Enable an English offline voice in your device \
settings, then try Listen again.");return}const i=An(e);if(!i.length)return;Ze=t,
ua(a,!0);const d=$e,u=()=>{if(d!==$e)return;const p=i.shift();if(!p){k();return}
const h=new s(p);da=h,h.voice=r,h.lang=r.lang,h.rate=.88,h.pitch=.96,h.volume=.9,
h.onend=()=>{d===$e&&u()},h.onerror=()=>{d===$e&&(k(),Ae(a,"Your device could no\
t read this text. Please try again or use a screen reader."))};try{n.speak(h)}catch{
k(),Ae(a,"Read aloud is unavailable on this device.")}};u()}function Dn(e,t){if(t.
id==="doorLockListen"){De(ee(o(".door-lock-banner")),"lock-"+e,t);return}const a=o(
`[data-door="${e}"]`);a&&De("Day "+ee(a).replace(/^0(?=\d\b)/,""),"door-"+e,t)}function Tn(e){
De(ee(o(".santa-scroll")),"santa-"+y+"-"+Ie,e)}function En(e){if(!o("#lessonDial\
og").open||!U())return;const t=e.classList.contains("briefing-listen"),a=o("#les\
sonPanel"),n=t?ee(a):ee(o("#lessonContent .modal-heading"),o('#lessonContent [ar\
ia-selected="true"]'),a);De(n,(t?"briefing-":"panel-")+f+"-"+R,e)}function Sn(e){
const t=e.dataset.listenMessage,a=t==="advent"?ee(o("#adventWelcomeCopy"),o(".ne\
stor-day-ribbon")):ee(o(t==="welcome"?"#welcomeDialog .holiday-copy":"#holidayDi\
alog .holiday-copy"));De(a,"message-"+t,e)}function j(e=!1){const t={textSize:Ve,
highContrast:ze,easierReading:_e,pauseAnimations:Xe};$t.apply(t,window.matchMedia(
"(prefers-reduced-motion: reduce)").matches),e===!0&&$t.save(t),o("#accessTextSi\
ze").value=Ve,o("#accessContrast").checked=ze,o("#accessReading").checked=_e,o("\
#accessMotion").checked=de(),o("#accessMotion").disabled=window.matchMedia("(pre\
fers-reduced-motion: reduce)").matches,Ke()}function Cn(){k(),Ve="normal",ze=!1,
_e=!1,Xe=!1,l.ambience=!0,j(!0),o("#accessibilityStatus").textContent=de()?"Acce\
ssibility settings reset. Your device’s reduced-motion preference keeps animatio\
ns paused.":"Accessibility settings reset. Animations are allowed again."}function xn(){
k();const e=o("#accessibilityDialog");e.open||(la={element:document.activeElement},
j(),e.showModal(),o("#accessibilityClose").focus({preventScroll:!0}))}function kt(){
const e=o(".hero")?.getBoundingClientRect();e&&Number.isFinite(e.height)&&e.height>
0&&o("#snow").style.setProperty("--snow-distance",`${e.height+40}px`)}function Ke(){
const e=l.ambience&&!de();document.body.classList.toggle("pause-animations",de()),
o(".hero").classList.toggle("paused",!e),o("#snow").classList.toggle("paused",!e),
o("#snow").hidden=!e,o("#ambienceButton").setAttribute("aria-pressed",String(e)),
o("#ambienceText").textContent=e?"Snow on":"Still & cosy",o("#ambienceIcon").textContent=
e?"❄":"✧"}o("#snow").innerHTML=Array.from({length:104},(e,t)=>`<span style="\
--x:${t*37.17%100}%;--s:${1+t%5}px;--o:${.22+t%6*.1};--d:${8+t%15}s;--delay:-${t%
29}s;--drift:${-24+t%61}px"></span>`).join(""),document.addEventListener("click",
async e=>{Ze&&e.target.closest("#lessonPanel summary")&&k();const t=e.target.closest(
"button,a");if(t){if(t.hasAttribute("data-tour-open")){Da(t);return}if(t.closest?.(
"#tourDialog")){t.hasAttribute("data-tour-close")?T.close():t.hasAttribute("data\
-tour-play")?T.close("calendar"):t.hasAttribute("data-tour-back")?tt(Re-1):t.hasAttribute(
"data-tour-next")&&(Re+1===W("[data-tour-step]",T).length?T.close():tt(Re+1));return}
if(t.hasAttribute("data-accessibility")){xn();return}if(t.hasAttribute("data-res\
et-accessibility")){Cn();return}if(t.hasAttribute("data-close-accessibility")){o(
"#accessibilityDialog").close();return}if(t.hasAttribute("data-listen-message")){
Sn(t);return}if(t.hasAttribute("data-listen-santa")){Tn(t);return}if(t.hasAttribute(
"data-listen")){Dn(Number(t.dataset.listen),t);return}if(t.hasAttribute("data-li\
sten-panel")){En(t);return}if(t.closest?.("#lessonDialog")&&!t.hasAttribute("dat\
a-close")&&!U()){e.preventDefault();return}if(t.closest?.("#mainNav")&&t.getAttribute(
"href")==="#calendar"){e.preventDefault(),Rt();return}if(t.hasAttribute("data-cl\
ose-door-lock")){o("#doorLockDialog").close();return}if(t.hasAttribute("data-clo\
se-holiday")){o("#holidayDialog").close();return}if(t.hasAttribute("data-close-w\
elcome")){o("#welcomeDialog").close();return}if(t.hasAttribute("data-welcome-sta\
rt")){o("#welcomeDialog").close(),J(1);return}if(t.hasAttribute("data-holiday-gr\
eeting")){ht();return}if(t.id==="menuToggle"){ge(o("#menuToggle").getAttribute("\
aria-expanded")!=="true");return}if(t.hasAttribute("data-game-choice")){Kt(Number(
t.dataset.gameChoice));return}if(t.hasAttribute("data-evidence-option")){const a=S[f]?.
steps[w],n=Number(t.dataset.evidenceOption);if(a?.kind!=="select"||!Number.isInteger(
n)||n<0||n>=a.options.length)return;const s=Y(f,w);if(s.result)return;s.selected=
s.selected.includes(n)?s.selected.filter(r=>r!==n):[...s.selected,n],I(),o(`[dat\
a-evidence-option="${n}"]`)?.focus({preventScroll:!0});return}if(t.hasAttribute(
"data-order-from")){const a=Y(f,w),n=Number(t.dataset.orderFrom),s=Number(t.dataset.
orderDirection),r=n+s;if(a.result||!Number.isInteger(n)||![-1,1].includes(s)||n<
0||n>=a.order.length||r<0||r>=a.order.length)return;[a.order[n],a.order[r]]=[a.order[r],
a.order[n]],I(),o(`[data-order-from="${r}"]:not(:disabled)`)?.focus({preventScroll:!0});
return}if(t.hasAttribute("data-habit-index")){const a=Number(t.dataset.habitIndex),
n=S[f]?.steps[w];if(n?.kind!=="habits"||!Number.isInteger(a)||a<0||a>=n.cards.length||
!["do","avoid"].includes(t.dataset.habitValue))return;const s=Y(f,w);if(s.result)
return;s.habits[a]=t.dataset.habitValue==="do",I(),o(`[data-habit-index="${a}"][\
data-habit-value="${t.dataset.habitValue}"]`)?.focus({preventScroll:!0});return}
if(t.hasAttribute("data-check-step")){Kt();return}if(t.hasAttribute("data-next-s\
tage")){w<=2&&l.solved[f]?.includes(w)&&Xa();return}if(t.hasAttribute("data-retr\
y-step")){const a=Y(f,w);a.result=null,a.response=null,I(),o("[data-decision-tit\
le]")?.focus({preventScroll:!0});return}if(t.hasAttribute("data-game-hint")){const a=Y(
f,w);a.hint=!a.hint,I(),o("[data-game-hint]")?.focus({preventScroll:!0});return}
if(t.hasAttribute("data-stage")){const a=Number(t.dataset.stage);Number.isInteger(
a)&&a>=0&&a<=2&&a<=v.firstUnsolved(l,f)&&(w=a,we("play"));return}if(t.hasAttribute(
"data-return-game")){w=v.firstUnsolved(l,f),we("play");return}if(t.hasAttribute(
"data-replay-day")){for(let a=0;a<3;a++)delete _[`${f}-${a}`],Y(f,a,!0);w=0,we("\
play");return}if(t.hasAttribute("data-reading-answer")){Ka(Number(t.dataset.readingAnswer));
return}if(t.dataset.badgeCelebrate){const a=G().find(n=>n.id===t.dataset.badgeCelebrate&&
n.earned);a&&oa([a],!0);return}if(t.dataset.celebrate){(t.dataset.celebrate==="d\
ay"&&l.completed.includes(f)||t.dataset.celebrate==="reading"&&l.readings.includes(
f))&&gt(t.dataset.celebrate,!0);return}if(t.dataset.door){J(Number(t.dataset.door));
return}if(t.dataset.open){J(Number(t.dataset.open),!1);return}if(t.hasAttribute(
"data-audience")){l.audience=t.dataset.audience,K(),P();return}if(t.hasAttribute(
"data-category")){at=t.dataset.category,W("[data-category]").forEach(a=>{const n=a===
t;a.classList.toggle("active",n),a.setAttribute("aria-pressed",n)}),P();return}if(t.
hasAttribute("data-close")){o("#lessonDialog").close();return}if(t.hasAttribute(
"data-close-info")){o("#infoDialog").close();return}if(t.dataset.tab){we(t.dataset.
tab);return}if(t.dataset.lens&&["technical","business","operations"].includes(t.
dataset.lens)){z=t.dataset.lens,I(),o(`[data-lens="${z}"]`)?.focus({preventScroll:!0});
return}if(t.hasAttribute("data-prev")){J(f-1,!1);return}if(t.hasAttribute("data-\
next")){J(f+1,!1);return}if(t.hasAttribute("data-copy-hunt")){await Ye(D[f-1].hunt.
code,"Read-only hunting example copied. Verify host coverage and tune first.");return}
if(t.hasAttribute("data-copy-rule")){await Ye(D[f-1].logic,"Illustrative logic c\
opied. Map fields before use.");return}if(t.hasAttribute("data-download-playbook")){
sn(D.find(a=>a.id===f));return}if(t.hasAttribute("data-download-playbook-text")){
Ge(new Blob([on(D[f-1])],{type:"text/plain;charset=utf-8"}),`winterwatch-day-${String(
f).padStart(2,"0")}-playbook.txt`),$("Plain-text playbook downloaded.");return}if(t.
hasAttribute("data-copy-post")){await Ye(Be(D[f-1]),"Post copied. Ready to paste\
 into your social app.");return}if(t.hasAttribute("data-linkedin")){const a=D[f-
1];await Ye(Be(a),"Lesson post copied. Paste it into your LinkedIn post.")&&window.
open(Qt(a),"_blank","noopener,noreferrer");return}if(t.dataset.card==="square"){
await yt("square");return}if(t.dataset.card==="status"){await yt("status");return}
if(t.hasAttribute("data-native-share")){await yt("status",!0);return}if(t.dataset.
country){pa(t.dataset.country);return}if(t.hasAttribute("data-guide")){un();return}
if(t.hasAttribute("data-dates")){na();return}if(t.hasAttribute("data-reporting")){
sa();return}if(t.hasAttribute("data-progress")||t.id==="progressButton"){ra();return}
if(t.hasAttribute("data-about")){hn();return}if(t.hasAttribute("data-download-ad\
vent-reminders")){await vn();return}if(t.hasAttribute("data-export-dates")){wn();
return}if(t.hasAttribute("data-download-progress")&&C==="progress"){$a();return}
if(t.hasAttribute("data-restore-progress")&&C==="progress"){o("#progressBackupFi\
le").click();return}if(t.hasAttribute("data-reset-progress")){pn();return}if(t.hasAttribute(
"data-cancel-reset")){C==="reset-confirm"&&o("#infoDialog").close();return}if(t.
hasAttribute("data-confirm-reset")){if(te||!o("#infoDialog").open||C!=="reset-co\
nfirm")return;await Aa();const{audience:a,country:n,context:s,ambience:r}=l;l={...Se(),
audience:a,country:n,context:s,ambience:r},_={},X=null,clearTimeout(he),H=[],xe=
new Set,ce(),P(),Ke(),o("#infoDialog").close(),$(E==="unavailable"?"Progress res\
et in this page; check browser storage to clear the saved record.":"Saved progre\
ss cleared. A fresh December awaits.");return}if(t.dataset.clockAnswer){o("#cloc\
kFeedback").textContent=t.dataset.clockAnswer==="right"?"✓ Correct: 9 November 2\
026 at 10:00 CET. Assess and report without undue delay; do not wait for the ref\
erence limit.":"Try again. Add 72 hours to the awareness time; the forensic repo\
rt does not start this clock.";return}t.id==="ambienceButton"&&(l.ambience=!l.ambience,
K(),Ke())}});function pa(e,t=!1){const a=Te.find(d=>d.id===e);if(!a)return;const n=a.
id,s=o("#lessonDialog").open?o("#lessonDialog"):o("#infoDialog").open?o("#infoDi\
alog"):document,r=!!o(".country-atlas-inline",s)?.open;l.country=n,K(),o("#lesso\
nDialog").open?I():C==="dates"?na():C==="reporting"&&sa(),r&&o(".country-atlas-i\
nline",s)?.setAttribute("open",""),o(t?"[data-country-select]":`[data-country="${n}\
"]`,s)?.focus({preventScroll:!0})}document.addEventListener("change",e=>{if(e.target.
id==="progressBackupFile"&&C==="progress"){const t=e.target.files?.[0];e.target.
value="",t&&ka(t);return}if(e.target.id==="santaDayPicker"){const t=Number(e.target.
value);D.some(a=>a.id===t)&&(y=t,k(),P(),o("#santaDayPicker")?.focus({preventScroll:!0}));
return}if(e.target.id==="accessTextSize"&&["normal","larger","largest"].includes(
e.target.value)){Ve=e.target.value,j(!0);return}if(e.target.id==="accessMotion"){
Xe=e.target.checked,j(!0);return}if(e.target.id==="accessContrast"){ze=e.target.
checked,j(!0);return}if(e.target.id==="accessReading"){_e=e.target.checked,j(!0);
return}e.target.matches("[data-country-select]")&&pa(e.target.value,!0),e.target.
id==="contextFilter"&&["all","customer","supplier","work","home","finance"].includes(
e.target.value)&&(l.context=e.target.value,K(),P())}),o("#accessibilityDialog").
addEventListener("close",()=>{o("#accessibilityDialog").open||(V(la),Q())}),o("#\
lessonDialog").addEventListener("cancel",k),o("#doorLockDialog").addEventListener(
"close",()=>{o("#doorLockDialog").open||(k(),Pa(),Q(),ie())}),o("#holidayDialog").
addEventListener("close",()=>{o("#holidayDialog").open||(k(),Ua(),Q())}),o("#wel\
comeDialog").addEventListener("close",()=>{o("#welcomeDialog").open||(k(),Fa(),Q())}),
o("#lessonDialog").addEventListener("close",()=>{o("#lessonDialog").open||(k(),/^#day=/.
test(location.hash)&&history.replaceState(null,"","#calendar"),clearTimeout(Ta),
o("#infoDialog").open||V(Qe),Q())}),o("#infoDialog").addEventListener("close",()=>{
!o("#infoDialog").open&&!o("#lessonDialog").open&&V(et),Q()}),T?.addEventListener(
"close",()=>{T.open||(T.returnValue==="calendar"?Rt():V(It),Q())});for(const e of[
o("#lessonDialog"),o("#infoDialog"),o("#doorLockDialog"),o("#holidayDialog"),o("\
#welcomeDialog"),o("#accessibilityDialog"),T])e?.addEventListener("click",t=>{if(t.
target===e){const a=e.getBoundingClientRect();(t.clientX<a.left||t.clientX>a.right||
t.clientY<a.top||t.clientY>a.bottom)&&e.close()}});document.addEventListener("ke\
ydown",e=>{if(e.key==="Escape"&&o("#menuToggle").getAttribute("aria-expanded")===
"true"){ge(!1,!0);return}if(e.target.matches('[role="tab"]')&&["ArrowRight","Arr\
owLeft","Home","End"].includes(e.key)){e.preventDefault();const t=W('[role="tab"\
]');let a=t.indexOf(e.target);a=e.key==="Home"?0:e.key==="End"?t.length-1:(a+(e.
key==="ArrowRight"?1:-1)+t.length)%t.length;const n=t[a].dataset.tab;we(n),o(`[r\
ole="tab"][data-tab="${n}"]`).focus()}}),window.addEventListener("storage",e=>{if(!(e.
key!==q&&e.key!==null)){try{if(e.storageArea&&e.storageArea!==localStorage)return}catch{
return}Dt()}}),window.addEventListener("pageshow",Dt),window.addEventListener("h\
ashchange",()=>{const e=location.hash.match(/^#day=(\d{1,2})$/);e&&J(Number(e[1]),
!1)}),window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("ch\
ange",j),window.addEventListener("resize",kt),window.addEventListener("pagehide",
k),document.addEventListener("visibilitychange",()=>{document.hidden&&(k(),clearTimeout(
Ne)),document.hidden||(me(),dt(),ie())}),j(),P(),ce(),kt(),Ke(),Ht(),ie(),typeof window.
ResizeObserver=="function"&&new window.ResizeObserver(kt).observe(o(".hero"));const ha=location.
hash.match(/^#day=(\d{1,2})$/);ha&&J(Number(ha[1]),!1),Vt=!0,He()})();
