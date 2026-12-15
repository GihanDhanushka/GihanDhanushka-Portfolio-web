# Cloudflare Email Service Worker

Handles submissions from the portfolio "Write a message" form using Cloudflare's native Email Service (`send_email` binding).

## Setup & Deployment

1. **Onboard your domain in Cloudflare**
   - In the Cloudflare dashboard, go to **Compute > Email Service > Email Sending** and select **Onboard Domain** to configure the required DNS records (MX, SPF, DKIM, DMARC).
   - If you are on the Workers Free plan, ensure `gihandhanushka2003@gmail.com` is added as a verified destination address in your Cloudflare account.

2. **Configure `wrangler.jsonc`**
   - Update `FROM_EMAIL` to an address on your onboarded Cloudflare domain (for example, `contact@gihandhanushka.com`).
   - Update `ALLOWED_ORIGINS` if you serve the portfolio from a custom domain.

3. **Deploy the Worker**
   ```bash
   cd cloudflare-worker
   npx wrangler login
   npx wrangler deploy
   ```
   Copy the deployed Worker URL (for example, `https://portfolio-contact-email.<subdomain>.workers.dev`).

4. **Connect the Portfolio Frontend**
   - For local development, create `.env.local` in the repository root:
     ```env
     VITE_CONTACT_ENDPOINT=https://portfolio-contact-email.<subdomain>.workers.dev
     ```
   - For GitHub Pages deployment, add `VITE_CONTACT_ENDPOINT` as a GitHub Repository Variable under **Settings > Secrets and variables > Actions > Variables**.
