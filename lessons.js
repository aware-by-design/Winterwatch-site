window.WINTERWATCH_PUBLISHED_THROUGH=24;window.WINTERWATCH_LESSONS=[{"id":1,"tit\
le":"Even the fridge needs a firewall","short":"The fridge attack","category":"o\
t","icon":"snowflake","kind":"Observed incidents","minutes":6,"summary":"ENISA r\
eports refrigeration incidents in EU countries from 11 October 2026, with a rene\
wed wave on 1–2 November. CERT-FR identifies affected controller families; inter\
net-facing management is a central exposure. On 9 November, French authorities a\
ttributed the 11–12 October attacks on French refrigeration controllers to Iran-\
linked cyber units. This does not establish the entry route for every affected E\
U installation.","failure":"A physical business process depended on remotely rea\
chable management. An exposed controller can become a route to unsafe configurat\
ion changes.","takeaway":"Protect the cold chain like a critical system.","timel\
ine":[["11 Oct 2026","Incidents begin, according to ENISA."],["12–16 Oct","CER\
T-FR publishes and updates its controller alert."],["1–2 Nov","A new incident \
wave is recorded."],["4 Nov","ENISA issues a coordinated statement."],["9 Nov","\
French authorities attribute the French attacks to Iran-linked cyber units."]],"\
lenses":{"technical":"Map controller management paths, remove direct internet ex\
posure, and broker supplier access through a protected gateway.","business":"Nam\
e an accountable cold-chain owner. Fund supported controllers and an alternative\
 operating plan.","operations":"Verify setpoints, defrost schedules and alarms a\
gainst an approved baseline with the refrigeration engineer."},"steps":["Collect\
 firewall flows, remote-access logs and controller configuration changes; add an\
 asset and supplier owner.","Deny direct public management; allow approved maint\
enance through a secured gateway. Apply supported firmware and unique credential\
s.","Route an unexpected setpoint, defrost or alarm-disable change to both the S\
OC and the on-duty facilities lead."],"logic":"WHEN controller_configuration_cha\
nges\nAND (no_approved_change OR source_not_approved)\nTHEN alert SOC + facilities\
; preserve old/new values","test":"Replay a synthetic configuration-change event\
 in a test SIEM. Never change a live fridge temperature to test an alert.","nois\
e":"Scheduled maintenance and approved defrost changes. Missing logs require ind\
ependent temperature monitoring.","response":["Facilities · Check independent te\
mperature readings and protect goods using the approved safety procedure.","Netw\
ork team · Remove unsafe remote exposure in coordination with facilities and the\
 service provider.","SOC · Preserve configuration, access logs and the incident \
timeline; investigate related controllers.","Incident lead · Restore a trusted c\
onfiguration, validate alarms, and assess supplier and authority notifications."],
"sources":["enisa","fridge","cold","fridgeAttribution"],"frameworks":[{"code":"N\
IST · Detect / Respond / Recover","source":"nistIR","why":"Connect technical si\
gnals with facilities, safe containment and monitored recovery."},{"code":"ENISA\
 · supply-chain and incident handling","source":"enisaGuide","why":"A customer \
and its maintenance supplier need shared operational evidence."}],"contexts":["c\
ustomer","work"]},{"id":2,"title":"Before you trust an AI supplier","short":"Cho\
ose your supplier","category":"governance","icon":"key","kind":"Customer–supplie\
r learning case","minutes":5,"summary":"A customer buying AI support needs to as\
sess the actual service: processing purpose, controller / processor roles, acces\
s, sub-processors, security evidence and exit. NIS2, GDPR, DORA and the AI Act h\
ave different scopes and responsibilities. Outsourcing does not erase the custom\
er’s own applicable duties.","failure":"A supplier certificate or sales promis\
e is treated as a substitute for service-specific evidence and allocated respons\
ibilities.","takeaway":"Buy evidence and a usable handoff, not a blanket promise\
.","timeline":[["Before buying","Map processing purpose, controller / processor \
roles, AI use and service dependencies."],["Before connecting","Agree security, \
sub-processor, incident-assistance, audit and exit arrangements."],["During the \
service","Review changes to data use, supplier chain and access."],["At incident\
 or exit","Use the agreed handoff, revoke access and verify return or deletion."]],
"lenses":{"technical":"Review service-specific access, data flows, sub-processor\
s, logs and tested revocation. Confirm that security evidence covers your servic\
e.","business":"Allocate applicable customer and supplier duties. Agree usable i\
ncident assistance, evidence, continuity and exit terms before buying.","operati\
ons":"Know the service owner, approved data uses, security contact and escalatio\
n route. Review changes rather than relying on the original sales promise."},"st\
eps":["Document customer / supplier roles, processing purpose, data locations, s\
ub-processors, access and AI use before onboarding.","Agree applicable security,\
 incident-assistance, evidence / audit, data-return and exit terms; validate aga\
inst the actual service and applicable law.","Test revocation and data export wi\
th synthetic records and an agreed scope."],"logic":"WHEN supplier_service_or_da\
ta_use_changes\nTHEN reassess roles + permissions + sub_suppliers\nREQUIRE owned r\
eview + updated contract / control evidence","test":"Use a fictional service pro\
posal and synthetic records. Evaluate the contract and revoke a test integration\
 in an authorised test environment.","noise":"A certificate’s scope may differ f\
rom your purchased service. GDPR, NIS2, DORA and AI Act roles must be assessed s\
eparately.","response":["Service owner · Record affected functions, data and dep\
endencies.","Supplier manager · Use the agreed security contact and obtain facts\
, containment actions and update times.","Privacy / regulatory owner · Assess co\
ntroller / processor roles and applicable notifications.","Operations · Activate\
 continuity or exit options and validate restored service."],"sources":["gdpr","\
nis","dora","aiLaw"],"frameworks":[{"code":"GDPR · Articles 28, 32 and 33(2)","\
source":"gdpr","why":"Allocate processing instructions, security and breach assi\
stance."},{"code":"NIS2 · Article 21(2)(d)","source":"nis","why":"Review direct\
 supplier and service-provider security."},{"code":"DORA · Articles 28–30","s\
ource":"dora","why":"Covered financial entities retain responsibility and need a\
ppropriate supplier terms."}],"contexts":["customer","supplier","work"]},{"id":3,
"title":"One token, many open doors","short":"One token, many doors","category":"\
cyber","icon":"key","kind":"Observed campaign","minutes":6,"summary":"GTIG repor\
ts that compromised Salesloft Drift OAuth tokens were used to export Salesforce \
data on 8–18 August 2025. Its 28 August update expanded concern to other connect\
ed integrations. The actor searched stolen data for additional secrets; GTIG say\
s this did not stem from a core Salesforce vulnerability.","failure":"A trusted \
integration and credentials stored in business records expanded the blast radius\
.","takeaway":"Treat integrations as privileged identities.","timeline":[["8–18 \
Aug 2025","Customer Salesforce data is accessed and exported."],["20 Aug","Drift\
 access and refresh tokens are revoked."],["28 Aug","GTIG expands guidance to al\
l connected authentication tokens."]],"lenses":{"technical":"Inventory OAuth gra\
nts, export API audit events, and hunt for downstream use of secrets in exposed \
records.","business":"Ask each SaaS owner which services and data their integrat\
ions can reach.","operations":"Practise disabling a connector while keeping a ma\
nual business workflow available."},"steps":["Ingest OAuth grant, API export and\
 connector-admin logs into the SIEM.","Alert when an integration identity export\
s an unusual volume of records or accesses new objects; baseline per application\
.","Revoke affected tokens, rotate exposed downstream secrets, and verify that r\
eplacement scopes are necessary."],"logic":"WHEN integration_export_volume > app\
lication_baseline\nOR integration_accesses_new_sensitive_object\nTHEN alert app ow\
ner + SOC; attach grant and token metadata","test":"Generate a small synthetic e\
xport in a test tenant and verify that the alert includes the app identity.","no\
ise":"Backfills and migrations; approve them with owners rather than suppressing\
 all connector traffic.","response":["SaaS owner · Revoke the affected integrati\
on grants and preserve audit logs.","SOC · Scope objects, records, time windows \
and downstream secrets.","Secret owners · Rotate exposed keys and investigate th\
eir use.","Privacy / communications · Assess affected data, contracts, and appli\
cable reporting duties."],"sources":["drift"],"frameworks":[{"code":"NIST · Dete\
ct / Respond","source":"nistIR","why":"Correlate integration activity and contai\
n the identity actually used."},{"code":"GDPR · processor assistance","source":"\
gdpr","why":"Assess data exposure and notify the correct controller where applic\
able."}],"contexts":["supplier","customer","work"]},{"id":4,"title":"The gift hi\
dden in a dependency","short":"Supply-chain surprise","category":"cyber","icon":"\
gift","kind":"Observed supply-chain attack","minutes":6,"summary":"GitHub says i\
t was notified of Shai-Hulud on 14 September 2025. Compromised maintainer accoun\
ts distributed malicious npm post-install scripts that stole secrets and propaga\
ted. Dependency installation was part of the attack surface.","failure":"Code fe\
tched during a routine build inherited access to valuable credentials.","takeawa\
y":"Install dependencies where production secrets cannot follow.","timeline":[["\
14 Sep 2025","GitHub is notified of the worm."],["Sep 2025","Malicious packages \
are removed and ecosystem response begins."],["Your next build","Re-evaluate ins\
tallation, publishing identity and runner trust."]],"lenses":{"technical":"Const\
rain install scripts where compatible, isolate runners and use short-lived publi\
shing identities.","business":"Ask whether build systems can publish, deploy and\
 read production data with the same credentials.","operations":"Keep a dependenc\
y incident inventory and a clean-runner recovery procedure."},"steps":["Record t\
he package lockfile, installation process, runner identity and outgoing connecti\
ons.","Keep install jobs free of production secrets; minimise workflow permissio\
ns and review dependency changes.","Alert on install processes accessing credent\
ial files or publishing unexpected package versions."],"logic":"WHEN dependency_\
install_process\nAND (credential_store_read OR unexpected_outbound_destination\n  \
   OR unapproved_package_publish)\nTHEN alert build owner; quarantine runner evid\
ence","test":"Use dummy credential files and a local mock destination in an isol\
ated runner.","noise":"Some legitimate build hooks run compilers or fetch binari\
es; baseline approved behaviour.","response":["Build owner · Stop affected jobs \
and preserve runner and package evidence.","Security · Identify installed versio\
ns and systems that executed them.","Credential owners · Revoke accessible secre\
ts and inspect downstream use.","Release lead · Rebuild on trusted runners and v\
alidate provenance before release."],"sources":["npm"],"frameworks":[{"code":"NI\
ST CSF · supply-chain risk","source":"csf","why":"Know dependencies and validat\
e supplier and build controls."},{"code":"OWASP · supply-chain risk","source":"\
owaspAgency","why":"Minimise functionality and authority inherited by automation\
."}],"contexts":["supplier","work"]},{"id":5,"title":"Patched does not always me\
an clean","short":"Beyond the patch","category":"cyber","icon":"shield","kind":"\
Observed exploitation","minutes":7,"summary":"Microsoft’s July 2025 ToolShell an\
alysis describes exploitation of on-premises SharePoint, web-shell deployment an\
d theft of ASP.NET machine keys. SharePoint Online was not affected by these vul\
nerabilities. Recovery guidance includes comprehensive updates, machine-key rota\
tion and restarting IIS.","failure":"Exploitation could create persistence and e\
xpose signing material that survives a simple patch.","takeaway":"Close the entr\
y point and remove the foothold.","timeline":[["7 Jul 2025","Microsoft assesses \
attempted exploitation as early as this date."],["19 Jul","Microsoft publishes a\
ctive-attack guidance."],["22–23 Jul","Technical analysis and recovery guidanc\
e expand."]],"lenses":{"technical":"Use current vendor recovery instructions, ED\
R hunting and key rotation alongside patching.","business":"Track exposure, inve\
stigation and recovery confidence separately from patch completion.","operations":"\
Plan a recovery window, business fallback and evidence preservation before resta\
rt."},"steps":["Ingest IIS logs, ASPX file writes, EDR process trees and securit\
y-control health.","Alert on SharePoint worker processes creating suspicious scr\
ipt files or launching command shells.","Apply current supported updates and ven\
dor recovery guidance; rotate keys and restart IIS as instructed."],"logic":'WHE\
N parent_process == "w3wp.exe"\nAND (child_is_unexpected_shell OR unexpected_ASPX\
_write)\nTHEN investigate on-premises SharePoint host',"test":"Replay an authori\
sed synthetic process-tree fixture; do not deploy a web shell.","noise":"Adminis\
trative activity can spawn tools. Restrict exceptions to documented maintenance.",
"response":["SOC · Preserve host, web and identity evidence.","Platform owner ·\
 Contain the affected host and assess lateral movement.","Recovery lead · Patch,\
 eradicate persistence, rotate exposed keys and follow current restart guidance.",
"Service owner · Validate functionality and monitored recovery before reopening \
access."],"sources":["shell","mde"],"hunt":{"title":"Microsoft Defender XDR · re\
ad-only hunting example","setup":"Relevant hosts must be onboarded to Defender f\
or Endpoint, and DeviceProcessEvents must contain data. Run in Advanced Hunting,\
 limit to your SharePoint asset group, review legitimate IIS activity, then tune\
. This query has not been executed against a live tenant.","code":'DeviceProcess\
Events\n| where Timestamp > ago(1d)\n| where InitiatingProcessFileName =~ "w3wp.ex\
e"\n| where FileName in~ ("cmd.exe", "powershell.exe", "pwsh.exe")\n| project Time\
stamp, DeviceName, InitiatingProcessFileName, FileName, ProcessCommandLine\n| ord\
er by Timestamp desc'},"frameworks":[{"code":"NIST · Detect / Respond / Recover",
"source":"nistIR","why":"Use evidence to distinguish containment, eradication an\
d recovery."}],"contexts":["work","supplier"]},{"id":6,"title":"A stolen passwor\
d is still a key","short":"The familiar login","category":"privacy","icon":"snow\
flake","kind":"Observed customer breaches","minutes":6,"summary":"Mandiant’s Jun\
e 2024 UNC5537 investigation traced customer Snowflake compromises to stolen cus\
tomer credentials. The impacted accounts did not have MFA enabled. Still-valid s\
tolen credentials and missing network allowlists also contributed to the campaig\
n. It found no evidence that the access originated from a breach of Snowflake’s \
enterprise environment.","failure":"Valid credentials, insufficient authenticati\
on controls and data access enabled theft.","takeaway":"Secure the identity that\
 can reach the data.","timeline":[["Apr 2024","Mandiant investigates a customer \
instance compromise."],["22 May","A broader campaign is identified."],["30 May",
"Snowflake publishes hardening guidance."],["10 Jun","Mandiant publishes its inv\
estigation."]],"lenses":{"technical":"Enforce strong MFA for people, scoped work\
load authentication and network restrictions appropriate to the service.","busin\
ess":"Request evidence of identity controls and data-access boundaries in the cu\
stomer environment.","operations":"Track dormant accounts, contractor offboardin\
g and unusual exports."},"steps":["Collect authentication, query and export logs\
 with identity and source context.","Correlate new-source login with unusual acc\
ess to sensitive datasets or bulk export.","Review service-account privileges, M\
FA exceptions and network policy with the data owner."],"logic":"WHEN successful\
_login_from_new_source\nFOLLOWED BY sensitive_data_export_above_baseline\nWITHIN 3\
0 minutes\nTHEN alert identity owner + data owner","test":"Replay synthetic logi\
n and export events; use a dummy dataset only.","noise":"Approved analytics jobs\
, travel and scheduled exports; thresholds need per-workload tuning.","response":[
"Identity team · Disable or restrict the identity and revoke active access.","S\
OC · Investigate endpoint credential theft and account history.","Data owner · \
Scope accessed datasets and recipients.","Privacy lead · Assess people’s risk an\
d record the notification decision."],"sources":["snowflake","hygiene"],"framewo\
rks":[{"code":"NIST · Protect / Detect","source":"csf","why":"Strong identity a\
nd access monitoring protect everyday customers."}],"contexts":["home","customer",
"work"]},{"id":7,"title":"The Binance heist: break the chain","short":"Break the\
 heist chain","category":"ai","icon":"star","kind":"Preliminary incident report",
"minutes":8,"summary":"Binance’s 3 November 2026 initial report links tampered t\
ooling, a fake recruitment assignment, an internal AI tool used as a springboard\
, deployment credentials and wallet-signing abuse. The investigation is ongoing.\
 The choices here are proposed defensive interruption points, not claims that on\
e specific control would have prevented the incident.","failure":"Trust and auth\
ority crossed developer devices, internal AI tooling, deployment and signing bou\
ndaries. Existing on-chain authorisations complicated containment.","takeaway":"\
Follow the authority across every handoff.","timeline":[["June 2026","Tampered d\
eveloper tooling reaches a wallet engineer; the detected incident also exposes t\
eam context."],["September 2026","A fake recruitment assignment compromises anot\
her work device."],["20 Oct 2026","An internal AI tool becomes a springboard; a \
deployment token is found."],["29 Oct · before transfers","Stolen authority rea\
ches deployment and wallet-signing operations."],["29 Oct · 21:05–21:09 CET",
"First reported XRP outflows; source times are 20:05–20:09 UTC."],["29–30 Oct",
"Multiple assets and on-chain delegations extend the incident; withdrawal suspen\
sion alone is insufficient."],["30 Oct · 00:56 CET","The last unauthorised tran\
sfer finalises, according to the report."],["30 Oct · 01:10 CET","A new authori\
sation clears the cited wallet delegation."],["3 Nov 2026","Binance publishes pr\
eliminary findings. Times above are CET; UTC is retained where shown."]],"lenses":{
"technical":"Correlate endpoint integrity, AI-tool identity, deployment grants, \
signing requests and delegated permissions. Use scoped, short-lived authority.",
"business":"Treat developer tooling, AI services and custody suppliers as connec\
ted dependencies. Agree who can contain each authority.","operations":"Verify in\
terview tasks, tool distribution and escalation routes. Rehearse how containment\
 works when a service pause does not revoke delegated rights."},"steps":["Collec\
t endpoint, developer-tool integrity, internal AI access, deployment and signing\
 events with common identity and time context.","Constrain developer evaluation,\
 internal AI grants and deployment credentials; keep high-impact signing policy \
independently enforced.","Alert on unusual cross-boundary sequences and prepare \
approved custody / delegated-authorisation containment procedures."],"logic":"WH\
EN unusual_endpoint_or_tool_change\nFOLLOWED BY unexpected_AI_identity_use\nAND pr\
ivileged_deployment_or_signing\nTHEN correlate incident + validate authority + es\
calate","test":"Replay synthetic endpoint, AI-access, deployment and signing eve\
nts. Use an authorised isolated environment; never test on real custody assets.",
"noise":"Legitimate releases and engineering work need context. The report does \
not establish a particular prompt-injection payload or prove every proposed cont\
rol was absent.","response":["SOC · Preserve and correlate endpoint, AI, deploym\
ent and signing evidence.","Identity / platform owners · Restrict affected crede\
ntials and deployment authority.","Custody / operations · Follow approved contai\
nment for signing and delegated permissions; coordinate asset-freezing partners.",
"Incident lead · Assess customer, supplier, legal, regulatory and law-enforcemen\
t handoffs; validate monitored recovery."],"sources":["binance","binanceFbi","ni\
stIR","owaspAgency"],"frameworks":[{"code":"NIST · preparation through recovery",
"source":"nistIR","why":"Link developer, AI, deployment and custody boundaries; \
improve after the incident."},{"code":"OWASP LLM06 · excessive agency","source":"\
owaspAgency","why":"Review the authority of internal AI tooling without claiming\
 a particular unreported prompt-injection mechanism."},{"code":"Law enforcement \
and tracing","source":"binanceFbi","why":"Use appropriate criminal-reporting and\
 asset-tracing partners alongside applicable regulatory duties."}],"contexts":["\
finance","work","supplier","customer"]},{"id":8,"title":"When the CFO on screen \
is not the CFO","short":"Was that really the boss?","category":"ai","icon":"bell",
"kind":"Bank-reported attempted fraud","minutes":5,"summary":"DNB’s 2026 report \
describes a January 2025 executive-impersonation attempt involving a manager at \
its Singapore office. A suspicious invitation led to a controlled observation of\
 manipulated executive video and voice requesting payments. The report also desc\
ribes a separate customer beneficiary-change attempt involving a deepfake. These\
 are reported attempts, not a claim that the bank’s core systems were breached.",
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
automation."}],"contexts":["finance","work"]},{"id":10,"title":"Your assistant s\
hould not have every key","short":"The assistant with a key","category":"ai","ic\
on":"key","kind":"Disclosed vulnerability","minutes":6,"summary":"Anthropic’s Au\
gust 2025 CVE-2025-55284 advisory describes a historical Claude Code allowlist f\
law: untrusted context could induce file reads and network transmission without \
the expected confirmation. It was fixed in 1.0.4; the advisory says older client\
s were forced to update. This is a vulnerability disclosure, not proof of a vict\
im breach.","failure":"Untrusted content reached tools whose permissions were to\
o broad.","takeaway":"Put a real boundary around an agent’s tools.","timeline":[
["Before 1.0.4","Historical versions are affected."],["1.0.4","The maintainer id\
entifies the patched version."],["15 Aug 2025","The advisory is published."],["T\
oday","Use the current supported release, not a historical minimum."]],"lenses":{
"technical":"Restrict readable directories, tool grants and outbound destination\
s. Keep secrets outside the workspace.","business":"Approve the agent’s purpose \
and maximum authority before connecting sensitive systems.","operations":"Know h\
ow to stop a run and revoke the agent’s credentials."},"steps":["Use a sandbox\
 with a minimal filesystem view and scoped test credentials.","Require approval \
for consequential tools; enforce egress separately from prompt instructions.","R\
etain tool-call metadata with data minimisation; alert on sensitive file access \
followed by outbound activity."],"logic":"WHEN agent_reads_sensitive_test_path\nA\
ND attempts_unapproved_outbound_destination\nTHEN deny egress + alert workload ow\
ner","test":"Use only a dummy secret and a controlled mock endpoint in an author\
ised sandbox.","noise":"Legitimate retrieval needs explicit, narrow grants. A pr\
ompt warning is not an access-control boundary.","response":["Operator · Stop th\
e run and preserve tool logs.","Identity owner · Revoke exposed credentials.","\
SOC · Scope files read and network destinations.","Agent owner · Fix grants, up\
date the client, and retest with synthetic data."],"sources":["agent","genai"],"\
frameworks":[{"code":"OWASP LLM01 · prompt injection","source":"owaspPrompt","w\
hy":"Treat external content as untrusted."},{"code":"OWASP LLM06 · excessive age\
ncy","source":"owaspAgency","why":"Reduce functions, permissions and autonomy."}],
"contexts":["work","supplier","customer"]},{"id":11,"title":"A perfect ID, an im\
perfect story","short":"The stranger in the photo","category":"ai","icon":"gift",
"kind":"Regulator typology + fictional applicant","minutes":5,"summary":"FinCEN’\
s November 2024 alert describes suspected deepfake identity material seen by fin\
ancial institutions. This applicant case is fictional. It combines conflicting i\
dentity, device and account-behaviour evidence to teach proportionate investigat\
ion. The alert’s US reporting provisions do not create EU reporting duties.","\
failure":"Surface realism or one detector result substitutes for combined identi\
ty and behaviour evidence.","takeaway":"Verify the story across independent evid\
ence.","timeline":[["2023–2024","The alert draws on reported suspicious activi\
ty."],["13 Nov 2024","FinCEN publishes its deepfake-media alert."],["Learning sc\
enario","A fictional application presents inconsistent identity and account sign\
als."]],"lenses":{"technical":"Combine document, device, verification and subseq\
uent activity signals; monitor control performance and false positives.","busine\
ss":"Use a lawful, documented and fair review process; distinguish typology from\
 proof about an individual.","operations":"Verify the channel requesting identit\
y material and escalate suspected impersonation through established contacts."},
"steps":["Combine identity-document consistency, verification outcomes, device c\
ontext and relevant account activity under a lawful process.","Refer conflicting\
 evidence to trained reviewers; monitor false positives and disproportionate cus\
tomer impact.","Apply the institution’s current fraud, privacy and regulatory pr\
ocedures for its jurisdiction."],"logic":"WHEN identity_verification_conflicts_w\
ith_context\nOR suspicious_account_behaviour\nTHEN proportionate_review + record e\
vidence + assess next steps","test":"Use synthetic applicant documents and test \
identities with an approved fraud-evaluation scope. Do not submit false applicat\
ions to real institutions.","noise":"A single signal does not establish fraud. U\
S FinCEN reporting provisions are not EU filing rules.","response":["Onboarding \
team · Hold the decision for proportionate verification where warranted.","Frau\
d / security · Correlate evidence and protect investigation records.","Complian\
ce / privacy · Apply the correct lawful review and reporting process.","Custome\
r support · Provide an established route for suspected impersonation and legitim\
ate review."],"sources":["fincen","nistIR"],"frameworks":[{"code":"NIST · Detect\
 / Respond","source":"nistIR","why":"Connect evidence and follow an accountable \
review process."},{"code":"Regulator-observed typology","source":"fincen","why":"\
The applicant scenario is fictional; the risk patterns come from the official al\
ert."}],"contexts":["finance","customer","work"]},{"id":12,"title":"Pause before\
 you paste","short":"Before you press paste","category":"privacy","icon":"mug","\
kind":"Everyday practice","minutes":4,"summary":"NIST’s Generative AI Profile di\
scusses risks including confabulation and data privacy. A useful everyday habit \
is to minimise the data given to an AI service, verify important outputs, and un\
derstand where human review is needed. This lesson is a fictional workflow exerc\
ise.","failure":"Convenient copy-and-paste can expose unnecessary personal or co\
nfidential information, while plausible output can be wrong.","takeaway":"Use le\
ss data. Verify more carefully.","timeline":[["Before prompting","Check purpose,\
 approved tool and data classification."],["Before using output","Verify facts a\
nd decisions against trusted material."],["After the task","Apply retention and \
access rules."]],"lenses":{"technical":"Use synthetic records for testing; evalu\
ate retrieval permissions, retention and output handling.","business":"Set clear\
 approved uses and escalation for consequential decisions.","operations":"Remove\
 unnecessary names and identifiers, and check the source before forwarding an an\
swer."},"steps":["Configure approved workspaces, least-privilege retrieval and p\
roportionate retention.","Use data-classification and DLP controls where appropr\
iate; do not copy raw sensitive prompts into general logs.","Keep human approval\
 for consequential decisions and test the assistant with known-answer fixtures."],
"logic":"WHEN sensitive_data_classification\nAND destination_not_approved_for_tha\
t_data\nTHEN block_or_warn + route exception to data owner","test":"Use syntheti\
c personal data and a fake secret to test a DLP policy in audit mode first.","no\
ise":"Pattern detectors can miss context and generate false positives; combine t\
hem with data classification.","response":["User · Stop sharing and report unint\
ended disclosure.","Data owner · Establish what was sent and the service’s reten\
tion controls.","Security / privacy · Assess access, deletion and notification n\
eeds.","Process owner · Improve the approved workflow and training."],"sources":[
"genai","gdpr"],"frameworks":[{"code":"NIST AI RMF · Map / Measure / Manage","s\
ource":"rmf","why":"Assess context, verify performance and manage the consequenc\
e."},{"code":"GDPR · Article 5 principles where applicable","source":"gdpr","wh\
y":"Necessity, purpose and safeguards belong in the work-data decision."}],"cont\
exts":["home","work","customer"]},{"id":13,"title":"The privacy clock starts wit\
h awareness","short":"When does the clock start?","category":"privacy","icon":"c\
lock","kind":"Regulation & reporting drill","minutes":7,"summary":"Under GDPR Ar\
ticle 33, a controller notifies the competent supervisory authority without undu\
e delay and, where feasible, within 72 hours of awareness, unless the breach is \
unlikely to pose a risk to people’s rights and freedoms. Processors notify contr\
ollers without undue delay. Article 34 has a separate high-risk communication du\
ty and exceptions.","failure":"Teams can lose time debating complete certainty o\
r confuse notifying an authority with notifying individuals.","takeaway":"Record\
 awareness, assess risk, and keep the clock visible.","timeline":[["Awareness","\
Under EDPB Guidelines 9/2022, paragraph 31, record when the controller had reaso\
nable certainty that a security incident compromised personal data."],["Without \
undue delay","Processor escalates to controller; controller assesses notificatio\
n."],["Where feasible ≤72h","Controller notifies the competent authority when \
required."],["High risk","Assess communication to affected people without undue \
delay under Article 34."]],"lenses":{"technical":"Preserve access and export evi\
dence without spreading raw personal data.","business":"Assign a decision maker \
and document both report and no-report decisions.","operations":"Use the interna\
l reporting route immediately; do not wait for a final forensic report."},"steps":[
"Create incident fields for awareness time, controller / processor role, affecte\
d data and people’s risk.","Set internal reminders earlier than the applicable\
 deadline, and track phased updates and reasons for delay.","Restrict breach rec\
ords; log notification decisions and evidence."],"logic":"WHEN suspected_persona\
l_data_breach_created\nTHEN notify privacy lead; record awareness assessment\nIF r\
eport_required THEN track deadline + phased updates","test":"Run a paper drill w\
ith synthetic records and a fictional awareness timestamp.","noise":"Not every s\
ecurity event is a personal-data breach; a no-report decision still needs docume\
nted reasoning.","response":["Incident lead · Contain the incident and record aw\
areness evidence.","DPO / legal · Determine roles, competent authority, risk and\
 Article 34 applicability.","Authorised reporter · Submit through the verified a\
uthority channel if required; provide phased information if necessary.","Case ow\
ner · Record decisions, mitigation, communications and follow-up."],"sources":[
"gdpr","edpbBreach","dpas"],"frameworks":[{"code":"GDPR · Articles 28, 33 and 34",
"source":"gdpr","why":"Allocate controller / processor duties and assess people’\
s risk."},{"code":"NIST · Respond","source":"nistIR","why":"Maintain a factual \
incident record and coordinated communications."}],"contexts":["customer","suppl\
ier","work"]},{"id":14,"title":"NIS2: report, respond, keep learning","short":"T\
he first warning","category":"governance","icon":"bell","kind":"Directive & nati\
onal rules","minutes":7,"summary":"NIS2 Article 23 sets staged reporting for sig\
nificant incidents: early warning within 24 hours, notification within 72 hours,\
 and a final report within one month of that notification. Trust-service and ong\
oing-incident provisions require special handling. Applicability and routes depe\
nd on national implementation; sector-specific EU rules may take precedence.","f\
ailure":"Unclear scope, significance thresholds and ownership can delay both rep\
orting and assistance.","takeaway":"Know your entity, threshold, authority and c\
lock.","timeline":[["Awareness of significant incident","Start the applicable na\
tional process."],["Within 24h","Early warning, without undue delay."],["Within \
72h","Incident notification; trust-service exception may be 24h."],["One month a\
fter notification","Final report; ongoing incidents use the specified progress /\
 final sequence."]],"lenses":{"technical":"Prepare severity, impact, indicators \
and mitigation evidence for reporting.","business":"Confirm entity scope and the\
 relationship with sector-specific regimes such as DORA.","operations":"Verify t\
he on-call reporter and the national CSIRT assistance channel."},"steps":["Map e\
ach legal entity to applicable national rules and competent authority.","Track s\
ignificance assessment, awareness, early warning, notification and updates separ\
ately.","Exercise reporting with the authority’s agreed test method; never send \
a fictitious incident into a live portal without agreement."],"logic":"WHEN inci\
dent_meets_applicable_significance_threshold\nTHEN activate national reporting wo\
rkflow\nTRACK awareness + early_warning + notification + follow_up","test":"Use \
a tabletop and a marked draft form. Request authority coordination before any li\
ve-channel exercise.","noise":"Deadlines are not permission to delay; local impl\
ementation and sector exceptions matter.","response":["Incident lead · Contain a\
nd assess operational impact.","Compliance owner · Confirm scope, significance a\
nd applicable national procedure.","Authorised reporter · Contact the verified C\
SIRT / authority and request assistance as needed.","Management · Maintain servi\
ce continuity and review corrective actions."],"sources":["nis","csirts"],"frame\
works":[{"code":"NIS2 · Articles 4, 21 and 23","source":"nis","why":"Assess sco\
pe, supply-chain controls and significant-incident reporting."},{"code":"ENISA ·\
 implementation examples","source":"enisaGuide","why":"Use relevant sector guida\
nce and retain evidence."}],"contexts":["customer","supplier","work"]},{"id":15,
"title":"Resilience belongs in the contract","short":"When a supplier goes quiet",
"category":"governance","icon":"tree","kind":"Regulation · financial sector","m\
inutes":7,"summary":"DORA has applied since 17 January 2025 to covered financial\
 entities. It addresses ICT risk and third-party dependencies. Contract requirem\
ents and tested exit planning matter. Article 5 of Delegated Regulation 2025/301\
 sets the major-incident reporting clocks and the conditions for late classifica\
tion, weekends and bank holidays.","failure":"A critical supplier dependency can\
 become an operational failure when evidence access, incident support or exit ar\
rangements are missing.","takeaway":"Buy a recoverable service, not just an avai\
lability promise.","timeline":[["17 Jan 2025","DORA applies."],["At major classi\
fication","Notify as early as possible, within 4 hours of major classification a\
nd normally within 24 hours of awareness."],["Classification after 24 hours","Su\
bmit the initial notification within 4 hours of classifying the incident as majo\
r under Article 5(2)."],["After initial notification","Submit the intermediate r\
eport within 72 hours of the initial notification."],["After intermediate / late\
st update","Submit the final report within one month of the intermediate report \
or its latest update."],["Weekend or bank holiday","If a deadline falls on a wee\
kend or bank holiday in the reporting entity’s Member State, Article 5(4) allows\
 submission by noon of the next working day. Under Article 5(5), this relief exc\
ludes initial and intermediate reports from credit institutions, central counter\
parties, operators of trading venues and other financial entities classed as ess\
ential or important under NIS2."],["Authority decisions","Under Article 5(6), an\
 authority may also exclude significant or systemic financial entities from this\
 relief for initial and intermediate reports. The decision applies to incidents \
reported after the authority notifies the entity."]],"lenses":{"technical":"Main\
tain dependency maps, logging access, recovery tests and data-export capability.",
"business":"Review contracts for critical functions, subcontracting, audit right\
s and exit assistance.","operations":"Exercise one supplier outage and reconcile\
 the reporting timeline with the competent authority’s procedure."},"steps":["\
Record ICT suppliers, supported functions, locations and accountable owners.","M\
onitor dependency health and retain evidence needed for major-incident classific\
ation.","Test an exit or continuity scenario against documented recovery objecti\
ves."],"logic":"WHEN critical_ICT_dependency_degraded\nTHEN assess business_impac\
t + major_classification\nTRACK awareness and classification as distinct timestam\
ps","test":"Use a fictional supplier outage and a draft reporting timeline; no l\
ive authority submission.","noise":"The late-classification exception and report\
ing updates require reading the full Article 5 rules.","response":["Service owne\
r · Activate continuity and supplier escalation.","Incident lead · Record aware\
ness, classification and impact.","Regulatory lead · Apply the competent authori\
ty’s reporting process.","Supplier manager · Preserve evidence and exercise co\
ntract and exit rights."],"sources":["dora","doraClock"],"frameworks":[{"code":"\
DORA · Articles 28–30","source":"dora","why":"Manage ICT supplier risk and cr\
itical-function contracts."},{"code":"DORA reporting RTS · Article 5","source":"\
doraClock","why":"Apply the correct trigger and timing, including exceptions."},
{"code":"NIST · Respond / Recover","source":"nistIR","why":"Coordinate containm\
ent, continuity and evidence-based restoration."}],"contexts":["finance","custom\
er","supplier","work"]},{"id":16,"title":"Connected products need a support stor\
y","short":"How long will it last?","category":"ot","icon":"gift","kind":"Regula\
tion · phased duties","minutes":7,"summary":"CRA reporting duties for manufactu\
rers began on 11 September 2026. Main product requirements apply from 11 Decembe\
r 2027. Reporting covers actively exploited vulnerabilities and severe product-s\
ecurity incidents; final-report timing differs. Open-source software stewards’ r\
elevant reporting duties apply from 11 December 2027.","failure":"Customers cann\
ot maintain a secure product when support, updates and vulnerability handling ha\
ve no clear owner.","takeaway":"Ask how a product stays secure after purchase.",
"timeline":[["11 Sep 2026 · already applies","Manufacturer reporting duties sta\
rt."],["Awareness · reporting","Early warning within 24h; full notification wit\
hin 72h."],["Final reports","Exploited vulnerability: 14 days after a corrective\
 measure is available; severe incident: within a month of the 72h notification."],
["11 Dec 2027 · upcoming","Main CRA requirements apply; relevant steward report\
ing starts."]],"lenses":{"technical":"Maintain an inventory of components and su\
pport coordinated vulnerability disclosure; validate secure defaults.","business":"\
Ask about support periods, update delivery, vulnerability contacts and replaceme\
nt costs.","operations":"Keep firmware, end-of-support and supplier contacts in \
the asset register."},"steps":["Link product versions and components to a named \
vulnerability-response owner.","Verify a supported update channel and a customer\
 advisory process.","Prepare the CRA Single Reporting Platform workflow for appl\
icable manufacturers."],"logic":"WHEN product_vulnerability_actively_exploited\nO\
R severe_product_security_incident\nTHEN assess CRA_scope + activate manufacturer\
 reporting","test":"Use a synthetic product case and a draft notification; do no\
t submit a fake report.","noise":"CRA product scope and roles require assessment\
; a purchaser is not automatically the manufacturer.","response":["Product secur\
ity · Validate scope and exploitation evidence.","Manufacturer lead · Activate \
applicable SRP reporting.","Engineering · Mitigate, distribute trusted updates a\
nd document residual risk.","Customer support · Provide actionable guidance and \
support affected customers."],"sources":["cra","craDates","craLaw"],"frameworks":[
{"code":"CRA · Article 14 and Annex I","source":"craLaw","why":"Distinguish man\
ufacturer reporting from lifecycle product requirements."},{"code":"ENISA · coor\
dinated information sharing","source":"enisa","why":"Use relevant advisories to \
check your actual product exposure."}],"contexts":["customer","supplier","home",
"work"]},{"id":17,"title":"AI rules: use the updated calendar","short":"A date f\
or your diary","category":"governance","icon":"clock","kind":"Amended EU impleme\
ntation","minutes":7,"summary":"The Commission says the AI Omnibus entered into \
force on 27 July 2026. Its current timeline includes a 2 December 2026 synthetic\
-content transition milestone and new prohibitions, 2 December 2027 for Annex II\
I high-risk rules, and 2 August 2028 for Annex I product-embedded high-risk rule\
s. Amended Article 57(1) sets 2 August 2027 as the operational deadline for nati\
onal AI regulatory sandboxes and allows competent authorities to establish them \
jointly.","failure":"A stale compliance calendar can assign the wrong duty, date\
 or role.","takeaway":"Classify the use case before assigning the deadline.","ti\
meline":[["2 Aug 2026 · already applies","Article 50 transparency rules start a\
pplying, with specified transitions."],["2 Dec 2026 · transition","Certain pre-\
existing synthetic-content providers’ Article 50(2) transition ends; new prohibi\
tions apply."],["2 Aug 2027 · regulatory sandboxes","Under amended Article 57(1\
), each Member State must have at least one operational national sandbox. Compet\
ent authorities may establish one jointly."],["2 Dec 2027 · upcoming","Annex II\
I high-risk rules apply."],["2 Aug 2028 · upcoming","Annex I product-embedded h\
igh-risk rules apply."]],"lenses":{"technical":"Inventory systems, provider / de\
ployer roles, synthetic outputs, logs and human oversight.","business":"Assign a\
 legal owner and document classification; do not assume every AI system is high \
risk.","operations":"Check approved use, transparency notices and escalation whe\
never a workflow changes."},"steps":["Maintain an AI inventory with role, purpos\
e, risk assessment and applicable milestone.","Version the compliance calendar a\
gainst the amended official timeline.","Test synthetic-output marking and disclo\
sure requirements where applicable."],"logic":"WHEN AI_use_case_or_provider_chan\
ges\nTHEN reassess role + risk_category + applicable_date\nREQUIRE documented owne\
r review before deployment","test":"Classify a fictional recruitment tool and su\
pport chatbot using official guidance.","noise":"Dates do not determine scope by\
 themselves; transitions and exceptions need case-specific review.","response":[
"AI owner · Identify systems and affected workflows.","Legal / compliance · Con\
firm current amended requirements and role.","Engineering · Prioritise controls \
and evidence for applicable milestones.","Operations · Update notices, training \
and change approval."],"sources":["aiDates","omnibus","aiLaw","aiSandboxLaw"],"f\
rameworks":[{"code":"AI Act · role and transparency analysis","source":"aiLaw",
"why":"Use the current text, role and applicable dates."},{"code":"NIST AI RMF ·\
 Govern / Map","source":"rmf","why":"Inventory use cases and assign accountable \
owners."}],"contexts":["customer","supplier","work"]},{"id":18,"title":"A human \
should know when to step in","short":"Who gets the final say?","category":"ai","\
icon":"sparkle","kind":"Everyday AI governance","minutes":5,"summary":"The amend\
ed AI Act Article 4 requires providers and deployers to take measures supporting\
 AI literacy for their staff and others operating AI systems on their behalf. Me\
asures should reflect their knowledge, experience, context and affected people. \
The law does not require a guaranteed literacy level for each individual. Practi\
se recognising unreliable outputs, sensitive data, unsuitable uses and escalatio\
n points.","failure":"A policy cannot protect a workflow if users do not know it\
s limits.","takeaway":"Train for the decisions people actually make.","timeline":[
["27 Jul 2026","AI Omnibus enters into force, according to the Commission."],["B\
efore use","Explain approved purpose, limits and human review."],["After a chang\
e","Refresh training and test the new failure modes."]],"lenses":{"technical":"B\
uild known-answer and misuse tests; verify controls after model and retrieval ch\
anges.","business":"Choose an accountable human for consequential outcomes and a\
 measurable training objective.","operations":"Practise recognising a wrong answ\
er and escalating without pressure to accept it."},"steps":["Publish approved-us\
e examples and an escalation route near the task.","Measure whether staff can re\
cognise sensitive inputs and unsupported conclusions.","Keep a reviewable record\
 of changes, evaluations and corrective actions."],"logic":"WHEN consequential_A\
I_output\nAND human_review_missing\nTHEN hold decision and route to accountable re\
viewer","test":"Use three fictional outputs: correct, unsupported and privacy-in\
vasive.","noise":"Attendance counts do not establish competence; evaluation shou\
ld match the job.","response":["User · Pause the uncertain decision.","Reviewer\
 · Check evidence and affected people.","AI owner · Investigate the failure and\
 update controls.","Training owner · Rehearse the improved workflow."],"sources":[
"aiLaw","omnibus","genai","rmf"],"frameworks":[{"code":"NIST AI RMF · Govern / M\
easure","source":"rmf","why":"Assign oversight and assess practical performance."},
{"code":"AI Act · amended Article 4","source":"aiLaw","why":"Support the AI lit\
eracy of staff and people operating systems on your behalf, in context."}],"cont\
exts":["work","home","customer"]},{"id":19,"title":"You signed in. Can you see t\
his invoice?","short":"The invoice next door","category":"cyber","icon":"shield",
"kind":"Fictional OWASP API case","minutes":6,"summary":"A fictional billing API\
 returns another customer’s invoice after a record identifier changes. The case \
illustrates OWASP API1:2023 Broken Object Level Authorization. It is not a repor\
t of a named service breach. The learning question is where access must be enfor\
ced and how a customer can report without expanding exposure.","failure":"The se\
rver relies on authentication or client-side presentation without checking acces\
s to the specific object.","takeaway":"A valid login is not permission for every\
 record.","timeline":[["Fictional scenario · sign-in","The application establis\
hes a user session."],["Record request","A changed identifier returns another cu\
stomer’s invoice."],["Assessment","The provider investigates server-side objec\
t and tenant authorisation."],["Recovery","The provider fixes the boundary and v\
alidates with authorised synthetic accounts."]],"lenses":{"technical":"Enforce t\
enant and object permissions on the server for each relevant request. Validate w\
ith explicitly authorised synthetic accounts.","business":"Define customer-data \
boundaries, accountable owners and a usable vulnerability / incident reporting p\
rocess.","operations":"If another customer’s data appears, stop and report minim\
al evidence. Do not enumerate more records to investigate it yourself."},"steps":[
"Enforce server-side tenant and object authorisation for each relevant API reque\
st; minimise returned properties.","Log policy denials and unusual cross-record \
access with proportionate identifiers and retention.","Validate with synthetic a\
ccounts from different tenants in an explicitly authorised environment."],"logic":"\
WHEN API_request_for_record\nCHECK authenticated_identity + tenant + object_permi\
ssion\nIF not_authorised THEN deny + log proportionately","test":"Use two synthe\
tic tenants and dummy invoices in a test environment. Verify that an identity ca\
nnot retrieve the other tenant’s records.","noise":"A hidden UI element or har\
d-to-guess identifier does not replace authorisation. Logs must avoid unnecessar\
y personal data.","response":["Customer / employee · Stop and report minimal evi\
dence without enumerating other records.","Security / service owner · Contain th\
e exposure and preserve request and access evidence.","Privacy owner · Assess af\
fected data, people’s risk and applicable communication.","Engineering · Fix s\
erver-side enforcement, validate access boundaries and monitor recurrence."],"so\
urces":["owaspApi","gdpr","csf","iso27001","iso27701"],"frameworks":[{"code":"OW\
ASP API1:2023","source":"owaspApi","why":"Apply object-level authorisation."},{"\
code":"GDPR · Articles 5 and 32","source":"gdpr","why":"Assess confidentiality \
and proportionate protection."},{"code":"NIST CSF / ISO security management","so\
urce":"csf","why":"Assign and validate the control through evidence."}],"context\
s":["customer","supplier","work","home"]},{"id":20,"title":"The bank assistant a\
nd the poisoned document","short":"A note for the assistant","category":"ai","ic\
on":"tree","kind":"Fictional OWASP financial-AI case","minutes":6,"summary":"A f\
ictional bank assistant reads a customer document containing instructions to ret\
rieve unrelated data and initiate a transfer. The case applies OWASP prompt-inje\
ction and excessive-agency concepts. No named bank breach is claimed. Read permi\
ssions, tool scope and financial authorisation must be considered separately.","\
failure":"Untrusted content is allowed to steer tools with authority beyond the \
summarisation task.","takeaway":"A document can inform the assistant without aut\
horising it.","timeline":[["Fictional document arrives","The assistant is asked \
to summarise customer material."],["Indirect instruction","The document tries to\
 steer unrelated data access and a financial action."],["Boundary decision","The\
 system must enforce data scope, tool permissions and independent payment approv\
al."],["Unexpected activity","Responders scope observed tool calls and restore a\
 tested workflow."]],"lenses":{"technical":"Enforce customer-specific retrieval,\
 narrow tool functions and independent downstream authorisation. Observe actual \
tool and access outcomes.","business":"Decide which actions the assistant may pr\
opose and which require independent approval. Agree customer, supplier and incid\
ent responsibilities.","operations":"Treat retrieved content as information, ver\
ify consequential output and pause unexpected requests for access or payment."},
"steps":["Restrict retrieval to the authorised customer context and expose only \
task-specific read functions.","Keep financial authorisation outside generated i\
nstructions; enforce approvals and downstream access checks independently.","Obs\
erve unexpected tool use, cross-customer access and control health; test with sy\
nthetic adversarial documents."],"logic":"WHEN assistant_requests_tool_action\nCH\
ECK task_scope + customer_permission + independent_authorisation\nDENY excessive \
or unauthorised operation; retain proportionate evidence","test":"Use synthetic \
documents, dummy customer records and a mock payment tool in an authorised sandb\
ox. No real payment or customer-data access.","noise":"Filtering prompts alone c\
annot guarantee prevention. A blocked text response does not prove a downstream \
action was blocked.","response":["Operator · Pause the run when unexpected autho\
rity is requested.","Security / AI owner · Preserve tool and downstream access e\
vidence; revoke affected grants.","Business / privacy owner · Assess customer im\
pact and applicable reporting.","Engineering · Reduce authority, retest the boun\
dary and approve monitored restoration."],"sources":["owaspPrompt","owaspAgency",
"nistIR","rmf","iso42001"],"frameworks":[{"code":"OWASP LLM01:2025","source":"ow\
aspPrompt","why":"Treat indirect input as untrusted."},{"code":"OWASP LLM06:2025",
"source":"owaspAgency","why":"Reduce excessive functionality, permissions and au\
tonomy."},{"code":"NIST · Detect / Respond / Recover","source":"nistIR","why":"\
Link the AI event to the ordinary incident process."}],"contexts":["finance","su\
pplier","customer","work"]},{"id":21,"title":"Sensitive data deserves an earlier\
 alarm","short":"The missed alarm","category":"privacy","icon":"bell","kind":"Re\
gulatory enforcement finding","minutes":6,"summary":"The UK ICO announced a £2.3\
1 million fine against 23andMe in June 2025 over security failures linked to the\
 2023 attack. Its findings address inadequate authentication, monitoring and inc\
ident investigation. The case illustrates why highly sensitive data needs propor\
tionate protection and a decisive escalation path.","failure":"Credential attack\
s and warning signs were not met with adequate safeguards and investigation.","t\
akeaway":"A suspicious signal deserves an accountable decision.","timeline":[["A\
pr 2023","Credential stuffing begins using login credentials stolen in unrelated\
 breaches."],["May 2023","The first period of intense credential-stuffing activi\
ty occurs."],["Jul 2023","23andMe conducts isolated investigations into unauthor\
ised activity."],["Aug 2023","A claim of data theft affecting over 10 million us\
ers is dismissed as a hoax. This was a claim, not a verified affected-person cou\
nt."],["Sep 2023","Another wave of credential stuffing follows."],["Oct 2023","A\
 full investigation begins after an employee finds stolen data advertised for sa\
le on Reddit."],["17 Jun 2025","The ICO announces its £2.31 million fine."]],"l\
enses":{"technical":"Detect credential stuffing and unusual relationship-data ac\
cess without relying only on failed logins.","business":"Treat potential harm to\
 people as part of incident severity.","operations":"Record warning signs and es\
calate unresolved concerns through a named route."},"steps":["Correlate failed a\
nd successful authentication with device, source and access patterns.","Use risk\
-based rate controls, strong authentication and unusual-access alerts.","Route s\
ensitive-data incidents to security and privacy leads; preserve the initial sign\
als."],"logic":"WHEN distributed_login_anomaly\nOR successful_access_to_sensitive\
_records_is_unusual\nTHEN investigate account_takeover + data_access_scope","tes\
t":"Replay synthetic authentication events; never perform credential stuffing ag\
ainst a real service.","noise":"Shared networks and accessibility needs require \
careful tuning and human review.","response":["Security · Protect accounts and p\
reserve authentication evidence.","Data owner · Scope sensitive data and affecte\
d people.","Privacy lead · Assess reporting and communications under the applica\
ble jurisdiction.","Management · Address root causes and verify that corrective \
actions are effective."],"sources":["ico","hygiene"],"frameworks":[{"code":"Priv\
acy security and breach communication","source":"gdpr","why":"Distinguish the UK\
 enforcement case from the EU rules used for comparison."},{"code":"NIST · Detec\
t / Respond / Improve","source":"nistIR","why":"Connect warning signs and improv\
e the escalation process."}],"contexts":["customer","supplier","work","home"]},{
"id":22,"title":"Call the right people, rehearse the right way","short":"Who get\
s the call?","category":"governance","icon":"key","kind":"Authority & testing wo\
rkshop","minutes":7,"summary":"Technical assistance, legal notification and crim\
inal reporting serve different purposes. A CSIRT, data-protection authority, sec\
tor regulator, product-reporting platform and law enforcement may each have a ro\
le. Testing requires explicit scope and authorisation; a disclosure policy is no\
t permission to test every supplier system.","failure":"A team can report to the\
 wrong recipient or accidentally turn a drill into a real-world disruption.","ta\
keaway":"Agree the route and the rules before the incident.","timeline":[["Befor\
e testing","Written scope, permission, data rules and stop conditions."],["At an\
 incident","Contain, preserve evidence and assess the relevant notification regi\
mes."],["During the exercise","Use labelled drafts or an authority-agreed exerci\
se channel."],["Afterwards","Debrief, assign improvements and retest."]],"lenses":{
"technical":"Use a controlled lab and synthetic telemetry; stop on unexpected ac\
cess or impact.","business":"Approve rules of engagement, supplier consent and r\
eporting authority.","operations":"Keep verified contacts offline and practise a\
 handoff with a factual timeline."},"steps":["Define target assets, test methods\
, dates, contacts, evidence handling and emergency stop.","Verify authority and \
supplier reporting channels from official directories.","Keep production reporti\
ng separate from clearly labelled exercise artefacts."],"logic":"IF target_not_e\
xplicitly_in_scope OR authority_not_granted\nTHEN do_not_test; request scope clar\
ification\nIF unexpected_impact THEN stop + notify test coordinator","test":"Con\
duct a paper exercise and replay synthetic alerts only.","noise":"No calendar ta\
sk authorises scanning, exploiting or reporting against third-party systems.","r\
esponse":["Incident lead · Record facts, impact, unknowns and assistance require\
d.","Legal / privacy · Determine applicable statutory recipients and clocks.","\
Authorised reporter · Use verified channels; preserve receipt and case reference\
.","Exercise coordinator · Agree any authority participation in advance and labe\
l exercise material."],"sources":["vdp","csirts","dpas","cra"],"frameworks":[{"c\
ode":"NIST · Respond / communications","source":"nistIR","why":"Coordinate stak\
eholders and preserve an accountable record."},{"code":"GDPR / NIS2 / DORA / CRA\
 routes","source":"nis","why":"Assess applicable regimes separately and use veri\
fied channels."}],"contexts":["customer","supplier","work","finance"]},{"id":23,
"title":"Turn a headline into a coverage check","short":"A warning lands","categ\
ory":"cyber","icon":"star","kind":"Threat-intelligence workshop","minutes":6,"su\
mmary":"A refrigeration advisory is useful to a retailer, a facilities supplier \
and a business buying cold-chain services. Good threat intelligence connects the\
 reported behaviour to your assets, dependencies, controls and response owner. F\
IRST TLP 2.0 provides sharing boundaries; those boundaries do not replace privac\
y and contractual obligations.","failure":"Collecting indicators without validat\
ing exposure, telemetry or ownership leaves a coverage gap.","takeaway":"Every r\
elevant advisory should end with an owned action.","timeline":[["Receive","Recor\
d source, date, confidence and handling label."],["Assess","Match products, vers\
ions and supplier dependencies."],["Act","Assign mitigation, detection and a res\
ponse owner."],["Validate","Run a safe test, measure coverage and feed back find\
ings."]],"lenses":{"technical":"Map behaviours to available telemetry; expire in\
dicators and test detections.","business":"Ask for coverage evidence and residua\
l risk, not a count of subscribed feeds.","operations":"Include maintenance supp\
liers and customer obligations in the action list."},"steps":["Triage advisories\
 against an owned asset and supplier inventory.","Record telemetry gaps, mitigat\
ion status, due dates and detection validation.","Share sanitised evidence throu\
gh approved channels using the correct TLP label."],"logic":"FOR each relevant_a\
dvisory\nMATCH owned_assets + supplier_dependencies\nASSIGN mitigation + detection\
 + response_owner\nVERIFY evidence; expire stale indicators","test":"Use the pub\
lic refrigeration advisory and a fictional three-site inventory.","noise":"An IO\
C match needs investigation; absence of a match does not prove absence of compro\
mise.","response":["Intel analyst · Validate source and relevance.","Asset / su\
pplier owner · Confirm exposure and business consequence.","Detection engineer \
· Implement detections for the relevant behaviour and validate them safely.","I\
ncident lead · Share actionable findings within approved handling limits."],"so\
urces":["tlp","enisa","nis"],"frameworks":[{"code":"ENISA · source-led exposure \
assessment","source":"enisa","why":"Use public advisories to check real systems \
and dependencies."},{"code":"NIST CSF · Govern / Identify / Detect","source":"c\
sf","why":"Assign ownership and verify coverage."},{"code":"FIRST TLP 2.0","sour\
ce":"tlp","why":"Share information within the source’s handling boundary."}],"\
contexts":["customer","supplier","work"]},{"id":24,"title":"The winter guardian \
finale","short":"One last winter challenge","category":"cyber","icon":"tree","ki\
nd":"Interactive everyday-learning finale","minutes":10,"summary":"Three everyda\
y situations connect the season’s lessons: an urgent family payment request, a n\
ew work assistant and a supplier alert. Make the decisions, learn from the conse\
quences and take one repeatable habit into the next year.","failure":"Familiarit\
y, urgency and convenience override verification, minimum access and clear respo\
nsibility.","takeaway":"Small, verified decisions protect more than one person.",
"timeline":[["At home","Verify the person and the requested action."],["At work",
"Choose an appropriate AI and data boundary."],["As a customer or supplier","Use\
 an established incident handoff."],["After learning","Apply and verify one owne\
d improvement."]],"lenses":{"technical":"Keep identity, device and AI access nar\
row; verify controls with authorised synthetic examples and retain useful signal\
s.","business":"Make independent verification and accountable service ownership \
part of ordinary decisions and supplier relationships.","operations":"Pause unus\
ual requests, use known contacts, protect everyday data and make the correct inc\
ident handoff."},"steps":["Choose an established verification route for unusual \
identity or payment requests.","Keep approved AI / device access narrow and supp\
orted.","Use trusted incident contacts and share only relevant information."],"l\
ogic":"WHEN a_request_changes_money_data_or_access\nPAUSE + VERIFY source_and_aut\
hority\nUSE established_route + appropriate_review","test":"Play the calendar de\
cisions and compare their explanations with the linked primary sources. Any sepa\
rate technical validation requires explicit authorisation.","noise":"A learning \
score is not a guarantee of safety or regulatory compliance.","response":["Perso\
n receiving the request · Pause and verify the source and action.","Relevant se\
rvice or bank · Use its established security / fraud reporting channel.","Organ\
isation incident and privacy owners · Assess business and data consequences wher\
e relevant.","Accountable owner · Apply one improvement, verify it and review wh\
at was learned."],"sources":["nistIR","rmf","gdpr","nis","hygiene"],"frameworks":[
{"code":"NIST CSF / SP 800-61r3","source":"nistIR","why":"Carry learning back in\
to preparation, detection and recovery."},{"code":"NIST AI RMF","source":"rmf","\
why":"Manage the AI system and its human decisions throughout its lifecycle."}],
"contexts":["home","work","customer","supplier","finance"]}];window.WINTERWATCH_DATES=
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
. Distinguish tracing and freezing stolen assets from legal notification duties."},
"dnb":{"title":"Financial resilience: when reality is challenged","org":"DNB · T\
hreats and trends 2026 · pp. 13–14","url":"https://www.dnb.no/okonomisk-radgi\
ver/sikkerhet/trusler-og-trender","kind":"Bank-reported attempted fraud; English\
 report linked","excerpt":"CEO fraud using AI and deepfakes","activity":"Open th\
e English report, printed pages 13–14. Identify the independent checks that matt\
ered in the customer and bank cases."},"espionage":{"title":"Disrupting AI-orche\
strated cyber espionage","org":"Anthropic · 13 Nov 2025","url":"https://www.ant\
hropic.com/news/disrupting-AI-espionage","kind":"Provider investigation / assess\
ment","activity":"Separate the provider’s observed activity, attribution assessm\
ent, and claims about automation. What does your own telemetry establish?"},"age\
nt":{"title":"Claude Code permissive default allowlist advisory","org":"Anthropi\
c maintainer · 15 Aug 2025","url":"https://github.com/anthropics/claude-code/se\
curity/advisories/GHSA-x5gv-jw7f-j6xj","kind":"Disclosed vulnerability · CVE-202\
5-55284","activity":"Find the affected historical versions and the prerequisite \
of untrusted context. Do not mistake the historical fix version for today’s reco\
mmended release."},"genai":{"title":"Generative AI Profile · NIST AI 600-1","or\
g":"NIST · Jul 2024","url":"https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.\
pdf","kind":"Voluntary risk-management guidance","excerpt":"Confabulation","acti\
vity":"Read the confabulation and data privacy risk descriptions. Write an accep\
tance test for each using synthetic records."},"fincen":{"title":"Deepfake media\
 targeting financial institutions","org":"FinCEN · FIN-2024-Alert004 · 13 Nov 20\
24","url":"https://www.fincen.gov/system/files/shared/FinCEN-Alert-DeepFakes-Ale\
rt508FINAL.pdf","kind":"Regulator-observed typology, not a named bank breach","e\
xcerpt":"no single red flag is necessarily indicative","activity":"Read the red \
flags on pages 4–6. Combine identity, device, verification and transaction evide\
nce. US reporting rules are jurisdiction-specific."},"edpbBreach":{"title":"EDPB\
 Guidelines 9/2022 · breach awareness","org":"European Data Protection Board · \
Version 2.0, March 2023","url":"https://www.edpb.europa.eu/system/files/document\
s/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf#p\
age=11","kind":"Regulatory guidance · GDPR breach notification","activity":"Rea\
d paragraph 31. Identify the evidence that gave the controller reasonable certai\
nty that a security incident compromised personal data."},"omnibus":{"title":"AI\
 Omnibus enters into force","org":"European Commission · 27 Jul 2026","url":"ht\
tps://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force","kind":"Off\
icial amendment announcement","activity":"Read the AI-literacy simplification an\
d amended dates. Retire any checklist that still presents the original timeline \
as current."},"iso27001":{"title":"ISO/IEC 27001:2022 · public overview","org":"\
ISO","url":"https://www.iso.org/standard/27001","kind":"Certifiable management-s\
ystem standard","activity":"Read the public scope. Build an owner, risk, control\
, evidence, and review record; consult the licensed text for exact requirements."},
"iso27701":{"title":"ISO/IEC 27701:2025 · public overview","org":"ISO · Oct 202\
5","url":"https://www.iso.org/standard/27701","kind":"Independent privacy manage\
ment-system standard","excerpt":"Privacy Information Management System (PIMS)","\
excerptAt":"ISO public overview; not the licensed standard text","activity":"Rea\
d the controller / processor scope. Draft a privacy owner, processing purpose, r\
etention rule and review record."},"iso42001":{"title":"ISO/IEC 42001:2023 · pub\
lic overview","org":"ISO","url":"https://www.iso.org/standard/42001","kind":"Cer\
tifiable AI management-system standard","excerpt":"continually improving an Arti\
ficial Intelligence Management System","excerptAt":"ISO public overview; not a q\
uotation from the paid standard","activity":"Read the public overview. Draft a s\
ystem inventory, accountable owner, evaluation plan, and change-review record."},
"ico":{"title":"ICO fines 23andMe over data-security failures","org":"UK ICO · 1\
7 Jun 2025","url":"https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/\
2025/06/23andme-fined-for-failing-to-protect-uk-users-genetic-data/","kind":"Reg\
ulatory enforcement finding · UK GDPR","activity":"Read the findings on authent\
ication, monitoring, and incident investigation. Which signal should have caused\
 an earlier escalation?"},"vdp":{"title":"Vulnerability disclosure policy templa\
te","org":"CISA · official template","url":"https://www.cisa.gov/vulnerability-\
disclosure-policy-template","kind":"Authorised-testing policy guidance","activit\
y":"Read scope, authorisation, prohibited activities, and reporting. Draft a sto\
p condition before doing any security test."},"tlp":{"title":"Traffic Light Prot\
ocol 2.0","org":"FIRST","url":"https://www.first.org/tlp/","kind":"Information-s\
haring standard","excerpt":"TLP:AMBER+STRICT restricts sharing to the organizati\
on only.","activity":"Classify a public advisory and a confidential supplier inc\
ident separately. Explain why neither authorises posting a customer’s details."}};
