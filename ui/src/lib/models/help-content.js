
export function initialize(consoleBindings,host={}){
const location=host.location;
const fields = {
  'application name': 'A friendly name for this application. It also suggests the initial app URL.',
  'framework': 'Identified from the project files. Advanced overrides are only needed for a different deployment recipe.',
  'node.js version': 'The Node.js runtime used by this application. Match the supported version in your project.',
  'application root folder': 'The folder containing this application’s manifest or entry point. Use a nested folder for a monorepo.',
  'how should the application start?': 'Use the project’s start command, or select a Node.js startup file under Advanced settings.',
  'start command': 'The command that starts the long-running application process, such as npm start or your container command.',
  'startup file': 'A path relative to the application root, such as server.js. Generated build outputs are verified during the server build.',
  'build command': 'Runs before the release is started. A build can create files that were not included in the uploaded source.',
  'repository': 'The connected source repository. Changing it affects future deployments.',
  'deployment branch': 'Pushes to this Git branch can create deployments when automatic deployment is enabled.',
  'root directory': 'The directory used as the application’s source root. It must stay within your authorised project files.',
  'environment variable': 'A named setting available to the application. Apply changes with a new deployment.',
  'port': 'The port the application listens on inside its container. The reverse proxy handles the public HTTPS address.',
  'health check path': 'An application URL path that the server checks before treating a release as healthy.',
  'memory limit': 'The container’s memory budget. This becomes an enforced limit when the server agent is integrated.',
  'domain name': 'A domain you own. Add it here, then follow the DNS instructions to connect it.',
  'domain or subdomain': 'An address you own for this application, such as example.com or api.example.com.',
  'subdomain': 'Enter only the prefix, such as api. The parent domain is already selected.',
  'where is dns managed?': 'Use platform nameservers or keep your existing DNS provider. This preference does not change your registrar automatically.',
  'where should dns be managed?': 'Choose who publishes authoritative DNS for this domain. Connection instructions follow after saving.',
  'what should this address open?': 'Choose an application, protected files or a redirect. You can leave the destination unassigned.',
  'database name': 'The logical database inside a MySQL or PostgreSQL service. Databases can share an engine service.',
  'database user': 'An account with permissions for selected databases. It is separate from your dashboard login.',
  'username': 'The account name for the service shown in this form. Its permissions are managed separately.',
  'password': 'Choose a strong password. You can reveal it with the eye control. Mailbox and setup passwords are not saved in this prototype.',
  'confirm password': 'Enter the same password again to catch typing errors.',
  'access level': 'Permissions apply to the selected database. Custom privileges allow a more specific role.',
  'privileges': 'Grant only the database operations this account needs. Removing a grant can affect connected applications.',
  'allowed ip addresses': 'Only these addresses or networks may reach a direct database endpoint. TLS and service policy still apply.',
  'mailbox name': 'The part before @, such as hello. This mailbox belongs to the domain selected here.',
  'quota (mb)': 'The maximum storage planned for this mailbox, in megabytes. The installed mail service enforces the quota.',
  'forward to': 'New messages are forwarded to this address when the mail service applies the rule. Forwarding loops are rejected.',
  'filter engine': 'Select the self-hosted spam-filter service. Saving the policy does not install or start it.',
  'sensitivity': 'Stricter filtering can quarantine more legitimate mail. Review quarantined messages when the service is enabled.',
  'allow senders / domains': 'Trusted sender addresses or domains, one per line. Do not add the same entry to the block list.',
  'block senders / domains': 'Sender addresses or domains to block, one per line. Review the policy before enabling it.',
  'task name': 'A short label describing the scheduled work. The application and command are configured below.',
  'command': 'Runs inside the selected application’s runtime. Use the command that your Node.js, Python, PHP or container project provides.',
  'repeat': 'Choose a familiar repeat pattern. Use a custom expression for schedules that need more control.',
  'timezone': 'Schedule times are interpreted in this timezone, including the next-run preview.',
  'cron expression': 'Five fields: minute, hour, day of month, month and day of week. The preview shows when it would run.',
  'timeout (seconds)': 'How long a task may run before the server worker stops it. This is a preference until the scheduler is connected.',
  'retries after failure': 'Additional attempts after a failed task. The scheduler must enforce retries and avoid overlapping runs.',
  'key id': 'The SSH key’s filename under the Linux user’s .ssh directory. Reserved SSH configuration filenames cannot be used.',
  'linux user': 'The non-root operating-system account this key belongs to. A key or API token does not automatically grant root access.',
  'comment': 'An optional description, such as the device or purpose of this SSH key.',
  'key size': 'RSA key size in bits. Larger keys take longer to generate. The default is 3072 bits.',
  'private key passphrase': 'Protects the encrypted private-key download. Save it separately; the platform cannot recover it.',
  'new export passphrase': 'Encrypts the new private-key export. The source file’s existing passphrase is entered separately.',
  'existing passphrase': 'Unlocks the source private key for import. Leave it empty only for an unencrypted source.',
  'key to import': 'Public keys identify a user. Supported RSA private imports produce an encrypted export held only in this tab.',
  'key file': 'Read locally in this browser. Private material is not uploaded or written to persistent browser storage.',
  'workspace name': 'A friendly label for this workspace. It does not change application URLs or filesystem paths.',
  'platform name': 'The display name used across navigation, page titles and guidance.',
  'server name': 'A friendly label for the VPS. It does not change the Linux hostname or DNS.',
  'webhook url': 'The HTTPS endpoint that will receive selected events after backend integration.',
  'token name': 'A label to recognise this API credential. The secret is displayed once; only its metadata is saved.',
  'expires after': 'The credential stops being valid after this period when real authentication is connected.',
  'your name': 'The display name for the owner account. This is separate from Linux users and mailbox accounts.',
  'email address': 'The administrator’s sign-in identity. Creating the real account requires the server authentication service.',
  'dashboard domain': 'The address used to open this control panel, such as panel.example.com. It is separate from your hosted application domains.',
  'folder name': 'A name inside the current file area. Project files and protected stored files have separate roots.',
  'destination folder': 'The folder receiving the selected files. ZIP extraction never overwrites existing entries.',
  'language': 'Detected from the filename and content. Override the selection when a file needs a different highlighting mode.'
};
const columns = {
  TTL: 'How long DNS resolvers may cache this record before requesting an updated answer.',
  MAILBOX: 'The mailbox account. Open Manage to change it inside its parent domain.',
  QUOTA: 'The storage allowance for this mailbox.',
  DOMAIN: 'The domain owning this resource.',
  STATUS: 'The resource’s current reported state. Live verification depends on the server integration.',
  WEBMAIL: 'Open the custom mailbox interface in a separate tab.',
  FINGERPRINT: 'A SHA-256 identifier for the SSH public key. Compare it before authorising a device.',
  'KEY ID': 'The key filename under its Linux user’s .ssh folder.',
  COMMENT: 'An optional description of the key or resource.',
  SIZE: 'The key size in bits, or file size in the File manager.',
  PERMISSIONS: 'The permitted actions or planned Linux file mode. Real enforcement is performed on the server.',
  EXPIRES: 'When this credential, certificate or session stops being valid.',
  CONNECTION: 'Whether the address is connected in this prototype. Real DNS and destination checks require the server.',
  SSL: 'HTTPS certificate state for this address. Certificate management is available under the domain’s SSL & HTTPS tab.'
};
const readOnly = {
  Status: 'The latest reported state for this resource. Live health checks require the server agent.',
  Source: 'Where the deployed code came from: a repository, uploaded archive or prepared folder.',
  Version: 'The identifier for this specific release. Deployment history keeps releases separate.',
  Duration: 'How long the deployment took, including its preparation and build steps.',
  Runtime: 'The process or container recipe used to start this application.',
  SSL: 'HTTPS protects this address. Certificate management is available under the domain’s SSL & HTTPS tab.',
  CPU: 'The processor allocation for this VPS. Container limits are enforced by the server.',
  Memory: 'The RAM available to the server or allocated to this application.',
  Storage: 'Disk capacity for applications, databases, files and releases.'
};
const navigation = {
  applications: 'Deploy and manage websites, backends and containers.',
  files: 'Project files, protected stored files and managed SSH home entries.',
  databases: 'Databases, users, scoped privileges and remote-access preferences.',
  domains: 'Domains, subdomains, DNS, HTTPS and domain email.',
  email: 'All mailboxes, forwarding rules, spam policies and mail services.',
  cron: 'Scheduled tasks that run in an application’s environment.',
  access: 'Linux SSH keys and scoped terminal sessions.',
  monitoring: 'Illustrative server resource usage and health.',
  deployments: 'Release history across applications.',
  activity: 'Browser-local history of administrative actions.',
  settings: 'Workspace identity, dashboard address, security and integrations.'
};
function text(label, kind = 'field') {
  return kind === 'column' ? columns[label] || '' : kind === 'navigation' ? navigation[label] || '' : fields[String(label).trim().replace(/\s+/g, ' ').toLowerCase()] || '';
}
function addHint(node, message, label) {
  if (!message || node.dataset?.helpReady || node.querySelector?.('[data-help-trigger]')) return;
  const mark = document.createElement('span');
  mark.className = 'help-dot';
  mark.textContent = '?';
  mark.tabIndex = 0;
  mark.setAttribute('role', 'button');
  mark.setAttribute('aria-label', 'Help: ' + label);
  mark.dataset.tooltip = message;
  mark.dataset.helpTrigger = 'true';
  node.append(mark);
  node.dataset.helpReady = 'true';
}
function apply(root = document) {
  root.querySelectorAll('.field>label,.code-toolbar>label').forEach(label => addHint(label, text(label.textContent), label.textContent.trim()));
  root.querySelectorAll('th:not(.sr-only)').forEach(th => {
    const label = th.textContent.trim();
    let description = text(label, 'column');
    if (th.closest('.dns-record-table')) description = {
      TYPE: 'A/AAAA point to an IP, CNAME is an alias, MX routes mail and TXT carries verification or policy data.',
      NAME: 'Use @ for the main domain or a subdomain prefix, such as api.',
      VALUE: 'The destination or text published by this DNS record.',
      TTL: columns.TTL
    }[label] || description;
    if (th.closest('.ssh-table') && label === 'TYPE') description = 'The SSH key algorithm: RSA, Ed25519 or ECDSA.';
    addHint(th, description, label);
  });
  root.querySelectorAll('.setting-readonly-row>span:first-child,.detail-row>span:first-child').forEach(label => addHint(label, readOnly[label.textContent.trim()], label.textContent.trim()));
  root.querySelectorAll('[data-page]').forEach(link => {
    const description = text(link.dataset.page, 'navigation');
    if (description && !link.dataset.tooltip) link.dataset.tooltip = description;
  });
}
consoleBindings.PlatformHelp = Object.freeze({
  text,
  apply
});
}
