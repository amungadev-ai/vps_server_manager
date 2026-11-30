<script>
import View from '$lib/components/Value.svelte';
import { text as decodeText, attrs, routeHref } from '$lib/runtime/view.js';
export let p = [];
</script>
<p class="small muted">Explore a hosting console that brings server management and GitHub and ZIP deployments into one workspace.</p><div class="help-list"><div><View value={p[0]} /><span><strong>Try your first deployment</strong>Select New application, choose GitHub, Upload ZIP or Existing server folder, and complete the deployment flow. The ZIP option includes a sample backend.</span></div><div><View value={p[1]} /><span><strong>Explore your applications</strong>Open an application to start, stop or restart it, view application logs, upload an update, manage environment variables or connect domains.</span></div><div><View value={p[2]} /><span><strong>Make the workspace yours</strong>Add databases, upload an image, create DNS records and schedule a demo cron job.</span></div></div><div class="info-strip neutral"><View value={p[3]} />This is an HTML, CSS and JavaScript prototype. Server operations, GitHub integration and secure media delivery are simulated. Changes stay in your browser.</div>
