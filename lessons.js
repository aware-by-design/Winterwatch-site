window.WINTERWATCH_PUBLISHED_THROUGH=7;window.WINTERWATCH_LESSONS=[{"id":1,"titl\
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
texts":["supplier","customer","work"]},{"id":4,"title":"The gift hidden in a dep\
endency","short":"Supply-chain surprise","category":"cyber","icon":"gift","kind":"\
Observed supply-chain attack","minutes":6,"summary":"GitHub says it was notified\
 of Shai-Hulud on 14 September 2025. Compromised maintainer accounts distributed\
 malicious npm post-install scripts that stole secrets and propagated. Dependenc\
y installation was part of the attack surface.","failure":"Code fetched during a\
 routine build inherited access to valuable credentials.","takeaway":"Install de\
pendencies where production secrets cannot follow.","timeline":[["14 Sep 2025","\
GitHub is notified of the worm."],["Sep 2025","Malicious packages are removed an\
d ecosystem response begins."],["Your next build","Re-evaluate installation, pub\
lishing identity and runner trust."]],"lenses":{"technical":"Constrain install s\
cripts where compatible, isolate runners and use short-lived publishing identiti\
es.","business":"Ask whether build systems can publish, deploy and read producti\
on data with the same credentials.","operations":"Keep a dependency incident inv\
entory and a clean-runner recovery procedure."},"steps":["Record the package loc\
kfile, installation process, runner identity and outgoing connections.","Keep in\
stall jobs free of production secrets; minimise workflow permissions and review \
dependency changes.","Alert on install processes accessing credential files or p\
ublishing unexpected package versions."],"logic":"WHEN dependency_install_proces\
s\nAND (credential_store_read OR unexpected_outbound_destination\n     OR unapprov\
ed_package_publish)\nTHEN alert build owner; quarantine runner evidence","test":"\
Use dummy credential files and a local mock destination in an isolated runner.",
"noise":"Some legitimate build hooks run compilers or fetch binaries; baseline a\
pproved behaviour.","response":["Build owner · Stop affected jobs and preserve r\
unner and package evidence.","Security · Identify installed versions and systems\
 that executed them.","Credential owners · Revoke accessible secrets and inspect\
 downstream use.","Release lead · Rebuild on trusted runners and validate proven\
ance before release."],"sources":["npm"],"frameworks":[{"code":"NIST CSF · suppl\
y-chain risk","source":"csf","why":"Know dependencies and validate supplier and \
build controls."},{"code":"OWASP · supply-chain risk","source":"owaspAgency","w\
hy":"Minimise functionality and authority inherited by automation."}],"contexts":[
"supplier","work"]},{"id":5,"title":"Patched does not always mean clean","short":"\
Beyond the patch","category":"cyber","icon":"shield","kind":"Observed exploitati\
on","minutes":7,"summary":"Microsoft’s July 2025 ToolShell analysis describes ex\
ploitation of on-premises SharePoint, web-shell deployment and theft of ASP.NET \
machine keys. SharePoint Online was not affected by these vulnerabilities. Recov\
ery guidance includes comprehensive updates, machine-key rotation and restarting\
 IIS.","failure":"Exploitation could create persistence and expose signing mater\
ial that survives a simple patch.","takeaway":"Close the entry point and remove \
the foothold.","timeline":[["7 Jul 2025","Microsoft assesses attempted exploitat\
ion as early as this date."],["19 Jul","Microsoft publishes active-attack guidan\
ce."],["22–23 Jul","Technical analysis and recovery guidance expand."]],"lense\
s":{"technical":"Use current vendor recovery instructions, EDR hunting and key r\
otation alongside patching.","business":"Track exposure, investigation and recov\
ery confidence separately from patch completion.","operations":"Plan a recovery \
window, business fallback and evidence preservation before restart."},"steps":["\
Ingest IIS logs, ASPX file writes, EDR process trees and security-control health\
.","Alert on SharePoint worker processes creating suspicious script files or lau\
nching command shells.","Apply current supported updates and vendor recovery gui\
dance; rotate keys and restart IIS as instructed."],"logic":'WHEN parent_process\
 == "w3wp.exe"\nAND (child_is_unexpected_shell OR unexpected_ASPX_write)\nTHEN inv\
estigate on-premises SharePoint host',"test":"Replay an authorised synthetic pro\
cess-tree fixture; do not deploy a web shell.","noise":"Administrative activity \
can spawn tools. Restrict exceptions to documented maintenance.","response":["SO\
C · Preserve host, web and identity evidence.","Platform owner · Contain the af\
fected host and assess lateral movement.","Recovery lead · Patch, eradicate pers\
istence, rotate exposed keys and follow current restart guidance.","Service owne\
r · Validate functionality and monitored recovery before reopening access."],"s\
ources":["shell","mde"],"hunt":{"title":"Microsoft Defender XDR · read-only hunt\
ing example","setup":"Relevant hosts must be onboarded to Defender for Endpoint,\
 and DeviceProcessEvents must contain data. Run in Advanced Hunting, limit to yo\
ur SharePoint asset group, review legitimate IIS activity, then tune. This query\
 has not been executed against a live tenant.","code":'DeviceProcessEvents\n| whe\
re Timestamp > ago(1d)\n| where InitiatingProcessFileName =~ "w3wp.exe"\n| where F\
ileName in~ ("cmd.exe", "powershell.exe", "pwsh.exe")\n| project Timestamp, Devic\
eName, InitiatingProcessFileName, FileName, ProcessCommandLine\n| order by Timest\
amp desc'},"frameworks":[{"code":"NIST · Detect / Respond / Recover","source":"\
nistIR","why":"Use evidence to distinguish containment, eradication and recovery\
."}],"contexts":["work","supplier"]},{"id":6,"title":"A stolen password is still\
 a key","short":"The familiar login","category":"privacy","icon":"snowflake","ki\
nd":"Observed customer breaches","minutes":6,"summary":"Mandiant’s June 2024 UNC\
5537 investigation traced customer Snowflake compromises to stolen customer cred\
entials. The impacted accounts did not have MFA enabled. Still-valid stolen cred\
entials and missing network allowlists also contributed to the campaign. It foun\
d no evidence that the access originated from a breach of Snowflake’s enterprise\
 environment.","failure":"Valid credentials, insufficient authentication control\
s and data access enabled theft.","takeaway":"Secure the identity that can reach\
 the data.","timeline":[["Apr 2024","Mandiant investigates a customer instance c\
ompromise."],["22 May","A broader campaign is identified."],["30 May","Snowflake\
 publishes hardening guidance."],["10 Jun","Mandiant publishes its investigation\
."]],"lenses":{"technical":"Enforce strong MFA for people, scoped workload authe\
ntication and network restrictions appropriate to the service.","business":"Requ\
est evidence of identity controls and data-access boundaries in the customer env\
ironment.","operations":"Track dormant accounts, contractor offboarding and unus\
ual exports."},"steps":["Collect authentication, query and export logs with iden\
tity and source context.","Correlate new-source login with unusual access to sen\
sitive datasets or bulk export.","Review service-account privileges, MFA excepti\
ons and network policy with the data owner."],"logic":"WHEN successful_login_fro\
m_new_source\nFOLLOWED BY sensitive_data_export_above_baseline\nWITHIN 30 minutes\n\
THEN alert identity owner + data owner","test":"Replay synthetic login and expor\
t events; use a dummy dataset only.","noise":"Approved analytics jobs, travel an\
d scheduled exports; thresholds need per-workload tuning.","response":["Identity\
 team · Disable or restrict the identity and revoke active access.","SOC · Inve\
stigate endpoint credential theft and account history.","Data owner · Scope acce\
ssed datasets and recipients.","Privacy lead · Assess people’s risk and record t\
he notification decision."],"sources":["snowflake","hygiene"],"frameworks":[{"co\
de":"NIST · Protect / Detect","source":"csf","why":"Strong identity and access \
monitoring protect everyday customers."}],"contexts":["home","customer","work"]},
{"id":7,"title":"The Binance heist: break the chain","short":"Break the heist ch\
ain","category":"ai","icon":"star","kind":"Preliminary incident report","minutes":8,
"summary":"Binance’s 3 November 2026 initial report links tampered tooling, a fa\
ke recruitment assignment, an internal AI tool used as a springboard, deployment\
 credentials and wallet-signing abuse. The investigation is ongoing. The choices\
 here are proposed defensive interruption points, not claims that one specific c\
ontrol would have prevented the incident.","failure":"Trust and authority crosse\
d developer devices, internal AI tooling, deployment and signing boundaries. Exi\
sting on-chain authorisations complicated containment.","takeaway":"Follow the a\
uthority across every handoff.","timeline":[["June 2026","Tampered developer too\
ling reaches a wallet engineer; the detected incident also exposes team context."],
["September 2026","A fake recruitment assignment compromises another work device\
."],["20 Oct 2026","An internal AI tool becomes a springboard; a deployment toke\
n is found."],["29 Oct · before transfers","Stolen authority reaches deployment\
 and wallet-signing operations."],["29 Oct · 21:05–21:09 CET","First reported\
 XRP outflows; source times are 20:05–20:09 UTC."],["29–30 Oct","Multiple as\
sets and on-chain delegations extend the incident; withdrawal suspension alone i\
s insufficient."],["30 Oct · 00:56 CET","The last unauthorised transfer finalis\
es, according to the report."],["30 Oct · 01:10 CET","A new authorisation clear\
s the cited wallet delegation."],["3 Nov 2026","Binance publishes preliminary fi\
ndings. Times above are CET; UTC is retained where shown."]],"lenses":{"technica\
l":"Correlate endpoint integrity, AI-tool identity, deployment grants, signing r\
equests and delegated permissions. Use scoped, short-lived authority.","business":"\
Treat developer tooling, AI services and custody suppliers as connected dependen\
cies. Agree who can contain each authority.","operations":"Verify interview task\
s, tool distribution and escalation routes. Rehearse how containment works when \
a service pause does not revoke delegated rights."},"steps":["Collect endpoint, \
developer-tool integrity, internal AI access, deployment and signing events with\
 common identity and time context.","Constrain developer evaluation, internal AI\
 grants and deployment credentials; keep high-impact signing policy independentl\
y enforced.","Alert on unusual cross-boundary sequences and prepare approved cus\
tody / delegated-authorisation containment procedures."],"logic":"WHEN unusual_e\
ndpoint_or_tool_change\nFOLLOWED BY unexpected_AI_identity_use\nAND privileged_dep\
loyment_or_signing\nTHEN correlate incident + validate authority + escalate","te\
st":"Replay synthetic endpoint, AI-access, deployment and signing events. Use an\
 authorised isolated environment; never test on real custody assets.","noise":"L\
egitimate releases and engineering work need context. The report does not establ\
ish a particular prompt-injection payload or prove every proposed control was ab\
sent.","response":["SOC · Preserve and correlate endpoint, AI, deployment and si\
gning evidence.","Identity / platform owners · Restrict affected credentials and\
 deployment authority.","Custody / operations · Follow approved containment for \
signing and delegated permissions; coordinate asset-freezing partners.","Inciden\
t lead · Assess customer, supplier, legal, regulatory and law-enforcement handof\
fs; validate monitored recovery."],"sources":["binance","binanceFbi","nistIR","o\
waspAgency"],"frameworks":[{"code":"NIST · preparation through recovery","sourc\
e":"nistIR","why":"Link developer, AI, deployment and custody boundaries; improv\
e after the incident."},{"code":"OWASP LLM06 · excessive agency","source":"owas\
pAgency","why":"Review the authority of internal AI tooling without claiming a p\
articular unreported prompt-injection mechanism."},{"code":"Law enforcement and \
tracing","source":"binanceFbi","why":"Use appropriate criminal-reporting and ass\
et-tracing partners alongside applicable regulatory duties."}],"contexts":["fina\
nce","work","supplier","customer"]},{"id":8,"short":"Was that really the boss?",
"category":"ai","contexts":["finance","work","customer","home"],"title":"Open Wi\
nterwatch door 8","takeaway":"Join NESTOR for the daily learning activity."},{"i\
d":9,"short":"An unusually fast intruder","category":"ai","contexts":["finance",
"work"],"title":"Open Winterwatch door 9","takeaway":"Join NESTOR for the daily \
learning activity."},{"id":10,"short":"The assistant with a key","category":"ai",
"contexts":["work","supplier","customer"],"title":"Open Winterwatch door 10","ta\
keaway":"Join NESTOR for the daily learning activity."},{"id":11,"short":"The st\
ranger in the photo","category":"ai","contexts":["finance","customer","work"],"t\
itle":"Open Winterwatch door 11","takeaway":"Join NESTOR for the daily learning \
activity."},{"id":12,"short":"Before you press paste","category":"privacy","cont\
exts":["home","work","customer"],"title":"Open Winterwatch door 12","takeaway":"\
Join NESTOR for the daily learning activity."},{"id":13,"short":"When does the c\
lock start?","category":"privacy","contexts":["customer","supplier","work"],"tit\
le":"Open Winterwatch door 13","takeaway":"Join NESTOR for the daily learning ac\
tivity."},{"id":14,"short":"The first warning","category":"governance","contexts":[
"customer","supplier","work"],"title":"Open Winterwatch door 14","takeaway":"Joi\
n NESTOR for the daily learning activity."},{"id":15,"short":"When a supplier go\
es quiet","category":"governance","contexts":["finance","customer","supplier","w\
ork"],"title":"Open Winterwatch door 15","takeaway":"Join NESTOR for the daily l\
earning activity."},{"id":16,"short":"How long will it last?","category":"ot","c\
ontexts":["customer","supplier","home","work"],"title":"Open Winterwatch door 16",
"takeaway":"Join NESTOR for the daily learning activity."},{"id":17,"short":"A d\
ate for your diary","category":"governance","contexts":["customer","supplier","w\
ork"],"title":"Open Winterwatch door 17","takeaway":"Join NESTOR for the daily l\
earning activity."},{"id":18,"short":"Who gets the final say?","category":"ai","\
contexts":["work","home","customer"],"title":"Open Winterwatch door 18","takeawa\
y":"Join NESTOR for the daily learning activity."},{"id":19,"short":"The invoice\
 next door","category":"cyber","contexts":["customer","supplier","work","home"],
"title":"Open Winterwatch door 19","takeaway":"Join NESTOR for the daily learnin\
g activity."},{"id":20,"short":"A note for the assistant","category":"ai","conte\
xts":["finance","supplier","customer","work"],"title":"Open Winterwatch door 20",
"takeaway":"Join NESTOR for the daily learning activity."},{"id":21,"short":"The\
 missed alarm","category":"privacy","contexts":["customer","supplier","work","ho\
me"],"title":"Open Winterwatch door 21","takeaway":"Join NESTOR for the daily le\
arning activity."},{"id":22,"short":"Who gets the call?","category":"governance",
"contexts":["customer","supplier","work","finance"],"title":"Open Winterwatch do\
or 22","takeaway":"Join NESTOR for the daily learning activity."},{"id":23,"shor\
t":"A warning lands","category":"cyber","contexts":["customer","supplier","work"],
"title":"Open Winterwatch door 23","takeaway":"Join NESTOR for the daily learnin\
g activity."},{"id":24,"short":"One last winter challenge","category":"cyber","c\
ontexts":["home","work","customer","supplier","finance"],"title":"Open Winterwat\
ch door 24","takeaway":"Join NESTOR for the daily learning activity."}];window.WINTERWATCH_DATES=
[{"date":"2026-12-02","name":"AI Act: specified synthetic-content transition and\
 new prohibitions","detail":"Scope-specific Article 50(2) transition for certain\
 pre-existing systems; check amended rules.","source":"aiDates"},{"date":"2027-0\
8-02","name":"AI Act: pre-August 2025 GPAI models","detail":"Article 111(3): pro\
viders of general-purpose AI models placed on the market before 2 August 2025 mu\
st comply with applicable model obligations by this date.","source":"aiLaw"},{"d\
ate":"2027-08-02","name":"AI regulatory sandboxes: national milestone","detail":"\
Amended Article 57(1) sets this deadline. Each Member State must have at least o\
ne operational national sandbox. Competent authorities may establish one jointly\
.","source":"aiSandboxLaw"},{"date":"2027-12-02","name":"AI Act: Annex III high-\
risk rules","detail":"Amended timeline following AI Omnibus.","source":"aiDates"},
{"date":"2027-12-11","name":"CRA: main application and relevant steward reportin\
g","detail":"Product scope and organisation role must be assessed.","source":"cr\
aDates"},{"date":"2028-08-02","name":"AI Act: Annex I product-embedded high-risk\
 rules","detail":"Amended timeline for relevant regulated products.","source":"a\
iDates"}];window.WINTERWATCH_SOURCES={"csirts":{"title":"CSIRTs Network · member\
s","org":"EU CSIRTs Network","url":"https://csirtsnetwork.eu/","kind":"National \
CSIRT routing directory","activity":"Find the CSIRT for a fictional entity’s cou\
ntry and verify its current secure reporting channel."},"dpas":{"title":"Our mem\
bers · supervisory authorities","org":"European Data Protection Board","url":"h\
ttps://www.edpb.europa.eu/about-edpb/our-members_en","kind":"EU / EEA data-prote\
ction authority directory","activity":"Find the competent supervisory authority,\
 then confirm its breach-reporting form and out-of-hours process."},"cra":{"titl\
e":"Cyber Resilience Act reporting obligations","org":"European Commission · cur\
rent guidance","url":"https://digital-strategy.ec.europa.eu/en/policies/cra-repo\
rting","kind":"Official implementation guidance","activity":"Compare final-repor\
t timing for an actively exploited vulnerability with timing for a severe incide\
nt."},"aiNational":{"title":"AI Act national resources and authorities","org":"E\
uropean Commission · AI Act Service Desk","url":"https://ai-act-service-desk.ec\
.europa.eu/en/national-resources","kind":"National resource directory; identify \
the competent authority","activity":"Find the authority for the country and issu\
e. A helpdesk, market-surveillance authority, DPA and CSIRT have different roles\
."},"police":{"title":"National online cybercrime reporting routes","org":"Europ\
ol","url":"https://www.europol.europa.eu/report-a-crime/report-cybercrime-online",
"kind":"National law-enforcement routing directory","activity":"Identify the app\
ropriate national police route. Criminal reporting does not automatically replac\
e regulatory notification."},"nistIR":{"title":"NIST SP 800-61 Rev. 3: incident \
response","org":"NIST · final 3 Apr 2025","url":"https://csrc.nist.gov/pubs/sp/\
800/61/r3/final","kind":"CSF 2.0 incident-response recommendations","activity":"\
Read how Detect, Respond and Recover are supported by preparation and continuous\
 improvement; the six functions are not a mandatory linear checklist."},"gdpr":{
"title":"GDPR · Articles 5, 28, 32–34","org":"EU · Regulation 2016/679","url":"\
https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng","kind":"Regulation · scope-de\
pendent duties","excerpt":"not later than 72 hours","excerptAt":"Article 33(1), \
within a longer conditional reporting duty","activity":"Read Article 33(1)–(5) a\
nd Article 34. Distinguish risk, high risk, awareness, and processor escalation."},
"nis":{"title":"NIS2 · Articles 21 and 23","org":"EU · Directive 2022/2555","u\
rl":"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022L2555","kind":"\
Directive · national implementation matters","excerpt":"basic cyber hygiene pra\
ctices and cybersecurity training","excerptAt":"Article 21(2)(g)","activity":"Re\
ad the significant-incident threshold and reporting sequence. Find the national \
rules and authority for your actual entity."},"dora":{"title":"DORA · Articles 2\
8–30","org":"EU · Regulation 2022/2554","url":"https://eur-lex.europa.eu/lega\
l-content/EN/TXT/?uri=CELEX:32022R2554","kind":"Regulation · covered financial e\
ntities","excerpt":"shall be clearly allocated and set out in writing","excerptA\
t":"Article 30(1), rights and obligations","activity":"Read the contract provisi\
ons. Find the evidence needed for an exit rehearsal with a critical ICT supplier\
."},"craLaw":{"title":"Cyber Resilience Act · Annex I","org":"EU · Regulation 2\
024/2847","url":"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024\
R2847","kind":"Regulation · phased application","excerpt":"a secure by default \
configuration","excerptAt":"Annex I, Part I, point 2(b)","activity":"Read Annex \
I’s vulnerability-handling requirements. Identify evidence a customer should req\
uest from a product supplier."},"aiLaw":{"title":"AI Act · current consolidated \
text","org":"EU · Regulation 2024/1689; consolidated 27 Jul 2026","url":"https:\
//eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng","kind":"Regulation · amend\
ed implementation","excerpt":"machine-readable format","excerptAt":"Article 50(2\
), marking synthetic outputs","activity":"Identify whether a fictional workflow \
is a provider or deployer activity, and whether Article 50 applies."},"csf":{"ti\
tle":"The NIST Cybersecurity Framework (CSF) 2.0","org":"NIST · Feb 2024","url":"\
https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf","kind":"Voluntary outco\
me-based framework","excerpt":"GOVERN","activity":"Compare a current and target \
profile. Choose an outcome, an owner, and a measurable evidence gap."},"rmf":{"t\
itle":"AI Risk Management Framework 1.0","org":"NIST · Jan 2023","url":"https:/\
/nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf","kind":"Voluntary framework","e\
xcerpt":"GOVERN, MAP, MEASURE, and MANAGE","activity":"Map a support chatbot to \
the four core functions. Include human escalation and model-change testing."},"o\
waspApi":{"title":"OWASP API Security Top 10 · 2023","org":"OWASP · API1, API8 \
and API10","url":"https://owasp.org/projects/api-security-project","kind":"Appli\
cation-security risk reference · CC BY-SA 4.0","excerpt":"Broken Object Level A\
uthorization","activity":"Read API1:2023. Explain why signing in does not author\
ise access to every record identifier."},"owaspPrompt":{"title":"OWASP LLM01:202\
5 Prompt Injection","org":"OWASP GenAI Security Project","url":"https://genai.ow\
asp.org/llmrisk/llm01-prompt-injection/","kind":"Risk / mitigation reference · C\
C BY-SA 4.0","excerpt":"Require human approval for high-risk actions","activity":"\
Read indirect prompt injection and mitigation. Explain what enforces the boundar\
y when a retrieved document contains instructions."},"enisaGuide":{"title":"NIS2\
 technical implementation guidance","org":"ENISA · 26 Jun 2025","url":"https://\
www.enisa.europa.eu/publications/nis2-technical-implementation-guidance","kind":"\
Guidance for specified digital sectors under Implementing Regulation 2024/2690",
"activity":"Read supply-chain security and incident handling examples. Check sec\
tor scope before treating an example as an applicable requirement."},"doraClock":{
"title":"DORA incident-reporting time limits","org":"EU · Delegated Regulation 2\
025/301, Article 5","url":"https://eur-lex.europa.eu/eli/reg_del/2025/301/oj/eng",
"kind":"Binding delegated regulation","activity":"Read Article 5(1)–(2) for the \
standard clocks and late classification. Check Article 5(4)–(6) for weekend and \
bank holiday rules, exclusions and authority decisions."},"aiDates":{"title":"AI\
 Act implementation timeline, including AI Omnibus","org":"European Commission ·\
 current service desk","url":"https://ai-act-service-desk.ec.europa.eu/en/ai-act\
/eu-ai-act-implementation-timeline","kind":"Official amended implementation time\
line","activity":"Compare the December 2027 Annex III milestone with the August \
2028 Annex I milestone. Classify one fictional use case."},"aiSandboxLaw":{"titl\
e":"AI Act · amended Article 57(1)","org":"EU · Regulation 2026/1744, Article 1\
(22)(a)","url":"https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/pdf","kind":"\
Binding amendment · national AI regulatory sandboxes","activity":"Read Article \
1(22)(a). Find the 2 August 2027 operational deadline and the option for compete\
nt authorities to establish a sandbox jointly."},"craDates":{"title":"CRA implem\
entation timeline","org":"European Commission","url":"https://digital-strategy.e\
c.europa.eu/en/factpages/cyber-resilience-act-implementation","kind":"Official m\
ilestones","activity":"Mark already-applicable reporting duties separately from \
the December 2027 main requirements."},"countryDe":{"title":"Germany: current BS\
IG and NIS2 commencement","org":"Federal German statute · amended 22 Oct 2026",
"url":"https://www.gesetze-im-internet.de/bsig_2025/BSIG.pdf","kind":"National e\
nacted law · sections 32–33","activity":"Read registration and reporting trig\
gers, scope exclusions and the current BSI route."},"countryBe":{"title":"Belgiu\
m: NIS2 assessment and certification milestones","org":"CCB · official FAQ","ur\
l":"https://atwork.safeonweb.be/frequently-asked-questions-faq-nis2-and-cyberfun\
damentals","kind":"National authority guidance · pathway-specific milestones","\
activity":"Compare CyFun, ISO and direct-inspection pathways. Do not confuse an \
assessment milestone with a reporting grace period."},"countryIt":{"title":"Ital\
y: NIS2 implementation decree","org":"Gazzetta Ufficiale · Legislative Decree 13\
8/2024","url":"https://www.gazzettaufficiale.it/eli/id/2024/10/01/24G00155/SG","\
kind":"National enacted law","activity":"Identify the entity’s listing year and \
its applicable ACN communications."},"italyCohort":{"title":"ACN Determination 1\
27434/2026 · official document","org":"ACN · 13 Apr 2026 · published by MUR",
"url":"https://trasparenza.mur.gov.it/archiviofile/mur/Altri%20contenuti/Avvisi%\
20e%20News/DetACN_MisureSicurezza.v4_post.pdf","kind":"National authority determ\
ination · first-listed 2026 cohort","activity":"Read Article 1 for first-listed\
 2026 entities. Confirm applicability and later determinations with ACN."},"coun\
tryNl":{"title":"Netherlands: Cyberbeveiligingswet commencement","org":"NCSC Net\
herlands · official guidance","url":"https://www.ncsc.nl/cyberbeveiligingswet-n\
is2","kind":"National authority guidance · enacted 15 Aug 2026","activity":"Che\
ck scope, registration, sector reporting and the central MijnNCSC route."},"fran\
ceStatus":{"title":"France: first-reading adoption, 17 Nov 2026","org":"Assemblé\
e nationale · official legislative update","url":"https://www.assemblee-nationa\
le.fr/dyn/actualites-accueil-hub/adoption-du-projet-de-loi-relatif-a-la-resilien\
ce-des-infrastructures-critiques-et-au-renforcement-de-la-cybersecurite","kind":"\
Bill adopted at first reading; not proof of commencement","activity":"Distinguis\
h parliamentary adoption from promulgation and commencement. Check the final law\
 and implementing texts before assigning deadlines."},"countryIe":{"title":"Irel\
and: official NIS2 implementation guidance","org":"NCSC Ireland · national imple\
mentation guidance","url":"https://ncsc.gov.ie/nis2/","kind":"Official implement\
ation guidance; confirm final national enactment","activity":"Check current tran\
sposition, scope and reporting guidance; preparation guidance is not an enacted \
commencement date."},"countryEs":{"title":"Spain: draft cybersecurity coordinati\
on law","org":"Ministry of the Interior · 14 Jan 2025","url":"https://www.inter\
ior.gob.es/opencms/es/detalle/articulo/El-Consejo-de-Ministros-aprueba-el-antepr\
oyecto-de-Ley-de-Coordinacion-y-Gobernanza-de-la-Ciberseguridad/","kind":"Draft \
announcement; final NIS2 enactment not verified in this review","activity":"Chec\
k BOE for the latest enacted position and retain applicable existing reporting d\
uties."},"countryFi":{"title":"Finland: NIS2 and Cybersecurity Act","org":"Trafi\
com / NCSC-FI · national guidance","url":"https://www.kyberturvallisuuskeskus.f\
i/en/our-activities/regulation-and-supervision/nis2-european-union-cybersecurity\
-directive","kind":"National authority guidance · effective 8 Apr 2025","activi\
ty":"Find the relevant sector supervisor and significant-incident reporting serv\
ice."},"snowflake":{"title":"UNC5537 customer-instance data theft","org":"Mandia\
nt · 10 Jun 2024","url":"https://cloud.google.com/blog/topics/threat-intelligen\
ce/unc5537-snowflake-data-theft-extortion","kind":"Incident investigation","acti\
vity":"Separate the customer identity compromise from a breach of the provider’s\
 enterprise environment. Identify two controls at the customer boundary."},"enis\
a":{"title":"EU refrigeration incidents: joint statement","org":"ENISA · 4 Nov 2\
026","url":"https://www.enisa.europa.eu/news/joint-statement-on-cyber-incidents-\
in-refrigeration-systems-across-the-eu","kind":"Authority statement","activity":"\
Compare the dates of the first incidents and the renewed wave. Which assets in y\
our organisation need an owner today?"},"fridge":{"title":"Refrigeration control\
ler incident alert","org":"CERT-FR · updated 16 Oct 2026","url":"https://cert.c\
yber.gouv.fr/alerte/CERTFR-2026-ALE-012/","kind":"National CSIRT alert","activit\
y":"Read the uncompromised and compromised equipment paths. Explain why a factor\
y reset alone can leave the original exposure in place."},"cold":{"title":"Secur\
ity incidents targeting remote refrigeration controllers","org":"NCSC Ireland · \
3 Nov 2026","url":"https://www.ncsc.gov.ie/pdfs/2611020249_Danfoss-Advisory.pdf",
"kind":"National advisory","activity":"Check the four configuration groups on pa\
ge 3 against a fictional cold-store inventory."},"fridgeAttribution":{"title":"F\
rench attribution of refrigeration-controller attacks","org":"French interminist\
erial C4 / CERT-FR · 9 Nov 2026","url":"https://cert.cyber.gouv.fr/cti/CERTFR-2\
026-CTI-009/","kind":"National authority threat report and attribution","activit\
y":"Distinguish the attribution of the French activity from evidence about the e\
ntry route at each affected EU installation."},"drift":{"title":"Data theft via \
Salesloft Drift","org":"Google Threat Intelligence Group · 26–28 Aug 2025","u\
rl":"https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesfo\
rce-instances-via-salesloft-drift","kind":"Incident investigation","activity":"R\
ead the 28 August update. Draw how one integration can reach more than one servi\
ce."},"npm":{"title":"A more secure npm supply chain","org":"GitHub · Sep 2025",
"url":"https://github.blog/security/supply-chain-security/our-plan-for-a-more-se\
cure-npm-supply-chain/","kind":"Platform incident response","activity":"Find the\
 post-install script discussion. List which secrets an ordinary dependency insta\
llation can see."},"owaspAgency":{"title":"OWASP LLM06:2025 Excessive Agency","o\
rg":"OWASP GenAI Security Project","url":"https://genai.owasp.org/llmrisk/llm062\
025-excessive-agency/","kind":"Risk / mitigation reference · CC BY-SA 4.0","exc\
erpt":"excessive permissions","activity":"Read the email-assistant example. Deci\
de why reading a document should not automatically grant sending or payment auth\
ority."},"shell":{"title":"Active exploitation of on-premises SharePoint","org":"\
Microsoft Threat Intelligence · 22–23 Jul 2025","url":"https://www.microsoft.\
com/en-us/security/blog/2025/07/22/disrupting-active-exploitation-of-on-premises\
-sharepoint-vulnerabilities/","kind":"Vendor investigation and hunting guide","a\
ctivity":"Read the mitigation sequence, especially machine keys and IIS restart.\
 Why is patch status only one recovery signal?"},"mde":{"title":"Defender XDR De\
viceProcessEvents schema","org":"Microsoft Learn · current schema reference","u\
rl":"https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceproce\
ssevents-table","kind":"Official product documentation","activity":"Confirm host\
 onboarding and the schema, run the read-only example, then scope and tune it be\
fore considering an alert."},"hygiene":{"title":"Cybersecurity basics for small \
businesses","org":"NIST · current guidance","url":"https://www.nist.gov/itl/sma\
llbusinesscyber/cybersecurity-basics","kind":"Everyday security guidance","activ\
ity":"Choose one account, one device, and one recovery method. Check MFA, patchi\
ng, and a usable recovery path."},"binance":{"title":"Binance: 29 October 2026 i\
ncident, initial findings","org":"Binance · 3 Nov 2026 · preliminary affected-pa\
rty report","url":"https://www.binance.com/en/blog/community/3229153443759566763",
"kind":"Ongoing investigation; findings may change","activity":"Follow the prepa\
ration and containment sections. Identify which permissions remained effective a\
fter withdrawals stopped."},"binanceFbi":{"title":"FBI: Binance theft attributio\
n and reporting","org":"FBI · Oct 2026","url":"https://www.fbi.gov/investigate/\
cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack","kind":"\
Law-enforcement attribution / assistance","activity":"Read the reporting section\
. Distinguish tracing and freezing stolen assets from legal notification duties."}};
