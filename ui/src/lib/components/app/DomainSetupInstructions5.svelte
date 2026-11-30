<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p>Keep your current nameservers. Open <strong><View value={p[0]} /></strong> at the service that already manages its DNS, then add or update these records.</p><ol class="dns-setup-steps"><li>Open DNS records at your existing provider.</li><li>Use the type, name and value shown below. @ means the main domain.</li><li>Save the records there, then return to review the connection.</li></ol><div class="domain-setup-records table-wrap"><table class="data-table"><thead><tr><th>TYPE</th><th>NAME</th><th>VALUE</th><th>TTL</th><th></th></tr></thead><tbody><View value={p[1]} /></tbody></table></div><p class="dns-record-preservation">Keep unrelated mail and verification records. Update conflicting website records only.</p>
