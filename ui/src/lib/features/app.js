import { view as __view, plus as __concat, joinParts as __join, interpolate as __template, trustedIcon as __icon } from '$lib/runtime/view.js';
import V0 from '$lib/components/app/Toast.svelte';
import V1 from '$lib/components/app/Badge.svelte';
import V2 from '$lib/components/app/AppLogo.svelte';
import V3 from '$lib/components/app/AppLogo2.svelte';
import V4 from '$lib/components/app/Head.svelte';
import V5 from '$lib/components/app/Btn.svelte';
import V6 from '$lib/components/app/Btn2.svelte';
import V7 from '$lib/components/app/SectionTitle.svelte';
import V8 from '$lib/components/app/SectionTitle2.svelte';
import V9 from '$lib/components/app/Sparkline.svelte';
import V10 from '$lib/components/app/MetricCards.svelte';
import V11 from '$lib/components/app/AppCard.svelte';
import V12 from '$lib/components/app/StorageApiAccess.svelte';
import V13 from '$lib/components/app/StorageApiAccess2.svelte';
import V14 from '$lib/components/app/StorageApiAccess3.svelte';
import V15 from '$lib/components/app/StorageApiAccess4.svelte';
import V16 from '$lib/components/app/StorageApiAccess5.svelte';
import V17 from '$lib/components/app/ServerFolderSource.svelte';
import V18 from '$lib/components/app/ServerFolderSource2.svelte';
import V19 from '$lib/components/app/ServerFolderSource3.svelte';
import V20 from '$lib/components/app/ServerFolderSource4.svelte';
import V21 from '$lib/components/app/ServerFolderSource5.svelte';
import V22 from '$lib/components/app/ServerFolderSource6.svelte';
import V23 from '$lib/components/app/ServerFolderSource7.svelte';
import V24 from '$lib/components/app/AppControls.svelte';
import V25 from '$lib/components/app/AppControls2.svelte';
import V26 from '$lib/components/app/ActivityList.svelte';
import V27 from '$lib/components/app/ActivityList2.svelte';
import V28 from '$lib/components/app/Overview.svelte';
import V29 from '$lib/components/app/Overview2.svelte';
import V30 from '$lib/components/app/Overview3.svelte';
import V31 from '$lib/components/app/Applications.svelte';
import V32 from '$lib/components/app/Applications2.svelte';
import V33 from '$lib/components/app/Terminal.svelte';
import V34 from '$lib/components/app/DefaultLogs.svelte';
import V35 from '$lib/components/app/DeploymentTable.svelte';
import V36 from '$lib/components/app/DeploymentTable2.svelte';
import V37 from '$lib/components/app/DeploymentTable3.svelte';
import V38 from '$lib/components/app/CentralLogRows.svelte';
import V39 from '$lib/components/app/CentralLogRows2.svelte';
import V40 from '$lib/components/app/ApplicationLogs.svelte';
import V41 from '$lib/components/app/ApplicationLogs2.svelte';
import V42 from '$lib/components/app/ApplicationLogs3.svelte';
import V43 from '$lib/components/app/ApplicationLogs4.svelte';
import V44 from '$lib/components/app/ApplicationLogs5.svelte';
import V45 from '$lib/components/app/ApplicationLogs6.svelte';
import V46 from '$lib/components/app/ApplicationSettings.svelte';
import V47 from '$lib/components/app/ApplicationSettings2.svelte';
import V48 from '$lib/components/app/ApplicationSettings3.svelte';
import V49 from '$lib/components/app/ApplicationSettings4.svelte';
import V50 from '$lib/components/app/ConfirmDeleteApplication.svelte';
import V51 from '$lib/components/app/ConfirmDeleteApplication2.svelte';
import V52 from '$lib/components/app/ApplicationPreview.svelte';
import V53 from '$lib/components/app/ApplicationPreview2.svelte';
import V54 from '$lib/components/app/ApplicationPreview3.svelte';
import V55 from '$lib/components/app/ApplicationPreview4.svelte';
import V56 from '$lib/components/app/PreviewMarkup.svelte';
import V57 from '$lib/components/app/LoadApplicationPreview.svelte';
import V58 from '$lib/components/app/ViewApplicationPreview.svelte';
import V59 from '$lib/components/app/AppDetail.svelte';
import V60 from '$lib/components/app/AppDetail2.svelte';
import V61 from '$lib/components/app/AppDetail3.svelte';
import V62 from '$lib/components/app/AppDetail4.svelte';
import V63 from '$lib/components/app/AppDetail5.svelte';
import V64 from '$lib/components/app/AppDetail6.svelte';
import V65 from '$lib/components/app/AppDetail7.svelte';
import V66 from '$lib/components/app/AppDetail8.svelte';
import V67 from '$lib/components/app/AppDetail9.svelte';
import V68 from '$lib/components/app/AppDetail10.svelte';
import V69 from '$lib/components/app/DbPill.svelte';
import V70 from '$lib/components/app/DatabaseTabs.svelte';
import V71 from '$lib/components/app/DatabaseTabs2.svelte';
import V72 from '$lib/components/app/Databases.svelte';
import V73 from '$lib/components/app/Databases2.svelte';
import V74 from '$lib/components/app/Databases3.svelte';
import V75 from '$lib/components/app/Databases4.svelte';
import V76 from '$lib/components/app/Databases5.svelte';
import V77 from '$lib/components/app/Databases6.svelte';
import V78 from '$lib/components/app/Databases7.svelte';
import V79 from '$lib/components/app/Databases8.svelte';
import V80 from '$lib/components/app/Databases9.svelte';
import V81 from '$lib/components/app/Databases10.svelte';
import V82 from '$lib/components/app/Databases11.svelte';
import V83 from '$lib/components/app/Databases12.svelte';
import V84 from '$lib/components/app/DatabaseUserTable.svelte';
import V85 from '$lib/components/app/DatabaseUserTable2.svelte';
import V86 from '$lib/components/app/DatabaseUserTable3.svelte';
import V87 from '$lib/components/app/DatabaseDetail.svelte';
import V88 from '$lib/components/app/DatabaseDetail2.svelte';
import V89 from '$lib/components/app/DatabaseDetail3.svelte';
import V90 from '$lib/components/app/DatabaseDetail4.svelte';
import V91 from '$lib/components/app/DatabaseDetail5.svelte';
import V92 from '$lib/components/app/DatabaseDetail6.svelte';
import V93 from '$lib/components/app/DatabaseDetail7.svelte';
import V94 from '$lib/components/app/RemoteAccessForm.svelte';
import V95 from '$lib/components/app/RemoteAccessForm2.svelte';
import V96 from '$lib/components/app/ConnectionPanel.svelte';
import V97 from '$lib/components/app/ConnectionPanel2.svelte';
import V98 from '$lib/components/app/ConnectionPanel3.svelte';
import V99 from '$lib/components/app/ConnectionPanel4.svelte';
import V100 from '$lib/components/app/ConnectionPanel5.svelte';
import V101 from '$lib/components/app/ConnectionPanel6.svelte';
import V102 from '$lib/components/app/MediaArt.svelte';
import V103 from '$lib/components/app/MediaArt2.svelte';
import V104 from '$lib/components/app/MediaArt3.svelte';
import V105 from '$lib/components/app/MediaArt4.svelte';
import V106 from '$lib/components/app/MediaArt5.svelte';
import V107 from '$lib/components/app/MediaArt6.svelte';
import V108 from '$lib/components/app/DomainBadge.svelte';
import V109 from '$lib/components/app/DomainTable.svelte';
import V110 from '$lib/components/app/DomainTable2.svelte';
import V111 from '$lib/components/app/DomainTable3.svelte';
import V112 from '$lib/components/app/Domains.svelte';
import V113 from '$lib/components/app/Domains2.svelte';
import V114 from '$lib/components/app/Domains3.svelte';
import V115 from '$lib/components/app/Domains4.svelte';
import V116 from '$lib/components/app/Domains5.svelte';
import V117 from '$lib/components/app/Domains6.svelte';
import V118 from '$lib/components/app/DomainSetupInstructions.svelte';
import V119 from '$lib/components/app/DomainSetupInstructions2.svelte';
import V120 from '$lib/components/app/DomainSetupInstructions3.svelte';
import V121 from '$lib/components/app/DomainSetupInstructions4.svelte';
import V122 from '$lib/components/app/DomainSetupInstructions5.svelte';
import V123 from '$lib/components/app/DomainSetupInstructions6.svelte';
import V124 from '$lib/components/app/DomainSettings.svelte';
import V125 from '$lib/components/app/SslNameList.svelte';
import V126 from '$lib/components/app/SslNameList2.svelte';
import V127 from '$lib/components/app/SslNameList3.svelte';
import V128 from '$lib/components/app/SslNameList4.svelte';
import V129 from '$lib/components/app/SslNameList5.svelte';
import V130 from '$lib/components/app/SslCertificates.svelte';
import V131 from '$lib/components/app/SslCertificates2.svelte';
import V132 from '$lib/components/app/SslCertificates3.svelte';
import V133 from '$lib/components/app/SslCertificates4.svelte';
import V134 from '$lib/components/app/SslDetails.svelte';
import V135 from '$lib/components/app/SslActivity.svelte';
import V136 from '$lib/components/app/SslActivity2.svelte';
import V137 from '$lib/components/app/SslActivity3.svelte';
import V138 from '$lib/components/app/SslActivity4.svelte';
import V139 from '$lib/components/app/SslActivity5.svelte';
import V140 from '$lib/components/app/SslCustom.svelte';
import V141 from '$lib/components/app/SslCustom2.svelte';
import V142 from '$lib/components/app/DomainDetail.svelte';
import V143 from '$lib/components/app/DomainDetail2.svelte';
import V144 from '$lib/components/app/DomainDetail3.svelte';
import V145 from '$lib/components/app/DomainDetail4.svelte';
import V146 from '$lib/components/app/DomainDetail5.svelte';
import V147 from '$lib/components/app/DomainDetail6.svelte';
import V148 from '$lib/components/app/DomainDetail7.svelte';
import V149 from '$lib/components/app/DnsWorkspace.svelte';
import V150 from '$lib/components/app/DnsWorkspace2.svelte';
import V151 from '$lib/components/app/DnsWorkspace3.svelte';
import V152 from '$lib/components/app/DnsWorkspace4.svelte';
import V153 from '$lib/components/app/DnsWorkspace5.svelte';
import V154 from '$lib/components/app/DnsWorkspace6.svelte';
import V155 from '$lib/components/app/DnsWorkspace7.svelte';
import V156 from '$lib/components/app/Deployments.svelte';
import V157 from '$lib/components/app/Deployments2.svelte';
import V158 from '$lib/components/app/HistoryChart.svelte';
import V159 from '$lib/components/app/HistoryChart2.svelte';
import V160 from '$lib/components/app/Monitoring.svelte';
import V161 from '$lib/components/app/Monitoring2.svelte';
import V162 from '$lib/components/app/Monitoring3.svelte';
import V163 from '$lib/components/app/Monitoring4.svelte';
import V164 from '$lib/components/app/Monitoring5.svelte';
import V165 from '$lib/components/app/Settings.svelte';
import V166 from '$lib/components/app/Settings2.svelte';
import V167 from '$lib/components/app/Settings3.svelte';
import V168 from '$lib/components/app/Settings4.svelte';
import V169 from '$lib/components/app/Settings5.svelte';
import V170 from '$lib/components/app/Settings6.svelte';
import V171 from '$lib/components/app/Settings7.svelte';
import V172 from '$lib/components/app/Settings8.svelte';
import V173 from '$lib/components/app/Settings9.svelte';
import V174 from '$lib/components/app/Settings10.svelte';
import V175 from '$lib/components/app/ApiTokenDialog.svelte';
import V176 from '$lib/components/app/ApiTokenDialog2.svelte';
import V177 from '$lib/components/app/ApiTokenDialog3.svelte';
import V178 from '$lib/components/app/ShowAPIToken.svelte';
import V179 from '$lib/components/app/WebhookPreview.svelte';
import V180 from '$lib/components/app/ApiReference.svelte';
import V181 from '$lib/components/app/ApiReference2.svelte';
import V182 from '$lib/components/app/Render.svelte';
import V183 from '$lib/components/app/Render2.svelte';
import V184 from '$lib/components/app/Render3.svelte';
import V185 from '$lib/components/app/Render4.svelte';
import V186 from '$lib/components/app/SetModal.svelte';
import V187 from '$lib/components/app/SetModal2.svelte';
import V188 from '$lib/components/app/SetModal3.svelte';
import V189 from '$lib/components/app/WizardRows.svelte';
import V190 from '$lib/components/app/RuntimeFields.svelte';
import V191 from '$lib/components/app/RuntimeFields2.svelte';
import V192 from '$lib/components/app/RuntimeFields3.svelte';
import V193 from '$lib/components/app/RuntimeFields4.svelte';
import V194 from '$lib/components/app/RuntimeFields5.svelte';
import V195 from '$lib/components/app/RuntimeFields6.svelte';
import V196 from '$lib/components/app/RuntimeFields7.svelte';
import V197 from '$lib/components/app/SourceCards.svelte';
import V198 from '$lib/components/app/SourceCards2.svelte';
import V199 from '$lib/components/app/ArchiveSummary.svelte';
import V200 from '$lib/components/app/ArchiveSummary2.svelte';
import V201 from '$lib/components/app/ArchiveSummary3.svelte';
import V202 from '$lib/components/app/RenderWizard.svelte';
import V203 from '$lib/components/app/RenderWizard2.svelte';
import V204 from '$lib/components/app/RenderWizard3.svelte';
import V205 from '$lib/components/app/RenderWizard4.svelte';
import V206 from '$lib/components/app/RenderWizard5.svelte';
import V207 from '$lib/components/app/RenderWizard6.svelte';
import V208 from '$lib/components/app/RenderWizard7.svelte';
import V209 from '$lib/components/app/RenderWizard8.svelte';
import V210 from '$lib/components/app/RenderWizard9.svelte';
import V211 from '$lib/components/app/RenderWizard10.svelte';
import V212 from '$lib/components/app/RenderWizard11.svelte';
import V213 from '$lib/components/app/RenderWizard12.svelte';
import V214 from '$lib/components/app/RenderWizard13.svelte';
import V215 from '$lib/components/app/RenderWizard14.svelte';
import V216 from '$lib/components/app/RenderWizard15.svelte';
import V217 from '$lib/components/app/RenderWizard16.svelte';
import V218 from '$lib/components/app/RenderWizard17.svelte';
import V219 from '$lib/components/app/RenderWizard18.svelte';
import V220 from '$lib/components/app/RenderWizard19.svelte';
import V221 from '$lib/components/app/RenderWizard20.svelte';
import V222 from '$lib/components/app/LogLinesHtml.svelte';
import V223 from '$lib/components/app/ApplicationLogHtml.svelte';
import V224 from '$lib/components/app/ApplicationLogHtml2.svelte';
import V225 from '$lib/components/app/RunDeployment.svelte';
import V226 from '$lib/components/app/RunDeployment2.svelte';
import V227 from '$lib/components/app/RunDeployment3.svelte';
import V228 from '$lib/components/app/RunDeployment4.svelte';
import V229 from '$lib/components/app/RunDeployment5.svelte';
import V230 from '$lib/components/app/RunDeployment6.svelte';
import V231 from '$lib/components/app/RunDeployment7.svelte';
import V232 from '$lib/components/app/DbConnect.svelte';
import V233 from '$lib/components/app/NewDatabase.svelte';
import V234 from '$lib/components/app/NewDatabase2.svelte';
import V235 from '$lib/components/app/NewDatabase3.svelte';
import V236 from '$lib/components/app/RoleOptions.svelte';
import V237 from '$lib/components/app/PasswordField.svelte';
import V238 from '$lib/components/app/NewDatabaseUser.svelte';
import V239 from '$lib/components/app/NewDatabaseUser2.svelte';
import V240 from '$lib/components/app/NewDatabaseUser3.svelte';
import V241 from '$lib/components/app/NewDatabaseUser4.svelte';
import V242 from '$lib/components/app/PermissionEditor.svelte';
import V243 from '$lib/components/app/PermissionEditor2.svelte';
import V244 from '$lib/components/app/EditDatabasePermissions.svelte';
import V245 from '$lib/components/app/EditDatabasePermissions2.svelte';
import V246 from '$lib/components/app/AssignDatabaseUser.svelte';
import V247 from '$lib/components/app/AssignDatabaseUser2.svelte';
import V248 from '$lib/components/app/AssignDatabaseUser3.svelte';
import V249 from '$lib/components/app/ManageUserAccess.svelte';
import V250 from '$lib/components/app/ManageUserAccess2.svelte';
import V251 from '$lib/components/app/ManageUserAccess3.svelte';
import V252 from '$lib/components/app/ManageUserAccess4.svelte';
import V253 from '$lib/components/app/ResetUserPassword.svelte';
import V254 from '$lib/components/app/ResetUserPassword2.svelte';
import V255 from '$lib/components/app/LinkDatabaseApplication.svelte';
import V256 from '$lib/components/app/LinkDatabaseApplication2.svelte';
import V257 from '$lib/components/app/LinkDatabaseApplication3.svelte';
import V258 from '$lib/components/app/LinkDatabaseApplication4.svelte';
import V259 from '$lib/components/app/DbAdmin.svelte';
import V260 from '$lib/components/app/DbAdmin2.svelte';
import V261 from '$lib/components/app/DbAdmin3.svelte';
import V262 from '$lib/components/app/DbAdmin4.svelte';
import V263 from '$lib/components/app/DbAdmin5.svelte';
import V264 from '$lib/components/app/DestinationFields.svelte';
import V265 from '$lib/components/app/DestinationFields2.svelte';
import V266 from '$lib/components/app/NewDomain.svelte';
import V267 from '$lib/components/app/NewDomain2.svelte';
import V268 from '$lib/components/app/NewSubdomain.svelte';
import V269 from '$lib/components/app/NewSubdomain2.svelte';
import V270 from '$lib/components/app/ManageAddress.svelte';
import V271 from '$lib/components/app/ManageAddress2.svelte';
import V272 from '$lib/components/app/ManageAddress3.svelte';
import V273 from '$lib/components/app/DnsRecordEditor.svelte';
import V274 from '$lib/components/app/DnsRecordEditor2.svelte';
import V275 from '$lib/components/app/DnsRecordEditor3.svelte';
import V276 from '$lib/components/app/DnsRecordEditor4.svelte';
import V277 from '$lib/components/app/DnsRecordEditor5.svelte';
import V278 from '$lib/components/app/ReviewDnsChange.svelte';
import V279 from '$lib/components/app/ReviewDnsChange2.svelte';
import V280 from '$lib/components/app/DnsRecordSummary.svelte';
import V281 from '$lib/components/app/ReviewDnsRemoval.svelte';
import V282 from '$lib/components/app/ReviewZoneRemoval.svelte';
import V283 from '$lib/components/app/MediaLink.svelte';
import V284 from '$lib/components/app/MediaLink2.svelte';
import V285 from '$lib/components/app/AssignCronApplication.svelte';
import V286 from '$lib/components/app/AssignCronApplication2.svelte';
import V287 from '$lib/components/app/AssignCronApplication3.svelte';
import V288 from '$lib/components/app/GlobalSearch.svelte';
import V289 from '$lib/components/app/GlobalSearch2.svelte';
import V290 from '$lib/components/app/OpenSearch.svelte';
import V291 from '$lib/components/app/Help.svelte';
import V292 from '$lib/components/app/Action.svelte';
import V293 from '$lib/components/app/Action2.svelte';
import V294 from '$lib/components/app/Action3.svelte';
import V295 from '$lib/components/app/Action4.svelte';
import V296 from '$lib/components/app/Action5.svelte';
import V297 from '$lib/components/app/Action6.svelte';
import V298 from '$lib/components/app/Action7.svelte';
import V299 from '$lib/components/app/Action8.svelte';
import V300 from '$lib/components/app/Action9.svelte';
import V301 from '$lib/components/app/Fragment.svelte';
import V302 from '$lib/components/app/Fragment2.svelte';
import V303 from '$lib/components/app/Fragment3.svelte';
import V304 from '$lib/components/app/Fragment4.svelte';
import V305 from '$lib/components/app/Fragment5.svelte';
import V306 from '$lib/components/app/Fragment6.svelte';
export function initialize(consoleBindings,host={}){
const location=host.location;
const paths = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  sparkles: '<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3ZM20 2v5m-2.5-2.5h5"/>',
  pencil: '<path d="m15 4 5 5M4 20l5-1L21 7l-5-5L4 14v6Z"/>',
  panelCollapse: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m7-13-4 4 4 4"/>',
  panelExpand: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m4-13 4 4-4 4"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  users: '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  rocket: '<path d="M14 4c3-2 6-1 7-1 0 1 1 4-1 7l-6 6-6-6 6-6Z"/><path d="M8 10H5l-3 4 6 1M14 16v3l-4 3-1-6M6 17l-3 4 4-2"/><circle cx="16" cy="8" r="1.5"/>',
  activity: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M14 6.5h4M14 17.5h4"/>',
  settings: '<path d="m9 3-.6 2.1-2 .9-2-.6-2 3.5 1.6 1.5v2.3L2.5 14l2 3.5 2-.6 2 .9L9 20h4l.6-2.2 2-.9 2 .6 2-3.5-1.6-1.3v-2.3L19.6 9l-2-3.5-2 .6-2-.9L13 3H9Z"/><circle cx="11" cy="11.5" r="3"/>',
  workspace: '<path d="M3 6h18v15H3zM8 6V3h8v3M3 11h18M9 11v3h6v-3"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  chevrons: '<path d="m8 9 4-4 4 4m-8 6 4 4 4-4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4m0 3h.01"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  arrowRight: '<path d="M4 12h16m-5-5 5 5-5 5"/>',
  arrowLeft: '<path d="M20 12H4m5-5-5 5 5 5"/>',
  arrowUpRight: '<path d="M6 18 18 6M6 6h12v12"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="19" r="2"/><path d="M6 7v10m0-4c7 0 12-1 12-5"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-3.5c0-1 .3-1.5.5-2-5 .6-8.5-2-8.5-6a5 5 0 0 1 1.4-3.4A5 5 0 0 1 8.5 3c2 0 3.5 1 3.5 1s1.5-1 3.5-1a5 5 0 0 1 .1 4.1A5 5 0 0 1 17 10.5c0 4-3 6.3-7.5 6 .3.5.5 1 .5 2V22"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 2v4m4-4v4M10 18v4m4-4v4M2 10h4m-4 4h4m12-4h4m-4 4h4"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
  memory: '<rect x="3" y="6" width="18" height="11" rx="1.5"/><path d="M6 9v5m4-5v5m4-5v5m4-5v5M6 17v3m4-3v3m4-3v3m4-3v3"/>',
  drive: '<path d="m5 4-3 11v5h20v-5L19 4H5ZM2 15h20M17 18h.01M7 18h6"/>',
  trend: '<path d="m3 15 5-5 4 3 8-8M14 5h6v6"/>',
  external: '<path d="M14 3h7v7m-8 1 8-8M10 5H4v15h15v-6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',
  upload: '<path d="M4 15v6h16v-6M12 16V3m-5 5 5-5 5 5"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 5-5 4 4 4-7 5 8"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  key: '<circle cx="8" cy="9" r="5"/><path d="m12 13 8 8 2-2-3-3 2-2-3-3-2 2"/>',
  terminal: '<path d="m4 5 7 7-7 7m9 0h7"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="m3 3 18 18M10 5h2c6 0 10 7 10 7a20 20 0 0 1-4 4M6 6a20 20 0 0 0-4 6s4 7 10 7c2 0 4-.7 6-2M10 10a3 3 0 0 0 4 4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  refresh: '<path d="M20 7V3l-4 4a8 8 0 1 0 4 8M20 3h-5"/>',
  play: '<path d="m8 4 12 8-12 8V4Z"/>',
  link: '<path d="m10 13 4-4m-7 6-2 2a3.5 3.5 0 0 0 5 5l4-4a3.5 3.5 0 0 0 0-5M14 9a3.5 3.5 0 0 0 0-5l4-1a3.5 3.5 0 0 1 3 6l-2 2"/>',
  node: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="M9 16V8l6 8V8"/>',
  docker: '<path d="M2 12h16c3 0 3-2 4-2 0 5-4 9-10 9H7c-3 0-5-3-5-7Z"/><path d="M5 8h4v4H5zm4-4h4v4H9zm0 4h4v4H9zm4 0h4v4h-4z"/>',
  file: '<path d="M5 2h9l5 5v15H5V2Zm9 0v6h5M8 13h8m-8 4h6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>'
};
const ic = (name, extra = '') => __icon(`<svg class="icon ${extra}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.info}</svg>`);
const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[c]);
const uid = prefix => __template(["", "-", "-", ""], [prefix, Date.now().toString(36), Math.random().toString(36).slice(2, 7)]);
const STORAGE_KEY = consoleBindings.PlatformConfig.storageKey;
const brand = consoleBindings.PlatformBrand;
const fileSystem = consoleBindings.PortsideFiles;
const dbModel = consoleBindings.PortsideDatabases;
const domainModel = consoleBindings.PortsideDomains;
const platformModel = consoleBindings.PortsidePlatform;
const seed = () => ({
  version: 1,
  serverName: 'Leaseweb VPS',
  github: true,
  apps: [{
    id: 'portfolio',
    name: 'portfolio',
    framework: 'Next.js',
    repo: 'my-workspace/portfolio',
    branch: 'main',
    domain: 'portfolio.example.com',
    status: 'Ready',
    time: '24m ago',
    commit: 'Update homepage content',
    env: [{
      key: 'NODE_ENV',
      value: 'production'
    }, {
      key: 'SITE_TITLE',
      value: 'My portfolio'
    }]
  }, {
    id: 'storefront',
    name: 'storefront',
    framework: 'Next.js',
    repo: 'my-workspace/storefront',
    branch: 'main',
    domain: 'shop.example.com',
    status: 'Ready',
    time: '1h ago',
    commit: 'Add product collection page',
    env: [{
      key: 'NODE_ENV',
      value: 'production'
    }, {
      key: 'DATABASE_URL',
      value: 'mysql://demo:demo@mysql.internal:3306/storefront'
    }]
  }, {
    id: 'api-service',
    name: 'api-service',
    framework: 'Node.js',
    repo: 'my-workspace/api-service',
    branch: 'main',
    domain: 'api.example.com',
    status: 'Running',
    time: '3h ago',
    commit: 'Improve response caching',
    env: [{
      key: 'NODE_ENV',
      value: 'production'
    }, {
      key: 'PORT',
      value: '3000'
    }, {
      key: 'DATABASE_URL',
      value: 'postgresql://demo:demo@postgres.internal:5432/api_data'
    }]
  }],
  databases: [{
    id: 'db-store',
    name: 'storefront-db',
    engine: 'MySQL',
    database: 'storefront',
    port: 3306,
    app: 'storefront',
    size: '128 MB'
  }, {
    id: 'db-api',
    name: 'api-database',
    engine: 'PostgreSQL',
    database: 'api_data',
    port: 5432,
    app: 'api-service',
    size: '64 MB'
  }],
  media: [{
    id: 'media-1',
    name: 'homepage-cover.webp',
    size: '248 KB',
    type: 'WEBP',
    art: 'landscape'
  }, {
    id: 'media-2',
    name: 'brand-mark.svg',
    size: '12 KB',
    type: 'SVG',
    art: 'brand'
  }, {
    id: 'media-3',
    name: 'product-image.webp',
    size: '186 KB',
    type: 'WEBP',
    art: 'product'
  }, {
    id: 'media-4',
    name: 'social-banner.png',
    size: '392 KB',
    type: 'PNG',
    art: 'social'
  }],
  domains: [{
    id: 'dom-1',
    name: 'portfolio.example.com',
    app: 'portfolio',
    ssl: true
  }, {
    id: 'dom-2',
    name: 'shop.example.com',
    app: 'storefront',
    ssl: true
  }, {
    id: 'dom-3',
    name: 'api.example.com',
    app: 'api-service',
    ssl: true
  }, {
    id: 'dom-4',
    name: 'media.example.com',
    app: 'Media storage',
    ssl: true
  }],
  dns: [{
    id: 'dns-1',
    type: 'A',
    name: '@',
    value: '192.0.2.10',
    ttl: '3600'
  }, {
    id: 'dns-2',
    type: 'A',
    name: 'api',
    value: '192.0.2.10',
    ttl: '3600'
  }, {
    id: 'dns-3',
    type: 'CNAME',
    name: 'www',
    value: 'example.com',
    ttl: '3600'
  }],
  jobs: [{
    id: 'job-1',
    name: 'Database cleanup',
    command: 'node scripts/cleanup.js',
    schedule: '0 2 * * *',
    label: 'Daily at 02:00 UTC',
    app: 'api-service',
    enabled: true,
    last: 'Today, 02:00',
    result: 'Success'
  }, {
    id: 'job-2',
    name: 'Refresh product data',
    command: 'npm run sync-products',
    schedule: '0 */6 * * *',
    label: 'Every 6 hours',
    app: 'storefront',
    enabled: true,
    last: 'Today, 06:00',
    result: 'Success'
  }],
  deployments: [{
    id: 'deploy-1',
    app: 'portfolio',
    branch: 'main',
    commit: 'Update homepage content',
    hash: '9f2c1a8',
    status: 'Ready',
    time: '24m ago',
    duration: '32s'
  }, {
    id: 'deploy-2',
    app: 'storefront',
    branch: 'main',
    commit: 'Add product collection page',
    hash: 'a84d3e1',
    status: 'Ready',
    time: '1h ago',
    duration: '47s'
  }, {
    id: 'deploy-3',
    app: 'api-service',
    branch: 'main',
    commit: 'Improve response caching',
    hash: 'c7b291f',
    status: 'Ready',
    time: '3h ago',
    duration: '18s'
  }, {
    id: 'deploy-4',
    app: 'portfolio',
    branch: 'main',
    commit: 'Adjust header spacing',
    hash: '5ad38c2',
    status: 'Ready',
    time: 'Yesterday',
    duration: '28s'
  }],
  activity: [{
    icon: 'rocket',
    subject: 'portfolio',
    text: 'deployed successfully',
    detail: 'Production · main',
    time: '24m ago'
  }, {
    icon: 'shield',
    subject: 'SSL certificate',
    text: 'renewed automatically',
    detail: 'portfolio.example.com',
    time: '1h ago'
  }, {
    icon: 'clock',
    subject: 'Database cleanup',
    text: 'completed',
    detail: 'Cron job · api-service',
    time: '2h ago'
  }]
});
let state;
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  state = saved?.version === 1 ? saved : seed();
} catch {
  state = seed();
}
function hydrateApps() {
  state.fileManager ||= fileSystem.createStore();
  consoleBindings.PortsideExplorer.hydrate(state);
  fileSystem.refreshProjects(state.fileManager);
  dbModel.hydrate(state);
  state.storageKeys ||= [];
  for (const domain of state.domains) if (domain.app === 'Media storage') domain.app = 'Stored files';
  for (const app of state.apps) {
    if (app.framework === 'Docker' && !app.runtime) {
      app.framework = 'Node.js';
      app.buildMode = 'dockerfile';
    }
    app.source ||= 'github';
    app.nodeVersion ||= '24.x';
    app.rootFolder ||= '.';
    app.startMethod ||= 'command';
    app.startCommand ||= 'npm start';
    app.startupFile ||= 'server.js';
    app.defaultDomain ||= __template(["", ".apps.example.com"], [app.name]);
    app.runtimeLogs ||= [{
      time: '09:00:00',
      message: __template(["Node.js ", " \xB7 ", ""], [app.nodeVersion, app.name]),
      level: 'info'
    }, {
      time: '09:00:01',
      message: __template(["Starting: ", ""], [app.startCommand]),
      level: 'info'
    }, {
      time: '09:00:02',
      message: 'Application listening on port 3000.',
      level: 'success'
    }];
  }
  domainModel.hydrate(state);
  platformModel.hydrate(state);
  brand.use(state.workspace?.productName);
  consoleBindings.PlatformOperations.hydrate(state);
  consoleBindings.PlatformInstallation.hydrate(state);
}
hydrateApps();
const ui = {
  appFilter: 'all',
  appSearch: '',
  mediaSearch: '',
  deploymentFilter: 'all',
  detailTab: 'overview',
  monitorRange: '24h',
  filePath: state.fileManager.root,
  fileSearch: '',
  filesSection: 'projects',
  dbTab: 'databases',
  dbDetailTab: 'overview',
  dbFilter: 'all',
  dbSearch: '',
  zoneTab: 'overview',
  domainSearch: '',
  domainFilter: 'all',
  dnsSearch: '',
  dnsType: 'all',
  logSource: 'runtime',
  logDeploymentId: '',
  logSearch: '',
  logLevel: 'all',
  workspaceTab: 'general'
};
let wizard = null;
let dnsDraft = null;
let deploymentInProgress = false,
  deploymentChecking = false;
let uploadedArchive = null;
let fileOperationInProgress = false;
const busyApps = new Set();
const main = document.querySelector('#main');
const modal = document.querySelector('#modal');
const explorer = consoleBindings.PortsideExplorer.create({
  getState: () => state,
  ui,
  e,
  ic,
  setModal,
  closeModal,
  save,
  render,
  toast,
  copy,
  startApplication: startFromServerFolder,
  mediaLink,
  storageAPI: storageApiAccess,
  sampleFile: sampleProjectFile,
  onBusy: value => fileOperationInProgress = value
});
const fileEditor = consoleBindings.PortsideEditor.create({
  storageKey: STORAGE_KEY,
  getState: () => state,
  applyState: value => {
    state = value;
    hydrateApps();
  },
  e,
  ic,
  toast
});
const surfaces = consoleBindings.PlatformSurfaces.create({
  e,
  ic
});
const workflows = consoleBindings.PlatformWorkflows.create({
  getState: () => state,
  ui,
  e,
  ic,
  head,
  setModal,
  closeModal,
  save,
  render,
  toast,
  copy,
  surfaces,
  newDomain,
  newSubdomain,
  newCron,
  startWizard,
  applicationLifecycle
});
const floatingAssistant = consoleBindings.PlatformAssistant.create({
  getState: () => state,
  save,
  e,
  ic,
  run: (name, context) => workflows.assistantFunction(name, context)
});
let lastHash = location.hash,
  restoringEditorRoute = false;
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    toast('Browser storage is full. This change will last until you refresh.', 'error');
  }
}
function toast(message, type = 'success') {
  const el = document.createElement('div');
  el.className = __template(["toast ", ""], [type]);
  host.paint(el, __view(V0, [ic(type === 'error' ? 'info' : 'check'), e(brand.text(message))]));
  document.querySelector('#toast-region').append(el);
  setTimeout(() => el.remove(), 4200);
}
function addActivity(icon, subject, text, detail) {
  consoleBindings.PlatformOperations.audit(state, __concat('activity.', icon), subject, __concat(text, detail ? __concat(' · ', detail) : ''));
  state.activity.unshift({
    icon,
    subject,
    text,
    detail,
    time: 'Just now'
  });
  state.activity = state.activity.slice(0, 15);
}
function badge(status) {
  let variant = '';
  if (['Building', 'Pending', 'Paused', 'Stopped', 'Starting', 'Stopping', 'Restarting'].includes(status)) variant = ['Paused', 'Stopped'].includes(status) ? 'gray' : 'amber';
  if (status === 'Failed') variant = 'red';
  return __view(V1, [variant, e(status)]);
}
function runtimeLabel(app) {
  return app.runtime === 'docker' ? 'Dockerfile' : app.runtime === 'static' ? 'Static web server' : __template(["Node.js ", ""], [app.nodeVersion || '24.x']);
}
function appLogo(framework) {
  return __view(V3, [framework === 'Node.js' ? 'node' : framework === 'Next.js' ? 'next' : 'docker', framework === 'Node.js' ? ic('node') : framework === 'Next.js' ? __view(V2, []) : ic(framework === 'Static site' ? 'globe' : 'docker')]);
}
function head(title, description, button = '', actions = '') {
  return __view(V4, [e(title), e(title), e(description), actions, button]);
}
function btn(text, action, icon = 'plus', kind = 'primary', extra = '') {
  if (action === 'db-admin') return __view(V5, [kind, host.databaseIdFrom(extra), e(text), icon ? ic(icon) : '', e(text)]);
  return __view(V6, [kind, action, extra, icon ? ic(icon) : '', e(text)]);
}
function sectionTitle(title, count = '', action = '') {
  return __view(V8, [e(title), count !== '' ? __view(V7, [e(count)]) : '', action]);
}
function sparkline(color = '#8da970', variant = 0) {
  const points = ['0,25 8,25 15,19 22,22 29,22 36,15 43,19 50,13 57,17 64,10 71,15 78,8 85,12 92,5 100,8', '0,27 8,28 16,24 24,26 32,19 40,21 48,15 56,19 64,12 72,15 80,10 88,12 100,5', '0,27 12,27 20,24 34,24 42,21 50,22 62,17 74,17 84,12 100,10'][variant % 3];
  return __view(V9, [points, color, points, color]);
}
function metricCards() {
  return __view(V10, [ic('cpu'), sparkline('#8fa970', 0), ic('trend'), ic('memory'), sparkline('#a2b47d', 1), ic('check'), ic('drive'), sparkline('#b7b78b', 2), ic('check')]);
}
function appCard(app) {
  const source = sourceLabel(app),
    context = app.source === 'github' ? app.branch : app.source === 'folder' ? 'Folder' : 'ZIP',
    details = __template(["", "\nEnvironment: Production\nDeployed ", ""], [source, app.time]);
  return __view(V11, [e(app.framework), e(__concat(__concat(__concat(__concat(__concat(__concat(app.name, ' '), app.domain), ' '), app.repo), ' '), app.serverPath || '').toLowerCase()), appLogo(app.framework), e(app.id), e(app.name), e(app.name), e(app.id), e(app.name), ic('more'), e(app.domain), e(app.domain), app.status === 'Stopped' ? 'stopped' : app.status === 'Failed' ? 'failed' : '', e(__concat('Application status: ', app.status)), e(app.status), e(app.framework), e(details), e(details), ic(app.source === 'github' ? 'branch' : app.source === 'folder' ? 'folder' : 'upload'), e(context), e(app.time), e(app.time)]);
}
function applicationMenu(button) {
  const app = state.apps.find(item => item.id === button.dataset.id);
  if (!app) return;
  const paused = app.status === 'Stopped',
    items = [{
      label: 'Overview',
      href: __concat('#applications/', app.id),
      icon: 'layers'
    }, {
      label: 'Deployment history',
      href: __concat(__concat('#applications/', app.id), '/deployments'),
      icon: 'rocket'
    }, {
      label: 'Logs',
      href: __concat(__concat('#applications/', app.id), '/logs'),
      icon: 'terminal'
    }, {
      label: 'Environment variables',
      href: __concat(__concat('#applications/', app.id), '/environment'),
      icon: 'key'
    }, {
      label: 'Domains',
      href: __concat(__concat('#applications/', app.id), '/domains'),
      icon: 'globe'
    }, {
      label: 'Source details',
      action: 'app-source-details',
      id: app.id,
      icon: 'folder'
    }, {
      label: 'Copy URL',
      action: 'copy-app',
      id: app.id,
      icon: 'copy'
    }, {
      label: paused ? 'Start' : 'Restart',
      action: paused ? 'app-start' : 'app-restart',
      id: app.id,
      icon: paused ? 'play' : 'refresh',
      disabled: busyApps.has(app.id)
    }, {
      label: 'Settings',
      href: __concat(__concat('#applications/', app.id), '/settings'),
      icon: 'settings'
    }];
  if (!paused) items.splice(items.length - 1, 0, {
    label: 'Stop',
    action: 'app-stop',
    id: app.id,
    icon: 'stop',
    disabled: busyApps.has(app.id)
  });
  surfaces.open(button, items);
}
function displayBytes(value) {
  return value >= 1048576 ? __template(["", " MB"], [(value / 1048576).toFixed(1)]) : value >= 1024 ? __template(["", " KB"], [(value / 1024).toFixed(1)]) : __template(["", " B"], [value]);
}
function fileManager() {
  return explorer.render();
}
function storage() {
  ui.filesSection = 'storage';
  return fileManager();
}
function storageApiAccess() {
  setModal('Stored files API access', 'Application credentials are scoped to stored files only.', __view(V15, [__join(state.storageKeys.map(key => __view(V13, [e(key.name), e(__join(key.permissions, ' · ')), key.revoked ? 'Revoked' : 'Active', key.revoked ? __view(V12, []) : __template(["", "", ""], [btn('Copy key', 'copy-value', 'copy', 'small', __template(["data-value=\"", "\""], [e(key.token)])), btn('Revoke', 'storage-revoke', '', 'ghost', __template(["data-id=\"", "\""], [e(key.id)]))])])), '') || __view(V14, []), ic('lock')]), __view(V16, [btn('Close', 'close-modal', '', 'ghost')]), true);
}
function projectFiles() {
  ui.filesSection = 'projects';
  return fileManager();
}
function openManagedFolder(path) {
  try {
    ui.filesSection = 'projects';
    explorer.openFolder(path);
    if (location.hash !== '#files') location.hash = 'files';
  } catch (error) {
    toast(error.message, 'error');
  }
}
async function uploadManagerArchive(file) {
  if (!file) return;
  const entries = await explorer.upload([file], {
    section: 'projects',
    path: ui.filePath
  });
  return entries[0];
}
function extractionDialog(id) {
  return explorer.action({
    dataset: {
      command: 'extract',
      id
    }
  });
}
async function finishExtraction(id, path) {
  const result = await explorer.extract(id, path, 'projects');
  render();
  return result;
}
function serverFolderSource() {
  const folders = state.fileManager.entries.filter(entry => entry.kind === 'folder' && consoleBindings.PortsideProjects.inspect(state.fileManager, entry.path, state).ready);
  return __view(V23, [e(wizard.serverPathDraft ?? wizard.serverPath ?? ''), fileSystem.ROOT, __join(folders.map(folder => __view(V17, [e(folder.path)])), ''), brand.html(), wizard.folderError ? __view(V18, [e(wizard.folderError)]) : '', wizard.serverPath && !wizard.folderError ? __view(V19, [ic('check'), e(wizard.framework), e(wizard.serverPath)]) : '', ic('arrowUpRight'), folders.length ? __view(V21, [__join(folders.map(folder => __view(V20, [folder.path === wizard.serverPath ? 'selected' : '', e(folder.path), ic('folder'), e(folder.name), e(folder.path), e(folder.project.framework)])), '')]) : __view(V22, [ic('folder'), btn('Open File manager', 'fm-open-picker', 'folder', 'soft')])]);
}
function selectServerFolder(path, shouldRender = true) {
  if (!wizard) return false;
  wizard.serverPathDraft = path;
  try {
    const report = consoleBindings.PortsideProjects.assertReady(state.fileManager, fileSystem.normalize(path), state),
      project = report.project;
    const folder = fileSystem.normalize(path);
    Object.assign(wizard, {
      runtime: project.runtime || 'node',
      buildMode: project.buildMode || 'auto',
      selectedSourceRevision: report.revision,
      source: 'folder',
      serverPath: folder,
      rootFolder: folder,
      framework: project.framework,
      nodeVersion: project.nodeVersion,
      startMethod: project.startMethod,
      startCommand: project.startCommand,
      startupFile: project.startupFile,
      requestedEngine: project.requestedEngine,
      zipFiles: project.files,
      archive: null,
      autoDeploy: false,
      folderError: ''
    });
    if (!wizard.updateId) {
      wizard.name = uniqueAppName(project.name || fileSystem.name(folder));
      wizard.prefix = wizard.name;
      wizard.defaultDomain = __template(["", ".", ""], [wizard.prefix, APP_BASE_DOMAIN]);
      wizard.domain = wizard.defaultDomain;
    }
    if (wizard.framework === 'Node.js' && !wizard.env.some(variable => variable.key === 'PORT')) wizard.env.push({
      key: 'PORT',
      value: '3000'
    });
    if (shouldRender) renderWizard();
    return true;
  } catch (error) {
    wizard.folderError = error.message;
    if (shouldRender) renderWizard();
    return false;
  }
}
function startFromServerFolder(path) {
  startWizard();
  wizard.source = 'folder';
  if (selectServerFolder(path, false)) {
    wizard.step = 1;
    renderWizard();
  } else renderWizard();
}
function appControls(compact = false) {
  return __view(V25, [__join([['all', 'All applications'], ['Next.js', 'Next.js'], ['Node.js', 'Node.js'], ...(!compact ? [['Docker', 'Docker']] : [])].map(([v, l]) => __view(V24, [ui.appFilter === v ? 'active' : '', e(v), ui.appFilter === v, e(l)])), ''), ic('search'), e(ui.appSearch)]);
}
function activityList(limit = 3) {
  return __view(V27, [__join(state.activity.slice(0, limit).map(a => __view(V26, [ic(a.icon), e(a.subject), e(a.text), e(a.detail), e(a.time)])), '')]);
}
function overview() {
  return __view(V30, [head('Overview', 'Everything you host, all in one place.', btn('New application', 'new-app')), ic('server'), ic('check'), e(state.serverName), ic('arrowRight'), metricCards(), sectionTitle('Your applications', state.apps.length, __view(V28, [ic('arrowRight')])), appControls(true), __join(state.apps.slice(0, 3).map(appCard), ''), ic('arrowRight'), activityList(), __join([['database', 'databases', 'Databases', 'MySQL & PostgreSQL', state.databases.length], ['folder', 'files', 'File manager', 'Projects & protected files', __concat(state.media.length, ' files')], ['globe', 'domains', 'Domains', 'Connected & SSL secured', state.domains.length]].map(([icon, href, title, desc, count]) => __view(V29, [href, ic(icon), title, desc, count, ic('arrowRight')])), '')]);
}
function applications() {
  if (!state.apps.length) return __view(V31, [head('Applications', 'Deploy from GitHub, a ZIP or an existing server folder.', btn('New application', 'new-app')), ic('rocket'), btn('New application', 'new-app', 'plus')]);
  return __view(V32, [head('Applications', 'Deploy from GitHub, a ZIP or an existing server folder.', btn('New application', 'new-app')), appControls(), __join(state.apps.map(appCard), ''), ic('github')]);
}
function filterApps() {
  let visible = 0;
  document.querySelectorAll('#app-grid .app-card').forEach(card => {
    const match = (ui.appFilter === 'all' || card.dataset.kind === ui.appFilter) && card.dataset.name.includes(ui.appSearch.toLowerCase());
    card.hidden = !match;
    if (match) visible++;
  });
  const empty = document.querySelector('#app-no-results');
  if (empty) empty.hidden = !!visible;
}
function terminal(lines = defaultLogs(), id = '', label = 'Deployment output') {
  return __view(V33, [e(label), id ? '· simulated' : '', id ? __template(["id=\"", "\" aria-live=\"polite\""], [id]) : '', lines]);
}
function defaultLogs() {
  return __join([['00:00', 'Connecting to GitHub…', ''], ['00:01', 'Repository cloned. Branch: main', ''], ['00:02', 'Building Docker image…', ''], ['00:04', 'Build completed successfully.', 'log-success'], ['00:05', 'Container started. Health check passed.', 'log-success'], ['00:06', 'Domain connected. SSL certificate active.', ''], ['00:07', 'Deployment is ready.', 'log-success']].map(([time, line, cls]) => __view(V34, [cls, time, line])), '');
}
function deploymentTable(list = state.deployments) {
  return __view(V37, [__join(list.map(d => __view(V35, [appLogo(state.apps.find(a => a.name === d.app)?.framework || 'Next.js'), e(d.app), e(d.hash), e(d.commit), ic(d.source === 'folder' ? 'folder' : d.source === 'zip' ? 'upload' : 'branch'), e(d.source === 'github' || !d.source ? d.branch : sourceDisplay(d)), badge(d.status), e(d.duration), e(d.time), e(d.id), ic('arrowRight')])), '') || __view(V36, [])]);
}
const appTabs = ['overview', 'deployments', 'logs', 'environment', 'domains', 'settings'];
function appDeployments(app) {
  return state.deployments.filter(item => item.appId === app.id || item.app === app.name);
}
function navigateApp(appId, tab = 'overview', deploymentId = '') {
  const app = platformModel.appFor(state, appId);
  if (!app) return;
  ui.detailTab = tab;
  if (tab === 'logs') {
    if (deploymentId) {
      ui.logSource = 'deployment';
      ui.logDeploymentId = deploymentId;
    } else {
      ui.logSource = 'runtime';
      ui.logDeploymentId = '';
    }
    ui.logSearch = '';
    ui.logLevel = 'all';
  }
  const target = __template(["#applications/", "/", "", ""], [appId, tab, deploymentId ? __concat('/', deploymentId) : '']);
  if (location.hash === target) render();else location.hash = target;
}
function centralLogData(app) {
  const deployments = appDeployments(app),
    deployment = ui.logDeploymentId ? deployments.find(item => item.id === ui.logDeploymentId) : deployments[0];
  let entries = ui.logSource === 'deployment' ? deployment ? (deployment.logs || deploymentLines(app).map(line => line[0])).map((line, index) => ({
    time: __concat('00:', String(index).padStart(2, '0')),
    message: Array.isArray(line) ? line[0] : String(line),
    level: deployment.status === 'Failed' && index === (deployment.logs?.length || 1) - 1 ? 'error' : 'info'
  })) : [] : app.runtimeLogs || [];
  entries = entries.filter(entry => (ui.logSource === 'deployment' || ui.logLevel === 'all' || entry.level === ui.logLevel) && entry.message.toLowerCase().includes(ui.logSearch.toLowerCase()));
  return {
    deployments,
    deployment,
    entries
  };
}
function centralLogRows(entries) {
  return __join(entries.map(entry => __view(V38, [entry.level === 'error' ? 'log-error' : entry.level === 'success' ? 'log-success' : entry.level === 'muted' ? 'log-muted' : '', e(entry.time), e(entry.level === 'muted' ? 'info' : entry.level), e(entry.message)])), '') || __view(V39, []);
}
function centralLogText(app) {
  const data = centralLogData(app);
  return __join([__template(["", " \xB7 ", " \xB7 Demo"], [app.name, ui.logSource === 'deployment' ? __concat('Deployment ', data.deployment?.hash || '') : 'Runtime']), ...data.entries.map(entry => __template(["", " [", "] ", ""], [entry.time, entry.level, entry.message]))], '\n');
}
function refreshLogViewer(appId) {
  const app = platformModel.appFor(state, appId);
  if (!app) return;
  const data = centralLogData(app),
    output = document.querySelector('#central-log-output'),
    count = document.querySelector('#central-log-count');
  if (output) host.paint(output, centralLogRows(data.entries));
  if (count) count.textContent = __concat(data.entries.length, ' lines');
}
function applicationLogs(app) {
  const data = centralLogData(app),
    runtime = ui.logSource !== 'deployment',
    stopped = app.status === 'Stopped';
  return __view(V45, [runtime ? 'active' : '', e(app.id), !runtime ? 'active' : '', e(app.id), runtime ? __view(V41, [__join(['info', 'success', 'error'].map(level => __view(V40, [ui.logLevel === level ? 'selected' : '', level])), '')]) : __view(V44, [e(app.id), __join(data.deployments.map(deployment => __view(V42, [e(deployment.id), deployment.id === data.deployment?.id ? 'selected' : '', e(__concat(__concat(__concat(__concat(deployment.hash, ' · '), deployment.commit), ' · '), deployment.time))])), '') || __view(V43, [])]), e(ui.logSearch), e(app.id), btn('Copy view', 'copy-log-view', 'copy', '', __template(["data-id=\"", "\""], [e(app.id)])), btn('Download', 'download-log-view', 'download', '', __template(["data-id=\"", "\""], [e(app.id)])), runtime ? __concat('Runtime · UTC · ', stopped ? 'Stopped' : 'Running') : __concat('Deployment · Elapsed time · ', e(data.deployment?.status || 'No deployment selected')), data.entries.length, runtime ? __template(["", "", ""], [btn('Clear view', 'clear-app-logs', '', 'ghost', __template(["data-id=\"", "\""], [e(app.id)])), btn('Simulate request', 'sample-request', 'play', 'ghost', __template(["data-id=\"", "\" ", ""], [e(app.id), stopped ? 'disabled' : '']))]) : '', terminal(centralLogRows(data.entries), 'central-log-output', runtime ? 'Runtime output' : 'Deployment output'), runtime ? 'Runtime logs show output while your application runs.' : 'Deployment logs show source preparation, image builds and release steps for the selected deployment.']);
}
function applicationSettings(app) {
  const policy = app.runtimePolicy,
    source = sourceDisplay(app);
  return __view(V49, [e(app.id), e(app.name), e(app.id), e(app.id), e(app.defaultDomain), e(app.defaultDomain), e(source), e(source), app.source === 'github' ? __view(V46, [e(app.id), e(app.repo), e(app.branch), app.autoDeploy !== false ? 'checked' : '', state.github ? 'Demo GitHub is connected.' : 'GitHub is disconnected. Restore it in Workspace settings → Integrations.']) : app.source === 'zip' ? __view(V47, [e(app.archive?.fileName || 'project.zip'), e(app.archive?.fileName || 'project.zip'), btn('Upload update', 'upload-update', 'upload', '', __template(["data-id=\"", "\""], [e(app.id)]))]) : __view(V48, [e(app.serverPath), e(app.serverPath), ic('copy'), btn('Open File manager', 'fm-open', 'folder', '', __template(["data-path=\"", "\""], [e(app.serverPath)]))]), btn('Delete application', 'app-delete', 'trash', 'danger', __template(["data-id=\"", "\""], [e(app.id)])), e(runtimeLabel(app)), policy.port, e(policy.healthPath), policy.memoryMB, policy.restartOnFailure ? 'On' : 'Off', ic('terminal'), e(app.id), runtimeFields(app, 'runtime'), ic('activity'), e(app.id), policy.port, policy.memoryMB, e(policy.healthPath), policy.restartOnFailure ? 'checked' : '']);
}
function confirmDeleteApplication(appId) {
  const app = platformModel.appFor(state, appId);
  if (!app) return;
  setModal('Delete application?', app.name, __view(V50, [e(app.id), e(app.name)]), __view(V51, [btn('Cancel', 'close-modal', '', 'ghost')]));
}
function downloadLogView(app) {
  const url = URL.createObjectURL(new Blob([centralLogText(app)], {
      type: 'text/plain'
    })),
    link = document.createElement('a');
  link.href = url;
  link.download = __concat(__concat(__concat(app.name, '-'), ui.logSource), '-demo.log');
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const previewResources = new Map();
let previewRequest = 0;
function releasePreviewScreen(screen) {
  const resources = previewResources.get(screen);
  if (resources) {
    resources.urls.forEach(url => URL.revokeObjectURL(url));
    resources.observer?.disconnect();
    previewResources.delete(screen);
  }
}
function releaseApplicationPreview() {
  previewRequest++;
  for (const screen of previewResources.keys()) releasePreviewScreen(screen);
}
function previewFor(app) {
  return app ? app.preview || appDeployments(app)[0]?.preview || null : null;
}
function applicationPreview(app, current) {
  const preview = previewFor(app),
    kind = preview?.kind === 'image' ? 'Uploaded screenshot' : preview?.kind === 'html' ? 'Static HTML snapshot' : 'No screenshot';
  return __view(V55, [e(kind), e(kind), preview ? __view(V52, []) : __view(V53, [ic(app.framework === 'Node.js' ? 'terminal' : 'globe'), app.framework === 'Node.js' ? 'An API may have no visual homepage.' : 'Your application snapshot appears here.', btn('Try a sample website', 'preview-sample', '', 'ghost')]), preview ? __view(V54, [e(app.id), ic('external')]) : '', btn('Upload screenshot', 'preview-upload', 'upload', 'ghost'), app.preview ? btn('Remove', 'preview-remove', 'close', 'ghost', __template(["data-id=\"", "\""], [e(app.id)])) : '', e(app.id)]);
}
function safePreviewHTML(source) {
  const doc = new DOMParser().parseFromString(source, 'text/html');
  doc.querySelectorAll('script,iframe,object,embed,base,link,meta,form').forEach(node => node.remove());
  doc.querySelectorAll('*').forEach(node => {
    for (const attribute of [...node.attributes]) {
      const key = attribute.name.toLowerCase(),
        value = attribute.value;
      if (key.startsWith('on') || ['href', 'action', 'formaction', 'srcdoc', 'srcset', 'ping', 'target', 'download'].includes(key) || key === 'src' && !/^data:image\/(png|jpeg|webp|gif|avif);base64,/i.test(value)) node.removeAttribute(attribute.name);
    }
  });
  return `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src 'none'; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html{overflow:hidden}body{margin:0}*{animation:none!important;transition:none!important}</style>${doc.head.innerHTML}</head><body>${doc.body.innerHTML}</body></html>`;
}
async function previewMarkup(preview, screen) {
  releasePreviewScreen(screen);
  const resources = {
    urls: [],
    observer: null
  };
  previewResources.set(screen, resources);
  const blob = await consoleBindings.PortsideContent.get(preview?.blobId);
  if (!blob) throw new Error('Preview contents are unavailable. Upload a screenshot or redeploy the source.');
  if (preview.kind === 'image') {
    const url = URL.createObjectURL(blob);
    resources.urls.push(url);
    host.paint(screen, __view(V56, [url]));
  } else {
    const frame = document.createElement('iframe');
    frame.title = 'Static application preview; scripts disabled';
    frame.setAttribute('sandbox', '');
    frame.setAttribute('tabindex', '-1');
    frame.setAttribute('aria-hidden', 'true');
    frame.srcdoc = safePreviewHTML(await blob.text());
    frame.className = 'app-preview-frame';
    host.paint(screen, '');
    screen.append(frame);
    const resize = () => {
      frame.style.transform = __template(["scale(", ")"], [screen.clientWidth / 1280]);
    };
    resize();
    if (globalThis.ResizeObserver) {
      resources.observer = new ResizeObserver(resize);
      resources.observer.observe(screen);
    }
  }
}
async function loadApplicationPreview(app) {
  const preview = previewFor(app),
    screen = document.querySelector('#application-preview-screen');
  if (!screen || !preview) return;
  const request = previewRequest;
  try {
    const blob = await consoleBindings.PortsideContent.get(preview.blobId);
    if (request !== previewRequest) return;
    if (!blob) throw new Error('The saved preview is unavailable. Upload a screenshot or redeploy the source.');
    await previewMarkup(preview, screen);
  } catch (error) {
    if (request === previewRequest) host.paint(screen, __view(V57, [ic('image'), e(error.message)]));
  }
}
async function viewApplicationPreview(id) {
  const app = platformModel.appFor(state, id),
    preview = previewFor(app);
  if (!preview) return;
  setModal(app.name, preview.kind === 'image' ? 'Your uploaded screenshot' : 'Static HTML snapshot · Scripts and external resources disabled', __view(V58, []), btn('Close', 'close-modal', '', 'ghost'), true);
  try {
    await previewMarkup(preview, document.querySelector('#application-preview-modal'));
  } catch (error) {
    toast(error.message, 'error');
  }
}
async function uploadApplicationScreenshot(file, id) {
  if (!file) return;
  const app = platformModel.appFor(state, id);
  if (!app) return;
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
    toast('Choose a PNG, JPEG or WebP screenshot up to 5 MB.', 'error');
    return;
  }
  try {
    if (globalThis.createImageBitmap) {
      const bitmap = await createImageBitmap(file);
      bitmap.close();
    }
    const [blobId] = await consoleBindings.PortsideContent.writeBatch([{
      blob: file
    }]);
    if (!platformModel.appFor(state, id)) return;
    app.preview = {
      kind: 'image',
      blobId,
      capturedAt: new Date().toISOString()
    };
    save();
    render();
    toast('Application screenshot saved.');
  } catch {
    toast('This screenshot could not be read or saved.', 'error');
  }
}
async function prepareDeploymentPreview(app, settings) {
  try {
    let blob = null,
      path = '';
    if (app.source === 'folder') {
      const entry = ['index.html', 'public/index.html'].map(name => fileSystem.get(state.fileManager, __concat(__concat(app.serverPath, '/'), name))).find(Boolean);
      if (entry) {
        blob = await explorer.blobFor(entry);
        path = entry.path;
      }
    } else if (app.source === 'zip' && app.archive?.blobId) {
      const archiveBlob = await consoleBindings.PortsideContent.get(app.archive.blobId);
      if (archiveBlob) {
        const zip = await consoleBindings.PortsideZip.open(new File([archiveBlob], app.archive.fileName)),
          prefix = app.rootFolder === '.' ? '' : __concat(app.rootFolder, '/');
        path = [__concat(prefix, 'index.html'), __concat(prefix, 'public/index.html')].find(name => zip.allFiles.some(file => file.name === name && file.size <= 1024 * 1024));
        if (path) blob = new Blob([await zip.readFile(path, 1024 * 1024)], {
          type: 'text/html'
        });
      }
    }
    if (!blob || blob.size > 1024 * 1024) return null;
    const [blobId] = await consoleBindings.PortsideContent.writeBatch([{
      blob
    }]);
    return {
      kind: 'html',
      blobId,
      path,
      capturedAt: new Date().toISOString()
    };
  } catch {
    return null;
  }
}
async function sampleWebsiteFile() {
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Fern studio</title><style>*{box-sizing:border-box}body{font-family:Arial,sans-serif;background:#f6f7f2;color:#193c32}nav{display:flex;justify-content:space-between;padding:34px 70px;border-bottom:1px solid #dce3d9;font-size:17px}nav strong{font-size:25px}.hero{display:grid;grid-template-columns:1.2fr 1fr;gap:80px;padding:90px 70px 70px}.eyebrow{font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#67866d}h1{font-size:76px;font-weight:500;line-height:1.04;letter-spacing:-4px;margin:22px 0}p{font-size:19px;line-height:1.6;color:#60756a;max-width:430px}.cta{display:inline-block;background:#244d3d;color:white;border-radius:50px;padding:18px 28px;margin-top:20px;font-size:15px}.art{background:#dfe8d8;border-radius:48% 48% 6px 6px;position:relative;min-height:390px;overflow:hidden}.leaf{position:absolute;width:140px;height:260px;border-radius:100% 0 100% 0;background:#71916d;bottom:40px;left:125px;transform:rotate(-30deg)}.leaf.two{left:220px;bottom:85px;background:#355d44;transform:rotate(30deg)}.leaf.three{left:60px;bottom:-40px;background:#a0b28b;transform:rotate(-65deg)}.caption{padding:25px 70px;border-top:1px solid #dce3d9;display:flex;justify-content:space-between;color:#60756a;font-size:14px}</style></head><body><nav><strong>fern.</strong><span>Thoughtful design. Lasting impact.</span></nav><main class="hero"><div><span class="eyebrow">Independent design studio</span><h1>Make room<br>for good ideas.</h1><p>We help ambitious people bring thoughtful brands and digital experiences to life.</p><span class="cta">Explore our work ↗</span></div><div class="art"><div class="leaf"></div><div class="leaf two"></div><div class="leaf three"></div></div></main><div class="caption"><span>Small studio. A world of possibility.</span><span>Branding &nbsp; / &nbsp; Digital &nbsp; / &nbsp; Strategy</span></div></body></html>`;
  const server = "const http = require('node:http'); const fs = require('node:fs'); http.createServer((req, res) => { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(fs.readFileSync(__dirname + '/index.html')); }).listen(process.env.PORT || 3000);\n";
  const zip = await consoleBindings.PortsideContent.zip([{
    name: 'sample-website/package.json',
    blob: new Blob([JSON.stringify({
      name: 'sample-website',
      scripts: {
        start: 'node server.js'
      },
      main: 'server.js'
    }, null, 2)])
  }, {
    name: 'sample-website/index.html',
    blob: new Blob([html])
  }, {
    name: 'sample-website/server.js',
    blob: new Blob([server])
  }]);
  return new File([zip], 'sample-website.zip', {
    type: 'application/zip'
  });
}
function appDetail(app) {
  const current = state.deployments.find(deployment => deployment.app === app.name);
  const stopped = app.status === 'Stopped';
  const busy = busyApps.has(app.id) || app.status === 'Building';
  const tabs = [['overview', 'Overview'], ['deployments', 'Deployments'], ['logs', 'Logs'], ['environment', 'Environment'], ['domains', 'Domains'], ['settings', 'Settings']];
  const runtimeButtons = stopped ? btn('Start', 'app-start', 'play', 'primary', __template(["data-id=\"", "\""], [e(app.id)])) : __template(["", "", ""], [btn('Stop', 'app-stop', 'stop', '', __template(["data-id=\"", "\" ", ""], [e(app.id), busy ? 'disabled' : ''])), btn('Restart', 'app-restart', 'refresh', '', __template(["data-id=\"", "\" ", ""], [e(app.id), busy ? 'disabled' : '']))]);
  let body = '';
  if (ui.detailTab === 'overview') body = __view(V61, [stopped ? __view(V59, [ic('info')]) : '', badge(current?.status || 'Pending'), e(current?.commit || app.commit), e(current?.hash || 'f82a17d'), applicationPreview(app, current), badge(current?.status || 'Ready'), e(sourceDisplay(app)), e(current?.hash || 'Initial'), e(current?.duration || '—'), btn('View deployments', 'app-open-deployments', 'arrowRight', '', __template(["data-id=\"", "\""], [e(app.id)])), __join([['Source', sourceDisplay(app)], ['Framework', app.framework], ['Runtime', runtimeLabel(app)], ['Application root', app.rootFolder], ['Starts with', app.startMethod === 'file' ? __template(["node ", ""], [app.startupFile]) : app.startCommand], ...(app.source === 'github' ? [['Branch', app.branch], ['Auto deploy', !state.github ? 'GitHub disconnected' : app.autoDeploy === false ? 'Disabled' : 'Enabled']] : app.source === 'folder' ? [['Prepared folder', app.serverPath]] : [['Archive', app.archive?.fileName || 'project.zip']]), ['App URL', app.defaultDomain], ['SSL', 'Automatic']].map(([key, value]) => __view(V60, [key, e(value), e(value)])), ''), ic('docker')]);
  if (ui.detailTab === 'deployments') body = __view(V62, [deploymentTable(state.deployments.filter(deployment => deployment.app === app.name))]);
  if (ui.detailTab === 'logs') body = applicationLogs(app);
  if (ui.detailTab === 'environment') body = __view(V65, [sectionTitle('Environment variables', app.env.length, btn('Add variable', 'add-env', 'plus', '', __template(["data-id=\"", "\""], [e(app.id)]))), __join(app.env.map((variable, index) => __view(V63, [e(variable.key), index, e(app.id), index, e(variable.key), ic('eye'), e(app.id), index, e(variable.key), ic('trash')])), '') || __view(V64, []), ic('lock')]);
  if (ui.detailTab === 'domains') body = __view(V66, [ic('globe'), e(app.defaultDomain), e(app.defaultDomain), e(app.id), e(app.name), ic('copy'), sectionTitle('Connected domains', '', btn('Add domain', 'new-domain', 'plus', '', __template(["data-app=\"", "\""], [e(app.name)]))), domainTable(state.domains.filter(domain => domain.app === app.name))]);
  if (ui.detailTab === 'settings') body = applicationSettings(app);
  return __view(V68, [ic('arrowLeft'), appLogo(app.framework), e(app.name), e(app.name), e(app.domain), e(app.domain), e(sourceDisplay(app)), e(app.id), ic('terminal'), btn('Copy URL', 'copy-app', 'copy', '', __template(["data-id=\"", "\""], [e(app.id)])), app.source === 'zip' ? __concat(btn('Redeploy', 'redeploy', 'refresh', '', __template(["data-id=\"", "\""], [e(app.id)])), btn('Upload update', 'upload-update', 'upload', 'primary', __template(["data-id=\"", "\""], [e(app.id)]))) : btn('Redeploy', 'redeploy', 'refresh', 'primary', __template(["data-id=\"", "\""], [e(app.id)])), badge(app.status), e(runtimeLabel(app)), ic('docker'), runtimeButtons, __join(tabs.map(([value, label]) => __view(V67, [ui.detailTab === value ? 'active' : '', ui.detailTab === value, value, label])), ''), body]);
}
function dbUsers(databaseId) {
  return state.databaseUsers.filter(user => user.grants.some(grant => grant.databaseId === databaseId));
}
function dbPill(role) {
  return __view(V69, [role, e(dbModel.roles[role]?.name || role)]);
}
function databaseTabs() {
  return __view(V71, [__join([['databases', 'Databases'], ['users', 'Users & privileges'], ['remote', 'Remote access']].map(([value, label]) => __view(V70, [ui.dbTab === value ? 'active' : '', ui.dbTab === value, value, label])), '')]);
}
function databases() {
  let body = '';
  const direct = state.databaseServices.filter(service => service.remote.mode === 'direct').length;
  if (ui.dbTab === 'databases') body = __view(V76, [__join([['all', 'All databases'], ['MySQL', 'MySQL'], ['PostgreSQL', 'PostgreSQL']].map(([value, label]) => __view(V72, [ui.dbFilter === value ? 'active' : '', value, label])), ''), ic('search'), e(ui.dbSearch), __join(state.databases.map(db => __view(V75, [e(__concat(__concat(db.database, ' '), db.name).toLowerCase()), e(db.engine), db.engine === 'MySQL' ? 'mysql' : '', ic('database'), e(db.id), e(db.database), e(db.size), badge('Ready'), e(db.engine), ic('users'), dbUsers(db.id).length, db.app ? __view(V73, [ic('layers'), e(db.app)]) : __view(V74, []), e(db.id), ic('arrowRight'), e(db.id), e(db.database), ic('link')])), ''), ic('shield')]);
  if (ui.dbTab === 'users') body = __view(V80, [sectionTitle('Database users', state.databaseUsers.length), __join(state.databaseUsers.map(user => __view(V79, [ic('user'), e(user.name), e(dbModel.serviceFor(state, user.serviceId).engine), __join(user.grants.map(grant => __view(V77, [e(dbModel.databaseFor(state, grant.databaseId)?.database || 'Removed database'), dbPill(grant.role)])), '') || __view(V78, []), btn('Manage access', 'db-user-access', 'key', 'small', __template(["data-id=\"", "\""], [e(user.id)])), e(user.id), e(user.name), ic('lock')])), ''), ic('info'), brand.html()]);
  if (ui.dbTab === 'remote') body = __view(V82, [ic('shield'), __join(state.databaseServices.map(service => __view(V81, [e(service.engine), service.remote.mode === 'direct' ? 'amber' : 'gray', service.remote.mode === 'private' ? 'Private only' : service.remote.mode === 'ssh' ? 'SSH tunnel' : 'Restricted direct', remoteAccessForm(service)])), '')]);
  return __view(V83, [head('Databases', 'Your databases, users and permissions. All in one place.', ui.dbTab === 'users' ? btn('Create user', 'db-new-user', 'user') : ui.dbTab === 'remote' ? '' : btn('Create database', 'new-db', 'database')), state.databases.length, state.databaseUsers.length, direct ? e(__concat(direct, ' services allow selected external IPs')) : 'No public database ports are configured', ic('shield'), direct ? 'Restricted network access' : 'Private network access', databaseTabs(), body]);
}
function filterDatabases() {
  let count = 0;
  document.querySelectorAll('.db-entry').forEach(row => {
    row.hidden = !(ui.dbFilter === 'all' || row.dataset.engine === ui.dbFilter) || !row.dataset.name.includes(ui.dbSearch.toLowerCase());
    if (!row.hidden) count++;
  });
  const empty = document.querySelector('#db-no-results');
  if (empty) empty.hidden = !!count;
}
function databaseUserTable(db) {
  return __view(V86, [__join(dbUsers(db.id).map(user => {
    const permission = user.grants.find(grant => grant.databaseId === db.id);
    return __view(V84, [ic('user'), e(user.name), dbPill(permission.role), e(permission.role === 'manager' && db.engine === 'PostgreSQL' ? 'Database owner role' : __join(permission.privileges.map(value => dbModel.definitions[db.engine].find(item => item[0] === value)?.[1]), ', ')), btn('Edit privileges', 'db-permissions', 'key', 'small', __template(["data-id=\"", "\" data-database=\"", "\""], [e(user.id), e(db.id)])), e(user.id), e(db.id), e(user.name), e(db.database), ic('close')]);
  }), '') || __view(V85, [])]);
}
function databaseDetail(db) {
  const service = dbModel.serviceFor(state, db);
  let body = '';
  if (ui.dbDetailTab === 'overview') body = __view(V88, [badge('Ready'), __join([['Database', db.database], ['Engine', db.engine], ['Internal host', service.host], ['Port', service.port], ['Storage used', db.size], ['Database users', dbUsers(db.id).length], ['Network', service.remote.mode === 'private' ? 'Private only' : service.remote.mode === 'ssh' ? 'SSH tunnel' : 'Restricted direct access']].map(([key, value]) => __view(V87, [key, e(value)])), ''), ic('layers'), db.app ? e(db.app) : 'No application linked yet', btn(db.app ? 'Manage connection' : 'Link application', 'db-link-app', 'link', 'primary', __template(["data-id=\"", "\""], [e(db.id)])), ic('info'), sectionTitle('Users with access', dbUsers(db.id).length, btn('Add user', 'db-assign-user', 'plus', '', __template(["data-id=\"", "\""], [e(db.id)]))), databaseUserTable(db)]);
  if (ui.dbDetailTab === 'users') body = __view(V89, [sectionTitle('Users & privileges', dbUsers(db.id).length, btn('Add user', 'db-assign-user', 'plus', '', __template(["data-id=\"", "\""], [e(db.id)]))), databaseUserTable(db), ic('shield'), db.engine === 'PostgreSQL' ? 'PostgreSQL profiles cover connection, schema, table and sequence permissions. Changing or removing objects requires the owning role.' : 'Privileges apply to this database only. Database managers do not receive MySQL server administrator privileges.']);
  if (ui.dbDetailTab === 'connections') body = __view(V90, [connectionPanel(db)]);
  if (ui.dbDetailTab === 'remote') body = __view(V91, [remoteAccessForm(service)]);
  return __view(V93, [ic('arrowLeft'), db.engine === 'MySQL' ? 'mysql' : '', ic('database'), e(db.database), e(db.engine), e(db.size), btn('Connect', 'db-connect', 'link', '', __template(["data-id=\"", "\""], [e(db.id)])), btn(db.engine === 'MySQL' ? 'phpMyAdmin' : 'pgAdmin', 'db-admin', 'external', 'primary', __template(["data-id=\"", "\""], [e(db.id)])), __join([['overview', 'Overview'], ['users', 'Users & privileges'], ['connections', 'Connections'], ['remote', 'Remote access']].map(([value, label]) => __view(V92, [ui.dbDetailTab === value ? 'active' : '', ui.dbDetailTab === value, value, label])), ''), body]);
}
function remoteAccessForm(service) {
  const mode = service.remote.mode;
  return __view(V95, [e(service.id), e(service.id), e(service.engine), __join([['private', 'lock', 'Private network only', 'Applications on this VPS connect over the private network.'], ['ssh', 'terminal', 'Via SSH tunnel', 'Reach the database through SSH without a public database port.'], ['direct', 'globe', 'Direct access · Selected IPs', 'Allow external clients from specified IP addresses. TLS is required.']].map(([value, icon, title, description]) => __view(V94, [mode === value ? 'selected' : '', value, mode === value ? 'checked' : '', e(service.id), ic(icon), title, description])), ''), e(service.id), mode === 'direct' ? '' : 'hidden', e(service.id), e(service.id), e(__join(service.remote.allowedSources, '\n')), ic('shield'), ic('info')]);
}
function connectionPanel(db, userId = '', method = 'internal') {
  const users = dbUsers(db.id),
    service = dbModel.serviceFor(state, db);
  if (!users.length) return __view(V96, [ic('user'), btn('Add user', 'db-assign-user', 'plus', '', __template(["data-id=\"", "\""], [e(db.id)]))]);
  const user = users.find(item => item.id === userId) || users[0];
  const details = dbModel.connection(state, db.id, user.id, method);
  return __view(V101, [e(db.id), __join(users.map(account => __view(V97, [e(account.id), account.id === user.id ? 'selected' : '', e(account.name), e(dbModel.roles[account.grants.find(grant => grant.databaseId === db.id).role].name)])), ''), e(db.id), method === 'internal' ? 'selected' : '', method === 'ssh' ? 'selected' : '', service.remote.mode === 'private' ? 'disabled' : '', method === 'direct' ? 'selected' : '', service.remote.mode !== 'direct' ? 'disabled' : '', e(details.url), e(details.url), ic('copy'), __join([['Host', details.host], ['Port', details.port], ['Database', details.database], ['Username', details.username], ['Access level', dbModel.roles[user.grants.find(grant => grant.databaseId === db.id).role].name], ['Transport', method === 'direct' ? 'TLS required' : method === 'ssh' ? 'Encrypted SSH tunnel' : 'Private network']].map(([key, value]) => __view(V98, [key, e(value)])), ''), method === 'ssh' ? __view(V99, [e(details.ssh), e(details.ssh), ic('copy')]) : '', method === 'direct' ? __view(V100, [ic('shield')]) : '', btn('Link to application', 'db-link-app', 'layers', '', __template(["data-id=\"", "\""], [e(db.id)]))]);
}
function mediaArt(media) {
  if (media.data && !media.mime?.startsWith('image/')) return __view(V102, [ic('file'), e(media.type)]);
  if (media.data) return __view(V103, [e(media.data), e(media.name)]);
  if (media.art === 'brand') return __view(V104, []);
  if (media.art === 'product') return __view(V105, []);
  if (media.art === 'social') return __view(V106, []);
  return __view(V107, []);
}
function storedFiles() {
  ui.filesSection = 'storage';
  return explorer.render();
}
function filterMedia() {
  let count = 0;
  document.querySelectorAll('.media-card').forEach(card => {
    card.hidden = !card.dataset.name.includes(ui.mediaSearch.toLowerCase());
    if (!card.hidden) count++;
  });
  const empty = document.querySelector('#media-no-results');
  if (empty) empty.hidden = !!count;
}
function domainBadge(status) {
  return __view(V108, [status.tone === 'green' ? '' : status.tone || 'gray', e(status.label)]);
}
function zoneRoutes(zone, includeAutomatic = false) {
  return state.domains.filter(route => route.zoneId === zone.id && (includeAutomatic || !route.automatic));
}
function destinationIcon(route) {
  return route.destination?.kind === 'application' ? 'layers' : route.destination?.kind === 'storage' ? 'folder' : route.destination?.kind === 'redirect' ? 'arrowUpRight' : 'globe';
}
function domainTable(list = state.domains, columnLabel = 'DOMAIN') {
  return __view(V111, [e(columnLabel), __join(list.map(address => {
    const status = domainModel.routeStatus(state, address),
      zone = domainModel.zoneFor(state, address.zoneId),
      primary = address.destination?.kind === 'application' && state.apps.find(app => app.id === address.destination.appId)?.domain === address.name;
    const kind = address.automatic ? 'Automatic app URL' : primary ? 'Primary app URL' : zone && address.name !== zone.name ? 'Subdomain' : 'Custom domain',
      target = domainModel.destinationLabel(state, address),
      active = domainModel.sslActive(address),
      ssl = active ? 'Active' : address.certificate.state === 'active' ? 'Expired' : 'Pending';
    return __view(V109, [ic('globe'), e(address.name), e(address.name), kind, e(target), ic(destinationIcon(address)), e(target), domainBadge(status), active ? 'domain-secure' : 'muted', ic('lock'), ssl, e(address.id), address.destination?.kind === 'none' ? 'Configure' : 'Manage', ic('arrowRight'), e(address.id), e(address.name), ic('copy')]);
  }), '') || __view(V110, [])]);
}
function domains() {
  const routes = state.domains.filter(route => !route.automatic),
    attention = state.domainZones.filter(zone => domainModel.zoneStatus(state, zone).label !== 'Connected').length;
  const body = __view(V116, [__join([['all', 'All domains'], ['attention', 'Needs attention'], ['connected', 'Connected']].map(([value, label]) => __view(V112, [ui.domainFilter === value ? 'active' : '', value, label])), ''), ic('search'), e(ui.domainSearch), __join(state.domainZones.map(zone => {
    const status = domainModel.zoneStatus(state, zone),
      subdomains = zoneRoutes(zone).filter(route => route.name !== zone.name);
    return __view(V113, [e(zone.name), status.label === 'Connected' ? 'connected' : 'attention', e(status.tone || 'gray'), e(__concat(__concat(zone.name, ': '), status.label)), ic('globe'), e(status.label), e(zone.id), e(zone.name), e(zone.name), subdomains.length, subdomains.length === 1 ? 'subdomain' : 'subdomains', zone.dnsMode === 'managed' ? brand.label('DNS managed on Portside') : 'Using existing DNS', subdomains.length, subdomains.length === 1 ? 'subdomain' : 'subdomains', zone.dnsMode === 'managed' ? brand.label('DNS managed on Portside') : 'Using existing DNS', zone.dnsMode === 'managed' ? brand.label('Portside DNS') : 'External DNS', e(zone.id), e(zone.name), e(zone.name), ic('arrowRight')]);
  }), '') || __view(V114, [ic('globe'), btn('Add your first domain', 'new-domain', 'plus')]), state.domains.some(route => !route.zoneId && !route.automatic) ? __view(V115, [sectionTitle('Domains awaiting setup'), ic('info'), domainTable(state.domains.filter(route => !route.zoneId && !route.automatic))]) : '']);
  return __view(V117, [head('Domains', 'Connect your domains to websites, APIs and files.', btn('Add domain', 'new-domain', 'plus')), ic('globe'), state.domainZones.length, ic('layers'), routes.filter(route => {
    const zone = domainModel.zoneFor(state, route.zoneId);
    return zone && route.name !== zone.name;
  }).length, ic('shield'), attention ? __concat(attention, ' need attention') : 'Looking good', body]);
}
function filterDomains() {
  let count = 0;
  document.querySelectorAll('.domain-zone-card').forEach(card => {
    card.hidden = !card.dataset.zoneName.includes(ui.domainSearch.toLowerCase()) || ui.domainFilter !== 'all' && card.dataset.zoneStatus !== ui.domainFilter;
    if (!card.hidden) count++;
  });
  const empty = document.querySelector('#domain-no-results');
  if (empty) empty.hidden = !!count || !state.domainZones.length;
}
function suggestedDNSRecords(zone) {
  return zoneRoutes(zone).map(address => ({
    id: __concat('suggested-', address.id),
    zoneId: zone.id,
    type: 'A',
    name: domainModel.relative(zone, address.name),
    value: domainModel.platform.ipv4,
    ttl: 3600,
    origin: 'suggested'
  }));
}
function domainSetupInstructions(zone) {
  const managed = zone.dnsMode === 'managed';
  return __view(V123, [managed ? brand.label('Use your Portside nameservers') : 'Add records at your existing DNS host', managed ? __view(V119, [brand.html(), e(zone.name), brand.html(), btn('Copy both', 'copy-value', 'copy', 'ghost', __template(["data-value=\"", "\""], [e(__join(domainModel.platform.nameservers, '\n'))])), __join(domainModel.platform.nameservers.map((ns, index) => __view(V118, [__concat(index, 1), e(ns)])), '')]) : __view(V122, [e(zone.name), __join(suggestedDNSRecords(zone).map(record => __view(V120, [e(record.name), e(record.value), e(record.value), e(record.name), ic('copy')])), '') || __view(V121, [])])]);
}
function previewDNSHosting(target) {
  const form = target.closest('form'),
    zone = domainModel.zoneFor(state, form?.dataset.zone);
  if (!zone) return;
  const guide = form.querySelector('#dns-hosting-guide'),
    note = form.querySelector('#dns-hosting-unsaved');
  if (guide) host.paint(guide, domainSetupInstructions({
    ...zone,
    dnsMode: target.value
  }));
  if (note) note.hidden = target.value === zone.dnsMode;
}
function domainSettings(zone, root) {
  const www = zoneRoutes(zone).find(address => address.name === __concat('www.', zone.name)),
    target = root?.destination || {
      kind: 'none'
    };
  const primary = root?.destination.kind === 'application' && state.apps.find(app => app.id === root.destination.appId)?.domain === root.name;
  return __view(V124, [e(zone.id), e(zone.name), destinationFields(target, 'domain-route'), target.kind === 'application' ? '' : 'hidden', primary ? 'checked' : '', www ? __template(["", " opens ", "."], [e(www.name), e(domainModel.destinationLabel(state, www))]) : __template(["Optionally add www.", " using the main domain\u2019s current destination."], [e(zone.name)]), www ? btn('Manage www', 'domain-destination', 'settings', '', __template(["data-id=\"", "\""], [e(www.id)])) : btn('Add www address', 'domain-add-www', 'plus', '', __template(["data-zone=\"", "\""], [e(zone.id)])), e(zone.id), brand.html(), zone.dnsMode === 'managed' ? 'selected' : '', brand.html(), zone.dnsMode === 'external' ? 'selected' : '', domainSetupInstructions(zone), brand.html(), btn('Remove domain', 'domain-remove-zone', 'trash', 'danger', __template(["data-zone=\"", "\""], [e(zone.id)]))]);
}
const SSL_DEMO_CERT = '-----BEGIN CERTIFICATE-----\nPORTSIDE_DEMO_CERTIFICATE_NOT_VALID_FOR_USE\n-----END CERTIFICATE-----';
const SSL_DEMO_KEY = '-----BEGIN PRIVATE KEY-----\nPORTSIDE_DEMO_PRIVATE_KEY_NOT_VALID_FOR_USE\n-----END PRIVATE KEY-----';
const SSL_DEMO_CHAIN = '-----BEGIN CERTIFICATE-----\nPORTSIDE_DEMO_CA_CHAIN_NOT_VALID_FOR_USE\n-----END CERTIFICATE-----';
function sslDate(value) {
  return value ? new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Africa/Nairobi'
  }).format(new Date(value)) : 'Not issued yet';
}
function sslNameList(zone, selectedIds, prefix) {
  const details = prefix === 'ssl-auto';
  return __view(V129, [details ? 'ssl-with-details' : 'ssl-selection-only', details ? __view(V125, []) : '', __join(zoneRoutes(zone).map(address => {
    const status = domainModel.routeStatus(state, address),
      active = domainModel.sslActive(address),
      expired = address.certificate.state === 'active' && !active;
    const note = !status.dnsReady ? 'Needs DNS' : address.destination.kind === 'none' ? 'Connect a destination first' : address.certificate.source === 'custom' ? 'Custom certificate' : active ? 'Automatic SSL' : 'Ready for SSL';
    return __view(V127, [e(__concat(__concat(prefix, '-'), address.id)), e(address.id), e(address.certificate.source || 'automatic'), selectedIds.includes(address.id) ? 'checked' : '', e(address.name), e(address.name), address.name === zone.name ? 'Main domain' : 'Subdomain', e(note), address.name === zone.name ? 'Main domain' : 'Subdomain', e(note), domainBadge({
      label: active ? 'Installed' : expired ? 'Expired' : 'Not issued',
      tone: active ? 'green' : expired ? 'red' : 'gray'
    }), details ? __view(V126, [e(zone.id), e(address.id), e(address.name), ic('arrowRight')]) : '']);
  }), '') || __view(V128, [details ? 4 : 3])]);
}
function sslCertificates(zone) {
  const addresses = zoneRoutes(zone),
    active = addresses.filter(domainModel.sslActive),
    config = domainModel.sslConfig(state, zone.id),
    custom = active.filter(address => address.certificate.source === 'custom');
  const expiry = active.map(address => address.certificate.expiresAt).filter(Boolean).sort()[0];
  const automatic = active.filter(address => address.certificate.source !== 'custom'),
    renewing = automatic.filter(address => address.certificate.autoRenew !== false).length;
  const renewLabel = !active.length ? 'After first request' : !automatic.length ? 'Manual certificate' : renewing === automatic.length ? 'Enabled' : renewing ? 'Mixed' : 'Off';
  const last = zone.sslEvents?.[0],
    replaceCustom = addresses.some(address => config.selectedIds.includes(address.id) && address.certificate.source === 'custom');
  return __view(V133, [active.length === addresses.length && active.length ? 'ready' : '', ic('shield'), active.length ? __view(V130, [active.length, addresses.length]) : 'Protect your domain and subdomains with free SSL.', btn('Activity', 'ssl-activity', 'clock', 'ghost', __template(["data-zone=\"", "\""], [e(zone.id)])), custom.length ? custom.length === active.length ? 'Custom certificate' : 'Automatic + custom' : "Let’s Encrypt", expiry ? sslDate(expiry) : 'After first request', renewLabel, last?.status === 'blocked' ? __view(V132, [ic('info'), __join(last.details.slice(0, 3).map(problem => __view(V131, [e(problem.name), e(problem.reason)])), ''), last.details.length > 3 ? btn('View all issues', 'ssl-activity', 'arrowRight', 'ghost', __template(["data-zone=\"", "\""], [e(zone.id)])) : '']) : '', e(zone.id), ic('lock'), config.selectedIds.length, btn('Select all', 'ssl-select-all', '', 'ghost', 'data-form="ssl-request-form"'), btn('Clear', 'ssl-clear-selection', '', 'ghost', 'data-form="ssl-request-form"'), sslNameList(zone, config.selectedIds, 'ssl-auto'), config.autoRenew ? 'checked' : '', config.forceHTTPS ? 'checked' : '', replaceCustom ? '' : 'hidden', ic('info'), ic('shield'), ic('settings'), btn('Install custom certificate', 'ssl-custom', 'upload', '', __template(["data-zone=\"", "\""], [e(zone.id)]))]);
}
function updateSSLSelection(form) {
  if (!form) return;
  const selected = Array.from(form.querySelectorAll('input[name="names"]:checked'));
  const count = form.querySelector('[data-ssl-count]');
  if (count) count.textContent = __concat(selected.length, ' selected');
  const warning = form.querySelector('[data-ssl-custom-warning]');
  if (warning) warning.hidden = !selected.some(input => input.dataset.sslSource === 'custom');
}
function sslDetails(zoneId, addressId = '') {
  const zone = domainModel.zoneFor(state, zoneId);
  if (!zone) return;
  const address = addressId ? domainModel.routeFor(state, addressId) : zoneRoutes(zone).find(item => item.name === zone.name) || zoneRoutes(zone)[0];
  if (!address || address.zoneId !== zoneId || address.automatic) return;
  const cert = address.certificate,
    active = domainModel.sslActive(address),
    issued = cert.state === 'active';
  setModal('Certificate details', address.name, __view(V134, [domainBadge({
    label: active ? 'Installed' : issued ? 'Expired' : 'Not issued',
    tone: active ? 'green' : issued ? 'red' : 'gray'
  }), cert.source === 'custom' ? 'Custom certificate' : 'Automatic SSL', e(address.name), __join((cert.names || [address.name]).map(e), ', '), issued ? e(cert.issuer || 'Let’s Encrypt (demo)') : 'Not issued yet', cert.issuedAt ? sslDate(cert.issuedAt) : issued ? 'Example certificate' : 'Not issued yet', sslDate(cert.expiresAt), cert.source === 'custom' ? 'Replace manually' : cert.autoRenew === false ? 'Manual renewal' : 'Automatic', address.forceHTTPS ? 'Enabled' : 'Off']), btn('Close', 'close-modal', '', 'ghost'));
}
function sslActivity(zoneId) {
  const zone = domainModel.zoneFor(state, zoneId);
  if (!zone) return;
  setModal('Certificate activity', zone.name, __view(V139, [__join((zone.sslEvents || []).map(event => __view(V137, [domainBadge({
    label: event.status === 'success' ? 'Completed' : 'Needs attention',
    tone: event.status === 'success' ? 'green' : 'amber'
  }), new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Nairobi'
  }).format(new Date(event.at)), e(event.operation), __join(event.names.map(e), ', '), __join(event.details.map(detail => __view(V136, [detail.name ? __view(V135, [e(detail.name)]) : '', e(detail.reason || detail.message)])), '')])), '') || __view(V138, [])]), btn('Close', 'close-modal', '', 'ghost'), true);
}
function sslCustom(zoneId) {
  const zone = domainModel.zoneFor(state, zoneId);
  if (!zone) return;
  const config = domainModel.sslConfig(state, zoneId);
  setModal('Install a custom certificate', zone.name, __view(V140, [e(zone.id), btn('Fill sample certificate', 'ssl-fill-sample', 'file', ''), config.selectedIds.length, btn('Select all', 'ssl-select-all', '', 'ghost', 'data-form="ssl-custom-form"'), btn('Clear', 'ssl-clear-selection', '', 'ghost', 'data-form="ssl-custom-form"'), sslNameList(zone, config.selectedIds, 'ssl-custom')]), __view(V141, [btn('Cancel', 'close-modal', '', 'ghost')]), true);
}
function clearCertificateInputs() {
  modal.querySelectorAll('[data-certificate-pem]').forEach(input => input.value = '');
  modal.querySelectorAll('[data-ephemeral-token]').forEach(node => host.paint(node, ''));
}
function domainDetail(zone) {
  const addresses = zoneRoutes(zone),
    status = domainModel.zoneStatus(state, zone),
    root = addresses.find(route => route.name === zone.name);
  let body = '';
  if (ui.zoneTab === 'overview') {
    const dnsReady = (zone.dnsMode === 'managed' ? zone.delegationConfirmed : zone.externalMatches) && addresses.every(route => domainModel.routeStatus(state, route).dnsReady);
    const destinationReady = addresses.length > 0 && addresses.every(route => route.destination.kind !== 'none');
    const sslReady = addresses.filter(route => route.destination.kind !== 'none').every(route => route.ssl) && destinationReady;
    body = __view(V144, [btn(root && root.destination.kind !== 'none' ? 'Manage' : 'Connect application', 'domain-zone-tab', 'settings', 'ghost', 'data-value="settings"'), ic(root ? destinationIcon(root) : 'globe'), root && root.destination.kind !== 'none' ? e(domainModel.destinationLabel(state, root)) : 'No application connected', e(zone.name), __join([[dnsReady, 'DNS hosting', dnsReady ? 'Configured for this demo' : 'Review nameservers and the address records'], [destinationReady, 'Destination', destinationReady ? 'Destinations are selected' : 'Connect the domain and subdomains when ready'], [sslReady, 'Automatic SSL', sslReady ? 'Example certificates are active' : 'Provisions after DNS and destination are ready']].map(([ready, title, detail]) => __view(V142, [ready ? 'done' : '', ic(ready ? 'check' : 'clock'), title, detail])), ''), !dnsReady ? __view(V143, [ic('globe'), btn('View setup instructions', 'domain-instructions', 'arrowRight', 'ghost', __template(["data-zone=\"", "\""], [e(zone.id)]))]) : '']);
  }
  if (ui.zoneTab === 'subdomains') body = __view(V145, [sectionTitle('Subdomains', addresses.filter(route => route.name !== zone.name).length, btn('Add subdomain', 'domain-add-subdomain', 'plus', '', __template(["data-zone=\"", "\""], [e(zone.id)]))), domainTable(addresses.filter(route => route.name !== zone.name), 'SUBDOMAIN')]);
  if (ui.zoneTab === 'dns') body = dnsWorkspace(zone);
  if (ui.zoneTab === 'ssl') body = sslCertificates(zone);
  if (ui.zoneTab === 'settings') body = domainSettings(zone, root);
  if (ui.zoneTab === 'email') body = workflows.email(zone.id, true, route()[3] || '');
  return __view(V148, [ic('arrowLeft'), ic('globe'), e(zone.name), e(zone.name), zone.dnsMode === 'managed' ? brand.label('DNS managed on Portside') : 'Using existing nameservers', addresses.filter(address => address.name !== zone.name).length, addresses.filter(address => address.name !== zone.name).length === 1 ? 'subdomain' : 'subdomains', ['ssl', 'email'].includes(ui.zoneTab) ? '' : btn('Run demo check', 'domain-check', 'refresh', '', __template(["data-zone=\"", "\""], [e(zone.id)])), ui.zoneTab === 'email' ? __view(V146, [ic('mail')]) : btn('Add subdomain', 'domain-add-subdomain', 'plus', 'primary', __template(["data-zone=\"", "\""], [e(zone.id)])), domainBadge(status), status.label === 'Connected' ? 'DNS, destinations and example SSL are ready.' : 'Follow the connection checklist to finish setting up this domain.', zone.checkedAt ? __concat('Last demo check: ', new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Nairobi'
  }).format(new Date(zone.checkedAt))) : 'Not checked yet', __join([['overview', 'Overview'], ['subdomains', 'Subdomains'], ['dns', 'DNS records'], ['ssl', 'SSL & HTTPS'], ['email', 'Email'], ['settings', 'Settings']].map(([value, label]) => __view(V147, [ui.zoneTab === value ? 'active' : '', ui.zoneTab === value, value, label])), ''), body]);
}
function dnsWorkspace(zone) {
  if (!zone) return __view(V149, [ic('globe'), btn('Add domain', 'new-domain', 'plus')]);
  const managed = zone.dnsMode === 'managed',
    records = managed ? state.dns.filter(record => record.zoneId === zone.id) : suggestedDNSRecords(zone);
  return __view(V155, [ic(managed ? 'server' : 'globe'), managed ? brand.label('DNS managed on Portside') : 'DNS is managed elsewhere', managed ? 'Records below form this domain’s demo DNS zone.' : 'Keep your current nameservers and add or update these records at your DNS host.', records.length, __join(domainModel.types.map(type => __view(V150, [ui.dnsType === type ? 'selected' : '', type])), ''), ic('search'), e(ui.dnsSearch), managed ? btn('Add record', 'dns-add-record', 'plus', 'primary', __template(["data-zone=\"", "\""], [e(zone.id)])) : btn('Setup instructions', 'domain-instructions', 'info', '', __template(["data-zone=\"", "\""], [e(zone.id)])), e(zone.name), __join(records.map(record => {
    const locked = record.type === 'NS' && record.name === '@' && record.origin === 'system';
    return __view(V153, [e(record.type), e(__concat(__concat(__concat(__concat(record.name, ' '), domainModel.recordDisplay(record)), ' '), record.type).toLowerCase()), e(record.type), e(record.name), e(record.name), e(domainModel.recordDisplay(record)), e(domainModel.recordDisplay(record)), record.ttl === 3600 ? '1 hour' : record.ttl === 300 ? '5 minutes' : __concat(record.ttl, 's'), e(domainModel.recordDisplay(record)), e(record.type), e(record.name), ic('copy'), managed && !locked ? __view(V151, [e(record.id), e(record.type), e(record.name), ic('settings'), e(record.id), e(record.type), e(record.name), ic('trash')]) : locked ? __view(V152, [ic('lock')]) : '']);
  }), '') || __view(V154, []), managed ? 'Changes update this local demo only. Public DNS answers can remain cached until their previous TTL expires.' : 'Suggested values only. Apply them at the authoritative DNS host to connect a real domain.', ic('info')]);
}
function filterDNS() {
  let count = 0;
  document.querySelectorAll('.dns-record-row').forEach(row => {
    row.hidden = ui.dnsType !== 'all' && row.dataset.dnsType !== ui.dnsType || !row.dataset.dnsSearch.includes(ui.dnsSearch.toLowerCase());
    if (!row.hidden) count++;
  });
  const empty = document.querySelector('#dns-no-results');
  if (empty) empty.hidden = !!count;
}
function cron() {
  return workflows.cron();
}
function deployments() {
  let list = state.deployments;
  if (ui.deploymentFilter !== 'all') list = list.filter(d => d.status === ui.deploymentFilter);
  return __view(V157, [head('Deployments', 'Every push, every build, every release.'), __join([['all', 'All deployments'], ['Ready', 'Ready'], ['Building', 'Building'], ['Failed', 'Failed']].map(([v, l]) => __view(V156, [ui.deploymentFilter === v ? 'active' : '', v, ui.deploymentFilter === v, l])), ''), list.length, deploymentTable(list), ic('github')]);
}
function historyChart(title, value, unit, color, variant) {
  const points = ui.monitorRange === '1h' ? '0,135 20,140 40,130 60,140 80,115 100,125 120,90 140,110 160,120 180,80 200,105 220,100 240,118 260,100 280,80 300,105 320,95 340,110 360,80 380,100 400,90' : ui.monitorRange === '7d' ? '0,150 20,130 40,145 60,100 80,120 100,80 120,110 140,90 160,120 180,70 200,90 220,75 240,90 260,55 280,80 300,60 320,75 340,55 360,75 380,45 400,65' : variant ? '0,110 20,113 40,105 60,112 80,98 100,95 120,103 140,82 160,92 180,80 200,90 220,77 240,82 260,65 280,72 300,60 320,70 340,65 360,75 380,60 400,70' : '0,150 20,145 40,150 60,120 80,136 100,110 120,130 140,115 160,140 180,110 200,125 220,90 240,110 260,100 280,125 300,95 320,115 340,95 360,105 380,80 400,100';
  const labels = ui.monitorRange === '1h' ? ['60m ago', '45m', '30m', '15m', 'Now'] : ui.monitorRange === '7d' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['00:00', '06:00', '12:00', '18:00', '23:59'];
  return __view(V159, [title, value, unit, title.toLowerCase(), ui.monitorRange, points, color, points, color, __join(labels.map(l => __view(V158, [l])), '')]);
}
function monitoring() {
  return __view(V164, [head('Monitoring', 'A clear view of your server’s health.', '', __view(V161, [__join(['1h', '24h', '7d'].map(v => __view(V160, [ui.monitorRange === v ? 'active' : '', v, ui.monitorRange === v, v])), '')])), metricCards(), historyChart('CPU usage', '12', '%', '#8eac6c', 0), historyChart('Memory usage', '482', ' MB', '#b5b288', 1), sectionTitle('Containers', __concat(state.apps.length, state.databaseServices.filter(service => state.databases.some(db => db.serviceId === service.id)).length)), __join(state.apps.map((a, i) => __view(V162, [ic('docker'), e(a.name), e(a.framework), badge(a.status === 'Stopped' ? 'Stopped' : 'Running'), a.status === 'Stopped' ? 0 : [4, 3, 2][i % 3], a.status === 'Stopped' ? 0 : [96, 112, 64][i % 3]])), ''), __join(state.databaseServices.filter(service => state.databases.some(db => db.serviceId === service.id)).map((d, i) => __view(V163, [ic('database'), e(d.engine), e(d.engine), badge('Running'), i % 2 ? 48 : 72])), '')]);
}
const workspaceSections = {
  general: 'General',
  server: 'Server',
  security: 'Security',
  integrations: 'Integrations',
  api: 'API access',
  setup: 'Setup',
  assistant: 'Assistant'
};
const apiScopeLabels = {
  'apps:read': 'Read applications',
  'logs:read': 'Read logs',
  'deployments:write': 'Create deployments'
};
function settings() {
  const path = route(),
    section = path[0] === 'settings' && workspaceSections[path[1]] ? path[1] : ui.workspaceTab || 'general';
  ui.workspaceTab = section;
  let body = '';
  if (section === 'general') body = __view(V165, [e(state.workspace.name), e(brand.name), state.preferences.sidebarCollapsed ? 'on' : '', state.preferences.sidebarCollapsed, btn('Reset demo', 'reset-demo', 'refresh', 'danger'), e(state.workspace.name.charAt(0).toUpperCase()), e(state.workspace.name), e(state.workspace.name), e(state.serverName)]);
  if (section === 'server') body = __view(V167, [e(state.serverName), __join([['Provider', 'Leaseweb'], ['CPU', '1 vCPU'], ['Memory', '1 GB'], ['Storage', '10 GB'], ['Deployment engine', 'Docker']].map(([label, value]) => __view(V166, [label, value])), ''), workflows.installation.serverSettings(), ic('arrowRight')]);
  if (section === 'security') body = workflows.installation.security();
  if (section === 'integrations') body = __view(V169, [ic('github'), domainBadge({
    label: state.github ? 'Connected' : 'Disconnected',
    tone: state.github ? 'green' : 'gray'
  }), btn(state.github ? 'Disconnect GitHub' : 'Connect demo GitHub', 'github-toggle', 'github', state.github ? '' : 'primary'), state.github ? 'Demo repository access is enabled.' : 'Git-based deployments wait until this connection is restored.', state.workspace.webhook.enabled ? 'checked' : '', e(state.workspace.webhook.url), e(brand.slug), __join(platformModel.webhookEvents.map(event => __view(V168, [event, state.workspace.webhook.events.includes(event) ? 'checked' : '', e(event.replaceAll('.', ' → '))])), ''), btn('Preview payload', 'webhook-preview', 'eye', 'ghost')]);
  if (section === 'api') body = __view(V172, [btn('Create token', 'api-token-new', 'key'), ic('info'), __join(state.workspace.apiTokens.map(token => {
    const expired = new Date(token.expiresAt).getTime() <= Date.now();
    return __view(V170, [e(token.name), e(token.name), e(token.suffix), e(__join(token.scopes, ', ')), __join(token.scopes.map(scope => e(apiScopeLabels[scope])), ', '), sslDate(token.expiresAt), domainBadge({
      label: token.revoked ? 'Revoked' : expired ? 'Expired' : 'Active',
      tone: token.revoked ? 'gray' : expired ? 'amber' : 'green'
    }), !token.revoked ? btn('Revoke', 'api-token-revoke', 'key', 'ghost', __template(["data-id=\"", "\""], [e(token.id)])) : '']);
  }), '') || __view(V171, []), btn('View examples', 'api-reference', 'terminal', 'ghost')]);
  if (section === 'setup') return workflows.setup();
  if (section === 'assistant') return workflows.assistant();
  return __view(V174, [head('Workspace settings', __concat(__concat('Manage ', state.workspace.name), ' and its platform connections.')), __join(Object.entries(workspaceSections).map(([value, label]) => __view(V173, [value, section === value ? 'active' : '', section === value, label])), ''), body]);
}
function apiTokenDialog() {
  setModal('Create API token', 'Choose a name, permissions and expiry.', __view(V176, [__join(platformModel.apiScopes.map(scope => __view(V175, [scope, scope === 'apps:read' ? 'checked' : '', apiScopeLabels[scope]])), '')]), __view(V177, [btn('Cancel', 'close-modal', '', 'ghost')]));
}
function showAPIToken(secret) {
  setModal('Demo API token created', 'Copy this sample now. It will not be displayed again.', __view(V178, [e(secret), e(secret), ic('copy')]), btn('Done', 'close-modal', 'check', 'primary'));
}
function webhookPreview() {
  setModal('Webhook payload preview', 'Example event only. No request is sent.', __view(V179, [e(JSON.stringify({
    event: 'deployment.succeeded',
    workspace: state.workspace.name,
    application: state.apps[0]?.name || 'example-app',
    deployment: state.deployments[0]?.hash || 'demo',
    demo: true
  }, null, 2))]), btn('Close', 'close-modal', '', 'ghost'));
}
function apiReference() {
  setModal('API reference preview', 'Illustrative endpoints for the future server API.', __view(V181, [__join([['GET', '/api/v1/applications', 'apps:read'], ['GET', '/api/v1/applications/:id/logs', 'logs:read'], ['POST', '/api/v1/applications/:id/deployments', 'deployments:write']].map(([method, path, scope]) => __view(V180, [method, path, scope])), '')]), btn('Close', 'close-modal', '', 'ghost'), true);
}
function applyShellPreferences() {
  brand.use(state.workspace?.productName);
  const wordmark = document.querySelector('#product-wordmark'),
    footer = document.querySelector('#product-footer-name');
  if (wordmark) wordmark.textContent = brand.name.toLowerCase();
  if (footer) footer.textContent = brand.name;
  document.querySelector('.brand')?.setAttribute('aria-label', __concat(brand.name, ' overview'));
  const owner = state.onboarding?.ownerName || 'Server admin',
    profile = document.querySelector('#profile-display-name');
  if (profile) profile.textContent = owner;
  const avatarButton = document.querySelector('.profile-avatar');
  if (avatarButton) {
    avatarButton.textContent = __join(owner.split(/\s+/).slice(0, 2).map(part => part[0]), '').toUpperCase();
    avatarButton.title = owner;
    avatarButton.setAttribute('aria-label', __concat(owner, ' profile'));
  }
  const collapsed = !!state.preferences.sidebarCollapsed;
  document.body.classList.toggle('sidebar-collapsed', collapsed);
  const button = document.querySelector('.desktop-sidebar-toggle');
  if (button) {
    button.setAttribute('aria-expanded', String(!collapsed));
    button.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    button.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
    host.paint(button, ic(collapsed ? 'panelExpand' : 'panelCollapse'));
  }
  const toggle = document.querySelector('#workspace-sidebar-toggle');
  if (toggle) {
    toggle.classList.toggle('on', collapsed);
    toggle.setAttribute('aria-checked', String(collapsed));
  }
  const name = document.querySelector('#sidebar-workspace-name'),
    avatar = document.querySelector('#sidebar-workspace-avatar'),
    workspace = document.querySelector('#workspace-home');
  if (name) name.textContent = state.workspace.name;
  if (avatar) avatar.textContent = state.workspace.name.charAt(0).toUpperCase();
  if (workspace) {
    workspace.title = __concat('Open ', state.workspace.name);
    workspace.setAttribute('aria-label', __concat('Open ', state.workspace.name));
  }
}
const pageTitles = {
  overview: 'Overview',
  applications: 'Applications',
  files: 'File manager',
  databases: 'Databases',
  domains: 'Domains & DNS',
  cron: 'Cron jobs',
  deployments: 'Deployments',
  monitoring: 'Monitoring',
  settings: 'Settings',
  email: 'Email',
  webmail: 'Webmail',
  access: 'Access',
  assistant: 'Assistant',
  setup: 'Setup',
  activity: 'Activity'
};
function route() {
  const parts = (location.hash.slice(1) || 'overview').split('/');
  if (parts[0] === 'storage') {
    parts[0] = 'files';
    ui.filesSection = 'storage';
  }
  return parts;
}
function render() {
  workflows.installation.capture();
  const [page, id, tab, logId] = route();
  document.body.dataset.currentPage = page;
  document.body.dataset.setupPage = String(page === 'setup' || page === 'settings' && id === 'setup');
  surfaces.close();
  surfaces.hideHint();
  explorer.closeMenu();
  releaseApplicationPreview();
  if (page === 'databases' && id && ['overview', 'users', 'connections', 'remote'].includes(tab)) ui.dbDetailTab = tab;
  if (page === 'domains' && ['overview', 'subdomains', 'dns', 'ssl', 'email', 'settings'].includes(tab)) ui.zoneTab = tab;
  if (page === 'applications' && appTabs.includes(tab)) {
    ui.detailTab = tab;
    if (tab === 'logs' && logId) {
      ui.logSource = 'deployment';
      ui.logDeploymentId = logId;
    }
  }
  applyShellPreferences();
  document.querySelectorAll('[data-page]').forEach(n => {
    const active = n.dataset.page === page;
    n.classList.toggle('active', active);
    if (active) n.setAttribute('aria-current', 'page');else n.removeAttribute('aria-current');
  });
  document.querySelector('#breadcrumb-current').textContent = page === 'applications' && id ? __concat(__concat(__concat('Applications / ', platformModel.appFor(state, id)?.name || 'Application'), ' / '), {
    overview: 'Overview',
    deployments: 'Deployments',
    logs: 'Logs',
    environment: 'Environment',
    domains: 'Domains',
    settings: 'Settings'
  }[ui.detailTab] || 'Overview') : page === 'settings' ? __concat('Settings / ', workspaceSections[id] || 'General') : page === 'domains' && id ? __concat('Domains / ', domainModel.zoneFor(state, id)?.name || 'Domain') : pageTitles[page] || 'Page not found';
  document.querySelector('#app-count').textContent = state.apps.length;
  document.querySelector('#breadcrumb-current').title = document.querySelector('#breadcrumb-current').textContent;
  if (page !== 'editor' && fileEditor.session) fileEditor.release();
  const pageTitle = page === 'editor' ? 'File editor' : page === 'webmail' ? state.mail.mailboxes.find(box => box.id === id)?.address || 'Webmail' : page === 'applications' && id ? state.apps.find(app => app.id === id)?.name || 'Application' : page === 'domains' && id ? domainModel.zoneFor(state, id)?.name || 'Domain' : page === 'databases' && id ? dbModel.databaseFor(state, id)?.database || 'Database' : page === 'settings' ? 'Workspace settings' : pageTitles[page] || brand.name;
  document.title = __template(["", " \u2014 ", ""], [pageTitle, brand.name]);
  const pages = {
    overview,
    applications,
    files: fileManager,
    databases,
    storage,
    domains,
    cron,
    deployments,
    monitoring,
    settings,
    email: () => workflows.email('', false, id),
    assistant: () => workflows.assistant(),
    setup: () => workflows.setup(),
    activity: () => workflows.activity()
  };
  if (page === 'access') {
    ui.terminalPath = tab === 'path' ? decodeURIComponent(logId || '') : '';
    host.paint(main, workflows.access(id, tab !== 'path' ? tab || '' : ''));
  } else if (page === 'webmail') host.paint(main, workflows.webmail(id));else if (page === 'editor') {
    host.paint(main, fileEditor.render(id, tab, logId));
    fileEditor.mount(id, tab, logId);
  } else if (page === 'applications' && id) {
    const app = state.apps.find(a => a.id === id);
    host.paint(main, app ? appDetail(app) : __view(V182, []));
  } else if (page === 'domains' && id) {
    const zone = domainModel.zoneFor(state, id);
    host.paint(main, zone ? domainDetail(zone) : __view(V183, []));
  } else if (page === 'databases' && id) {
    const db = dbModel.databaseFor(state, id);
    host.paint(main, db ? databaseDetail(db) : __view(V184, []));
  } else host.paint(main, pages[page] ? pages[page]() : __view(V185, []));
  if (page === 'overview') host.insert(main, 'afterbegin', workflows.banner());
  consoleBindings.PlatformHelp.apply(document);
  main.querySelectorAll('[data-icon]').forEach(n => {
    host.paint(n, ic(n.dataset.icon));
  });
  filterApps();
  filterMedia();
  if (page === 'files') explorer.mount();
  if (page === 'applications' && id && ui.detailTab === 'overview') loadApplicationPreview(platformModel.appFor(state, id));
  if (page === 'databases') filterDatabases();
  if (page === 'domains') {
    filterDomains();
    filterDNS();
  }
  floatingAssistant.refresh({
    page: page === 'settings' && id === 'setup' ? 'setup' : page,
    appId: page === 'applications' ? id : '',
    zoneId: page === 'domains' ? id : '',
    label: pageTitle
  });
}
function setModal(title, description, body, footer = '', wide = false) {
  workflows.clearTransient();
  surfaces.hideHint();
  if (modal.open) {
    clearCertificateInputs();
    modal.close();
  }
  modal.className = __template(["modal ", ""], [wide ? 'wide' : '']);
  host.paint(modal, __view(V188, [e(brand.text(title)), description ? __view(V186, [e(brand.text(description))]) : '', ic('close'), body, footer ? __view(V187, [footer]) : '']));
  modal.showModal();
  consoleBindings.PlatformHelp.apply(modal);
}
function closeModal() {
  if (deploymentInProgress || fileOperationInProgress) {
    toast(fileOperationInProgress ? 'The file operation is still running.' : 'The demo deployment is finishing.', 'error');
    return;
  }
  releasePreviewScreen(document.querySelector('#application-preview-modal'));
  explorer.releaseURLs();
  clearCertificateInputs();
  workflows.clearTransient();
  surfaces.hideHint();
  modal.close();
  host.releaseModal(modal);
  wizard = null;
  dnsDraft = null;
}
function formError(form, message) {
  let node = form.querySelector('.field-error');
  if (!node) {
    node = document.createElement('p');
    node.className = 'field-error';
    node.setAttribute('role', 'alert');
    form.prepend(node);
  }
  node.textContent = message;
}
function validDomain(value) {
  return /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(value);
}
async function copy(value, message = 'Copied to clipboard.') {
  try {
    await navigator.clipboard.writeText(value);
    toast(message);
  } catch {
    const text = document.createElement('textarea');
    text.value = value;
    const root = modal.open ? modal : document.body;
    root.append(text);
    text.select();
    const copied = document.execCommand('copy');
    text.remove();
    toast(copied ? message : 'Clipboard is unavailable. Select and copy the displayed text.', copied ? 'success' : 'error');
  }
}
const repositories = [{
  name: 'website-starter',
  framework: 'Next.js',
  description: 'Your next web application',
  repo: 'my-workspace/website-starter'
}, {
  name: 'storefront',
  framework: 'Next.js',
  description: 'An online store built with Next.js',
  repo: 'my-workspace/storefront'
}, {
  name: 'api-service',
  framework: 'Node.js',
  description: 'A Node.js API backend',
  repo: 'my-workspace/api-service'
}];
const APP_BASE_DOMAIN = 'apps.example.com';
function uniqueAppName(base, except = '') {
  const clean = (base || 'my-backend').replace(/[^a-z0-9-]/gi, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 50) || 'my-backend';
  let name = clean,
    suffix = 2;
  while (state.apps.some(a => a.name === name && a.id !== except)) name = __template(["", "-", ""], [clean, suffix++]);
  return name;
}
function startWizard(updateId = '') {
  const app = state.apps.find(a => a.id === updateId);
  uploadedArchive = null;
  const name = app?.name || uniqueAppName('website-starter');
  wizard = {
    step: 0,
    source: app?.source || 'github',
    updateId: app?.id || '',
    repo: app?.repo || repositories[0].repo,
    name,
    framework: app?.framework || 'Next.js',
    branch: app?.branch || 'main',
    nodeVersion: app?.nodeVersion || '24.x',
    runtime: app?.runtime || 'node',
    rootFolder: app?.rootFolder || '.',
    serverPath: app?.serverPath || '',
    folderError: '',
    startMethod: app?.startMethod || 'command',
    startCommand: app?.startCommand || 'npm start',
    startupFile: app?.startupFile || '',
    requestedEngine: '',
    prefix: app?.defaultDomain?.split('.')[0] || name,
    defaultDomain: app?.defaultDomain || __template(["", ".", ""], [name, APP_BASE_DOMAIN]),
    domain: app?.domain || __template(["", ".", ""], [name, APP_BASE_DOMAIN]),
    customEnabled: !!app && app.domain !== app.defaultDomain,
    customDomain: app && app.domain !== app.defaultDomain ? app.domain : '',
    autoDeploy: app?.autoDeploy ?? true,
    env: structuredClone(app?.env || [{
      key: 'NODE_ENV',
      value: 'production'
    }]),
    archive: null,
    zipFiles: [],
    reading: false,
    uploadError: ''
  };
  renderWizard();
}
function wizardRows() {
  return __join(wizard.env.map((v, i) => __view(V189, [__concat(i, 1), i, e(v.key), __concat(i, 1), i, e(v.value), i, __concat(i, 1), ic('trash')])), '');
}
function runtimeFields(config, prefix = 'deploy') {
  const rootControl = prefix === 'deploy' && config.source === 'zip' && config.archive?.roots.length ? __view(V191, [prefix, __join(config.archive.roots.map(root => __view(V190, [root === config.rootFolder ? 'selected' : '', e(root)])), '')]) : __view(V192, [prefix, e(config.rootFolder || '.'), config.source === 'folder' ? __concat(fileSystem.ROOT, '/my-backend') : '. or backend', prefix === 'deploy' && config.source === 'folder' ? 'readonly' : '']);
  if (['docker', 'static'].includes(config.runtime)) return __view(V193, [config.runtime === 'docker' ? 'Build the Dockerfile in this folder. The image provides its runtime and default startup.' : 'Serve this folder’s index.html and assets using the platform static web server.', prefix, rootControl]);
  return __view(V196, [prefix, prefix, __join(['24.x', '22.x'].map(version => __view(V194, [config.nodeVersion === version ? 'selected' : '', version])), ''), config.requestedEngine ? __view(V195, [e(config.requestedEngine)]) : 'Choose the runtime for this application.', prefix, rootControl, config.source === 'folder' ? 'The prepared application folder in File manager.' : 'The folder that contains package.json.', prefix, prefix, prefix, config.startMethod !== 'file' ? 'selected' : '', config.startMethod === 'file' ? 'selected' : '', prefix, config.startMethod === 'file' ? 'hidden' : '', prefix, prefix, e(config.startCommand || 'npm start'), prefix, config.startMethod !== 'file' ? 'hidden' : '', prefix, prefix, e(config.startupFile || '')]);
}
function readRuntime(prefix = 'deploy') {
  const value = id => document.querySelector(__template(["#", "-", ""], [prefix, id]))?.value.trim() || '';
  return {
    nodeVersion: value('node-version'),
    rootFolder: value('root') || '.',
    startMethod: value('start-method') || 'command',
    startCommand: value('start-command'),
    startupFile: value('startup-file')
  };
}
function validateRuntime(config, files = null) {
  const path = config.rootFolder.replaceAll('\\', '/');
  if (config.source === 'folder') {
    try {
      const project = fileSystem.projectAt(state.fileManager, path);
      files = project.files;
    } catch (error) {
      return error.message;
    }
  } else if (path.startsWith('/') || /^[a-z]:/i.test(path) || path.split('/').includes('..')) return 'Use a root folder inside your project, such as . or backend.';
  if (['docker', 'static'].includes(config.runtime)) return '';
  if (config.startMethod === 'command' && !config.startCommand.trim()) return 'Enter the command that starts your application, such as npm start.';
  if (config.startMethod === 'file') {
    const file = config.startupFile.replace(/^\.\//, '').replaceAll('\\', '/');
    if (!file || file.startsWith('/') || file.split('/').includes('..') || /^[a-z]:/i.test(file)) return 'Choose a startup file inside the application root, such as server.js.';
    if (files && !files.includes(file)) return __template(["The file ", " was not found in the selected application folder."], [file]);
  }
  return '';
}
function captureWizard() {
  if (!wizard) return;
  if (wizard.step === 0 && wizard.source === 'github') wizard.branch = document.querySelector('#deploy-branch')?.value || wizard.branch;
  if (wizard.step === 1) {
    const oldName = wizard.name;
    wizard.name = document.querySelector('#deploy-name')?.value.trim() || '';
    if (!wizard.updateId && wizard.prefix === oldName) wizard.prefix = wizard.name;
    wizard.framework = document.querySelector('#deploy-framework')?.value || wizard.framework || 'Node.js';
    wizard.branch = document.querySelector('#deploy-branch')?.value || wizard.branch;
    Object.assign(wizard, ['docker', 'static'].includes(wizard.runtime) ? {
      rootFolder: readRuntime().rootFolder
    } : readRuntime());
    wizard.buildMode = document.querySelector('#deploy-build-mode')?.value || wizard.buildMode || 'auto';
    wizard.env = [...modal.querySelectorAll('[data-env-key]')].map(input => ({
      key: input.value.trim(),
      value: modal.querySelector(__template(["[data-env-value=\"", "\"]"], [input.dataset.envKey])).value
    }));
  }
  if (wizard.step === 2) {
    wizard.prefix = document.querySelector('#deploy-prefix')?.value.trim().toLowerCase() || '';
    wizard.defaultDomain = __template(["", ".", ""], [wizard.prefix, APP_BASE_DOMAIN]);
    wizard.customEnabled = document.querySelector('#add-custom-domain')?.checked || false;
    wizard.customDomain = document.querySelector('#deploy-domain')?.value.trim().toLowerCase() || '';
    wizard.domain = wizard.customEnabled ? wizard.customDomain : wizard.defaultDomain;
    wizard.autoDeploy = wizard.source === 'github' && (document.querySelector('#auto-deploy')?.checked ?? true);
  }
}
function sourceCards() {
  return __view(V198, [__join([['github', 'github', 'From GitHub', 'Connect a repository and branch'], ['zip', 'upload', 'Upload ZIP', 'Bring your application files'], ['folder', 'folder', 'Existing server folder', 'Use files in File manager']].map(([value, icon, title, description]) => __view(V197, [wizard.source === value ? 'selected' : '', value, wizard.source === value, wizard.reading ? 'disabled' : '', ic(icon), title, description])), '')]);
}
function archiveSummary() {
  const archive = wizard.archive;
  if (!archive) return '';
  return __view(V201, [ic('folder'), e(archive.fileName), (archive.size / 1024).toFixed(1), archive.fileCount, ic('check'), ic('node'), e(wizard.framework), ic('folder'), e(wizard.rootFolder), ic('terminal'), e(wizard.projectReady === false ? 'Deployment configuration needed' : wizard.startMethod === 'file' ? __template(["node ", ""], [wizard.startupFile]) : wizard.startCommand), __join(archive.files.slice(0, 25).map(file => __view(V199, [ic('file'), e(file)])), ''), archive.fileCount > 25 ? __view(V200, [archive.fileCount - 25]) : '']);
}
function renderWizard() {
  let content = '';
  if (wizard.step === 0) {
    content = wizard.updateId ? __view(V202, [ic('refresh'), e(wizard.name)]) : sourceCards();
    if (wizard.source === 'github') content = __concat(content, state.github ? __view(V205, [ic('github'), ic('check'), ic('search'), __join(repositories.map(r => __view(V203, [wizard.repo === r.repo ? 'selected' : '', e(r.repo), wizard.repo === r.repo, appLogo(r.framework), e(r.repo), e(r.description)])), ''), ic('check'), e(wizard.framework), e(wizard.startCommand || 'npm start'), __join(['main', 'develop', 'staging'].map(branch => __view(V204, [wizard.branch === branch ? 'selected' : '', branch])), '')]) : __view(V206, [ic('github'), btn('Connect demo GitHub', 'wizard-connect', 'github')]));else if (wizard.source === 'folder') content = __concat(content, serverFolderSource());else content = __concat(content, __view(V211, [wizard.reading ? 'reading' : '', wizard.reading ? 'disabled' : '', wizard.reading ? __view(V207, []) : ic('upload'), wizard.reading ? 'Reading your project…' : wizard.archive ? 'Choose a different ZIP' : 'Drop your project ZIP here', wizard.reading ? 'Inspecting project files and deployment recipes' : 'or click to browse · ZIP up to 20 MB', wizard.uploadError ? __view(V208, [e(wizard.uploadError)]) : '', archiveSummary(), wizard.archive?.roots.length > 1 ? __view(V210, [wizard.rootConfirmed ? '' : 'selected', __join(wizard.archive.roots.map(root => __view(V209, [e(root), wizard.rootConfirmed && root === wizard.rootFolder ? 'selected' : '', e(root)])), '')]) : '', wizard.reading ? 'disabled' : '', ic('arrowRight')]));
  }
  if (wizard.step === 1) content = __view(V213, [e(wizard.name), wizard.updateId ? 'readonly' : '', wizardRows(), ic('plus'), ic('settings'), e(wizard.framework), e(runtimeLabel(wizard)), wizard.source === 'github' ? __view(V212, [wizard.buildMode !== 'dockerfile' ? 'selected' : '', wizard.buildMode === 'dockerfile' ? 'selected' : '']) : '', runtimeFields(wizard)]);
  if (wizard.step === 2) content = __view(V216, [ic('globe'), e(wizard.prefix), wizard.updateId ? 'readonly' : '', APP_BASE_DOMAIN, APP_BASE_DOMAIN, ic('lock'), e(wizard.defaultDomain), wizard.customEnabled ? 'checked' : '', wizard.customEnabled ? '' : 'hidden', e(wizard.customDomain), wizard.source === 'github' ? __view(V214, [wizard.autoDeploy ? 'checked' : '', e(wizard.branch)]) : __view(V215, [ic(wizard.source === 'folder' ? 'folder' : 'upload'), wizard.source === 'folder' ? 'Redeploy this application after updating the files in its server folder. Your URL stays the same.' : 'Update this application later by uploading a new ZIP. Your URL stays the same.'])]);
  if (wizard.step === 3) {
    const rows = [['Application', wizard.name], ['Source', wizard.source === 'folder' ? wizard.serverPath : wizard.source === 'zip' ? wizard.archive.fileName : wizard.repo], ['Framework', wizard.framework], ['Runtime', runtimeLabel(wizard)], ['Application root', wizard.rootFolder], ['Starts with', wizard.startMethod === 'file' ? __template(["node ", ""], [wizard.startupFile]) : wizard.startCommand], ...(wizard.source === 'github' ? [['Branch', wizard.branch]] : []), ['Environment variables', wizard.env.length], ['App URL', wizard.defaultDomain], ...(wizard.customEnabled ? [['Custom domain', wizard.customDomain]] : []), ['SSL', 'Automatic']];
    content = __view(V218, [wizard.updateId ? 'Your update is ready to deploy.' : 'Everything looks good. Ready to make it yours?', __join(rows.map(([key, value]) => __view(V217, [key, e(value)])), '')]);
  }
  const titles = ['Source', 'Configure', 'App URL', 'Deploy'];
  const steps = __join(titles.map((title, i) => __view(V219, [i === wizard.step ? 'current' : i < wizard.step ? 'done' : '', i < wizard.step ? ic('check') : __concat(i, 1), title])), '');
  setModal(wizard.updateId ? 'Upload an application update' : 'Deploy a new application', wizard.updateId ? 'Fresh code. Same application.' : 'From your code to your own little corner of the web.', content, '', true);
  const body = modal.querySelector('.modal-body');
  body.classList.add('wizard-body');
  host.insert(body, 'beforebegin', __view(V220, [steps]));
  host.insert(modal, 'beforeend', __view(V221, [__concat(wizard.step, 1), wizard.step > 0 ? btn('Back', 'wizard-back', 'arrowLeft', 'ghost') : btn('Cancel', 'close-modal', '', 'ghost'), wizard.step === 3 ? btn(wizard.updateId ? 'Deploy update' : 'Deploy application', 'wizard-deploy', 'rocket') : btn('Continue', 'wizard-next', 'arrowRight', 'primary', wizard.reading ? 'disabled' : '')]));
  if (wizard.step === 0 && wizard.source === 'zip') wireProjectDropzone();
}
function wireProjectDropzone() {
  const zone = document.querySelector('#project-dropzone');
  if (!zone) return;
  ['dragenter', 'dragover'].forEach(type => host.listen(zone, type, event => {
    event.preventDefault();
    zone.classList.add('dragover');
  }));
  ['dragleave', 'drop'].forEach(type => host.listen(zone, type, event => {
    event.preventDefault();
    zone.classList.remove('dragover');
  }));
  host.listen(zone, 'drop', event => {
    if (event.dataTransfer.files.length > 1) {
      toast('Choose one project ZIP at a time.', 'error');
      return;
    }
    readProjectUpload(event.dataTransfer.files[0]);
  });
}
async function readProjectUpload(file) {
  if (!wizard || !file || wizard.reading) return;
  const current = wizard;
  wizard.reading = true;
  wizard.uploadError = '';
  wizard.archive = null;
  uploadedArchive = null;
  renderWizard();
  try {
    const archive = await consoleBindings.PortsideZip.open(file);
    const roots = consoleBindings.PortsideProjects.zipRoots(archive);
    if (roots.length > 50) throw new Error('Choose a ZIP with up to 50 project roots.');
    if (!roots.length) throw new Error('No project root was identified. Include a recognised project manifest, Dockerfile or index.html.');
    const root = roots.includes(current.rootFolder) ? current.rootFolder : roots[0];
    const report = await consoleBindings.PortsideProjects.fromZip(archive, root),
      detected = report.project;
    if (wizard !== current) return;
    uploadedArchive = archive;
    const [archiveBlobId] = await consoleBindings.PortsideContent.writeBatch([{
      blob: file
    }]);
    if (wizard !== current) return;
    const currentName = wizard.name;
    Object.assign(wizard, detected);
    wizard.projectReady = report.ready;
    wizard.uploadError = report.ready ? '' : __join(report.checks.filter(check => check.blocking && !check.pass).map(check => check.detail), ' ');
    if (wizard.updateId) wizard.name = currentName;
    wizard.zipFiles = detected.files;
    wizard.archive = {
      blobId: archiveBlobId,
      fileName: archive.fileName,
      size: archive.size,
      fileCount: archive.fileCount,
      roots,
      files: archive.files
    };
    wizard.rootConfirmed = roots.length === 1;
    if (!wizard.updateId) {
      wizard.name = uniqueAppName(detected.name || file.name.replace(/\.zip$/i, ''));
      wizard.prefix = wizard.name;
      wizard.defaultDomain = __template(["", ".", ""], [wizard.prefix, APP_BASE_DOMAIN]);
      wizard.domain = wizard.defaultDomain;
    }
    if (wizard.framework === 'Node.js' && !wizard.env.some(v => v.key === 'PORT')) wizard.env.push({
      key: 'PORT',
      value: '3000'
    });
    wizard.reading = false;
    renderWizard();
  } catch (error) {
    if (wizard !== current) return;
    wizard.reading = false;
    wizard.uploadError = error.message || 'This ZIP could not be read.';
    renderWizard();
  }
}
async function changeZipRoot(root) {
  if (!wizard || !uploadedArchive) return;
  captureWizard();
  const current = wizard;
  try {
    const report = await consoleBindings.PortsideProjects.fromZip(uploadedArchive, root),
      detected = report.project;
    if (wizard !== current) return;
    wizard.projectReady = report.ready;
    wizard.uploadError = report.ready ? '' : __join(report.checks.filter(check => check.blocking && !check.pass).map(check => check.detail), ' ');
    const currentName = wizard.name;
    Object.assign(wizard, detected);
    wizard.name = wizard.step === 0 && !wizard.updateId ? uniqueAppName(detected.name) : currentName;
    wizard.zipFiles = detected.files;
    if (wizard.step === 0 && !wizard.updateId) {
      wizard.prefix = wizard.name;
      wizard.defaultDomain = __template(["", ".", ""], [wizard.name, APP_BASE_DOMAIN]);
      wizard.domain = wizard.defaultDomain;
    }
    renderWizard();
  } catch (error) {
    if (wizard === current) {
      wizard.rootConfirmed = false;
      formError(modal.querySelector('.wizard-body'), error.message);
    }
  }
}
function sampleProjectFile() {
  const bytes = Uint8Array.from(atob(consoleBindings.PortsideSampleZip), char => char.charCodeAt(0));
  return new File([bytes], 'demo-node-backend.zip', {
    type: 'application/zip'
  });
}
function wizardNext() {
  if (!wizard || wizard.reading) return;
  captureWizard();
  const body = modal.querySelector('.wizard-body');
  if (wizard.step === 0) {
    if (wizard.source === 'github' && !state.github) {
      formError(body, 'Connect the demo GitHub account to continue.');
      return;
    }
    if (wizard.source === 'zip' && !wizard.archive) {
      formError(body, 'Upload a project ZIP, or try the sample backend to continue.');
      return;
    }
    if (wizard.source === 'zip' && wizard.projectReady === false) {
      formError(body, wizard.uploadError || 'Review the project checks before continuing.');
      return;
    }
    if (wizard.source === 'zip' && wizard.archive?.roots.length > 1 && !wizard.rootConfirmed) {
      formError(body, 'Choose which application folder you want to deploy.');
      return;
    }
    if (wizard.source === 'folder') {
      const field = document.querySelector('#server-root-path');
      const path = field ? field.value.trim() : wizard.serverPath;
      if (path !== wizard.serverPath || !wizard.serverPath) {
        if (!selectServerFolder(path, false)) {
          renderWizard();
          return;
        }
      }
    }
  }
  if (wizard.step === 1) {
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(wizard.name)) {
      formError(body, 'Use a name with lowercase letters, numbers and hyphens (up to 63 characters).');
      return;
    }
    if (state.apps.some(a => a.name === wizard.name && a.id !== wizard.updateId)) {
      formError(body, 'That application name is already in use. Choose another name.');
      return;
    }
    const runtimeError = validateRuntime(wizard, wizard.source !== 'github' ? wizard.zipFiles : null);
    if (runtimeError) {
      formError(body, runtimeError);
      return;
    }
    const variables = wizard.env.filter(v => v.key || v.value);
    if (variables.some(v => !/^[_a-zA-Z][_a-zA-Z0-9]*$/.test(v.key))) {
      formError(body, 'Each variable needs a valid name, such as DATABASE_URL.');
      return;
    }
    if (new Set(variables.map(v => v.key)).size !== variables.length) {
      formError(body, 'Environment variable names must be unique.');
      return;
    }
    wizard.env = variables;
    if (!wizard.updateId) {
      wizard.prefix ||= wizard.name;
      wizard.defaultDomain = __template(["", ".", ""], [wizard.prefix, APP_BASE_DOMAIN]);
      wizard.domain = wizard.customEnabled ? wizard.customDomain : wizard.defaultDomain;
    }
  }
  if (wizard.step === 2) {
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(wizard.prefix)) {
      formError(body, 'Use a URL prefix with lowercase letters, numbers and hyphens.');
      return;
    }
    if (state.domains.some(d => d.name === wizard.defaultDomain && state.apps.find(a => a.id === wizard.updateId)?.name !== d.app)) {
      formError(body, 'That application URL is already taken. Choose another prefix.');
      return;
    }
    if (wizard.customEnabled && !validDomain(wizard.customDomain)) {
      formError(body, 'Enter a custom domain such as api.example.com, without https:// or a path.');
      return;
    }
    if (wizard.customEnabled && state.domains.some(d => d.name === wizard.customDomain && state.apps.find(a => a.id === wizard.updateId)?.name !== d.app)) {
      formError(body, 'That domain is already connected to another application.');
      return;
    }
  }
  wizard.step++;
  renderWizard();
}
function sourceLabel(app) {
  return app.source === 'folder' ? app.serverPath : app.source === 'zip' ? app.archive?.fileName || 'ZIP upload' : app.repo;
}
function sourceDisplay(app) {
  return app.source === 'folder' ? 'Server folder' : app.source === 'zip' ? 'ZIP upload' : 'GitHub';
}
function deploymentLines(app, update = false) {
  const start = app.startMethod === 'file' ? __template(["node ", ""], [app.startupFile]) : app.startCommand;
  const source = app.source === 'folder' ? [[__template(["Reading application files from ", "\u2026"], [app.serverPath]), 0], [__template(["Application root confirmed: ", ""], [app.rootFolder]), 0], [__template(["", " found. Source checks passed."], [app.runtime === 'docker' ? 'Dockerfile' : app.runtime === 'static' ? 'index.html' : 'package.json']), 0]] : app.source === 'zip' ? [[__template(["Reading ", "\u2026"], [app.archive?.fileName || 'project.zip']), 0], [__template(["Project files prepared. Root: ", ""], [app.rootFolder]), 0], [__template(["", " detected. Upload source is ready."], [app.runtime === 'docker' ? 'Dockerfile' : app.runtime === 'static' ? 'index.html' : 'package.json']), 0]] : [['Connecting to GitHub…', 0], [__template(["Cloning ", " (", ")"], [app.repo, app.branch]), 0], ['Repository cloned successfully.', 0]];
  return [...source, [__template(["Preparing ", " \xB7 ", "\u2026"], [app.framework, runtimeLabel(app)]), 1], [__template(["Loading ", " environment variables."], [app.env.length]), 1], ['Dependencies prepared. Docker image created.', 1], [__template(["Starting container: ", ""], [start]), 2], [__template(["Health check passed (", "). Application is running."], [app.runtimePolicy?.healthPath || '/']), 2], [__template(["Routing ", "\u2026"], [app.defaultDomain || app.domain]), 3], ['HTTPS enabled. Application URL is ready.', 3], [update ? 'Application updated successfully.' : 'Deployment completed successfully.', 3]];
}
function logLinesHtml(lines) {
  return __join(lines.map((line, index) => __view(V222, [index === lines.length - 1 ? 'log-success' : '', String(index).padStart(2, '0'), e(Array.isArray(line) ? line[0] : line)])), '');
}
function runtimeLog(app, message, level = 'info') {
  app.runtimeLogs ||= [];
  app.runtimeLogs.push({
    time: new Date().toISOString().slice(11, 19),
    message,
    level
  });
  app.runtimeLogs = app.runtimeLogs.slice(-120);
}
function applicationLogHtml(app) {
  return app.runtimeLogs?.length ? __join(app.runtimeLogs.map(line => __view(V223, [line.level === 'success' ? 'log-success' : line.level === 'muted' ? 'log-muted' : '', e(line.time), e(line.message)])), '') : __view(V224, []);
}
async function applicationLifecycle(id, operation) {
  const app = state.apps.find(a => a.id === id);
  if (!app || busyApps.has(id) || deploymentInProgress) return;
  if (operation === 'start' && app.status !== 'Stopped' || operation !== 'start' && app.status === 'Stopped') return;
  busyApps.add(id);
  app.status = {
    start: 'Starting',
    stop: 'Stopping',
    restart: 'Restarting'
  }[operation];
  runtimeLog(app, __template(["", " application\u2026"], [app.status]));
  render();
  await new Promise(resolve => setTimeout(resolve, 650));
  if (operation === 'stop') {
    app.status = 'Stopped';
    runtimeLog(app, 'Process stopped. Application is no longer serving requests.', 'muted');
  } else {
    app.status = app.framework === 'Node.js' ? 'Running' : 'Ready';
    runtimeLog(app, __template(["", " \xB7 ", ""], [runtimeLabel(app), app.startMethod === 'file' ? __template(["node ", ""], [app.startupFile]) : app.startCommand]));
    runtimeLog(app, __template(["Application listening on port ", "."], [app.runtimePolicy?.port || 3000]), 'success');
  }
  busyApps.delete(id);
  addActivity(operation === 'stop' ? 'server' : 'activity', app.name, operation === 'stop' ? 'stopped' : operation === 'restart' ? 'restarted' : 'started', 'Application control · Demo');
  save();
  render();
  toast(__template(["", " ", " in demo."], [app.name, operation === 'stop' ? 'stopped' : operation === 'restart' ? 'restarted' : 'started']));
}
async function runDeployment(existing) {
  if (deploymentInProgress || deploymentChecking) return;
  const selectedWizard = wizard,
    settings = existing ? structuredClone(existing) : wizard ? structuredClone(wizard) : null;
  if (!settings) return;
  settings.source ||= 'github';
  let folderReport = null;
  deploymentChecking = true;
  try {
    if (settings.source === 'github' && !state.github) throw new Error('Connect demo GitHub in Settings first.');
    if (settings.source === 'folder') {
      folderReport = consoleBindings.PortsideProjects.assertReady(state.fileManager, settings.serverPath || settings.rootFolder, state);
      if (!existing && settings.selectedSourceRevision && folderReport.revision !== settings.selectedSourceRevision) throw new Error('The project changed since you selected it. Select the folder again to review the current files.');
      if (await consoleBindings.PortsideContent.missing(folderReport.files.map(name => fileSystem.get(state.fileManager, __concat(__concat(folderReport.rootFolder, '/'), name))?.blobId))) throw new Error('Some source file contents are unavailable. Re-upload the original project.');
      settings.runtime = folderReport.runtime;
      settings.framework = folderReport.framework;
      settings.buildMode = folderReport.buildMode;
      if (['static', 'docker'].includes(settings.runtime)) {
        settings.startMethod = 'command';
        settings.startCommand = folderReport.startCommand;
        settings.startupFile = '';
      }
    }
    if (settings.source === 'zip') {
      const source = await consoleBindings.PortsideContent.get(settings.archive?.blobId);
      if (!source) throw new Error('Re-upload the original ZIP before deploying this application.');
      const zip = await consoleBindings.PortsideZip.open(new File([source], settings.archive.fileName)),
        report = await consoleBindings.PortsideProjects.fromZip(zip, settings.rootFolder || '.');
      if (!report.ready) throw new Error(__join(report.checks.filter(check => check.blocking && !check.pass).map(check => check.detail), ' '));
      await consoleBindings.PortsideProjects.verifySource(zip, settings.rootFolder || '.');
      settings.runtime = report.runtime;
      settings.framework = report.framework;
      settings.buildMode = report.buildMode;
      if (['static', 'docker'].includes(settings.runtime)) {
        settings.startMethod = 'command';
        settings.startCommand = report.startCommand;
        settings.startupFile = '';
      }
    }
  } catch (error) {
    toast(error.message, 'error');
    return;
  } finally {
    deploymentChecking = false;
  }
  if (!existing && selectedWizard !== wizard) return;
  const target = existing || state.apps.find(a => a.id === settings.updateId);
  const app = {
    ...(target ? structuredClone(target) : {}),
    id: target?.id || uid('app'),
    name: settings.name,
    runtime: settings.runtime || 'node',
    sourceRevision: folderReport?.revision || '',
    source: settings.source,
    framework: settings.framework,
    buildMode: settings.buildMode || 'auto',
    repo: settings.source === 'github' ? settings.repo : '',
    branch: settings.source === 'github' ? settings.branch : '',
    domain: settings.domain,
    defaultDomain: settings.defaultDomain || __template(["", ".", ""], [settings.name, APP_BASE_DOMAIN]),
    env: settings.env,
    nodeVersion: settings.nodeVersion || '24.x',
    rootFolder: settings.rootFolder || '.',
    serverPath: settings.source === 'folder' ? settings.serverPath || settings.rootFolder : '',
    startMethod: settings.startMethod || 'command',
    startCommand: settings.startCommand || 'npm start',
    startupFile: settings.startupFile || '',
    archive: settings.source === 'zip' ? settings.archive : null,
    autoDeploy: settings.source === 'github' && (settings.autoDeploy ?? true),
    status: 'Building',
    time: 'Just now',
    commit: target ? 'Application update' : 'Initial deployment',
    runtimeLogs: target?.runtimeLogs ? structuredClone(target.runtimeLogs) : []
  };
  platformModel.hydrate({
    apps: [app]
  });
  deploymentInProgress = true;
  const stages = [app.source === 'folder' ? 'Read folder' : app.source === 'zip' ? 'Prepare upload' : 'Clone repository', 'Build image', 'Start container', 'Assign URL'];
  setModal(__template(["", " ", ""], [target ? 'Updating' : 'Deploying', app.name]), 'Watch your application come to life.', __view(V226, [__join(stages.map((stage, index) => __view(V225, [index, ic('clock'), stage])), '')]), btn('Deploying…', 'noop', '', 'ghost', 'disabled'), true);
  modal.querySelector('.modal-close').disabled = true;
  const lines = deploymentLines(app, !!target);
  for (let index = 0; index < lines.length; index++) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const [text, stage] = lines[index];
    const output = document.querySelector('#deploy-output');
    if (!output) continue;
    host.paint(output, __view(V227, [index === lines.length - 1 || [2, 5, 7, 9].includes(index) ? 'log-success' : '', String(index).padStart(2, '0'), e(text)]));
    document.querySelector('#deploy-progress').style.width = __template(["", "%"], [__concat(index, 1) / lines.length * 100]);
    stages.forEach((stageTitle, stageIndex) => {
      const item = document.querySelector(__template(["#deploy-stage-", ""], [stageIndex]));
      item.className = __template(["deploy-stage ", ""], [stageIndex < stage || index === lines.length - 1 ? 'done' : stageIndex === stage ? 'running' : '']);
      host.paint(item, __view(V229, [stageIndex < stage || index === lines.length - 1 ? ic('check') : stageIndex === stage ? __view(V228, []) : ic('clock'), stageTitle]));
    });
  }
  if (folderReport) {
    try {
      const current = consoleBindings.PortsideProjects.assertReady(state.fileManager, folderReport.rootFolder, state);
      if (current.revision !== folderReport.revision) throw new Error('The source folder changed while this deployment was being prepared. Review the current project and deploy again.');
    } catch (error) {
      deploymentInProgress = false;
      render();
      setModal('Project needs another check', 'No deployment was created.', __view(V230, [e(error.message)]), btn('Close', 'close-modal', '', 'ghost'));
      return;
    }
  }
  const deploymentPreview = await prepareDeploymentPreview(app, settings);
  app.status = app.framework === 'Node.js' ? 'Running' : 'Ready';
  runtimeLog(app, __template(["", " runtime ready."], [runtimeLabel(app)]));
  runtimeLog(app, __template(["Starting: ", ""], [app.startMethod === 'file' ? __template(["node ", ""], [app.startupFile]) : app.startCommand]));
  runtimeLog(app, __template(["Application listening on port ", "."], [app.runtimePolicy?.port || 3000]), 'success');
  if (target) state.apps[state.apps.findIndex(a => a.id === target.id)] = app;else state.apps.unshift(app);
  platformModel.hydrate(state);
  for (const name of new Set([app.defaultDomain, app.domain])) domainModel.attachHostname(state, name, {
    kind: 'application',
    appId: app.id
  }, {
    automatic: name === app.defaultDomain
  });
  state.deployments.unshift({
    id: uid('deploy'),
    preview: deploymentPreview,
    appId: app.id,
    app: app.name,
    source: app.source,
    archiveName: app.archive?.fileName || '',
    serverPath: app.serverPath || '',
    branch: app.branch,
    commit: app.source === 'folder' ? __template(["", " ", ""], [existing ? 'Redeploy' : 'Deploy', app.serverPath]) : app.source === 'zip' ? __template(["", " ", ""], [existing ? 'Redeploy' : target ? 'Update' : 'Upload', app.archive?.fileName || 'project.zip']) : target ? 'Manual redeployment' : 'Initial deployment',
    hash: Math.random().toString(16).slice(2, 9).padEnd(7, '0'),
    status: 'Ready',
    time: 'Just now',
    duration: '4s',
    logs: lines.map(line => line[0])
  });
  addActivity('rocket', app.name, target ? 'updated successfully' : 'deployed successfully', __template(["Production \xB7 ", ""], [app.source === 'github' ? app.branch : sourceDisplay(app)]));
  save();
  deploymentInProgress = false;
  wizard = null;
  uploadedArchive = null;
  render();
  setModal('Deployment complete', 'Your application has a home.', __view(V231, [ic('check'), target ? 'Fresh code. Same home.' : 'Your application is ready.', e(app.name), e(app.defaultDomain), badge(app.status), e(runtimeLabel(app))]), btn('Manage application', 'finish-deploy', 'arrowRight', 'primary', __template(["data-id=\"", "\""], [e(app.id)])));
}
function dbConnect(id, userId = '', method = 'internal') {
  const db = dbModel.databaseFor(state, id);
  if (!db) return;
  setModal('Connect your database', __template(["", " \xB7 ", ""], [db.database, db.engine]), __view(V232, [e(db.id), connectionPanel(db, userId, method)]), btn('Done', 'close-modal', '', 'primary'), true);
}
function newDatabase() {
  setModal('Create a database', 'Create your database and its first user together.', __view(V234, [__join(state.databaseUsers.filter(user => user.serviceId === 'mysql').map(user => __view(V233, [e(user.id), e(user.name)])), ''), passwordField('db-create-password', 'password'), roleOptions('writer', false), 'MySQL or PostgreSQL']), __view(V235, [btn('Cancel', 'close-modal', '', 'ghost'), ic('database')]), true);
}
function roleOptions(selected = 'writer', custom = true) {
  return __join(Object.entries(dbModel.roles).filter(([key]) => custom || key !== 'custom').map(([key, role]) => __view(V236, [key, selected === key ? 'selected' : '', e(role.name)])), '');
}
function passwordField(id, name = 'password', value = dbModel.samplePassword()) {
  return __view(V237, [id, id, name, e(value), id, ic('eye'), id]);
}
function newDatabaseUser(databaseId = '') {
  const db = dbModel.databaseFor(state, databaseId),
    engine = db?.engine || 'MySQL';
  setModal('Create a database user', 'One login, with access only to the databases you assign.', __view(V240, [__join(dbModel.engines.map(value => __view(V238, [engine === value ? 'selected' : '', value])), ''), passwordField('new-user-password'), __join(state.databases.filter(item => item.engine === engine).map(item => __view(V239, [e(item.id), item.id === databaseId ? 'selected' : '', e(item.database)])), ''), roleOptions('writer', false)]), __view(V241, [btn('Cancel', 'close-modal', '', 'ghost')]));
}
function permissionEditor(db, permission = {
  role: 'writer',
  privileges: []
}) {
  return __view(V243, [roleOptions(permission.role), permission.role === 'custom' ? '' : 'hidden', btn('Select all', 'privileges-all', '', 'ghost'), btn('Clear', 'privileges-clear', '', 'ghost'), __join(dbModel.definitions[db.engine].map(([value, label, sql]) => __view(V242, [value, permission.privileges.includes(value) ? 'checked' : '', label, sql])), ''), ic('shield'), db.engine === 'PostgreSQL' ? 'Read/write profiles include schema access and sequence permissions. Manage database uses a database-scoped owner role for object changes; it is not a PostgreSQL superuser.' : 'These privileges apply only to the selected database. They do not grant MySQL server administration or permission to grant access to other users.']);
}
function editDatabasePermissions(userId, databaseId) {
  const user = dbModel.userFor(state, userId),
    db = dbModel.databaseFor(state, databaseId);
  if (!user || !db) return;
  const permission = user.grants.find(item => item.databaseId === db.id) || {
    role: 'writer',
    privileges: []
  };
  setModal('Database privileges', __template(["", " \u2192 ", ""], [user.name, db.database]), __view(V244, [e(user.id), e(db.id), permissionEditor(db, permission)]), __view(V245, [btn('Cancel', 'close-modal', '', 'ghost')]), true);
}
function assignDatabaseUser(databaseId) {
  const db = dbModel.databaseFor(state, databaseId);
  if (!db) return;
  const users = state.databaseUsers.filter(user => user.serviceId === db.serviceId);
  setModal('Add a database user', db.database, __view(V247, [e(db.id), __join(users.map(user => __view(V246, [e(user.id), e(user.name)])), ''), permissionEditor(db), e(db.id), ic('plus')]), __view(V248, [btn('Cancel', 'close-modal', '', 'ghost'), users.length ? '' : 'disabled']), true);
}
function manageUserAccess(userId) {
  const user = dbModel.userFor(state, userId);
  if (!user) return;
  setModal('Manage database access', __template(["", " \xB7 ", ""], [user.name, dbModel.serviceFor(state, user.serviceId).engine]), __view(V251, [e(user.id), __join(state.databases.filter(db => db.serviceId === user.serviceId).map(db => {
    const permission = user.grants.find(item => item.databaseId === db.id);
    return __view(V250, [ic('database'), e(db.database), e(db.id), e(db.database), !permission ? 'selected' : '', roleOptions(permission?.role || 'none', false), permission?.role === 'custom' ? __view(V249, []) : '']);
  }), ''), ic('key')]), __view(V252, [btn('Cancel', 'close-modal', '', 'ghost')]), true);
}
function resetUserPassword(userId) {
  const user = dbModel.userFor(state, userId);
  if (!user) return;
  setModal('Reset database password', user.name, __view(V253, [e(user.id), passwordField('reset-db-password')]), __view(V254, [btn('Cancel', 'close-modal', '', 'ghost')]));
}
function linkDatabaseApplication(databaseId) {
  const db = dbModel.databaseFor(state, databaseId),
    users = dbUsers(databaseId);
  if (!db) return;
  setModal('Link an application', __template(["", " \xB7 ", ""], [db.database, db.engine]), __view(V257, [e(db.id), __join(state.apps.map(app => __view(V255, [e(app.id), app.name === db.app ? 'selected' : '', e(app.name)])), ''), __join(users.map(user => __view(V256, [e(user.id), e(user.name), e(dbModel.roles[user.grants.find(grant => grant.databaseId === db.id).role].name)])), ''), ic('info')]), __view(V258, [btn('Cancel', 'close-modal', '', 'ghost'), users.length ? '' : 'disabled']));
}
function dbAdmin(id, table = 'users') {
  const db = state.databases.find(d => d.id === id);
  if (!db) return;
  const samples = {
    users: {
      columns: ['id', 'name', 'email'],
      rows: [['1', 'Demo user', 'user@example.com'], ['2', 'Studio admin', 'admin@example.com'], ['3', 'Jane Smith', 'jane@example.com']]
    },
    products: {
      columns: ['id', 'name', 'price'],
      rows: [['1', 'Linen tote', '24.00'], ['2', 'Ceramic cup', '18.00'], ['3', 'Desk notebook', '12.00']]
    },
    sessions: {
      columns: ['id', 'user_id', 'status'],
      rows: [['1', '1', 'active'], ['2', '3', 'active']]
    }
  };
  const data = samples[table];
  setModal(__template(["", " preview"], [db.engine === 'MySQL' ? 'phpMyAdmin' : 'pgAdmin']), __template(["", " \xB7 Sample database explorer"], [db.name]), __view(V263, [__join(Object.keys(samples).map(t => __view(V259, [t === table ? 'active' : '', e(id), t, e(t)])), ''), e(db.database), e(table), __join(data.columns.map(c => __view(V260, [c])), ''), __join(data.rows.map(row => __view(V262, [__join(row.map(cell => __view(V261, [e(cell)])), '')])), ''), ic('info'), db.engine === 'MySQL' ? 'phpMyAdmin' : 'pgAdmin']), btn('Close', 'close-modal', '', ''), true);
}
function destinationFields(target = {
  kind: 'application'
}, prefix = 'destination') {
  return __view(V265, [prefix, prefix, prefix, target.kind === 'application' ? 'selected' : '', target.kind === 'storage' ? 'selected' : '', target.kind === 'redirect' ? 'selected' : '', target.kind === 'none' ? 'selected' : '', prefix, target.kind === 'application' ? '' : 'hidden', prefix, prefix, __join(state.apps.map(app => __view(V264, [e(app.id), target.appId === app.id ? 'selected' : '', e(app.name), e(app.framework)])), ''), prefix, target.kind === 'redirect' ? '' : 'hidden', prefix, prefix, e(target.url || ''), prefix, prefix, target.status !== 302 ? 'selected' : '', target.status === 302 ? 'selected' : '']);
}
function readDestination(values) {
  return {
    kind: values.kind || 'none',
    appId: values.appId,
    url: values.url,
    status: Number(values.redirectStatus || 301)
  };
}
function newDomain(appName = '') {
  const app = state.apps.find(item => item.name === appName);
  setModal(app ? 'Connect a domain' : 'Add a domain', app ? __template(["Use an address for ", "."], [app.name]) : 'Start with a domain you already own.', __view(V266, [app ? 'attach' : 'zone', e(app?.id || ''), app ? 'Domain or subdomain' : 'Domain name', app ? 'api.example.com' : 'example.com', app ? __template(["This address will connect to ", "."], [e(app.name)]) : 'For example, yourcompany.com. You can connect an application later.', app ? 'DNS connection instructions follow after adding the address.' : 'Applications, the www address and DNS hosting are managed in the domain’s Settings.']), __view(V267, [btn('Cancel', 'close-modal', '', 'ghost'), ic('plus'), app ? 'Connect domain' : 'Add domain']));
}
function newSubdomain(zoneId = '') {
  const [page, currentId] = route(),
    zone = domainModel.zoneFor(state, zoneId || (page === 'domains' ? currentId : ''));
  if (!zone) {
    if (!state.domainZones.length) newDomain();else {
      closeModal();
      location.hash = 'domains';
      render();
      toast('Open a domain to add its subdomains.');
    }
    return;
  }
  setModal('Add a subdomain', __template(["Create a subdomain under ", "."], [zone.name]), __view(V268, [e(zone.id), e(zone.name)]), __view(V269, [btn('Cancel', 'close-modal', '', 'ghost'), ic('plus')]));
}
function updateDnsNamePreview() {
  const form = document.querySelector('#dns-record-form'),
    zone = domainModel.zoneFor(state, form?.dataset.zone);
  if (!zone) return;
  const name = document.querySelector('#dns-name').value.trim();
  try {
    const normalized = domainModel.recordName(zone, name);
    document.querySelector('#dns-name-preview').textContent = normalized === '@' ? zone.name : __concat(__concat(normalized, '.'), zone.name);
  } catch (error) {
    document.querySelector('#dns-name-preview').textContent = error.message;
  }
}
function manageAddress(routeId) {
  const route = domainModel.routeFor(state, routeId);
  if (!route) return;
  const status = domainModel.routeStatus(state, route);
  const zone = domainModel.zoneFor(state, route.zoneId);
  setModal(route.automatic ? 'Application URL settings' : zone && route.name !== zone.name ? 'Subdomain settings' : 'Domain settings', route.name, __view(V271, [domainBadge(status), e(status.hint), e(route.id), route.automatic ? __view(V270, [ic('layers'), e(domainModel.destinationLabel(state, route)), e(route.destination.appId)]) : destinationFields(route.destination, 'edit-address'), route.destination.kind === 'application' ? '' : 'hidden', route.destination.kind === 'application' && state.apps.find(app => app.id === route.destination.appId)?.domain === route.name ? 'checked' : '', zone ? btn('Manage parent domain', 'domain-open-zone', 'globe', '', __template(["data-zone=\"", "\""], [e(zone.id)])) : btn('Add parent domain', 'new-domain', 'plus', ''), zone?.dnsMode === 'managed' && status.label === 'Needs DNS' ? btn('Use VPS address', 'domain-repair-address', 'refresh', '', __template(["data-id=\"", "\""], [e(route.id)])) : '', !route.automatic ? btn('Remove address', 'domain-remove-route', 'trash', 'danger', __template(["data-id=\"", "\""], [e(route.id)])) : '']), __view(V272, [btn('Close', 'close-modal', '', 'ghost')]), true);
}
function openDomainZone(zoneId, tab = 'overview') {
  closeModal();
  ui.zoneTab = tab;
  ui.dnsSearch = '';
  ui.dnsType = 'all';
  if (location.hash === __template(["#domains/", ""], [zoneId])) render();else {
    ui.pendingZoneTab = tab;
    location.hash = __template(["domains/", ""], [zoneId]);
  }
}
function dnsModal(zoneId = '') {
  const [, currentId] = route(),
    zone = domainModel.zoneFor(state, zoneId || currentId) || (state.domainZones.length === 1 ? state.domainZones[0] : null);
  if (zone) {
    openDomainZone(zone.id, 'dns');
    return;
  }
  closeModal();
  location.hash = 'domains';
  render();
  toast('Choose a domain to manage its DNS records.');
}
const dnsHints = {
  A: ['IPv4 address', '192.0.2.10', 'Connect an address to an IPv4 server.'],
  AAAA: ['IPv6 address', '2001:db8::10', 'Connect an address to an IPv6 server.'],
  CNAME: ['Target hostname', 'example.com', 'Alias this subdomain to another hostname.'],
  MX: ['Mail server', 'mail.example.com', 'Lower priority numbers are tried first.'],
  TXT: ['Text content', 'verification=value', 'Used for domain verification and email policies.'],
  CAA: ['CAA value', 'letsencrypt.org', 'Controls which certificate authority may issue certificates.'],
  NS: ['Nameserver hostname', 'ns1.example.com', 'Delegate a child DNS zone to another nameserver.'],
  SRV: ['Target hostname', 'service.example.com', 'Describe a service host, port, priority and weight.']
};
function dnsRecordEditor(zoneId, recordId = '', seed = null) {
  const record = seed || state.dns.find(item => item.id === recordId) || {
    type: 'A',
    name: '@',
    value: '',
    ttl: 3600,
    priority: 10,
    flags: 0,
    tag: 'issue',
    weight: 0,
    port: 443
  };
  const zone = domainModel.zoneFor(state, zoneId || record.zoneId);
  if (!zone) return;
  setModal(recordId ? 'Edit DNS record' : 'Add a DNS record', zone.name, __view(V276, [e(zone.id), e(recordId), __join(domainModel.types.map(type => __view(V273, [record.type === type ? 'selected' : '', type])), ''), e(record.name), record.name === '@' ? e(zone.name) : e(__concat(__concat(record.name, '.'), zone.name)), dnsHints[record.type][0], record.type === 'TXT' ? 'long' : '', dnsHints[record.type][1], e(record.value), dnsHints[record.type][2], ['MX', 'SRV'].includes(record.type) ? '' : 'hidden', record.priority ?? 10, record.type === 'SRV' ? '' : 'hidden', record.weight ?? 0, record.type === 'SRV' ? '' : 'hidden', record.port ?? 443, record.type === 'CAA' ? '' : 'hidden', record.flags ?? 0, record.type === 'CAA' ? '' : 'hidden', __join(['issue', 'issuewild', 'iodef'].map(tag => __view(V274, [record.tag === tag ? 'selected' : '', tag])), ''), __join([[300, '5 minutes'], [600, '10 minutes'], [1800, '30 minutes'], [3600, '1 hour'], [86400, '1 day'], ...(![300, 600, 1800, 3600, 86400].includes(Number(record.ttl)) ? [[Number(record.ttl), __concat(record.ttl, ' seconds')]] : [])].map(([value, label]) => __view(V275, [value, Number(record.ttl) === value ? 'selected' : '', label])), '')]), __view(V277, [btn('Cancel', 'close-modal', '', 'ghost'), ic('arrowRight')]), true);
}
function reviewDnsChange(record, recordId = '') {
  const old = recordId ? state.dns.find(item => item.id === recordId) : null;
  dnsDraft = {
    kind: 'save',
    record,
    recordId
  };
  setModal('Review DNS change', domainModel.zoneFor(state, record.zoneId).name, __view(V279, [old ? dnsRecordSummary(old) : __view(V278, []), dnsRecordSummary(record), ic('info'), ['MX', 'TXT'].includes(record.type) ? 'This record may affect mail delivery or verification. Review its value.' : ['A', 'AAAA', 'CNAME'].includes(record.type) ? 'Changing an address record can change where visitors are sent.' : 'Review this record’s purpose and value before applying it.']), __template(["", "", ""], [btn('Back', 'dns-review-back', 'arrowLeft', 'ghost'), btn('Apply change', 'dns-apply-change', 'check', 'primary')]), true);
}
function dnsRecordSummary(record) {
  return __view(V280, [e(record.type), e(record.name), e(domainModel.recordDisplay(record)), record.ttl]);
}
function reviewDnsRemoval(recordId) {
  const record = state.dns.find(item => item.id === recordId);
  if (!record) return;
  dnsDraft = {
    kind: 'remove',
    record: structuredClone(record),
    recordId
  };
  setModal('Remove DNS record?', domainModel.zoneFor(state, record.zoneId).name, __view(V281, [dnsRecordSummary(record), ic('info')]), __template(["", "", ""], [btn('Keep record', 'close-modal', '', 'ghost'), btn('Remove record', 'dns-apply-change', 'trash', 'danger')]));
}
function reviewZoneRemoval(zoneId) {
  const zone = domainModel.zoneFor(state, zoneId);
  if (!zone) return;
  setModal('Remove domain from Portside?', zone.name, __view(V282, [zoneRoutes(zone).length]), __template(["", "", ""], [btn('Keep domain', 'close-modal', '', 'ghost'), btn('Remove domain', 'domain-confirm-remove-zone', 'trash', 'danger', __template(["data-zone=\"", "\""], [e(zone.id)]))]));
}
function mediaLink(id) {
  const media = state.media.find(f => f.id === id);
  if (!media) return;
  setModal('Create an access link', media.name, __view(V283, [e(id), ic('lock')]), __view(V284, [btn('Cancel', 'close-modal', '', 'ghost'), ic('key')]));
}
const schedules = {
  '0 2 * * *': 'Daily at 02:00 UTC',
  '0 * * * *': 'Every hour',
  '*/15 * * * *': 'Every 15 minutes',
  '0 */6 * * *': 'Every 6 hours'
};
function validCron(expression) {
  const parts = expression.trim().split(/\s+/);
  if (parts.length !== 5) return false;
  const ranges = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 7]];
  return parts.every((part, index) => part.split(',').every(piece => {
    const [base, step, ...rest] = piece.split('/');
    if (rest.length || step !== undefined && (!/^\d+$/.test(step) || Number(step) < 1)) return false;
    if (base === '*') return true;
    const [min, max, ...extra] = base.split('-');
    if (extra.length || !/^\d+$/.test(min) || max !== undefined && !/^\d+$/.test(max)) return false;
    const a = Number(min),
      b = max === undefined ? a : Number(max);
    return a >= ranges[index][0] && b <= ranges[index][1] && a <= b;
  }));
}
function newCron() {
  return workflows.jobDialog();
}
function assignCronApplication(jobId) {
  const job = state.jobs.find(item => item.id === jobId);
  if (!job) return;
  setModal('Assign an application', job.name, __view(V286, [e(job.id), __join(state.apps.map(app => __view(V285, [e(app.id), e(app.name)])), '')]), __view(V287, [btn('Cancel', 'close-modal', '', 'ghost')]));
}
async function runCron(id) {
  return workflows.runJob(id);
}
function globalSearch(query = '') {
  const items = [...Object.entries(workspaceSections).map(([section, label]) => ({
    title: __concat(label, ' settings'),
    detail: 'Workspace settings',
    target: __concat('settings/', section),
    icon: 'settings'
  })), ...Object.entries(pageTitles).map(([page, title]) => ({
    title,
    detail: 'Workspace page',
    target: page,
    icon: {
      overview: 'overview',
      applications: 'layers',
      files: 'folder',
      databases: 'database',
      storage: 'folder',
      domains: 'globe',
      cron: 'clock',
      deployments: 'rocket',
      monitoring: 'activity',
      settings: 'settings'
    }[page]
  })), ...state.apps.map(a => ({
    title: a.name,
    detail: __template(["Application \xB7 ", ""], [a.domain]),
    target: __template(["applications/", ""], [a.id]),
    icon: 'layers'
  })), ...state.databases.map(d => ({
    title: d.name,
    detail: __template(["", " database"], [d.engine]),
    target: 'databases',
    icon: 'database'
  })), ...state.domains.map(d => ({
    title: d.name,
    detail: __template(["Domain \xB7 ", ""], [d.app]),
    target: 'domains',
    icon: 'globe'
  })), ...state.jobs.map(j => ({
    title: j.name,
    detail: __template(["Cron job \xB7 ", ""], [j.app]),
    target: 'cron',
    icon: 'clock'
  }))];
  const matches = items.filter(i => __concat(__concat(i.title, ' '), i.detail).toLowerCase().includes(query.toLowerCase())).slice(0, 9);
  host.paint(document.querySelector('#search-results'), __join(matches.map(i => __view(V288, [e(i.target), ic(i.icon), e(i.title), e(i.detail)])), '') || __view(V289, []));
}
function openSearch() {
  if (modal.open) modal.close();
  modal.className = 'modal search-modal';
  host.paint(modal, __view(V290, [ic('search'), ic('close')]));
  modal.showModal();
  globalSearch();
  document.querySelector('#global-search').focus();
}
function help() {
  setModal('Welcome to Portside', 'Your VPS, simplified.', __view(V291, [ic('rocket'), ic('layers'), ic('database'), ic('info')]), btn('Let’s explore', 'close-modal', 'arrowRight'));
}
function wireDropzone() {
  const zone = document.querySelector('#upload-zone');
  if (!zone) return;
  ['dragenter', 'dragover'].forEach(type => host.listen(zone, type, event => {
    event.preventDefault();
    zone.classList.add('dragover');
  }));
  ['dragleave', 'drop'].forEach(type => host.listen(zone, type, event => {
    event.preventDefault();
    zone.classList.remove('dragover');
  }));
  host.listen(zone, 'drop', event => uploadFiles(event.dataTransfer.files));
  host.listen(zone, 'keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      document.querySelector('#media-upload').click();
    }
  });
}
async function uploadFiles(files) {
  return explorer.upload(files, {
    section: 'storage',
    path: ui.storagePath || fileSystem.STORAGE_ROOT
  });
}
async function action(name, button) {
  const id = button.dataset.id;
  switch (name) {
    case 'noop':
      break;
    case 'app-options':
      applicationMenu(button);
      break;
    case 'app-source-details':
      {
        const app = state.apps.find(item => item.id === id);
        if (app) setModal('Application source', app.name, __view(V292, [e(sourceLabel(app)), e(app.source === 'github' ? app.branch : app.source === 'folder' ? app.serverPath : app.archive?.fileName || 'ZIP upload')]), btn('Close', 'close-modal', '', 'ghost'));
        break;
      }
    case 'ops':
      await workflows.action(button);
      break;
    case 'explorer':
      await explorer.action(button);
      break;
    case 'preview-upload':
      document.querySelector('#app-preview-upload')?.click();
      break;
    case 'preview-view':
      await viewApplicationPreview(id);
      break;
    case 'preview-remove':
      {
        const app = platformModel.appFor(state, id);
        delete app.preview;
        save();
        render();
        toast('Uploaded screenshot removed.');
        break;
      }
    case 'preview-sample':
      startWizard();
      wizard.source = 'zip';
      await readProjectUpload(await sampleWebsiteFile());
      break;
    case 'mobile-menu':
      {
        const open = document.querySelector('#sidebar').classList.toggle('open');
        document.querySelector('#mobile-scrim').classList.toggle('open', open);
        button.setAttribute('aria-expanded', String(open));
        break;
      }
    case 'workspace':
      location.hash = 'overview';
      break;
    case 'sidebar-collapse':
      state.preferences.sidebarCollapsed = !state.preferences.sidebarCollapsed;
      save();
      applyShellPreferences();
      break;
    case 'profile':
      setModal('Your workspace', 'Personal account · Demo profile', __view(V293, [e(state.onboarding?.ownerName || 'Server admin'), e(state.workspace.name), ic('info')]), btn('Done', 'close-modal', '', 'primary'));
      break;
    case 'search':
      openSearch();
      break;
    case 'search-result':
      closeModal();
      ui.detailTab = 'overview';
      location.hash = button.dataset.target;
      break;
    case 'help':
      help();
      break;
    case 'notifications':
      setModal('You’re all caught up', 'Recent updates from your demo workspace.', __join(state.activity.slice(0, 5).map(a => __view(V294, [ic(a.icon), e(a.subject), e(a.text), e(a.detail), e(a.time)])), ''), btn('Done', 'close-modal', '', ''));
      break;
    case 'file-section':
      ui.filesSection = button.dataset.section;
      render();
      break;
    case 'storage-api':
      storageApiAccess();
      break;
    case 'storage-revoke':
      {
        const key = state.storageKeys.find(item => item.id === id);
        if (key) key.revoked = true;
        save();
        storageApiAccess();
        toast('Demo API credential revoked.');
        break;
      }
    case 'new-app':
      startWizard();
      break;
    case 'fm-open':
      if (modal.open) closeModal();
      openManagedFolder(button.dataset.path);
      break;
    case 'fm-view-extracted':
      closeModal();
      openManagedFolder(button.dataset.path);
      break;
    case 'fm-open-picker':
      closeModal();
      openManagedFolder(fileSystem.ROOT);
      break;
    case 'fm-choose-upload':
      document.querySelector('#fm-upload')?.click();
      break;
    case 'fm-sample':
      await uploadManagerArchive(sampleProjectFile());
      break;
    case 'fm-extract':
      extractionDialog(id);
      break;
    case 'fm-new-app':
      startFromServerFolder(button.dataset.path);
      break;
    case 'select-server-folder':
      selectServerFolder(button.dataset.path);
      break;
    case 'select-server-path':
      selectServerFolder(document.querySelector('#server-root-path').value);
      break;
    case 'fm-new-folder':
      await explorer.action({
        dataset: {
          command: 'new-folder'
        }
      });
      break;
    case 'deployment-source':
      if (wizard) {
        wizard.source = button.dataset.source;
        wizard.reading = false;
        wizard.uploadError = '';
        renderWizard();
      }
      break;
    case 'choose-project':
      document.querySelector('#project-upload')?.click();
      break;
    case 'sample-project':
      await readProjectUpload(sampleProjectFile());
      break;
    case 'upload-update':
      startWizard(id);
      break;
    case 'app-start':
      await applicationLifecycle(id, 'start');
      break;
    case 'app-stop':
      await applicationLifecycle(id, 'stop');
      break;
    case 'app-restart':
      await applicationLifecycle(id, 'restart');
      break;
    case 'sample-request':
      {
        const app = state.apps.find(a => a.id === id);
        if (app && app.status !== 'Stopped') {
          runtimeLog(app, 'GET /api/health 200 · 18 ms (sample request)', 'success');
          save();
          render();
        }
        break;
      }
    case 'clear-app-logs':
      {
        const app = state.apps.find(a => a.id === id);
        app.runtimeLogs = [];
        save();
        render();
        break;
      }
    case 'copy-default-url':
      await copy(__template(["https://", ""], [state.apps.find(a => a.id === id).defaultDomain]), 'Demo app URL copied.');
      break;
    case 'app-filter':
      ui.appFilter = button.dataset.value;
      document.querySelectorAll('[data-action="app-filter"]').forEach(b => {
        b.classList.toggle('active', b === button);
        b.setAttribute('aria-pressed', String(b === button));
      });
      filterApps();
      break;
    case 'detail-tab':
      navigateApp(route()[1], button.dataset.value);
      break;
    case 'app-open-logs':
      navigateApp(id, 'logs');
      break;
    case 'app-open-deployments':
      navigateApp(id, 'deployments');
      break;
    case 'log-source':
      {
        const app = platformModel.appFor(state, id);
        const deployment = app ? appDeployments(app)[0] : null;
        if (button.dataset.source === 'deployment' && !deployment) {
          ui.logSource = 'deployment';
          ui.logDeploymentId = '';
          ui.logSearch = '';
          render();
        } else navigateApp(id, 'logs', button.dataset.source === 'deployment' ? deployment?.id || '' : '');
        break;
      }
    case 'copy-log-view':
      {
        const app = platformModel.appFor(state, id);
        if (app) await copy(centralLogText(app), 'Current log view copied.');
        break;
      }
    case 'download-log-view':
      {
        const app = platformModel.appFor(state, id);
        if (app) downloadLogView(app);
        break;
      }
    case 'app-delete':
      confirmDeleteApplication(id);
      break;
    case 'api-token-new':
      apiTokenDialog();
      break;
    case 'api-token-revoke':
      try {
        platformModel.revokeAPIToken(state, id);
        save();
        render();
        toast('Demo API token revoked.');
      } catch (error) {
        toast(error.message, 'error');
      }
      break;
    case 'webhook-preview':
      webhookPreview();
      break;
    case 'api-reference':
      apiReference();
      break;
    case 'deployment-filter':
      ui.deploymentFilter = button.dataset.value;
      render();
      break;
    case 'monitor-range':
      ui.monitorRange = button.dataset.value;
      render();
      break;
    case 'copy-app':
      await copy(__template(["https://", ""], [state.apps.find(a => a.id === id).domain]), 'Demo application URL copied.');
      break;
    case 'copy-domain':
      await copy(__template(["https://", ""], [state.domains.find(d => d.id === id).name]), 'Demo domain URL copied.');
      break;
    case 'copy-value':
      await copy(button.dataset.value);
      break;
    case 'close-modal':
      closeModal();
      break;
    case 'select-repo':
      {
        const repo = repositories.find(r => r.repo === button.dataset.repo);
        wizard.repo = repo.repo;
        wizard.name = repo.name;
        let suffix = 2;
        while (state.apps.some(a => a.name === wizard.name)) wizard.name = __template(["", "-", ""], [repo.name, suffix++]);
        wizard.framework = repo.framework;
        wizard.runtime = 'node';
        wizard.prefix = wizard.name;
        wizard.defaultDomain = __template(["", ".", ""], [wizard.prefix, APP_BASE_DOMAIN]);
        wizard.domain = wizard.defaultDomain;
        wizard.rootFolder = '.';
        wizard.startMethod = 'command';
        wizard.startCommand = 'npm start';
        renderWizard();
        break;
      }
    case 'wizard-connect':
      state.github = true;
      save();
      renderWizard();
      toast('Demo GitHub connected.');
      break;
    case 'wizard-next':
      wizardNext();
      break;
    case 'wizard-back':
      captureWizard();
      wizard.step--;
      renderWizard();
      break;
    case 'wizard-add-env':
      captureWizard();
      wizard.env.push({
        key: '',
        value: ''
      });
      renderWizard();
      modal.querySelector(__concat(__concat('[data-env-key="', wizard.env.length - 1), '"]')).focus();
      break;
    case 'wizard-remove-env':
      captureWizard();
      wizard.env.splice(Number(button.dataset.index), 1);
      renderWizard();
      break;
    case 'wizard-deploy':
      await runDeployment();
      break;
    case 'finish-deploy':
      closeModal();
      ui.detailTab = 'overview';
      location.hash = __template(["applications/", ""], [id]);
      break;
    case 'redeploy':
      await runDeployment(state.apps.find(a => a.id === id));
      break;
    case 'deployment-logs':
      {
        const deployment = state.deployments.find(item => item.id === id),
          app = deployment && (platformModel.appFor(state, deployment.appId) || state.apps.find(item => item.name === deployment.app));
        if (!app) {
          toast('The application for this deployment is unavailable.', 'error');
          break;
        }
        if (modal.open) closeModal();
        navigateApp(app.id, 'logs', deployment.id);
        break;
      }
    case 'add-env':
      setModal('Add environment variable', 'Variables are applied on your next deployment.', __view(V295, [e(id)]), __view(V296, [btn('Cancel', 'close-modal', '', 'ghost')]));
      break;
    case 'reveal-env':
      {
        const value = state.apps.find(a => a.id === id).env[Number(button.dataset.index)].value;
        const text = document.querySelector(__template(["#env-value-", ""], [button.dataset.index]));
        const reveal = !button.dataset.revealed;
        text.textContent = reveal ? value : '••••••••••••';
        text.classList.toggle('env-masked', !reveal);
        host.paint(button, ic(reveal ? 'eyeOff' : 'eye'));
        if (reveal) button.dataset.revealed = 'true';else delete button.dataset.revealed;
        button.setAttribute('aria-label', __template(["", " variable value"], [reveal ? 'Hide' : 'Show']));
        break;
      }
    case 'delete-env':
      state.apps.find(a => a.id === id).env.splice(Number(button.dataset.index), 1);
      save();
      render();
      toast('Variable removed. Redeploy to apply changes.');
      break;
    case 'new-db':
      newDatabase();
      break;
    case 'db-main-tab':
      ui.dbTab = button.dataset.value;
      render();
      break;
    case 'db-detail-tab':
      ui.dbDetailTab = button.dataset.value;
      location.hash = __concat(__concat(__concat('databases/', route()[1]), '/'), ui.dbDetailTab);
      render();
      break;
    case 'db-filter':
      ui.dbFilter = button.dataset.value;
      render();
      break;
    case 'db-new-user':
      newDatabaseUser(button.dataset.database || '');
      break;
    case 'db-user-access':
      manageUserAccess(id);
      break;
    case 'db-permissions':
      editDatabasePermissions(id, button.dataset.database);
      break;
    case 'privileges-all':
    case 'privileges-clear':
      modal.querySelectorAll('#custom-privileges input[type="checkbox"]').forEach(input => input.checked = name === 'privileges-all');
      break;
    case 'db-assign-user':
      assignDatabaseUser(id);
      break;
    case 'db-password':
      resetUserPassword(id);
      break;
    case 'db-link-app':
      linkDatabaseApplication(id);
      break;
    case 'db-revoke':
      dbModel.revoke(state, id, button.dataset.database);
      save();
      render();
      toast('Database access removed. Update any applications using this account.');
      break;
    case 'db-reveal-password':
      {
        const input = document.querySelector(__concat('#', button.dataset.target));
        input.type = input.type === 'password' ? 'text' : 'password';
        host.paint(button, ic(input.type === 'password' ? 'eye' : 'eyeOff'));
        break;
      }
    case 'db-generate-password':
      document.querySelector(__concat('#', button.dataset.target)).value = dbModel.samplePassword();
      break;
    case 'db-connect':
      dbConnect(id);
      break;
    case 'db-admin':
      host.openDatabaseTool(id);
      break;
    case 'db-table':
      dbAdmin(id, button.dataset.table);
      break;
    case 'upload':
      document.querySelector('#explorer-upload')?.click();
      break;
    case 'media-link':
      mediaLink(id);
      break;
    case 'ssl-select-all':
    case 'ssl-clear-selection':
      {
        const form = document.querySelector(__concat('#', button.dataset.form));
        form?.querySelectorAll('input[name="names"]').forEach(input => input.checked = name === 'ssl-select-all');
        updateSSLSelection(form);
        break;
      }
    case 'ssl-details':
      sslDetails(button.dataset.zone, id);
      break;
    case 'ssl-activity':
      sslActivity(button.dataset.zone);
      break;
    case 'ssl-custom':
      sslCustom(button.dataset.zone);
      break;
    case 'ssl-fill-sample':
      document.querySelector('#ssl-pem-certificate').value = SSL_DEMO_CERT;
      document.querySelector('#ssl-pem-key').value = SSL_DEMO_KEY;
      document.querySelector('#ssl-pem-chain').value = SSL_DEMO_CHAIN;
      break;
    case 'new-domain':
      newDomain(button.dataset.app || '');
      break;
    case 'domain-zone-tab':
      ui.zoneTab = button.dataset.value;
      location.hash = __concat(__concat(__concat('domains/', route()[1]), '/'), ui.zoneTab);
      render();
      break;
    case 'domain-filter':
      ui.domainFilter = button.dataset.value;
      render();
      break;
    case 'domain-add-subdomain':
      newSubdomain(button.dataset.zone || '');
      break;
    case 'domain-destination':
      {
        const address = domainModel.routeFor(state, id),
          zone = domainModel.zoneFor(state, address?.zoneId);
        if (zone && address.name === zone.name && !address.automatic) openDomainZone(zone.id, 'settings');else manageAddress(id);
        break;
      }
    case 'domain-add-www':
      {
        try {
          const zone = domainModel.zoneFor(state, button.dataset.zone);
          if (!zone) throw new Error('Domain not found.');
          const root = zoneRoutes(zone).find(address => address.name === zone.name);
          domainModel.addSubdomain(state, zone.id, 'www', root?.destination || {
            kind: 'none'
          });
          save();
          render();
          toast('The www address was added with the main domain’s current destination.');
        } catch (error) {
          toast(error.message, 'error');
        }
        break;
      }
    case 'domain-open-zone':
      openDomainZone(button.dataset.zone);
      break;
    case 'domain-check':
      {
        const result = domainModel.simulateCheck(state, button.dataset.zone);
        save();
        render();
        toast(result.attention ? __template(["Demo check: ", " addresses still need attention."], [result.attention]) : 'Demo check complete. Addresses and example SSL are ready.');
        break;
      }
    case 'domain-instructions':
      {
        const zone = domainModel.zoneFor(state, button.dataset.zone);
        if (zone) setModal('Connect your domain', zone.name, domainSetupInstructions(zone), btn('Close', 'close-modal', '', 'ghost'), true);
        break;
      }
    case 'domain-https':
      {
        const route = domainModel.routeFor(state, id);
        if (route) {
          route.forceHTTPS = !route.forceHTTPS;
          save();
          render();
          toast(__template(["HTTPS redirect ", " in this demo."], [route.forceHTTPS ? 'enabled' : 'disabled']));
        }
        break;
      }
    case 'domain-repair-address':
      {
        const route = domainModel.routeFor(state, id),
          zone = domainModel.zoneFor(state, route?.zoneId);
        if (!zone) break;
        const records = state.dns.filter(record => record.zoneId === zone.id && record.name === domainModel.relative(zone, route.name) && ['A', 'AAAA', 'CNAME'].includes(record.type));
        setModal('Point this address to your VPS?', route.name, __view(V298, [records.length, __join(records.map(dnsRecordSummary), '') || __view(V297, []), dnsRecordSummary({
          type: 'A',
          name: domainModel.relative(zone, route.name),
          value: domainModel.platform.ipv4,
          ttl: 3600
        })]), __template(["", "", ""], [btn('Cancel', 'close-modal', '', 'ghost'), btn('Use VPS address', 'domain-confirm-repair', 'check', 'primary', __template(["data-id=\"", "\""], [e(id)]))]), true);
        break;
      }
    case 'domain-confirm-repair':
      try {
        domainModel.repairAddress(state, id);
        save();
        closeModal();
        render();
        toast('Demo address record updated. Run the demo check to review SSL.');
      } catch (error) {
        toast(error.message, 'error');
      }
      break;
    case 'domain-remove-route':
      {
        const route = domainModel.routeFor(state, id);
        if (route) setModal('Remove this address?', route.name, __view(V299, []), __template(["", "", ""], [btn('Keep address', 'close-modal', '', 'ghost'), btn('Remove address', 'domain-confirm-remove-route', 'trash', 'danger', __template(["data-id=\"", "\""], [e(id)]))]));
        break;
      }
    case 'domain-confirm-remove-route':
      try {
        domainModel.removeRoute(state, id);
        save();
        closeModal();
        render();
        toast('Address removed from this demo.');
      } catch (error) {
        toast(error.message, 'error');
      }
      break;
    case 'domain-remove-zone':
      reviewZoneRemoval(button.dataset.zone);
      break;
    case 'domain-confirm-remove-zone':
      try {
        domainModel.removeZone(state, button.dataset.zone);
        save();
        closeModal();
        location.hash = 'domains';
        render();
        toast('Domain removed from this demo workspace.');
      } catch (error) {
        toast(error.message, 'error');
      }
      break;
    case 'dns':
      dnsModal();
      break;
    case 'dns-add-record':
      dnsRecordEditor(button.dataset.zone);
      break;
    case 'dns-edit-record':
      {
        const record = state.dns.find(item => item.id === id);
        if (record) dnsRecordEditor(record.zoneId, id);
        break;
      }
    case 'dns-remove-record':
    case 'delete-dns':
      reviewDnsRemoval(id);
      break;
    case 'dns-review-back':
      if (dnsDraft?.kind === 'save') dnsRecordEditor(dnsDraft.record.zoneId, dnsDraft.recordId, dnsDraft.record);
      break;
    case 'dns-apply-change':
      {
        if (!dnsDraft) break;
        try {
          if (dnsDraft.kind === 'remove') domainModel.removeRecord(state, dnsDraft.recordId);else domainModel.saveRecord(state, dnsDraft.record, dnsDraft.recordId);
          save();
          closeModal();
          render();
          toast('DNS change applied to this demo zone.');
        } catch (error) {
          formError(modal.querySelector('.modal-body'), error.message);
        }
        break;
      }
    case 'new-cron':
      newCron();
      break;
    case 'cron-assign':
      assignCronApplication(id);
      break;
    case 'toggle-cron':
      {
        const job = state.jobs.find(j => j.id === id);
        if (!job.app) {
          toast('Assign an application before enabling this job.', 'error');
          return;
        }
        job.enabled = !job.enabled;
        save();
        render();
        toast(__template(["", " ", " in demo."], [job.name, job.enabled ? 'enabled' : 'paused']));
        break;
      }
    case 'run-cron':
      await runCron(id);
      break;
    case 'delete-cron':
      state.jobs = state.jobs.filter(j => j.id !== id);
      save();
      render();
      toast('Cron job removed from demo workspace.');
      break;
    case 'github-toggle':
      state.github = !state.github;
      save();
      render();
      toast(state.github ? 'Demo GitHub connected.' : 'Demo GitHub disconnected.');
      break;
    case 'reset-demo':
      setModal('Reset your demo?', 'Start fresh with the original sample workspace.', __view(V300, []), __template(["", "", ""], [btn('Keep exploring', 'close-modal', '', 'ghost'), btn('Reset demo', 'confirm-reset', 'refresh', 'danger')]));
      break;
    case 'confirm-reset':
      await consoleBindings.PortsideContent.clear();
      explorer.reset();
      workflows.reset();
      floatingAssistant.reset();
      state = seed();
      hydrateApps();
      Object.assign(ui, {
        appFilter: 'all',
        appSearch: '',
        mediaSearch: '',
        deploymentFilter: 'all',
        detailTab: 'overview',
        monitorRange: '24h',
        filePath: fileSystem.ROOT,
        storagePath: fileSystem.STORAGE_ROOT,
        fileSearch: '',
        filesSection: 'projects',
        dbTab: 'databases',
        dbDetailTab: 'overview',
        dbFilter: 'all',
        dbSearch: '',
        zoneTab: 'overview',
        domainSearch: '',
        domainFilter: 'all',
        dnsSearch: '',
        dnsType: 'all',
        pendingZoneTab: null,
        logSource: 'runtime',
        logDeploymentId: '',
        logSearch: '',
        logLevel: 'all',
        workspaceTab: 'general'
      });
      save();
      closeModal();
      location.hash = 'overview';
      render();
      toast('Your demo workspace is fresh again.');
      break;
  }
}
host.listen(document, 'click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  if (button.disabled) return;
  if (button.tagName === 'BUTTON') event.preventDefault();
  Promise.resolve(action(button.dataset.action, button)).catch(error => {
    console.error('Prototype interaction failed:', error);
    toast('Something went wrong. Please try again.', 'error');
    deploymentInProgress = false;
  });
});
host.listen(document, 'input', event => {
  const input = event.target;
  if (workflows.input(input)) return;
  if (input.id === 'log-search') {
    ui.logSearch = input.value;
    refreshLogViewer(input.dataset.app);
  }
  if (input.id === 'app-search') {
    ui.appSearch = input.value;
    filterApps();
  }
  if (input.id === 'db-search') {
    ui.dbSearch = input.value;
    filterDatabases();
  }
  if (input.id === 'domain-search') {
    ui.domainSearch = input.value;
    filterDomains();
  }
  if (input.id === 'dns-search') {
    ui.dnsSearch = input.value;
    filterDNS();
  }
  if (input.id === 'dns-name') updateDnsNamePreview();
  if (input.id === 'db-database') {
    const username = document.querySelector('#db-create-username');
    if (username && !username.dataset.edited) username.value = __concat(input.value.replace(/[^a-zA-Z0-9_]/g, '_').slice(0, 24), '_user');
  }
  if (input.id === 'db-create-username') input.dataset.edited = 'true';
  if (input.id === 'media-search') {
    ui.mediaSearch = input.value;
    filterMedia();
  }
  if (input.id === 'fm-search' || input.id === 'explorer-search') {
    ui.fileSearch = input.value;
    explorer.filter();
  }
  if (input.id === 'server-root-path' && wizard) {
    wizard.serverPathDraft = input.value;
  }
  if (input.id === 'deploy-prefix') {
    document.querySelector('#automatic-url-preview').textContent = __template(["https://", ".", ""], [input.value.trim().toLowerCase(), APP_BASE_DOMAIN]);
  }
  if (input.id === 'global-search') globalSearch(input.value);
  if (input.id === 'repo-search') {
    let count = 0;
    modal.querySelectorAll('.repo-option').forEach(option => {
      option.hidden = !option.dataset.repo.toLowerCase().includes(input.value.toLowerCase());
      if (!option.hidden) count++;
    });
    document.querySelector('#repo-no-results').hidden = !!count;
  }
  if (input.id === 'cron-expression') {
    const preset = document.querySelector('#cron-schedule-preset');
    preset.value = schedules[input.value] ? input.value : 'custom';
  }
});
host.listen(document, 'change', event => {
  const target = event.target;
  if (workflows.input(target)) return;
  if (explorer.change(target)) return;
  if (target.id === 'app-preview-upload') {
    uploadApplicationScreenshot(target.files[0], target.dataset.app);
    return;
  }
  if (target.id === 'log-level') {
    ui.logLevel = target.value;
    refreshLogViewer(route()[1]);
  }
  if (target.id === 'log-deployment') navigateApp(target.dataset.app, 'logs', target.value);
  if (target.dataset.destinationPrefix) {
    const prefix = target.dataset.destinationPrefix;
    document.querySelector(__concat(__concat('#', prefix), '-application')).hidden = target.value !== 'application';
    document.querySelector(__concat(__concat('#', prefix), '-redirect')).hidden = target.value !== 'redirect';
    const primary = target.closest('form').querySelector('[name="primary"]');
    if (primary) primary.closest('label').hidden = target.value !== 'application';
  }
  if (target.name === 'names' && target.closest('form')?.id?.startsWith('ssl-')) updateSSLSelection(target.closest('form'));
  if (target.id === 'domain-dns-mode') previewDNSHosting(target);
  if (target.id === 'dns-record-filter') {
    ui.dnsType = target.value;
    filterDNS();
  }
  if (target.id === 'dns-type') {
    const type = target.value,
      hint = dnsHints[type];
    document.querySelector('#dns-value-label').textContent = hint[0];
    document.querySelector('#dns-value').placeholder = hint[1];
    document.querySelector('#dns-value').classList.toggle('long', type === 'TXT');
    document.querySelector('#dns-value-help').textContent = hint[2];
    for (const [field, show] of [['priority', ['MX', 'SRV'].includes(type)], ['weight', type === 'SRV'], ['port', type === 'SRV'], ['flags', type === 'CAA'], ['tag', type === 'CAA']]) document.querySelector(__concat(__concat('#dns-', field), '-field')).hidden = !show;
  }
  if (target.id === 'db-engine') {
    const serviceId = dbModel.serviceId(target.value);
    host.paint(document.querySelector('#db-user-choice'), __view(V302, [__join(state.databaseUsers.filter(user => user.serviceId === serviceId).map(user => __view(V301, [e(user.id), e(user.name)])), '')]));
    document.querySelector('#db-new-account-fields').hidden = false;
  }
  if (target.id === 'db-user-choice') document.querySelector('#db-new-account-fields').hidden = !!target.value;
  if (target.id === 'new-user-engine') host.paint(document.querySelector('#new-user-database'), __view(V304, [__join(state.databases.filter(db => db.engine === target.value).map(db => __view(V303, [e(db.id), e(db.database)])), '')]));
  if (target.id === 'permission-role') document.querySelector('#custom-privileges').hidden = target.value !== 'custom';
  if (target.dataset.remoteService) {
    document.querySelector(__concat('#remote-sources-', target.dataset.remoteService)).hidden = target.value !== 'direct';
    target.closest('form').querySelectorAll('.db-network-option').forEach(option => option.classList.toggle('selected', option.querySelector('input').checked));
  }
  if (target.dataset.dbConnect) {
    const db = dbModel.databaseFor(state, target.dataset.dbConnect),
      userId = document.querySelector('#db-connect-user').value,
      method = document.querySelector('#db-connect-method').value;
    if (modal.open) dbConnect(db.id, userId, method);else host.paint(main.querySelector('.panel.pad'), connectionPanel(db, userId, method));
  }
  if (event.target.id === 'project-root-choice' && wizard) {
    wizard.rootConfirmed = true;
    changeZipRoot(event.target.value);
  }
  if (event.target.id === 'project-upload') readProjectUpload(event.target.files[0]);
  if (event.target.id === 'fm-upload') uploadManagerArchive(event.target.files[0]);
  if (event.target.id === 'add-custom-domain') document.querySelector('#custom-domain-field').hidden = !event.target.checked;
  if (event.target.dataset.runtimePrefix) {
    const prefix = event.target.dataset.runtimePrefix;
    document.querySelector(__template(["#", "-command-field"], [prefix])).hidden = event.target.value === 'file';
    document.querySelector(__template(["#", "-file-field"], [prefix])).hidden = event.target.value !== 'file';
  }
  if (event.target.id === 'deploy-root' && wizard?.source === 'zip') changeZipRoot(event.target.value);
  if (event.target.id === 'cron-schedule-preset' && event.target.value !== 'custom') document.querySelector('#cron-expression').value = event.target.value;
  if (event.target.id === 'media-upload') uploadFiles(event.target.files);
});
host.listen(document, 'submit', async event => {
  event.preventDefault();
  const form = event.target;
  const values = Object.fromEntries(new FormData(form));
  if (form.dataset.opsForm) {
    await workflows.submit(form, values);
    return;
  }
  if (form.dataset.explorerForm) {
    await explorer.submit(form, values);
    return;
  }
  if (form.classList.contains('db-remote-form')) {
    try {
      dbModel.setRemote(state, form.dataset.service, values);
      save();
      render();
      toast('Demo access settings saved. No server ports were changed.');
    } catch (error) {
      formError(form, error.message);
    }
    return;
  }
  switch (form.id) {
    case 'fm-address-form':
      openManagedFolder(values.path);
      break;
    case 'fm-extract-form':
      try {
        await finishExtraction(form.dataset.id, values.path);
      } catch (error) {
        formError(form, error.message);
      }
      break;
    case 'new-db-form':
      {
        try {
          const created = dbModel.createDatabase(state, {
            name: values.name,
            engine: values.engine,
            userId: values.userId,
            username: values.username,
            password: values.password,
            role: values.role
          });
          addActivity('database', created.database.database, 'created', __concat(created.database.engine, ' · Database and user'));
          save();
          closeModal();
          ui.dbDetailTab = 'overview';
          location.hash = __template(["databases/", ""], [created.database.id]);
          render();
          dbConnect(created.database.id, created.user.id);
          toast('Database and user access created in demo workspace.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'db-user-form':
      {
        try {
          const db = values.databaseId ? dbModel.databaseFor(state, values.databaseId) : null;
          if (db && db.engine !== values.engine) throw new Error('Select a database from the same engine.');
          const user = dbModel.createUser(state, values);
          if (db) dbModel.grant(state, user.id, db.id, values.role);
          save();
          closeModal();
          render();
          toast('Database user created.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'db-permission-form':
    case 'db-assign-form':
      {
        try {
          const userId = form.dataset.user || values.userId;
          dbModel.grant(state, userId, form.dataset.database, values.role, new FormData(form).getAll('privileges'));
          save();
          closeModal();
          render();
          toast('Database privileges saved.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'db-user-access-form':
      {
        try {
          const user = dbModel.userFor(state, form.dataset.user);
          for (const db of state.databases.filter(item => item.serviceId === user.serviceId)) {
            const role = values[__concat('access-', db.id)];
            if (role === 'none') dbModel.revoke(state, user.id, db.id);else if (role && role !== 'custom') dbModel.grant(state, user.id, db.id, role);
          }
          save();
          closeModal();
          render();
          toast('User database access updated.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'db-password-form':
      try {
        dbModel.resetPassword(state, form.dataset.user, values.password);
        save();
        closeModal();
        render();
        toast('Demo password updated. Redeploy linked applications.');
      } catch (error) {
        formError(form, error.message);
      }
      break;
    case 'db-link-form':
      try {
        dbModel.linkApplication(state, form.dataset.database, values.userId, values.appId, values.variable);
        save();
        closeModal();
        render();
        toast('Application variable saved. Redeploy to apply it.');
      } catch (error) {
        formError(form, error.message);
      }
      break;
    case 'new-domain-form':
      {
        try {
          let zone;
          if (form.dataset.mode === 'attach') {
            const hostname = domainModel.hostname(values.name);
            if (state.domains.some(route => route.name === hostname)) throw new Error('This address already exists. Open Manage to change its destination.');
            const target = {
              kind: 'application',
              appId: form.dataset.app
            };
            const address = domainModel.attachHostname(state, hostname, target);
            zone = domainModel.zoneFor(state, address.zoneId);
          } else {
            const hostname = domainModel.hostname(values.name),
              existing = state.domains.find(address => address.name === hostname);
            zone = domainModel.addZone(state, {
              name: hostname,
              dnsMode: 'managed',
              www: false,
              destination: existing?.destination || {
                kind: 'none'
              }
            });
          }
          addActivity('globe', values.name, 'added', 'Domain setup');
          save();
          closeModal();
          if (zone) openDomainZone(zone.id);else {
            location.hash = 'domains';
            render();
          }
          toast(form.dataset.mode === 'attach' ? 'Address connected in this demo. Review its DNS setup.' : 'Domain added. Connect an application whenever you’re ready.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'subdomain-form':
      {
        try {
          domainModel.addSubdomain(state, form.dataset.zone, values.label, {
            kind: 'none'
          });
          save();
          closeModal();
          openDomainZone(form.dataset.zone, 'subdomains');
          toast('Subdomain created. Use Configure to connect an application when ready.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'domain-destination-form':
      {
        try {
          const route = domainModel.assign(state, form.dataset.id, readDestination(values));
          if (values.primary && route.destination.kind === 'application') domainModel.makePrimary(state, route.id);
          save();
          closeModal();
          render();
          toast('Address destination saved in this demo.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'domain-routing-form':
      {
        try {
          const zone = domainModel.zoneFor(state, form.dataset.zone);
          if (!zone) throw new Error('Domain not found.');
          const root = zoneRoutes(zone).find(address => address.name === zone.name),
            target = readDestination(values);
          const address = root ? domainModel.assign(state, root.id, target) : domainModel.attachHostname(state, zone.name, target);
          if (values.primary && address.destination.kind === 'application') domainModel.makePrimary(state, address.id);
          save();
          render();
          toast('Domain destination saved in this demo.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'domain-settings-form':
      {
        try {
          domainModel.setDnsMode(state, form.dataset.zone, values.dnsMode);
          save();
          render();
          toast('DNS hosting saved. Review the connection instructions.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'ssl-request-form':
      {
        try {
          const result = domainModel.requestSSL(state, form.dataset.zone, {
            selectedIds: new FormData(form).getAll('names'),
            autoRenew: !!values.autoRenew,
            forceHTTPS: !!values.forceHTTPS
          });
          save();
          render();
          toast(result.ok ? 'Example SSL certificate installed. Renewal and HTTPS preferences saved.' : 'Certificate request needs attention. Review the setup issues below.', result.ok ? 'success' : 'error');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'ssl-custom-form':
      {
        if (values.certificate?.trim() !== SSL_DEMO_CERT || values.privateKey?.trim() !== SSL_DEMO_KEY || values.chain?.trim() && values.chain.trim() !== SSL_DEMO_CHAIN) {
          formError(form, 'Use Fill sample certificate. This prototype does not accept real certificate or private key material.');
          return;
        }
        try {
          domainModel.installCustomSSL(state, form.dataset.zone, {
            selectedIds: new FormData(form).getAll('names'),
            forceHTTPS: !!values.forceHTTPS
          });
          save();
          closeModal();
          ui.zoneTab = 'ssl';
          render();
          toast('Sample custom certificate installation preview saved.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'dns-record-form':
      {
        try {
          const zone = domainModel.zoneFor(state, form.dataset.zone);
          if (zone?.dnsMode !== 'managed') throw new Error('This domain’s DNS is managed elsewhere.');
          const record = domainModel.normalizeRecord(state, {
            ...values,
            zoneId: form.dataset.zone
          }, form.dataset.record);
          if (record.type === 'NS' && record.name === '@') throw new Error('Platform nameservers are configured at server level. Use NS records here for child zones.');
          reviewDnsChange(record, form.dataset.record);
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'new-cron-form':
      {
        if (!values.name.trim() || !values.command.trim()) {
          formError(form, 'Enter a job name and a command.');
          return;
        }
        if (!validCron(values.schedule)) {
          formError(form, 'Enter a valid five-part cron expression, such as 0 2 * * *.');
          return;
        }
        const selectedApp = state.apps.find(app => app.name === values.app);
        if (!selectedApp) {
          formError(form, 'Choose an existing application.');
          return;
        }
        const schedule = values.schedule.trim().replace(/\s+/g, ' ');
        state.jobs.push({
          id: uid('job'),
          name: values.name.trim(),
          command: values.command.trim(),
          app: values.app,
          appId: state.apps.find(app => app.name === values.app)?.id || '',
          schedule,
          label: schedules[schedule] || 'Custom schedule · UTC',
          enabled: true,
          last: 'Not run yet',
          result: 'Pending'
        });
        save();
        closeModal();
        render();
        toast('Cron job added to demo workspace.');
        break;
      }
    case 'env-form':
      {
        const app = state.apps.find(a => a.id === form.dataset.id);
        const key = values.key.trim();
        if (!/^[_a-zA-Z][_a-zA-Z0-9]*$/.test(key)) {
          formError(form, 'Use a valid variable name, such as DATABASE_URL.');
          return;
        }
        if (app.env.some(v => v.key === key)) {
          formError(form, 'This variable already exists. Choose a different name.');
          return;
        }
        app.env.push({
          key,
          value: values.value
        });
        save();
        closeModal();
        render();
        toast('Variable saved. Redeploy to apply changes.');
        break;
      }
    case 'storage-key-form':
      {
        const permissions = new FormData(form).getAll('permissions');
        if (!values.name.trim() || !permissions.length) {
          formError(form, 'Enter a name and choose at least one permission.');
          return;
        }
        const token = __concat('demo_storage_', crypto.randomUUID().replaceAll('-', ''));
        const key = {
          id: uid('storage-key'),
          name: values.name.trim(),
          permissions,
          token,
          revoked: false
        };
        state.storageKeys.push(key);
        save();
        host.paint(document.querySelector('#storage-key-output'), __view(V305, [e(token), e(token), ic('copy'), e(token)]));
        toast('Demo API credential created.');
        break;
      }
    case 'media-link-form':
      {
        const file = state.media.find(f => f.id === form.dataset.id);
        const token = typeof crypto.randomUUID === 'function' ? crypto.randomUUID().replaceAll('-', '') : Math.random().toString(36).slice(2);
        const expires = __concat(Math.floor(Date.now() / 1000), Number(values.expiry));
        const link = __template(["https://media.example.com/", "?token=demo_", "&expires=", ""], [__join((file.path || __concat('/', file.name)).replace(/^\/storage\//, '').replace(/^\//, '').split('/').map(encodeURIComponent), '/'), token, expires]);
        host.paint(document.querySelector('#token-output'), __view(V306, [e(link), e(link), ic('copy'), e(Number(values.expiry) === 3600 ? '1 hour' : Number(values.expiry) === 86400 ? '24 hours' : '7 days')]));
        break;
      }
    case 'runtime-settings':
      {
        const app = state.apps.find(item => item.id === form.dataset.id);
        const config = {
          ...readRuntime('runtime'),
          source: app.source,
          runtime: app.runtime || 'node'
        };
        if (['docker', 'static'].includes(config.runtime)) config.startCommand = app.startCommand;
        const error = validateRuntime(config);
        if (error) {
          formError(form, error);
          return;
        }
        Object.assign(app, config);
        if (app.source === 'folder') app.serverPath = config.rootFolder;
        save();
        render();
        toast('Runtime settings saved. Redeploy to apply changes.');
        break;
      }
    case 'server-settings':
      if (!values.serverName.trim()) {
        formError(form, 'Enter a server name.');
        return;
      }
      state.serverName = values.serverName.trim();
      save();
      render();
      toast('Server name saved in demo workspace.');
      break;
    case 'app-settings':
      {
        try {
          platformModel.saveGitSource(state, form.dataset.id, {
            ...values,
            autoDeploy: !!values.autoDeploy
          });
          save();
          render();
          toast('Source and automatic deployment preferences saved.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'app-general-form':
      {
        try {
          const app = platformModel.renameApplication(state, form.dataset.id, values.name);
          addActivity('settings', app.name, 'settings updated', 'Application identity');
          save();
          render();
          toast('Application renamed. Its automatic URL stays the same.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'app-policy-form':
      {
        try {
          platformModel.saveRuntimePolicy(state, form.dataset.id, {
            ...values,
            restartOnFailure: !!values.restartOnFailure
          });
          save();
          render();
          toast('Availability preferences saved. Redeploy to apply them.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'app-delete-form':
      {
        try {
          const removed = platformModel.deleteApplication(state, form.dataset.id, values.confirmation);
          addActivity('trash', removed.app.name, 'deleted', __concat(removed.pausedJobs, ' jobs paused; databases and files kept'));
          save();
          closeModal();
          location.hash = 'applications';
          render();
          toast('Application removed. Domains are unassigned; databases and files are kept.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'workspace-general-form':
      {
        try {
          const product = values.productName ? consoleBindings.PlatformOperations.validProductName(values.productName) : brand.name;
          platformModel.saveWorkspace(state, values);
          state.workspace.productName = product;
          brand.use(product);
          consoleBindings.PlatformOperations.audit(state, 'workspace.updated', state.workspace.name, 'Platform name and workspace settings');
          save();
          render();
          toast('Workspace updated.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'workspace-webhook-form':
      {
        try {
          platformModel.saveWebhook(state, {
            ...values,
            enabled: !!values.enabled,
            events: new FormData(form).getAll('events')
          });
          save();
          render();
          toast('Demo webhook configuration saved. No requests were sent.');
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'api-token-form':
      {
        try {
          const created = platformModel.createAPIToken(state, {
            ...values,
            scopes: new FormData(form).getAll('scopes')
          });
          save();
          showAPIToken(created.secret);
        } catch (error) {
          formError(form, error.message);
        }
        break;
      }
    case 'cron-assign-form':
      {
        const job = state.jobs.find(item => item.id === form.dataset.id),
          app = platformModel.appFor(state, values.appId);
        if (!job || !app) {
          formError(form, 'Choose an existing application.');
          break;
        }
        job.appId = app.id;
        job.app = app.name;
        job.enabled = false;
        save();
        closeModal();
        render();
        toast('Application assigned. Enable the schedule when ready.');
        break;
      }
  }
});
function hideMobileNav() {
  document.querySelector('#sidebar').classList.remove('open');
  document.querySelector('#mobile-scrim').classList.remove('open');
  document.querySelector('[data-action="mobile-menu"]').setAttribute('aria-expanded', 'false');
}
host.listen(document.querySelector('#mobile-scrim'), 'click', hideMobileNav);
host.listen(modal, 'cancel', event => {
  if (deploymentInProgress || fileOperationInProgress) event.preventDefault();else {
    releasePreviewScreen(document.querySelector('#application-preview-modal'));
    explorer.releaseURLs();
    clearCertificateInputs();
    workflows.clearTransient();
    surfaces.hideHint();
    host.releaseModal(modal);
    wizard = null;
  }
});
host.listen(modal, 'click', event => {
  if (event.target !== modal) return;
  const rect = modal.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeModal();
});
host.listen(document, 'keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (!deploymentInProgress && !fileOperationInProgress) openSearch();
  }
  if (event.key === 'Escape') hideMobileNav();
  if (event.target.id === 'global-search' && event.key === 'ArrowDown') {
    event.preventDefault();
    modal.querySelector('.search-result')?.focus();
  }
  if (event.target.classList.contains('search-result') && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    const options = [...modal.querySelectorAll('.search-result')];
    const i = options.indexOf(event.target);
    options[__concat(__concat(i, event.key === 'ArrowDown' ? 1 : -1), options.length) % options.length]?.focus();
  }
});
host.listen(window, 'storage', event => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  try {
    const next = JSON.parse(event.newValue);
    if (next?.version !== 1) return;
    state = next;
    hydrateApps();
    if (route()[0] !== 'editor' && !modal.open && !deploymentInProgress && !fileOperationInProgress) render();
  } catch {}
});
host.listen(window, 'hashchange', () => {
  if (restoringEditorRoute) {
    restoringEditorRoute = false;
    return;
  }
  if (fileEditor.session?.dirty && location.hash !== lastHash && !window.confirm('Discard unsaved file changes? Save or download the file first to keep your edits.')) {
    restoringEditorRoute = true;
    location.hash = lastHash;
    return;
  }
  lastHash = location.hash;
  const [page, id, tab, logId] = route();
  ui.detailTab = page === 'applications' && appTabs.includes(tab) ? tab : 'overview';
  if (page === 'applications' && tab === 'logs') {
    ui.logSource = logId ? 'deployment' : 'runtime';
    ui.logDeploymentId = logId || '';
    ui.logSearch = '';
    ui.logLevel = 'all';
  }
  if (page === 'settings') ui.workspaceTab = workspaceSections[id] ? id : 'general';
  ui.dbDetailTab = 'overview';
  ui.zoneTab = ui.pendingZoneTab || 'overview';
  ui.pendingZoneTab = null;
  hideMobileNav();
  render();
  window.scrollTo({
    top: 0,
    behavior: 'instant'
  });
});
document.querySelectorAll('[data-icon]').forEach(node => {
  host.paint(node, ic(node.dataset.icon));
});
render();
return {
  render,
  action,
  get state() {
    return state;
  },
  get ui() {
    return ui;
  },
  get wizard() {
    return wizard;
  },
  workflows,
  explorer,
  fileEditor,
  startWizard,
  applicationLifecycle,
  appDetail,
  databases,
  databaseDetail,
  domains,
  domainDetail,
  settings,
  applicationLogs,
  confirmDeleteApplication,
  readProjectUpload,
  sampleProjectFile,
  runDeployment,
  selectServerFolder,
  startFromServerFolder,
  dbAdmin
};
}
