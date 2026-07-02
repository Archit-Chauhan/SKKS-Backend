# SKKS Saraswati Vidya Mandir — API (Backend)

Express + Mongoose REST API for the SKKS Saraswati Vidya Mandir CMS. It stores all site content in
a single MongoDB document with **`draft`** and **`published`** copies, exposes a JWT-protected admin
API, handles Cloudinary image uploads, and triggers the frontend's on-demand revalidation on publish.

- **This repo (backend):** <https://github.com/Archit-Chauhan/SKKS-Backend.git> → deploys to **Render**
- **Frontend repo:** <https://github.com/Archit-Chauhan/SKKS.git> → deploys to **Vercel**

---

## Tech
Node.js, Express, Mongoose, JWT (single seeded admin), bcryptjs, Cloudinary (multer memory storage),
`helmet`, CORS allow-list, login rate-limiting, `sanitize-html` for rich text.

## Content model & workflow
One singleton document (collection `sitecontents`) holds `draft`, `published`, and `publishHistory`.
Admin edits write to `draft`; the public site reads `published`; publishing copies `draft → published`.

| Endpoint | Auth | Purpose |
| --- | --- | --- |
| `POST /api/auth/login` | – | Returns a JWT for the seeded admin |
| `GET /api/content/live` | public | Returns **published** content |
| `GET /api/content/draft` | ✅ | Returns **draft** content |
| `PUT /api/content/draft` | ✅ | Deep-merge patch into draft (arrays replaced, rich text sanitized) |
| `POST /api/content/publish` | ✅ | Copies draft→published, logs history, calls the revalidate webhook |
| `POST /api/content/discard-draft` | ✅ | Resets draft to a copy of published |
| `POST /api/upload` | ✅ | Uploads an image to Cloudinary → `{ url }` (images only, ≤5 MB) |
| `GET /api/health` | public | Health check |

> Domestic bank details are **not** in this API — they are hardcoded in the frontend Donate
> component. This API never stores or serves those sensitive details.

## Structure
```
src/
  index.js                 # bootstrap (connect DB, listen)
  app.js                   # express app: helmet, cors, rate-limit, routes
  config/                  # db.js, cloudinary.js
  models/                  # Admin.js, SiteContent.js
  content/defaultContent.js# real seed content (About/Mission/Activities/Gallery/Donate/…)
  middleware/              # requireAuth.js, errorHandler.js
  utils/                   # deepMerge.js, sanitize.js, revalidate.js
  routes/                  # auth.js, content.js, upload.js
  seed/                    # seedAdmin.js, seedContent.js
scripts/devWithMemoryDb.js # local dev with an ephemeral in-memory MongoDB
```

## Local development
```bash
npm install
cp .env.example .env       # then edit values
```

**Quickest — no MongoDB install needed** (ephemeral in-memory DB, auto-seeds admin + content):
```bash
npm run dev:mem            # API on :5000, prints the admin email/password to use
```

**With a real MongoDB (local or Atlas):**
```bash
npm run seed               # seeds admin user + initial content
npm run dev                # nodemon, API on :5000
```
`npm run seed:content` won't overwrite existing published content unless run with `-- --force`.

## Environment variables (`.env`, and Render service env)
| Var | Example | Notes |
| --- | --- | --- |
| `PORT` | `5000` | Render sets this automatically |
| `MONGO_URI` | `mongodb+srv://…/skks` | Atlas connection string in production |
| `JWT_SECRET` | (long random string) | e.g. `openssl rand -hex 32` |
| `JWT_EXPIRES_IN` | `8h` | Token lifetime |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | | Used only by `npm run seed:admin` |
| `CLOUDINARY_CLOUD_NAME` / `_API_KEY` / `_API_SECRET` | | From the Cloudinary dashboard |
| `CLOUDINARY_FOLDER` | `skks` | Upload folder |
| `CLIENT_URL` | `https://your-app.vercel.app` | CORS origin + revalidation target |
| `REVALIDATE_SECRET` | (long random string) | **Must match the frontend's** |

## Deploy (Render)
1. New → **Web Service**, connect this repo (**Root Directory = repo root**).
2. Build command `npm install`; start command `npm start`.
3. Set the env vars above (`CLIENT_URL` = your Vercel URL; `REVALIDATE_SECRET` = same as the frontend).
4. After first deploy, open the Render **Shell** and run `npm run seed` to create the admin + content.
   > Free tier spins down after ~15 min idle (~30–50 s cold start on the next request).

## Publish → revalidation wiring
On publish this API `POST`s to `${CLIENT_URL}/api/revalidate` with `REVALIDATE_SECRET`; the Next.js
route validates it and regenerates the static public site. `REVALIDATE_SECRET` must be identical on
Render and Vercel, and `CLIENT_URL` must be the exact Vercel origin.

## Security notes
`helmet` headers; CORS restricted to `CLIENT_URL` (+ localhost in dev); login rate-limited
(10/15 min/IP); rich-text HTML sanitized before save; uploads validated (image MIME, ≤5 MB) and
stored on Cloudinary. No public signup; single admin seeded from env. To change the admin password,
re-run `npm run seed:admin` with a new `ADMIN_PASSWORD`.
