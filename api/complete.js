import { createVercelCompleteHandler } from "netlify-cms-oauth-provider-node";

// Exchanges the GitHub authorization code for an access token and
// completes the handshake with the Decap CMS admin panel.
// Configuration is read from environment variables (see README / Vercel env vars).
export default createVercelCompleteHandler({}, { useEnv: true });
