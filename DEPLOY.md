# Deploying the TRIVISTA Jadagam portal

The whole site runs as one Docker container: the web pages, the API and the PDF generator. Visitors need no login. They enter their birth details and can download their jadagam PDF for free. Birth details are not stored anywhere.

## Which option to choose

| Option | Monthly cost | Server to manage | Notes |
| --- | --- | --- | --- |
| **A. Google Cloud Run** (recommended) | Free within Google's monthly free allowance, then pay per use | No | Scales to zero when idle; Mumbai region; needs a Google account with billing enabled |
| B. Your own server (VPS) | About ₹527 (Getwebup 4 GB, Mumbai) | Yes | Fixed price, full control, pay in rupees |
| C. Render.com | About US$7 for the smallest paid plan | No | The free plan has only 512 MB and sleeps when idle; PDFs may fail on it |

Cloud Run's free allowance each month is 180,000 vCPU-seconds, 360,000 GiB-seconds and 2 million requests ([Cloud Run pricing](https://cloud.google.com/run/pricing)). A chart takes well under a second and a PDF about 2 to 3 seconds, so a small or medium site usually stays inside it. The Mumbai region (asia-south1) uses up the allowance a little faster than US regions.

## Option A: Google Cloud Run (lowest cost, everything in the browser)

You need only a web browser and a Google account. Google asks for a payment card to enable billing, but you are charged only for use beyond the free allowance.

1. Go to [console.cloud.google.com](https://console.cloud.google.com), create a project (for example `trivista-jadagam`), and enable billing for it when asked.
2. Click the **Cloud Shell** icon (`>_`) at the top right. A terminal opens in the browser.
3. In Cloud Shell, open the **⋮** menu, choose **Upload**, and upload `jadagam-portal-deploy.zip`.
4. Paste these commands:
   ```bash
   unzip -q jadagam-portal-deploy.zip && cd jadagam-portal
   gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
   gcloud run deploy trivista-jadagam --source . --region asia-south1 \
     --allow-unauthenticated --memory 1Gi --cpu 1 --concurrency 20 \
     --min-instances 0 --max-instances 3 \
     --set-env-vars PDF_CONCURRENCY=2,SOURCE_URL=https://github.com/triumphgcsp/trivista-jadagam
   ```
   Answer **Y** if it asks to create a repository. The build takes about 5 to 8 minutes.
5. At the end it prints a link like `https://trivista-jadagam-xxxxx.a.run.app`. That is your live site, already on HTTPS. Share it.
6. To use your own domain, follow Google's guide for mapping a custom domain to Cloud Run. Firebase Hosting in front of the service is the usual free way to do this.

`--max-instances 3` caps the cost if traffic spikes. To set a spending alert, go to **Billing > Budgets & alerts**.

**Updating the site later:** upload the new zip and run the same `gcloud run deploy` command.

## Option B: your own server (VPS)

One small server runs the whole site on your domain, with free HTTPS. Visitors switch language with the buttons at the top; the logo, the menus, the results and the PDF all change to that language.

**Which VPS to buy** (prices checked December 2026; confirm on the provider's site before paying):

| Provider | Plan | Region | Price per month | Notes |
|---|---|---|---|---|
| **Getwebup** (best value) | 2 vCPU, 4 GB RAM | Mumbai or Noida | about ₹527 incl. GST | Pay in rupees with UPI or Indian cards |
| Vultr | 2 GB RAM | Mumbai, Bangalore, Delhi | about $10–12 | Card or PayPal; Indian cards sometimes fail |
| DigitalOcean | 2 GB RAM | Bangalore | about $12 | Card or PayPal |
| AWS Lightsail | 2 GB RAM | Mumbai | about $12 | Needs an AWS account |

Choose at least 2 GB RAM, because making PDFs runs a browser in the background. Choose Ubuntu 24.04 as the operating system.

**Steps:**

1. In your domain's DNS settings, add an **A record** that points your domain (and `www`, if you want it) to the server's IP address.
2. Log in to the server and install Docker:
   ```bash
   curl -fsSL https://get.docker.com | sh
   ```
3. Copy `jadagam-portal-deploy.zip` to the server, then unzip it:
   ```bash
   unzip jadagam-portal-deploy.zip && cd jadagam-portal
   ```
4. Create the settings file and enter your domain and source-code link:
   ```bash
   cp .env.example .env
   nano .env
   ```
   Set `DOMAIN=trivista.in` (or `DOMAIN=trivista.in, www.trivista.in` for both). Set `SOURCE_URL` to the public GitHub page of this code; the AGPL licence requires it.
5. Start the site:
   ```bash
   docker compose up -d --build
   ```
   The first build takes about 5 minutes. Caddy then gets the HTTPS certificate automatically.
6. Open `https://your-domain` to check the site. Then check `https://your-domain/healthz`, which should show `{"ok":true}`.

**Updating the site later:** copy the new files to the server, then run `docker compose up -d --build` again.

**Checking logs:** `docker compose logs -f app`

## Option C: Render.com (no server to manage)

1. Put this code in a GitHub repository.
2. In Render, choose **New > Blueprint** and select the repository. Render reads `render.yaml`.
3. Set `SOURCE_URL` to the repository's link, then deploy.
4. Under **Settings > Custom Domains**, add your domain and follow Render's DNS instructions.

Use the Starter plan or higher. The free plan sleeps when idle and has too little memory for PDF generation.

## Settings

| Variable | Default | Meaning |
| --- | --- | --- |
| `DOMAIN` | localhost | Your domain (Option B only) |
| `SOURCE_URL` | empty | Public link to the source code, shown in the footer (required by the AGPL) |
| `PDF_PER_MINUTE` | 6 | Most PDFs one visitor can download per minute, per worker process |
| `PDF_CONCURRENCY` | 2 | Most PDFs made at the same time, per worker process |
| `WORKERS` | 1 | Number of server processes; use 2 on a VPS with 2 GB or more |

## Before announcing it publicly

- [ ] The predictions are still **sample texts**. Replace them with the astrologer's texts in `engine/predictions.py` (Tamil, English) and `engine/lang_extra.py` (Telugu, Kannada, Malayalam, Hindi), or keep the "sample" notice that each page shows.
- [ ] Have an astrologer confirm the porutham rules, the numerology table and the Tamil month rule.
- [ ] Publish the source code and set `SOURCE_URL`, as the Swiss Ephemeris AGPL licence requires.
- [ ] Add a privacy policy and terms page. The site does not store birth data, but a written policy is still needed under India's DPDP Act.
- [ ] Test a few known horoscopes against a printed jadagam.
