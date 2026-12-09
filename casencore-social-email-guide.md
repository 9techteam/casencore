# CaseNCore — Email, WhatsApp, Social Media & Ads Guide

**Created:** December 9, 2026  
**Business:** CaseNCore (Custom Gaming PCs, Creator Workstations, Dev Machines & Corporate Office Setups)  
**Domain:** `casencore.com` (Registrar: Hostinger | Hosting/Email: NameHero cPanel)  
**Primary Email:** `info@casencore.com`  
**Business WhatsApp:** `+92 371 2439616` (configured in `app/contact.ts`)  
**Website Routes:** `/`, `/builds`, `/business`, `/consultation`, `/products`, `/products/[slug]`, `/pc-builder`, `/pc-builder/pdf`

---

## 1. Domain, Hosting & Email Setup (Completed)

### 1.1 NameHero cPanel Addon Domain Setup
- **Domain type:** `Registered Domain` -> `casencore.com`
- **Share document root:** Unchecked (kept separate from `9techhosting.com`)
- **Document Root:** Separate folder (`casencore.com` outside `public_html` is cleaner and avoids `.htaccess` conflicts; `public_html/casencore` also works)
- **Future Subdomain (`shop.casencore.com`):**
  - On NameHero: go to **Domains -> Create a New Domain**, enter `shop.casencore.com`, keep **Share document root** unchecked, and submit.
  - On another host (e.g., Shopify/Vercel): point only the `shop` `A` or `CNAME` record in DNS Zone — main domain `casencore.com` and `info@casencore.com` remain unaffected.

### 1.2 Hostinger Nameservers & DNS Verification
- **Nameservers set on Hostinger:**
  - `ns222.cloudwebhosting.com`
  - `ns223.cloudwebhosting.com`
- **Verified Live DNS Records (via `8.8.8.8` / `1.1.1.1`):**
  - `A`: `198.175.150.40`
  - `MX`: `0 casencore.com`
  - `SPF (TXT)`: `v=spf1 +a +mx +ip4:198.175.150.40 include:_spf.cloudwebhosting.com ~all`
  - `DKIM`: `default._domainkey.casencore.com` (2048-bit RSA valid)
  - `DMARC`: `_dmarc.casencore.com` -> `v=DMARC1; p=none;`
- **How to check propagation anytime:**
  - Web: `dnschecker.org` (check `A`, `MX`, `NS`)
  - Windows PowerShell/CMD: `nslookup -type=MX casencore.com 8.8.8.8`

### 1.3 SSL & Email Deliverability
- **AutoSSL:** Run **cPanel -> Security -> SSL/TLS Status -> Run AutoSSL** (especially for `casencore.com`, `www.casencore.com`, `mail.casencore.com`, `webmail.casencore.com`, `autoconfig.casencore.com`, `autodiscover.casencore.com`).
- **Mail-Tester Score:** **`9.6 / 10`** ("Wow! Perfect, you can send")
  - SPF: `PASS` | DKIM: `PASS` | DMARC: `PASS` | rDNS: `smtp-out8.cloudwebhosting.com` | Blocklists: `0 / 20`
  - Only `-0.559` deduction: `FROM_FMBLA_NEWDOM` (domain registered within last 7 days — clears naturally over 7–14 days).
- **Important Spam / Junk Tips:**
  1. Set **Display Name** to `CaseNCore` in Roundcube (**Settings -> Identities -> `info@casencore.com`**).
  2. Avoid sending 2-word `"Test email / Test message"` emails from a new domain; warm up by exchanging real multi-line replies with Gmail and clicking **Report not spam** if needed.
  3. In **cPanel -> Email -> Spam Filters**, keep **Auto-Delete Spam OFF** (so incoming verification emails from Meta/clients aren't permanently deleted if flagged) and keep Spam Threshold Score at `5`.
  4. Optional: Create a forwarder `sales@casencore.com` -> `info@casencore.com` in **cPanel -> Forwarders**, and connect `info@casencore.com` to your phone Gmail/Mail app using **cPanel -> Email Accounts -> Connect Devices**.

---

## 2. WhatsApp Business Setup (`+92 371 2439616`)

### 2.1 App & Business Profile
- Install **WhatsApp Business** (green icon with **B**) on the primary phone and verify `+92 371 2439616`.
- Go to **Settings / Tools -> Business profile**:
  - **Profile Photo:** `cnc-logo.png` (square crop)
  - **Cover Photo:** Dark custom PC studio / gaming tower photo
  - **Business Name:** `CaseNCore`
  - **Category:** `Computer Store` (or `Computers & Internet Website`)
  - **Email:** `info@casencore.com`
  - **Website:** `https://casencore.com`
  - **Business Hours & City/Address:** Set actual working hours and city/pickup details
  - **Description:**
    ```text
    Custom Gaming PCs, Creator Workstations, Development Machines & Corporate Office Setups.
    Built to order with verified parts compatibility & consultation.

    • Gaming & Streaming PCs
    • Video Editing / 3D Workstations
    • Office PC Rollouts (B2B)
    • Component Upgrades & Guidance

    Share your use-case, budget, or PC Builder PDF for today's quote!
    ```

### 2.2 Greeting & Away Messages
> **Important:** Greeting and Away messages are **NOT visible on WhatsApp Web or Desktop**. Set them on the **Primary Phone's WhatsApp Business app** -> bottom **Tools** tab (or `⋮ -> Business tools`) -> scroll down to **Messaging**.

- **Greeting Message** (Recipients: `Everyone not in address book` or `Everyone`):
  ```text
  Assalam-o-Alaikum! Welcome to *CaseNCore* 🖥️

  Please share:
  1) Your main use (Gaming / Editing / Dev / Office)
  2) Budget range (or attach your PC Builder PDF / parts list)
  3) Your city

  Our team will check latest stock & share a custom quote shortly!
  ```

- **Away Message** (Schedule: `Outside of business hours`):
  ```text
  Thanks for contacting *CaseNCore*! We are currently offline and will reply during business hours.

  Meanwhile, please leave your budget & requirements (or attach your PC Builder PDF) so we can prepare your quote first thing when we're back.
  ```

### 2.3 Quick Replies (`Tools -> Quick replies`)
- `/gaming`
  > For a custom Gaming PC quote, please share: 1) Which games & resolution (1080p / 1440p)? 2) Your budget range? We'll recommend the best balanced CPU + GPU build with today's pricing.
- `/workstation`
  > For a Creator / Dev Workstation, share the main software you use (Premiere, After Effects, Blender, AI/ML, Docker, etc.) and your budget so we can optimize CPU, GPU, RAM & storage.
- `/office`
  > For Corporate / Office PC rollouts, please share: 1) Number of PCs needed 2) Department usage (Admin, Accounts, Design, Dev) 3) City. We provide consistent specs & B2B quotes.
- `/pdf`
  > If you used our Custom PC Builder on the website, please attach the downloaded `casencore-pc-build.pdf` here — we'll verify stock, cooling fit, and share today's price quote.
- `/warranty`
  > All brand-new components carry official/local distributor warranty as per each part's terms. Complete builds are assembled, cable-managed, and stress-tested before delivery.

### 2.4 Labels & Catalog
- **Labels:** `New Lead`, `Quote Sent`, `Follow Up`, `Confirmed Build`, `Corporate / B2B`
- **Catalog (Price blank — "Message for today's custom quote"):**
  1. Custom Gaming PCs
  2. Creator & 3D Workstations
  3. Development & AI Systems
  4. Corporate Office PC Setups
  5. Component Upgrades (GPU / RAM / NVMe / PSU)

---

## 3. Facebook Page, Instagram Business & Meta Business Portfolio (Next Steps)

### 3.1 Facebook Page & Instagram Business
1. Create a **Facebook Page** named **`CaseNCore`** (Category: `Computer Store` / `Computer Company`).
   - Use `cnc-logo.png` as DP and a clean PC build cover banner.
   - Set CTA button to **Send WhatsApp Message** (`+92 371 2439616`).
2. Create an **Instagram Account** (e.g., `@casencore` / `@casencore.pk`) using `info@casencore.com` (keep Gmail as backup/recovery).
   - Go to **Settings -> Switch to Professional Account -> Business** *(choose Business, not Creator)*.
3. Connect **Facebook Page <-> Instagram <-> WhatsApp Business** via Facebook Page **Settings -> Linked Accounts**.

### 3.2 Meta Business Portfolio (Before Running Ads)
1. Go to `business.facebook.com` and create a **Meta Business Portfolio** named `CaseNCore`.
2. Add/claim inside the portfolio:
   - Facebook Page
   - Instagram Business Account
   - WhatsApp Business Account
   - New **Ad Account** (select Currency `PKR` or `USD` carefully — cannot be changed later; Time Zone: `Asia/Karachi`).
3. Turn ON **2-Factor Authentication (2FA)** on the personal Facebook account managing the portfolio.
4. Add an international-enabled Visa/Mastercard debit/credit card in Billing when ready for ads.

---

## 4. Content Warm-Up (2–3 Weeks Before Ads)
Post 10–15 quality pieces so visitors see an active, trustworthy brand before paid ads start:
- **9:16 Build Reels** (IG Reels, FB Reels, WhatsApp Status): PC assembly time-lapses, cable management, GPU installs, airflow/thermal checks (matches the homepage Build Reels showcase).
- **Educational & Workload Carousels:** Gaming PC vs Editing Workstation, Office PC Rollouts (`/business`), AM4 vs AM5 guide, PSU selection tips.
- **Completed Build Proof:** Crisp photos + parts summary with *"DM or WhatsApp for today's build quote"*.
- **Daily WhatsApp Status:** 1–2 updates daily (stock, builds in progress, benchmarks) to re-engage warm leads.

---

## 5. Website Launch & Meta Ads Plan (After Deployment)

### 5.1 Website Integrations Once `casencore.com` Is Live
- Add `https://casencore.com` (and `/pc-builder`) to Instagram Bio, Facebook Page, and WhatsApp Business Profile.
- Add Facebook & Instagram links to the website header/footer/contact (`app/site-chrome.tsx` / `app/contact.ts`).
- Install **Meta Pixel** and track key conversion events:
  - WhatsApp button clicks
  - PC Builder PDF downloads (`/pc-builder/pdf`)
  - Consultation form submissions (`/consultation`)

### 5.2 Meta Ads Manager Strategy (Avoid "Boost Post")
Always create campaigns inside **Meta Ads Manager** (`adsmanager.facebook.com`):
1. **Campaign 1 — Click-to-WhatsApp (Fastest Leads):**
   - Objective: **Engagement** (Messaging Apps -> WhatsApp) or **Leads** (WhatsApp).
   - Creative: 15–30s 9:16 PC Build Reel with strong 3-second hook + CTA to WhatsApp.
2. **Campaign 2 — B2B / Corporate Offices:**
   - Separate Ad Set targeting business owners / founders / IT managers for bulk office setups (`/business` or WhatsApp).
3. **Campaign 3 — Website Traffic & Retargeting (After Pixel Is Live):**
   - Drive traffic to `/pc-builder` or `/builds`, then retarget visitors who didn't message yet.
4. **Testing Rule:** Test 2–3 creatives at a small daily budget for 5–7 days; scale only the creative bringing quality WhatsApp inquiries at the lowest cost.
