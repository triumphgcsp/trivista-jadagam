# Publishing this code on GitHub

The site uses the Swiss Ephemeris under the AGPL licence, so the full source code must be public,
and the site footer must link to it. Do this once before going live.

## 1. Create the repository (in your browser)

1. Sign in at https://github.com and click **New repository** (the **+** at the top right).
2. Name it, for example `trivista-jadagam`.
3. Choose **Public**. Do not tick "Add a README" or "Add a licence"; this folder already has both.
4. Click **Create repository**.

## 2. Upload the files

**Easiest (browser only):**

1. Unzip `jadagam-portal-deploy.zip` on your computer.
2. On the new repository page, click **uploading an existing file**.
3. Open the `jadagam-portal` folder, select everything inside it (including the `api`, `engine`, `web`,
   `tests` and `tools` folders) and drag it onto the page.
4. Write a short message such as `First version` and click **Commit changes**.

**With git (if you have it installed):**

```bash
cd jadagam-portal
git init
git add .
git commit -m "First version"
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/trivista-jadagam.git
git push -u origin main
```

## 3. Link the site to the code

Copy the repository address, for example `https://github.com/YOUR-ACCOUNT/trivista-jadagam`, and set it
as `SOURCE_URL` where the site runs:

- **VPS:** in the `.env` file, set `SOURCE_URL=...`, then run `docker compose up -d`.
- **Cloud Run:** add `--set-env-vars SOURCE_URL=...` to the deploy command (see DEPLOY.md).
- **Render:** Environment → add `SOURCE_URL`.

The "Source code" link then appears in the site footer.

## Never upload

- The `.env` file (it holds your own settings). `.gitignore` already keeps it out when you use git;
  when uploading in the browser, simply don't drag it in.
- Passwords, keys or customer data of any kind.

## Updating the code later

Upload the changed files again in the browser (GitHub replaces files with the same name),
or with git: `git add . && git commit -m "Update" && git push`.
