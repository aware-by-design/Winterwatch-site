window.WINTERWATCH_PUBLISHED_THROUGH=3;window.WINTERWATCH_LESSONS=[{"id":1,"titl\
e":"Even the fridge needs a firewall","short":"The fridge attack","category":"ot",
"icon":"snowflake","kind":"Observed incidents","minutes":6,"summary":"ENISA repo\
rts refrigeration incidents in EU countries from 11 October 2026, with a renewed\
 wave on 1–2 November. CERT-FR identifies affected controller families; internet\
-facing management is a central exposure. On 9 November, French authorities attr\
ibuted the 11–12 October attacks on French refrigeration controllers to Iran-lin\
ked cyber units. This does not establish the entry route for every affected EU i\
nstallation.","failure":"A physical business process depended on remotely reacha\
ble management. An exposed controller can become a route to unsafe configuration\
 changes.","takeaway":"Protect the cold chain like a critical system.","timeline":[
["11 Oct 2026","Incidents begin, according to ENISA."],["12–16 Oct","CERT-FR p\
ublishes and updates its controller alert."],["1–2 Nov","A new incident wave i\
s recorded."],["4 Nov","ENISA issues a coordinated statement."],["9 Nov","French\
 authorities attribute the French attacks to Iran-linked cyber units."]],"lenses":{
"technical":"Map controller management paths, remove direct internet exposure, a\
nd broker supplier access through a protected gateway.","business":"Name an acco\
untable cold-chain owner. Fund supported controllers and an alternative operatin\
g plan.","operations":"Verify setpoints, defrost schedules and alarms against an\
 approved baseline with the refrigeration engineer."},"steps":["Collect firewall\
 flows, remote-access logs and controller configuration changes; add an asset an\
d supplier owner.","Deny direct public management; allow approved maintenance th\
rough a secured gateway. Apply supported firmware and unique credentials.","Rout\
e an unexpected setpoint, defrost or alarm-disable change to both the SOC and th\
e on-duty facilities lead."],"logic":"WHEN controller_configuration_changes\nAND \
(no_approved_change OR source_not_approved)\nTHEN alert SOC + facilities; preserv\
e old/new values","test":"Replay a synthetic configuration-change event in a tes\
t SIEM. Never change a live fridge temperature to test an alert.","noise":"Sched\
uled maintenance and approved defrost changes. Missing logs require independent \
temperature monitoring.","response":["Facilities · Check independent temperature\
 readings and protect goods using the approved safety procedure.","Network team \
· Remove unsafe remote exposure in coordination with facilities and the service \
provider.","SOC · Preserve configuration, access logs and the incident timeline;\
 investigate related controllers.","Incident lead · Restore a trusted configurat\
ion, validate alarms, and assess supplier and authority notifications."],"source\
s":["enisa","fridge","cold","fridgeAttribution"],"frameworks":[{"code":"NIST · D\
etect / Respond / Recover","source":"nistIR","why":"Connect technical signals wi\
th facilities, safe containment and monitored recovery."},{"code":"ENISA · suppl\
y-chain and incident handling","source":"enisaGuide","why":"A customer and its m\
aintenance supplier need shared operational evidence."}],"contexts":["customer",
"work"]},{"id":2,"title":"Before you trust an AI supplier","short":"Choose your \
supplier","category":"governance","icon":"key","kind":"Customer–supplier learnin\
g case","minutes":5,"summary":"A customer buying AI support needs to assess the \
actual service: processing purpose, controller / processor roles, access, sub-pr\
ocessors, security evidence and exit. NIS2, GDPR, DORA and the AI Act have diffe\
rent scopes and responsibilities. Outsourcing does not erase the customer’s own \
applicable duties.","failure":"A supplier certificate or sales promise is treate\
d as a substitute for service-specific evidence and allocated responsibilities.",
"takeaway":"Buy evidence and a usable handoff, not a blanket promise.","timeline":[
["Before buying","Map processing purpose, controller / processor roles, AI use a\
nd service dependencies."],["Before connecting","Agree security, sub-processor, \
incident-assistance, audit and exit arrangements."],["During the service","Revie\
w changes to data use, supplier chain and access."],["At incident or exit","Use \
the agreed handoff, revoke access and verify return or deletion."]],"lenses":{"t\
echnical":"Review service-specific access, data flows, sub-processors, logs and \
tested revocation. Confirm that security evidence covers your service.","busines\
s":"Allocate applicable customer and supplier duties. Agree usable incident assi\
stance, evidence, continuity and exit terms before buying.","operations":"Know t\
he service owner, approved data uses, security contact and escalation route. Rev\
iew changes rather than relying on the original sales promise."},"steps":["Docum\
ent customer / supplier roles, processing purpose, data locations, sub-processor\
s, access and AI use before onboarding.","Agree applicable security, incident-as\
sistance, evidence / audit, data-return and exit terms; validate against the act\
ual service and applicable law.","Test revocation and data export with synthetic\
 records and an agreed scope."],"logic":"WHEN supplier_service_or_data_use_chang\
es\nTHEN reassess roles + permissions + sub_suppliers\nREQUIRE owned review + upda\
ted contract / control evidence","test":"Use a fictional service proposal and sy\
nthetic records. Evaluate the contract and revoke a test integration in an autho\
rised test environment.","noise":"A certificate’s scope may differ from your pur\
chased service. GDPR, NIS2, DORA and AI Act roles must be assessed separately.",
"response":["Service owner · Record affected functions, data and dependencies.",
"Supplier manager · Use the agreed security contact and obtain facts, containmen\
t actions and update times.","Privacy / regulatory owner · Assess controller / p\
rocessor roles and applicable notifications.","Operations · Activate continuity \
or exit options and validate restored service."],"sources":["gdpr","nis","dora",
"aiLaw"],"frameworks":[{"code":"GDPR · Articles 28, 32 and 33(2)","source":"gdp\
r","why":"Allocate processing instructions, security and breach assistance."},{"\
code":"NIS2 · Article 21(2)(d)","source":"nis","why":"Review direct supplier an\
d service-provider security."},{"code":"DORA · Articles 28–30","source":"dora",
"why":"Covered financial entities retain responsibility and need appropriate sup\
plier terms."}],"contexts":["customer","supplier","work"]},{"id":3,"title":"One \
token, many open doors","short":"One token, many doors","category":"cyber","icon":"\
key","kind":"Observed campaign","minutes":6,"summary":"GTIG reports that comprom\
ised Salesloft Drift OAuth tokens were used to export Salesforce data on 8–18 Au\
gust 2025. Its 28 August update expanded concern to other connected integrations\
. The actor searched stolen data for additional secrets; GTIG says this did not \
stem from a core Salesforce vulnerability.","failure":"A trusted integration and\
 credentials stored in business records expanded the blast radius.","takeaway":"\
Treat integrations as privileged identities.","timeline":[["8–18 Aug 2025","Cu\
stomer Salesforce data is accessed and exported."],["20 Aug","Drift access and r\
efresh tokens are revoked."],["28 Aug","GTIG expands guidance to all connected a\
uthentication tokens."]],"lenses":{"technical":"Inventory OAuth grants, export A\
PI audit events, and hunt for downstream use of secrets in exposed records.","bu\
siness":"Ask each SaaS owner which services and data their integrations can reac\
h.","operations":"Practise disabling a connector while keeping a manual business\
 workflow available."},"steps":["Ingest OAuth grant, API export and connector-ad\
min logs into the SIEM.","Alert when an integration identity exports an unusual \
volume of records or accesses new objects; baseline per application.","Revoke af\
fected tokens, rotate exposed downstream secrets, and verify that replacement sc\
opes are necessary."],"logic":"WHEN integration_export_volume > application_base\
line\nOR integration_accesses_new_sensitive_object\nTHEN alert app owner + SOC; at\
tach grant and token metadata","test":"Generate a small synthetic export in a te\
st tenant and verify that the alert includes the app identity.","noise":"Backfil\
ls and migrations; approve them with owners rather than suppressing all connecto\
r traffic.","response":["SaaS owner · Revoke the affected integration grants and\
 preserve audit logs.","SOC · Scope objects, records, time windows and downstrea\
m secrets.","Secret owners · Rotate exposed keys and investigate their use.","P\
rivacy / communications · Assess affected data, contracts, and applicable report\
ing duties."],"sources":["drift"],"frameworks":[{"code":"NIST · Detect / Respond",
"source":"nistIR","why":"Correlate integration activity and contain the identity\
 actually used."},{"code":"GDPR · processor assistance","source":"gdpr","why":"\
Assess data exposure and notify the correct controller where applicable."}],"con\
texts":["supplier","customer","work"]},{"id":4,"short":"Supply-chain surprise","\
category":"cyber","contexts":["supplier","work"],"title":"Open Winterwatch door \
4","takeaway":"Join NESTOR for the daily learning activity."},{"id":5,"short":"B\
eyond the patch","category":"cyber","contexts":["work","supplier"],"title":"Open\
 Winterwatch door 5","takeaway":"Join NESTOR for the daily learning activity."},
{"id":6,"short":"The familiar login","category":"privacy","contexts":["home","cu\
stomer","work"],"title":"Open Winterwatch door 6","takeaway":"Join NESTOR for th\
e daily learning activity."},{"id":7,"short":"Break the heist chain","category":"\
ai","contexts":["finance","work","supplier","customer"],"title":"Open Winterwatc\
h door 7","takeaway":"Join NESTOR for the daily learning activity."},{"id":8,"sh\
ort":"Was that really the boss?","category":"ai","contexts":["finance","work","c\
ustomer","home"],"title":"Open Winterwatch door 8","takeaway":"Join NESTOR for t\
he daily learning activity."},{"id":9,"short":"An unusually fast intruder","cate\
gory":"ai","contexts":["finance","work"],"title":"Open Winterwatch door 9","take\
away":"Join NESTOR for the daily learning activity."},{"id":10,"short":"The assi\
stant with a key","category":"ai","contexts":["work","supplier","customer"],"tit\
le":"Open Winterwatch door 10","takeaway":"Join NESTOR for the daily learning ac\
tivity."},{"id":11,"short":"The stranger in the photo","category":"ai","contexts":[
"finance","customer","work"],"title":"Open Winterwatch door 11","takeaway":"Join\
 NESTOR for the daily learning activity."},{"id":12,"short":"Before you press pa\
ste","category":"privacy","contexts":["home","work","customer"],"title":"Open Wi\
nterwatch door 12","takeaway":"Join NESTOR for the daily learning activity."},{"\
id":13,"short":"When does the clock start?","category":"privacy","contexts":["cu\
stomer","supplier","work"],"title":"Open Winterwatch door 13","takeaway":"Join N\
ESTOR for the daily learning activity."},{"id":14,"short":"The first warning","c\
ategory":"governance","contexts":["customer","supplier","work"],"title":"Open Wi\
nterwatch door 14","takeaway":"Join NESTOR for the daily learning activity."},{"\
id":15,"short":"When a supplier goes quiet","category":"governance","contexts":[
"finance","customer","supplier","work"],"title":"Open Winterwatch door 15","take\
away":"Join NESTOR for the daily learning activity."},{"id":16,"short":"How long\
 will it last?","category":"ot","contexts":["customer","supplier","home","work"],
"title":"Open Winterwatch door 16","takeaway":"Join NESTOR for the daily learnin\
g activity."},{"id":17,"short":"A date for your diary","category":"governance","\
contexts":["customer","supplier","work"],"title":"Open Winterwatch door 17","tak\
eaway":"Join NESTOR for the daily learning activity."},{"id":18,"short":"Who get\
s the final say?","category":"ai","contexts":["work","home","customer"],"title":"\
Open Winterwatch door 18","takeaway":"Join NESTOR for the daily learning activit\
y."},{"id":19,"short":"The invoice next door","category":"cyber","contexts":["cu\
stomer","supplier","work","home"],"title":"Open Winterwatch door 19","takeaway":"\
Join NESTOR for the daily learning activity."},{"id":20,"short":"A note for the \
assistant","category":"ai","contexts":["finance","supplier","customer","work"],"\
title":"Open Winterwatch door 20","takeaway":"Join NESTOR for the daily learning\
 activity."},{"id":21,"short":"The missed alarm","category":"privacy","contexts":[
"customer","supplier","work","home"],"title":"Open Winterwatch door 21","takeawa\
y":"Join NESTOR for the daily learning activity."},{"id":22,"short":"Who gets th\
e call?","category":"governance","contexts":["customer","supplier","work","finan\
ce"],"title":"Open Winterwatch door 22","takeaway":"Join NESTOR for the daily le\
arning activity."},{"id":23,"short":"A warning lands","category":"cyber","contex\
ts":["customer","supplier","work"],"title":"Open Winterwatch door 23","takeaway":"\
Join NESTOR for the daily learning activity."},{"id":24,"short":"One last winter\
 challenge","category":"cyber","contexts":["home","work","customer","supplier","\
finance"],"title":"Open Winterwatch door 24","takeaway":"Join NESTOR for the dai\
ly learning activity."}];window.WINTERWATCH_DATES=[{"date":"2026-12-02","name":"\
AI Act: specified synthetic-content transition and new prohibitions","detail":"S\
cope-specific Article 50(2) transition for certain pre-existing systems; check a\
mended rules.","source":"aiDates"},{"date":"2027-08-02","name":"AI Act: pre-Augu\
st 2025 GPAI models","detail":"Article 111(3): providers of general-purpose AI m\
odels placed on the market before 2 August 2025 must comply with applicable mode\
l obligations by this date.","source":"aiLaw"},{"date":"2027-08-02","name":"AI r\
egulatory sandboxes: national milestone","detail":"Amended Article 57(1) sets th\
is deadline. Each Member State must have at least one operational national sandb\
ox. Competent authorities may establish one jointly.","source":"aiSandboxLaw"},{
"date":"2027-12-02","name":"AI Act: Annex III high-risk rules","detail":"Amended\
 timeline following AI Omnibus.","source":"aiDates"},{"date":"2027-12-11","name":"\
CRA: main application and relevant steward reporting","detail":"Product scope an\
d organisation role must be assessed.","source":"craDates"},{"date":"2028-08-02",
"name":"AI Act: Annex I product-embedded high-risk rules","detail":"Amended time\
line for relevant regulated products.","source":"aiDates"}];window.WINTERWATCH_SOURCES=
{"csirts":{"title":"CSIRTs Network · members","org":"EU CSIRTs Network","url":"\
https://csirtsnetwork.eu/","kind":"National CSIRT routing directory","activity":"\
Find the CSIRT for a fictional entity’s country and verify its current secure re\
porting channel."},"dpas":{"title":"Our members · supervisory authorities","org":"\
European Data Protection Board","url":"https://www.edpb.europa.eu/about-edpb/our\
-members_en","kind":"EU / EEA data-protection authority directory","activity":"F\
ind the competent supervisory authority, then confirm its breach-reporting form \
and out-of-hours process."},"cra":{"title":"Cyber Resilience Act reporting oblig\
ations","org":"European Commission · current guidance","url":"https://digital-s\
trategy.ec.europa.eu/en/policies/cra-reporting","kind":"Official implementation \
guidance","activity":"Compare final-report timing for an actively exploited vuln\
erability with timing for a severe incident."},"aiNational":{"title":"AI Act nat\
ional resources and authorities","org":"European Commission · AI Act Service Des\
k","url":"https://ai-act-service-desk.ec.europa.eu/en/national-resources","kind":"\
National resource directory; identify the competent authority","activity":"Find \
the authority for the country and issue. A helpdesk, market-surveillance authori\
ty, DPA and CSIRT have different roles."},"police":{"title":"National online cyb\
ercrime reporting routes","org":"Europol","url":"https://www.europol.europa.eu/r\
eport-a-crime/report-cybercrime-online","kind":"National law-enforcement routing\
 directory","activity":"Identify the appropriate national police route. Criminal\
 reporting does not automatically replace regulatory notification."},"nistIR":{"\
title":"NIST SP 800-61 Rev. 3: incident response","org":"NIST · final 3 Apr 2025",
"url":"https://csrc.nist.gov/pubs/sp/800/61/r3/final","kind":"CSF 2.0 incident-r\
esponse recommendations","activity":"Read how Detect, Respond and Recover are su\
pported by preparation and continuous improvement; the six functions are not a m\
andatory linear checklist."},"gdpr":{"title":"GDPR · Articles 5, 28, 32–34","\
org":"EU · Regulation 2016/679","url":"https://eur-lex.europa.eu/eli/reg/2016/6\
79/oj/eng","kind":"Regulation · scope-dependent duties","excerpt":"not later th\
an 72 hours","excerptAt":"Article 33(1), within a longer conditional reporting d\
uty","activity":"Read Article 33(1)–(5) and Article 34. Distinguish risk, high r\
isk, awareness, and processor escalation."},"nis":{"title":"NIS2 · Articles 21 a\
nd 23","org":"EU · Directive 2022/2555","url":"https://eur-lex.europa.eu/legal-\
content/EN/TXT/?uri=CELEX:32022L2555","kind":"Directive · national implementatio\
n matters","excerpt":"basic cyber hygiene practices and cybersecurity training",
"excerptAt":"Article 21(2)(g)","activity":"Read the significant-incident thresho\
ld and reporting sequence. Find the national rules and authority for your actual\
 entity."},"dora":{"title":"DORA · Articles 28–30","org":"EU · Regulation 202\
2/2554","url":"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2\
554","kind":"Regulation · covered financial entities","excerpt":"shall be clear\
ly allocated and set out in writing","excerptAt":"Article 30(1), rights and obli\
gations","activity":"Read the contract provisions. Find the evidence needed for \
an exit rehearsal with a critical ICT supplier."},"craLaw":{"title":"Cyber Resil\
ience Act · Annex I","org":"EU · Regulation 2024/2847","url":"https://eur-lex.\
europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R2847","kind":"Regulation · phase\
d application","excerpt":"a secure by default configuration","excerptAt":"Annex \
I, Part I, point 2(b)","activity":"Read Annex I’s vulnerability-handling require\
ments. Identify evidence a customer should request from a product supplier."},"a\
iLaw":{"title":"AI Act · current consolidated text","org":"EU · Regulation 2024\
/1689; consolidated 27 Jul 2026","url":"https://eur-lex.europa.eu/eli/reg/2024/1\
689/2026-07-27/eng","kind":"Regulation · amended implementation","excerpt":"mac\
hine-readable format","excerptAt":"Article 50(2), marking synthetic outputs","ac\
tivity":"Identify whether a fictional workflow is a provider or deployer activit\
y, and whether Article 50 applies."},"csf":{"title":"The NIST Cybersecurity Fram\
ework (CSF) 2.0","org":"NIST · Feb 2024","url":"https://nvlpubs.nist.gov/nistpu\
bs/CSWP/NIST.CSWP.29.pdf","kind":"Voluntary outcome-based framework","excerpt":"\
GOVERN","activity":"Compare a current and target profile. Choose an outcome, an \
owner, and a measurable evidence gap."},"rmf":{"title":"AI Risk Management Frame\
work 1.0","org":"NIST · Jan 2023","url":"https://nvlpubs.nist.gov/nistpubs/ai/N\
IST.AI.100-1.pdf","kind":"Voluntary framework","excerpt":"GOVERN, MAP, MEASURE, \
and MANAGE","activity":"Map a support chatbot to the four core functions. Includ\
e human escalation and model-change testing."},"owaspApi":{"title":"OWASP API Se\
curity Top 10 · 2023","org":"OWASP · API1, API8 and API10","url":"https://owas\
p.org/projects/api-security-project","kind":"Application-security risk reference\
 · CC BY-SA 4.0","excerpt":"Broken Object Level Authorization","activity":"Read\
 API1:2023. Explain why signing in does not authorise access to every record ide\
ntifier."},"owaspPrompt":{"title":"OWASP LLM01:2025 Prompt Injection","org":"OWA\
SP GenAI Security Project","url":"https://genai.owasp.org/llmrisk/llm01-prompt-i\
njection/","kind":"Risk / mitigation reference · CC BY-SA 4.0","excerpt":"Requi\
re human approval for high-risk actions","activity":"Read indirect prompt inject\
ion and mitigation. Explain what enforces the boundary when a retrieved document\
 contains instructions."},"enisaGuide":{"title":"NIS2 technical implementation g\
uidance","org":"ENISA · 26 Jun 2025","url":"https://www.enisa.europa.eu/publica\
tions/nis2-technical-implementation-guidance","kind":"Guidance for specified dig\
ital sectors under Implementing Regulation 2024/2690","activity":"Read supply-ch\
ain security and incident handling examples. Check sector scope before treating \
an example as an applicable requirement."},"doraClock":{"title":"DORA incident-r\
eporting time limits","org":"EU · Delegated Regulation 2025/301, Article 5","ur\
l":"https://eur-lex.europa.eu/eli/reg_del/2025/301/oj/eng","kind":"Binding deleg\
ated regulation","activity":"Read Article 5(1)–(2) for the standard clocks and l\
ate classification. Check Article 5(4)–(6) for weekend and bank holiday rules, e\
xclusions and authority decisions."},"aiDates":{"title":"AI Act implementation t\
imeline, including AI Omnibus","org":"European Commission · current service desk",
"url":"https://ai-act-service-desk.ec.europa.eu/en/ai-act/eu-ai-act-implementati\
on-timeline","kind":"Official amended implementation timeline","activity":"Compa\
re the December 2027 Annex III milestone with the August 2028 Annex I milestone.\
 Classify one fictional use case."},"aiSandboxLaw":{"title":"AI Act · amended Ar\
ticle 57(1)","org":"EU · Regulation 2026/1744, Article 1(22)(a)","url":"https:/\
/eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/pdf","kind":"Binding amendment · nat\
ional AI regulatory sandboxes","activity":"Read Article 1(22)(a). Find the 2 Aug\
ust 2027 operational deadline and the option for competent authorities to establ\
ish a sandbox jointly."},"craDates":{"title":"CRA implementation timeline","org":"\
European Commission","url":"https://digital-strategy.ec.europa.eu/en/factpages/c\
yber-resilience-act-implementation","kind":"Official milestones","activity":"Mar\
k already-applicable reporting duties separately from the December 2027 main req\
uirements."},"countryDe":{"title":"Germany: current BSIG and NIS2 commencement",
"org":"Federal German statute · amended 22 Oct 2026","url":"https://www.gesetze\
-im-internet.de/bsig_2025/BSIG.pdf","kind":"National enacted law · sections 32–3\
3","activity":"Read registration and reporting triggers, scope exclusions and th\
e current BSI route."},"countryBe":{"title":"Belgium: NIS2 assessment and certif\
ication milestones","org":"CCB · official FAQ","url":"https://atwork.safeonweb.\
be/frequently-asked-questions-faq-nis2-and-cyberfundamentals","kind":"National a\
uthority guidance · pathway-specific milestones","activity":"Compare CyFun, ISO\
 and direct-inspection pathways. Do not confuse an assessment milestone with a r\
eporting grace period."},"countryIt":{"title":"Italy: NIS2 implementation decree",
"org":"Gazzetta Ufficiale · Legislative Decree 138/2024","url":"https://www.gaz\
zettaufficiale.it/eli/id/2024/10/01/24G00155/SG","kind":"National enacted law","\
activity":"Identify the entity’s listing year and its applicable ACN communicati\
ons."},"italyCohort":{"title":"ACN Determination 127434/2026 · official document",
"org":"ACN · 13 Apr 2026 · published by MUR","url":"https://trasparenza.mur.go\
v.it/archiviofile/mur/Altri%20contenuti/Avvisi%20e%20News/DetACN_MisureSicurezza\
.v4_post.pdf","kind":"National authority determination · first-listed 2026 cohor\
t","activity":"Read Article 1 for first-listed 2026 entities. Confirm applicabil\
ity and later determinations with ACN."},"countryNl":{"title":"Netherlands: Cybe\
rbeveiligingswet commencement","org":"NCSC Netherlands · official guidance","ur\
l":"https://www.ncsc.nl/cyberbeveiligingswet-nis2","kind":"National authority gu\
idance · enacted 15 Aug 2026","activity":"Check scope, registration, sector rep\
orting and the central MijnNCSC route."},"franceStatus":{"title":"France: first-\
reading adoption, 17 Nov 2026","org":"Assemblée nationale · official legislative\
 update","url":"https://www.assemblee-nationale.fr/dyn/actualites-accueil-hub/ad\
option-du-projet-de-loi-relatif-a-la-resilience-des-infrastructures-critiques-et\
-au-renforcement-de-la-cybersecurite","kind":"Bill adopted at first reading; not\
 proof of commencement","activity":"Distinguish parliamentary adoption from prom\
ulgation and commencement. Check the final law and implementing texts before ass\
igning deadlines."},"countryIe":{"title":"Ireland: official NIS2 implementation \
guidance","org":"NCSC Ireland · national implementation guidance","url":"https:\
//ncsc.gov.ie/nis2/","kind":"Official implementation guidance; confirm final nat\
ional enactment","activity":"Check current transposition, scope and reporting gu\
idance; preparation guidance is not an enacted commencement date."},"countryEs":{
"title":"Spain: draft cybersecurity coordination law","org":"Ministry of the Int\
erior · 14 Jan 2025","url":"https://www.interior.gob.es/opencms/es/detalle/arti\
culo/El-Consejo-de-Ministros-aprueba-el-anteproyecto-de-Ley-de-Coordinacion-y-Go\
bernanza-de-la-Ciberseguridad/","kind":"Draft announcement; final NIS2 enactment\
 not verified in this review","activity":"Check BOE for the latest enacted posit\
ion and retain applicable existing reporting duties."},"countryFi":{"title":"Fin\
land: NIS2 and Cybersecurity Act","org":"Traficom / NCSC-FI · national guidance",
"url":"https://www.kyberturvallisuuskeskus.fi/en/our-activities/regulation-and-s\
upervision/nis2-european-union-cybersecurity-directive","kind":"National authori\
ty guidance · effective 8 Apr 2025","activity":"Find the relevant sector superv\
isor and significant-incident reporting service."},"snowflake":{"title":"UNC5537\
 customer-instance data theft","org":"Mandiant · 10 Jun 2024","url":"https://cl\
oud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-exto\
rtion","kind":"Incident investigation","activity":"Separate the customer identit\
y compromise from a breach of the provider’s enterprise environment. Identify tw\
o controls at the customer boundary."},"enisa":{"title":"EU refrigeration incide\
nts: joint statement","org":"ENISA · 4 Nov 2026","url":"https://www.enisa.europ\
a.eu/news/joint-statement-on-cyber-incidents-in-refrigeration-systems-across-the\
-eu","kind":"Authority statement","activity":"Compare the dates of the first inc\
idents and the renewed wave. Which assets in your organisation need an owner tod\
ay?"},"fridge":{"title":"Refrigeration controller incident alert","org":"CERT-FR\
 · updated 16 Oct 2026","url":"https://cert.cyber.gouv.fr/alerte/CERTFR-2026-AL\
E-012/","kind":"National CSIRT alert","activity":"Read the uncompromised and com\
promised equipment paths. Explain why a factory reset alone can leave the origin\
al exposure in place."},"cold":{"title":"Security incidents targeting remote ref\
rigeration controllers","org":"NCSC Ireland · 3 Nov 2026","url":"https://www.nc\
sc.gov.ie/pdfs/2611020249_Danfoss-Advisory.pdf","kind":"National advisory","acti\
vity":"Check the four configuration groups on page 3 against a fictional cold-st\
ore inventory."},"fridgeAttribution":{"title":"French attribution of refrigerati\
on-controller attacks","org":"French interministerial C4 / CERT-FR · 9 Nov 2026",
"url":"https://cert.cyber.gouv.fr/cti/CERTFR-2026-CTI-009/","kind":"National aut\
hority threat report and attribution","activity":"Distinguish the attribution of\
 the French activity from evidence about the entry route at each affected EU ins\
tallation."},"drift":{"title":"Data theft via Salesloft Drift","org":"Google Thr\
eat Intelligence Group · 26–28 Aug 2025","url":"https://cloud.google.com/blog\
/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift",
"kind":"Incident investigation","activity":"Read the 28 August update. Draw how \
one integration can reach more than one service."}};
