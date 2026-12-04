# Open Arbor v2.2 Production Deployment Guide (Cloud Run)

- **Canonical Repository:** `https://github.com/Arboracle-Ecosystem/openarbor.git`
- **Primary Domain Target:** `https://openarbor.org` (Google Cloud Run service `openarbor` in `us-central1`)
- **Build Output Directory:** `out/`
- **Runtime Dependencies:** Zero (`AGPL-3.0-only` engine / `CC0-1.0` schemas and data, 100% client-side execution)

## 1. Local Multi-Page Build and 4/4 Bioregional Parity Verification

Run the static bundler, MCP verification suite, ordinance validator, and CLI-vs-browser parity gate locally before publishing:

```bash
cd /home/george/Myceliate_Master/UNDERSTORY/arboracle-ecosystem/openarbor

# 1. Bundle multi-page web portal, schemas, open datasets, and static docs into out/
npm run build:web
npm run build:docs

# 2. Run core deterministic test suite, docs suite, soil suite, MCP stdio suite, and ordinance schema checks
npm test
npm run test:soil
npm run test:mcp
npm run validate:ordinances

# 3. Verify 4/4 bioregional parity (84/84 metrics across TX and OR; writes deploy/VERIFICATION.md)
npm run verify:parity
node tests/verify_masterwork_100x.mjs
```

### Static Build Output (`out/`)

| Artifact Path | Role |
| :--- | :--- |
| `out/index.html` | Open Arbor (`openarbor.org`) root landing and Open Arbor Alliance portal |
| `out/demo/index.html` | Interactive 3-mode Open Arbor field engine, Sanctuary rollup, and badge minter |
| `out/tools/index.html` | 41-tool Open-Source Forestry and Arboriculture Workbench |
| `out/ordinances/index.html` | 8-city Municipal Ordinance Commons and live Draft 2020-12 schema validator |
| `out/mcp/index.html` | Unified 9-tool Model Context Protocol (`MCP`) server playground and JSON-RPC 2.0 inspector |
| `out/spec/index.html` | `RAP-Spec v2.0` 10-section evidentiary reference and 200-year Heartwood Vault specification |
| `out/boundary/index.html` | Determination, Zero-CRM Record Boundary, and Dual-License (`AGPL-3.0-only` / `CC0-1.0`) contract |
| `out/docs/**` | Static documentation portal built from `docs/manifest.json` (`web/build-docs.mjs`) |
| `out/cases/**` | 5-case bioregional field gallery index and static pre-rendered case determination pages |
| `out/methods/index.html` | Executable proof and falsifiability verification ledger |
| `out/openarbor-bundle.js` | Self-contained ESM bundle (`src/core/*` + TX/OR ordinances + 41-tool catalog + schemas + UI) |
| `out/styles.css` | Sunlight Field (`light`) and Canopy Dark (`dark`) stylesheet using `light-dark()` |
| `out/manifest.webmanifest` | PWA web application manifest |
| `out/sw.js` | Offline-first service worker cache shell |
| `out/icons/*` | PWA and brand icon PNG assets |
| `out/schemas/*.json` | Published Draft 2020-12 JSON Schemas served with `Access-Control-Allow-Origin: *` |
| `out/data/**/*.json` | Published municipal ordinance datasets and 41-tool forestry catalog |
| `out/agents/openarbor-steward/*` | Portable Steward Agent Pack (`SKILL.md`, `AGENTS.md`, `claude-agent.md`, `hermes-steward.yaml`, `README.md`) |
| `out/LICENSE`, `out/LICENSE-DATA`, `out/NOTICE`, `out/CONTRIBUTING.md`, `out/docs/LAYERS.md` | Published license, attribution, contributor, and 3-layer governance documents (`text/plain; charset=utf-8`) |

## 2. Google Cloud Run Deployment (`openarbor.org`)

The root `Dockerfile` performs a two-stage build. Stage 1 (`node:20-alpine`) runs `npm ci`, `npm run build:web`, `npm run build:docs`, `npm test`, `npm run test:soil`, `npm run test:mcp`, `npm run validate:ordinances`, `npm run verify:parity`, and `node tests/verify_masterwork_100x.mjs`. Stage 2 (`nginx:1.27-alpine`) copies `deploy/nginx.conf` and `/app/out/` to `/usr/share/nginx/html` on port `8080`.

Per governance policy, remote Cloud Run deploys require explicit operator confirmation:

```bash
cd /home/george/Myceliate_Master/UNDERSTORY/arboracle-ecosystem/openarbor

# Option A: Build and deploy via Google Cloud Build (cloudbuild.yaml)
gcloud builds submit --config cloudbuild.yaml .

# Option B: Direct source deploy to Cloud Run in us-central1
gcloud run deploy openarbor \
  --source . \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

To map or verify the custom domain `openarbor.org` on the Cloud Run service:

```bash
gcloud beta run domain-mappings list --region us-central1
```
