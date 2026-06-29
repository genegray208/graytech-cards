# Gray Tech Co — Digital Business Cards

Two dark/techy cards (Gene & Kaila), a password-protected admin to edit them
live and grab each QR code, all powered by your existing Supabase project.

## Files
| File | What it is |
|---|---|
| `index.html` | The **customer-facing card**. `index.html?c=gene` or `?c=kaila`. |
| `admin.html` | **Admin** — log in, edit either card, grab/download each QR. |
| `config.js` | Public settings (Supabase URL + publishable key, card defaults). |
| `card-common.js` | Shared rendering + Supabase logic. |
| `supabase-setup.sql` | One-time database setup. |
| `logo.png` | Your GT logo. |

---

## One-time setup (≈10 min)

### 1. Create the database table
1. Go to **supabase.com → your project (bicsykjntwcckaqbxdiv)**.
2. Left sidebar → **SQL Editor** → **New query**.
3. Open `supabase-setup.sql`, copy everything, paste, click **Run**.
   - This creates the `business_card` table, locks it down (public can read,
     only logged-in admins can edit), and seeds Gene's & Kaila's cards.

### 2. Create your admin login(s)
1. Supabase → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter an email + password (e.g. your email + a strong password). Tick
   **Auto Confirm User**. Repeat for Kaila if she wants her own login.
3. That email + password is what you type into `admin.html`.

### 3. Test locally
- Open `admin.html`, sign in. Edit a field — the preview updates live.
- Click **Save changes**, then refresh `index.html?c=gene` — your edit shows.

---

## Going live (GitHub Pages)
1. Create a GitHub repo and upload all these files (keep them in the repo root).
2. Repo → **Settings → Pages** → Source: **Deploy from branch** → `main` / `root`.
3. After ~1 min you get a URL like `https://YOURNAME.github.io/REPO/`.
4. Open `config.js` and set:
   ```js
   PUBLIC_BASE_URL: "https://YOURNAME.github.io/REPO/",
   ```
   Commit that change. Now the QR codes in the admin point at the live cards.

> The QR codes encode the card URL, so you can reprint cards anytime — the QR
> never changes even when you edit the card details. Edits go live instantly.

---

## Adding more cards later
In `config.js`, add another entry under `CARDS` (e.g. `mike: { ... }`), then it
appears as a new tab in the admin automatically. Its URL is `index.html?c=mike`.
