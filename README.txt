VARAD.OS 3.0 — starter project
================================

Included
- index.html: responsive single-page app
- supabase/schema.sql: optional cloud workspace table with row-level security
- supabase/functions/ai-chat/index.ts: secure server-side AI endpoint
- manifest.json and sw.js: installable PWA shell

IMPORTANT STATUS
This is a deployable starter source package, not a live hosted service.
CA Space, Story Studio, Materials & Notes, Schedule, Tasks and local backup work in-browser.
Data is stored in the browser's localStorage by default. It is not automatically synced to cloud.
AI replies work only after the Supabase Edge Function is deployed and configured with a valid provider API key.
Never put an API key in index.html or any browser-side setting.

GitHub upload
1. Extract this ZIP on your device.
2. Upload the CONTENTS of the extracted folder to the repository root (not the ZIP itself).
3. Commit the upload.
4. In GitHub repository Settings > Pages, choose Deploy from a branch, branch main, folder /(root).
5. Save and wait for the Pages URL.

AI setup (adult/guardian assistance may be needed for account and billing)
1. Create a Supabase project.
2. Deploy supabase/functions/ai-chat as an Edge Function.
3. Add OPENAI_API_KEY as a Supabase server-side secret. Optionally set OPENAI_MODEL.
4. Copy the deployed function URL into VARAD.OS Settings > AI Edge Function URL.
5. Test with a harmless question. Usage may incur separate API charges.

Cloud sync
The SQL schema is only the secure table foundation. This starter UI does not yet implement authenticated cloud sync. Do not treat browser-local data as cloud-backed. A later authenticated sync implementation is required before claiming cross-device sync.

PWA
The app can be installed from a supported browser after deployment. For best results serve over HTTPS.
