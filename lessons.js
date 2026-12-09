window.WINTERWATCH_PUBLISHED_THROUGH=9;window.WINTERWATCH_LESSONS=[{"id":1,"titl\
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
nce","work","supplier","customer"]},{"id":8,"title":"When the CFO on screen is n\
ot the CFO","short":"Was that really the boss?","category":"ai","icon":"bell","k\
ind":"Bank-reported attempted fraud","minutes":5,"summary":"DNB’s 2026 report de\
scribes a January 2025 executive-impersonation attempt involving a manager at it\
s Singapore office. A suspicious invitation led to a controlled observation of m\
anipulated executive video and voice requesting payments. The report also descri\
bes a separate customer beneficiary-change attempt involving a deepfake. These a\
re reported attempts, not a claim that the bank’s core systems were breached.",
"failure":"Familiar faces and voices are mistaken for independent proof of ident\
ity and payment authority.","takeaway":"Verify the action through an established\
 independent route.","timeline":[["January 2025","A purported executive sends an\
 invitation through WhatsApp."],["During assessment","The suspicious meeting is \
recognised; DNB attends to understand the method."],["During the meeting","Manip\
ulated video and audio request payments; other apparent participants loop silent\
ly."],["2026 report","DNB publishes the case and a separate customer payment-div\
ersion example. Exact event days are not supplied."]],"lenses":{"technical":"Pre\
serve message, meeting, identity and payment-change evidence. Detect beneficiary\
 changes and departures from approved workflows.","business":"Give approvers per\
mission to pause urgent requests, including apparent executive requests. Require\
 independent payment evidence.","operations":"Use known contact details and esta\
blished authorisation. A second call on an attacker-supplied route is not indepe\
ndent verification."},"steps":["Retain the relevant message, meeting and payment\
-change evidence with appropriate access restrictions.","Require established cal\
lback and independent authorisation for beneficiary changes or exceptional payme\
nts.","Alert on approval-workflow deviations; train staff to pause apparent exec\
utive requests."],"logic":"WHEN beneficiary_change OR exceptional_payment_reques\
t\nAND independent_verification_missing\nTHEN hold action + contact authorised app\
rover through known route","test":"Use fictional names, a mock beneficiary and a\
 pre-agreed training call. Do not impersonate real executives in a live payment \
process.","noise":"A detector’s score, face or voice alone is not conclusive. Le\
gitimate urgent work still needs an approved exception process.","response":["Em\
ployee / approver · Pause the request and use established verification.","Fraud\
 / security team · Preserve relevant evidence and assess other recipients.","Ba\
nk / service liaison · Contact the associated bank promptly if a transfer may ha\
ve occurred; assess police reporting.","Incident lead · Coordinate internal, cus\
tomer and authority communications using known facts."],"sources":["dnb","nistIR"],
"frameworks":[{"code":"NIST · Protect / Detect / Respond","source":"nistIR","wh\
y":"Protect approval workflows, spot deviations and involve fraud and security t\
eams."},{"code":"Customer–supplier payment verification","source":"dnb","why":"\
Verify changed beneficiary details independently."}],"contexts":["finance","work",
"customer","home"]},{"id":9,"title":"When the attacker has an AI assistant","sho\
rt":"An unusually fast intruder","category":"ai","icon":"sparkle","kind":"Provid\
er investigation / assessment","minutes":6,"summary":"Anthropic reports detectin\
g an AI-orchestrated espionage campaign in September 2025 and disrupting it over\
 about ten days. Its November report describes attempted intrusions across rough\
ly thirty targets and a small number of successes. Attribution and automation es\
timates are provider assessments.","failure":"Faster, connected attack steps can\
 outrun isolated alerts and slow ownership handoffs.","takeaway":"Connect the si\
gnals before the attacker connects the systems.","timeline":[["Mid-Sep 2025","An\
thropic detects suspicious activity."],["Following ten days","Investigation, acc\
ount disruption and notifications."],["13 Nov","The provider publishes its repor\
t."]],"lenses":{"technical":"Correlate identity, endpoint, network and data-acce\
ss events; investigate chains rather than isolated hashes.","business":"Measure \
the time between a credible signal and an authorised containment decision.","ope\
rations":"Keep a staffed escalation path and a rehearsed way to suspend agent id\
entities."},"steps":["Link events by identity, workload, asset and short time wi\
ndows.","Alert on a sequence of unusual discovery, credential access and export \
behaviour.","Log agent tool calls and enforce separate, least-privilege service \
identities."],"logic":"WHEN unusual_discovery + credential_access + data_export\n\
SHARE identity_or_host WITHIN short_window\nTHEN raise correlated incident; requi\
re analyst assessment","test":"Replay a benign event sequence in a test workspac\
e.","noise":"Authorised security testing must have documented scope and a known \
schedule.","response":["SOC · Validate the correlated chain and preserve evidenc\
e.","Identity owner · Suspend compromised human or workload access.","Platform \
owner · Restrict sensitive tools and egress.","Incident lead · Coordinate affec\
ted services, suppliers and reporting assessment."],"sources":["espionage"],"fra\
meworks":[{"code":"NIST · Detect / Respond","source":"nistIR","why":"Correlate \
events and coordinate scoped response."},{"code":"NIST AI RMF · Govern / Manage",
"source":"rmf","why":"Assign authority, oversight and a way to stop compromised \
automation."}],"contexts":["finance","work"]},{"id":10,"short":"The assistant wi\
th a key","category":"ai","contexts":["work","supplier","customer"],"title":"Ope\
n Winterwatch door 10","takeaway":"Join NESTOR for the daily learning activity."},
{"id":11,"short":"The stranger in the photo","category":"ai","contexts":["financ\
e","customer","work"],"title":"Open Winterwatch door 11","takeaway":"Join NESTOR\
 for the daily learning activity."},{"id":12,"short":"Before you press paste","c\
ategory":"privacy","contexts":["home","work","customer"],"title":"Open Winterwat\
ch door 12","takeaway":"Join NESTOR for the daily learning activity."},{"id":13,
"short":"When does the clock start?","category":"privacy","contexts":["customer",
"supplier","work"],"title":"Open Winterwatch door 13","takeaway":"Join NESTOR fo\
r the daily learning activity."},{"id":14,"short":"The first warning","category":"\
governance","contexts":["customer","supplier","work"],"title":"Open Winterwatch \
door 14","takeaway":"Join NESTOR for the daily learning activity."},{"id":15,"sh\
ort":"When a supplier goes quiet","category":"governance","contexts":["finance",
"customer","supplier","work"],"title":"Open Winterwatch door 15","takeaway":"Joi\
n NESTOR for the daily learning activity."},{"id":16,"short":"How long will it l\
ast?","category":"ot","contexts":["customer","supplier","home","work"],"title":"\
Open Winterwatch door 16","takeaway":"Join NESTOR for the daily learning activit\
y."},{"id":17,"short":"A date for your diary","category":"governance","contexts":[
"customer","supplier","work"],"title":"Open Winterwatch door 17","takeaway":"Joi\
n NESTOR for the daily learning activity."},{"id":18,"short":"Who gets the final\
 say?","category":"ai","contexts":["work","home","customer"],"title":"Open Winte\
rwatch door 18","takeaway":"Join NESTOR for the daily learning activity."},{"id":19,
"short":"The invoice next door","category":"cyber","contexts":["customer","suppl\
ier","work","home"],"title":"Open Winterwatch door 19","takeaway":"Join NESTOR f\
or the daily learning activity."},{"id":20,"short":"A note for the assistant","c\
ategory":"ai","contexts":["finance","supplier","customer","work"],"title":"Open \
Winterwatch door 20","takeaway":"Join NESTOR for the daily learning activity."},
{"id":21,"short":"The missed alarm","category":"privacy","contexts":["customer",
"supplier","work","home"],"title":"Open Winterwatch door 21","takeaway":"Join NE\
STOR for the daily learning activity."},{"id":22,"short":"Who gets the call?","c\
ategory":"governance","contexts":["customer","supplier","work","finance"],"title":"\
Open Winterwatch door 22","takeaway":"Join NESTOR for the daily learning activit\
y."},{"id":23,"short":"A warning lands","category":"cyber","contexts":["customer",
"supplier","work"],"title":"Open Winterwatch door 23","takeaway":"Join NESTOR fo\
r the daily learning activity."},{"id":24,"short":"One last winter challenge","c\
ategory":"cyber","contexts":["home","work","customer","supplier","finance"],"tit\
le":"Open Winterwatch door 24","takeaway":"Join NESTOR for the daily learning ac\
tivity."}];window.WINTERWATCH_DATES=[{"date":"2026-12-02","name":"AI Act: specif\
ied synthetic-content transition and new prohibitions","detail":"Scope-specific \
Article 50(2) transition for certain pre-existing systems; check amended rules.",
"source":"aiDates"},{"date":"2027-08-02","name":"AI Act: pre-August 2025 GPAI mo\
dels","detail":"Article 111(3): providers of general-purpose AI models placed on\
 the market before 2 August 2025 must comply with applicable model obligations b\
y this date.","source":"aiLaw"},{"date":"2027-08-02","name":"AI regulatory sandb\
oxes: national milestone","detail":"Amended Article 57(1) sets this deadline. Ea\
ch Member State must have at least one operational national sandbox. Competent a\
uthorities may establish one jointly.","source":"aiSandboxLaw"},{"date":"2027-12\
-02","name":"AI Act: Annex III high-risk rules","detail":"Amended timeline follo\
wing AI Omnibus.","source":"aiDates"},{"date":"2027-12-11","name":"CRA: main app\
lication and relevant steward reporting","detail":"Product scope and organisatio\
n role must be assessed.","source":"craDates"},{"date":"2028-08-02","name":"AI A\
ct: Annex I product-embedded high-risk rules","detail":"Amended timeline for rel\
evant regulated products.","source":"aiDates"}];window.WINTERWATCH_SOURCES={"csi\
rts":{"title":"CSIRTs Network · members","org":"EU CSIRTs Network","url":"https\
://csirtsnetwork.eu/","kind":"National CSIRT routing directory","activity":"Find\
 the CSIRT for a fictional entity’s country and verify its current secure report\
ing channel."},"dpas":{"title":"Our members · supervisory authorities","org":"E\
uropean Data Protection Board","url":"https://www.edpb.europa.eu/about-edpb/our-\
members_en","kind":"EU / EEA data-protection authority directory","activity":"Fi\
nd the competent supervisory authority, then confirm its breach-reporting form a\
nd out-of-hours process."},"cra":{"title":"Cyber Resilience Act reporting obliga\
tions","org":"European Commission · current guidance","url":"https://digital-st\
rategy.ec.europa.eu/en/policies/cra-reporting","kind":"Official implementation g\
uidance","activity":"Compare final-report timing for an actively exploited vulne\
rability with timing for a severe incident."},"aiNational":{"title":"AI Act nati\
onal resources and authorities","org":"European Commission · AI Act Service Desk",
"url":"https://ai-act-service-desk.ec.europa.eu/en/national-resources","kind":"N\
ational resource directory; identify the competent authority","activity":"Find t\
he authority for the country and issue. A helpdesk, market-surveillance authorit\
y, DPA and CSIRT have different roles."},"police":{"title":"National online cybe\
rcrime reporting routes","org":"Europol","url":"https://www.europol.europa.eu/re\
port-a-crime/report-cybercrime-online","kind":"National law-enforcement routing \
directory","activity":"Identify the appropriate national police route. Criminal \
reporting does not automatically replace regulatory notification."},"nistIR":{"t\
itle":"NIST SP 800-61 Rev. 3: incident response","org":"NIST · final 3 Apr 2025",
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
one integration can reach more than one service."},"npm":{"title":"A more secure\
 npm supply chain","org":"GitHub · Sep 2025","url":"https://github.blog/securit\
y/supply-chain-security/our-plan-for-a-more-secure-npm-supply-chain/","kind":"Pl\
atform incident response","activity":"Find the post-install script discussion. L\
ist which secrets an ordinary dependency installation can see."},"owaspAgency":{
"title":"OWASP LLM06:2025 Excessive Agency","org":"OWASP GenAI Security Project",
"url":"https://genai.owasp.org/llmrisk/llm062025-excessive-agency/","kind":"Risk\
 / mitigation reference · CC BY-SA 4.0","excerpt":"excessive permissions","acti\
vity":"Read the email-assistant example. Decide why reading a document should no\
t automatically grant sending or payment authority."},"shell":{"title":"Active e\
xploitation of on-premises SharePoint","org":"Microsoft Threat Intelligence · 22\
–23 Jul 2025","url":"https://www.microsoft.com/en-us/security/blog/2025/07/22/\
disrupting-active-exploitation-of-on-premises-sharepoint-vulnerabilities/","kind":"\
Vendor investigation and hunting guide","activity":"Read the mitigation sequence\
, especially machine keys and IIS restart. Why is patch status only one recovery\
 signal?"},"mde":{"title":"Defender XDR DeviceProcessEvents schema","org":"Micro\
soft Learn · current schema reference","url":"https://learn.microsoft.com/en-us\
/defender-xdr/advanced-hunting-deviceprocessevents-table","kind":"Official produ\
ct documentation","activity":"Confirm host onboarding and the schema, run the re\
ad-only example, then scope and tune it before considering an alert."},"hygiene":{
"title":"Cybersecurity basics for small businesses","org":"NIST · current guidan\
ce","url":"https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics","ki\
nd":"Everyday security guidance","activity":"Choose one account, one device, and\
 one recovery method. Check MFA, patching, and a usable recovery path."},"binanc\
e":{"title":"Binance: 29 October 2026 incident, initial findings","org":"Binance\
 · 3 Nov 2026 · preliminary affected-party report","url":"https://www.binance.\
com/en/blog/community/3229153443759566763","kind":"Ongoing investigation; findin\
gs may change","activity":"Follow the preparation and containment sections. Iden\
tify which permissions remained effective after withdrawals stopped."},"binanceF\
bi":{"title":"FBI: Binance theft attribution and reporting","org":"FBI · Oct 202\
6","url":"https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsi\
ble-for-6-billion-binance-attack","kind":"Law-enforcement attribution / assistan\
ce","activity":"Read the reporting section. Distinguish tracing and freezing sto\
len assets from legal notification duties."},"dnb":{"title":"Financial resilienc\
e: when reality is challenged","org":"DNB · Threats and trends 2026 · pp. 13–14",
"url":"https://www.dnb.no/okonomisk-radgiver/sikkerhet/trusler-og-trender","kind":"\
Bank-reported attempted fraud; English report linked","excerpt":"CEO fraud using\
 AI and deepfakes","activity":"Open the English report, printed pages 13–14. Ide\
ntify the independent checks that mattered in the customer and bank cases."},"es\
pionage":{"title":"Disrupting AI-orchestrated cyber espionage","org":"Anthropic \
· 13 Nov 2025","url":"https://www.anthropic.com/news/disrupting-AI-espionage","\
kind":"Provider investigation / assessment","activity":"Separate the provider’s \
observed activity, attribution assessment, and claims about automation. What doe\
s your own telemetry establish?"}};
