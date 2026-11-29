import { createVercelBeginHandler } from "netlify-cms-oauth-provider-node";

// Redirects the user to GitHub to start the OAuth flow.
// Configuration is read from environment variables (see README / Vercel env vars).
export default createVercelBeginHandler({}, { useEnv: true });
