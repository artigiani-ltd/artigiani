# First launch on Cloudflare Pages

Use the existing **artigiani** project. You can finish steps 1–6 while the domain transfer is pending. Tick each box after the check passes.

| What you want to see                     | GitHub branch | Address after setup                                                        |
| ---------------------------------------- | ------------- | -------------------------------------------------------------------------- |
| A change you are testing                 | `development` | [development.artigiani.pages.dev](https://development.artigiani.pages.dev) |
| The release before connecting the domain | `main`        | [artigiani.pages.dev](https://artigiani.pages.dev)                         |
| The public website                       | `main`        | [artigiani.design](https://artigiani.design)                               |

**Preview** is a test copy. **Production** is the release served by the project's main address and any connected custom domains. Both can be visited by anyone who knows the URL unless you [restrict preview access](https://developers.cloudflare.com/pages/configuration/preview-deployments/). Turning off Google indexing does not make a site private.

## Part A — Prepare the site now

### 1. Find the existing project

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com/). Choose the account that owns Artigiani.
2. Open **Workers & Pages > artigiani > Deployments**. If the project is missing, check the account before creating anything.
3. Open the latest successful Production deployment. Save its URL, branch and commit ID (the short code identifying a specific version).
4. Open **Settings > Build**. Record the current branch settings. Check that the repository is [artigiani-ltd/artigiani](https://github.com/artigiani-ltd/artigiani) and compare the build settings below. Keep working settings that already match.

| Setting                | Value                               |
| ---------------------- | ----------------------------------- |
| Framework preset       | None                                |
| Root directory         | Leave blank for the repository root |
| Build command          | `pnpm check:pages`                  |
| Build output directory | `out`                               |
| Build tools            | Node.js 22 and pnpm 11.24.0         |

- [ ] I can open the current deployment and know which branch built it.

### 2. Prepare the two sets of variables

1. In **artigiani > Settings > Variables and Secrets**, select **Preview**. Use **Add** for a missing entry or edit the existing one. Enter each name and value separately, without quotation marks.
2. Choose **Encrypt** for these entries. This project uses [wrangler.jsonc](../wrangler.jsonc), which can replace plain dashboard variables during a Git build. The website address and public widget key will still be visible in the built site.
3. Save the changes. Select **Production** and repeat using the last column. Keep existing working credentials if you already have them. Never paste private keys into GitHub, screenshots or this document.

| Name                             | Preview                                            | Production before launch                             |
| -------------------------------- | -------------------------------------------------- | ---------------------------------------------------- |
| `SITE_URL`                       | `https://development.artigiani.pages.dev`          | `https://artigiani.design`                           |
| `SITE_INDEXABLE`                 | `false`                                            | `false`                                              |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public widget key                                  | Public widget key                                    |
| `TURNSTILE_SECRET_KEY`           | Matching private widget key                        | Matching private widget key                          |
| `RESEND_API_KEY`                 | Resend sending key                                 | Resend sending key                                   |
| `EMAIL_FROM`                     | `Artigiani <notifications@resend.dev>` for testing | `Artigiani <notifications@resend.dev>` until step 10 |
| `EMAIL_TO`                       | Resend account email                               | `info@artigiani.design`                              |

**Where to find the keys**

- Cloudflare Turnstile checks for spam. Open **Turnstile**, select the existing widget or choose **Add widget** and select **Managed**. Allow `artigiani.pages.dev` and `artigiani.design` so their subdomains are covered. Save and copy the site key and secret key from the same widget.
- [Resend](https://resend.com/api-keys) sends the inquiry. If you need a new key, choose **Create API Key** and grant sending access. Its test sender can only deliver to the email registered with Resend. See [email setup](cloudflare-pages.md#create-resend-and-test-delivery).

- [ ] Both environments have the required entries. Indexing is off in both. [Changes take effect on the next deployment](https://developers.cloudflare.com/pages/configuration/build-configuration/).

### 3. Set the branches before merging the release

1. Confirm [main and development exist on GitHub](https://github.com/artigiani-ltd/artigiani/branches). Leave the public domain disconnected until step 9.
2. Open **Workers & Pages > artigiani > Settings > Build > Branch control**.
3. Under **Production branch**, choose `main`. Enable automatic production branch deployments.
4. Under **Preview branch**, select **Custom branches**. Include only `development`. Leave exclusions empty. Save.
5. Reopen [Branch control](https://developers.cloudflare.com/pages/configuration/branch-build-controls/) and check the saved values. Changing the setting alone may leave the previous build visible.

- [ ] Production tracks `main`. Preview includes `development`. Neither branch has been merged by changing these settings.

### 4. Publish the test copy

1. Start each feature branch from `development`. Commit your reviewed changes and push the feature branch to GitHub.
2. In [GitHub > Pull requests](https://github.com/artigiani-ltd/artigiani/pulls), click **New pull request**. The **base** receives the changes. The **compare** branch supplies them.
3. Choose **base** `development` and **compare** your feature branch. For this launch the feature branch is `feature/standalone-cloudflare-site`. Review **Files changed**, create the pull request and wait for the checks to pass. Merge after approval.
4. Open **Cloudflare > Workers & Pages > artigiani > Deployments**. Find the new **Preview** build for `development`. Wait for **Success** and open the deployment. The [branch URL](https://development.artigiani.pages.dev) becomes available after the first successful preview build.
5. Open both languages, an artwork and the contact form. Open [preview robots.txt](https://development.artigiani.pages.dev/robots.txt) and look for `Disallow: /`. Submit an approved test inquiry with an address you control. Check the testing inbox and click **Reply** without sending.

- [ ] The preview shows the latest changes. The reply draft addresses the visitor. If a check fails, fix it on a feature branch and repeat this step.

### 5. Publish the approved release to Pages

1. Open the [release comparison on GitHub](https://github.com/artigiani-ltd/artigiani/compare/main...development). Verify **base** `main` and **compare** `development`. Check that all changes belong in the release.
2. Create the pull request. Wait for checks and approval, then merge. This merge triggers the Production build.
3. In **Deployments**, open the new **Production** entry. Match its commit ID to the latest commit on `main`. Check the build log if it failed.
4. Visit [artigiani.pages.dev](https://artigiani.pages.dev) in a private browser window. Test the menu, images, downloads and form layout. The main Pages address uses **Production** settings. Use the development preview for test messages until the sender switch in step 10.

- [ ] The correct release is visible and [robots.txt](https://artigiani.pages.dev/robots.txt) still says `Disallow: /`.

### 6. Pause before switching the domain

Save the successful release URL. Confirm you can sign in to the domain registrar (where the domain is managed), Cloudflare, Resend and the business inbox. If the domain transfer is still pending, stop here. The Pages site remains available.

- [ ] I have access to the domain and a working `info@artigiani.design` mailbox or a mail provider ready to activate it.

## Part B — Connect the domain and launch

### 7. Activate the domain in Cloudflare

1. In the Cloudflare account that owns the Pages project, open **Domains > artigiani.design**. If missing, add the domain and follow the DNS scan. DNS records tell browsers and email systems where to go.
2. Before changing nameservers, export the current DNS records from the provider that manages them. Compare them with **DNS > Records** in Cloudflare. Check every mail and verification record with your email provider. A scan can miss records.
3. Keep mail server hostnames set to **DNS only** (gray cloud). Preserve the receiving **MX** records and the email authentication records (SPF, DKIM and DMARC). If the mailbox depends on a service that will be disconnected, set up replacement email service first.
4. If Cloudflare already shows **Active**, skip the nameserver change. Otherwise follow [Cloudflare's nameserver instructions](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/). Check DNSSEC with the registrar before switching. Copy the exact pair of nameservers shown for this domain into the registrar's nameserver settings. Wait for **Active**. Restore DNSSEC protection after activation if applicable.
5. From another mailbox, send an approved test to `info@artigiani.design`. Open that inbox and reply. Confirm both messages arrive.

- [ ] Cloudflare shows **Active** and ordinary email works in both directions. Resolve any mail problem before continuing.

### 8. Verify the sending domain before launch

1. Open [Resend > Domains](https://resend.com/domains). Add `artigiani.design` as a sending domain, or open it if already configured.
2. In **Cloudflare > artigiani.design > DNS > Records > Add record**, enter each record shown by Resend. Copy the type, name, value and priority exactly. Check the resulting hostname ends in `artigiani.design` only once. Keep the mailbox's existing MX records intact. See [Resend domain verification](https://resend.com/docs/dashboard/domains/introduction).
3. In Resend, start verification and wait for **Verified**. Confirm the production API key can send from this domain.

Cloudflare uses Production settings for the main Pages address even before the custom domain is connected. Both `artigiani.design` and `www.artigiani.design` send to **info@artigiani.design**. For `artigiani.pages.dev`, set `EMAIL_TO` in Production to **info@artigiani.design**. Branch previews use the test inbox in Preview.

- [ ] Resend shows **Verified**. Keep the temporary sender until the official deployment. It can only deliver to the registered Resend account address.

### 9. Point visitors to the new site

**This is the public switch.** The website becomes accessible even while indexing is off.

1. Open **Workers & Pages > artigiani > Custom domains > Set up a custom domain**. Enter `artigiani.design` without `https://`. Continue, review the proposed DNS change and activate it.
2. Repeat for `www.artigiani.design`. If a record conflicts, verify it belongs to the website before replacing it. Keep unrelated DNS records. Follow [Pages custom domain setup](https://developers.cloudflare.com/pages/configuration/custom-domains/).
3. Wait for both domains to show **Active**. Visit each over HTTPS and check for certificate warnings.
4. Open **artigiani.design > Rules > Overview**. Check existing redirects first. If needed, select **Create rule > Redirect Rule**. Name it `Artigiani HTTPS and www`. Choose **Custom filter expression > Edit expression** and paste the following.

   ```text
   (http.request.method in {"GET" "HEAD"} and (http.host eq "www.artigiani.design" or (http.host eq "artigiani.design" and not ssl)))
   ```

5. Under URL redirect, choose **Dynamic**. Enter `concat("https://artigiani.design", http.request.uri.path)`. Select **301**, enable **Preserve query string** and deploy the [redirect rule](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/).
6. Open `http://www.artigiani.design/contact?test=1`. The final address should be `https://artigiani.design/contact?test=1`. Also check `https://artigiani.design/it` opens the Italian homepage.

- [ ] Both addresses work and visitors land on the secure website without losing the page they requested.

### 10. Switch the sender after the official deployment and test replies

- [ ] Once `artigiani.design` is live and Resend shows **Verified**, open **Workers & Pages > artigiani > Settings > Variables and Secrets > Production**. Change `EMAIL_FROM` from `Artigiani <notifications@resend.dev>` to `Artigiani <notifications@artigiani.design>`. Save and leave Preview unchanged.
- [ ] Under **Deployments**, open the latest successful `main` deployment. Select **Retry deployment** and wait for **Success** before testing.

1. With the inbox owner's approval, open [the public contact form](https://artigiani.design/contact). Use an email you control and a unique subject such as `Launch test 01`.
2. Note the time, submit once and wait for confirmation. The success message means Resend accepted the inquiry. Check the actual inbox to measure arrival time.
3. Open the inquiry in `info@artigiani.design`. Click the mail app's **Reply** and check your test address appears in **To**. Discard the draft. Try **Reply to inquiry** inside the email and check the address and subject.

- [ ] The inquiry arrived in the correct inbox and both reply options address the person who filled in the form.

### 11. Allow Google to index the public site

1. In the Pages project's **Settings > Variables and Secrets**, select **Production**. Confirm `SITE_URL=https://artigiani.design`. Change `SITE_INDEXABLE` to `true`, save and rebuild the latest `main` deployment as in step 10. Leave Preview set to `false`.
2. Open [production robots.txt](https://artigiani.design/robots.txt). Expect `Allow: /` and a link to [sitemap.xml](https://artigiani.design/sitemap.xml). Check the sitemap lists English and Italian pages on `https://artigiani.design`. Recheck that the preview still says `Disallow: /`.
3. In [Google Search Console](https://search.google.com/search-console), choose the `artigiani.design` property. If missing, add a Domain property and follow the DNS verification instructions. Open **Sitemaps**, submit `https://artigiani.design/sitemap.xml` and complete the [SEO checklist](seo-todo.md).

- [ ] Public pages allow indexing. Preview remains excluded. The sitemap has been submitted.

## If something goes wrong

| Symptom                            | First thing to check                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| No preview URL                     | Check the branch spelling and the latest Preview build. The alias appears after a successful deployment.                                                                                                                                                                                                                                                                       |
| Build fails                        | Open the failed deployment's build log. Find the first error and check the environment for that branch. Fix the cause before retrying.                                                                                                                                                                                                                                         |
| Verification never finishes        | Check the widget's allowed hostnames and matching keys in the affected environment. Rebuild after changes.                                                                                                                                                                                                                                                                     |
| Form succeeds but mail is missing  | Check the hostname, then Resend's email log for the recipient and delivery status. Check spam and mailbox filters before submitting again.                                                                                                                                                                                                                                     |
| Public site breaks after a release | In **Deployments > All deployments**, open the three-dot menu on a known working Production release and select **Rollback to this deployment**. Verify the site and form. [A Pages rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/) does not restore DNS or email settings. If there is no earlier working release, fix the issue and deploy again. |

## Future releases

Start from `development`, work on a feature branch and repeat steps 4 and 5. After launch, **merging into main publishes to the public domain**. Test both languages and the contact page after each release. Keep production indexing enabled.

For local checks, use Node.js 22 and the pnpm version in [package.json](../package.json). Run `pnpm install --frozen-lockfile`, then `pnpm check:pages` from the repository root. GitHub Actions runs `pnpm check`. For local credentials and email troubleshooting, see [Cloudflare Pages and inquiry email](cloudflare-pages.md).
