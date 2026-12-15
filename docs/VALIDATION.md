# Validation record â€” 2026-11-01

## Completed locally

- Existing source and ZIP found; all 68 selected baseline code/config/test files matched by SHA-256.
- Fresh independent PostgreSQL 18.6 QA cluster, dedicated api_sentinel_review database and non-superuser application role. No existing user database was used, copied, seeded or upgraded.
- Alembic upgrade through the new GET/HEAD restriction succeeded; `alembic check` reported no new upgrade operations.
- 106 backend tests passed (original 96 plus 10 new method-boundary cases). HTTP test targets use fixtures, MockTransport, mocked DNS/socket backends and controlled in-process servers. No live third-party endpoint was probed.
- 24 frontend tests passed. Production TypeScript/Vite build passed with the installed Node 24.19.0; CI targets Node 22 and has not run. Python runtime: 3.12.14.
- Ruff check passed after import ordering fixes; added Linux helpers reviewed/linted, not executed on Linux.
- npm ci used the lockfile, with lifecycle scripts disabled; frontend build still passed. npm audit: 0 reported advisories.
- PyPI JSON advisory metadata for all 35 pinned Python requirements: no listed advisories; all offered a Linux or platform-independent wheel. This is not an independent complete vulnerability audit or proof each Python/CPU combination installs.
- Browser reviewed with the candidate's fictional paused records: dark dashboard and light report captured without private profile/operational data.
- Publication file inventory and pattern scan reviewed; no active credentials found in included source. The test string `https://u:p@example.com` is an intentional rejection fixture, not an active secret.

## CI preparation and verified remote result

Workflow uses Ubuntu 24.04, Python 3.12, Node 22 and PostgreSQL 18, disposable CI-only credentials, monitoring disabled, explicit test database, migrations, Ruff, backend/frontend tests, schema check, frontend build and npm audit. Job timeout 15 minutes, contents:read and checkout persist-credentials:false. Official v7 action refs were resolved via GitHub API and pinned to commit SHAs; see ci.yml. Dependency images/packages remain versioned by tag/version, not container digest/package hashes.

Public code repository: https://github.com/wasatnight/api-sentinel . Code was published on main at commit 81e0521065e7c4fdae1110e851556e6123ca835f. The [first actual push workflow](https://github.com/wasatnight/api-sentinel/actions/runs/41297019150) completed successfully on 2026-11-01. All verification steps passed on Ubuntu 24.04: dependency installation, migrations, Ruff, 106 backend tests, schema check, 24 frontend tests, production build and npm audit. This is a real GitHub execution, separate from earlier local checks. Native WSL2 startup, the project Docker Compose path and Linux startup helper remain unverified. The CI PostgreSQL service did run in Docker on GitHub. WSL remains absent locally; installation would require owner-controlled administrator steps and potentially restart. No application deployment or Alignerr approval is claimed.

## Known remaining limits

Local app, no authentication/multiuser authorization, no email/webhook delivery, no automatic retention. Reference-art permissions, Alignerr eligibility require confirmation. The owner approved public wasatnight/api-sentinel and MIT licensing on 2026-11-01. The private HTTPCore adapter remains a dependency-coupling risk. An independent security/legal audit has not been performed.

## 2026-12-15 · StreamVox visual refresh

- Isolated working copy; original desktop installation, candidate runtime data and prior restoration archive preserved.
- Existing backend, data hooks and App business handlers unchanged.
- 24 frontend tests passed; TypeScript, local application build and GitHub Pages build passed.
- Pages entry paths, stylesheet references and self-hosted fonts checked by tests/pages-build.test.mjs.
- Browser reviewed all seven local routes, both themes, English/Spanish, the mobile drawer and simulated recovery from HTTP 503 through degraded to healthy. Fresh dashboard, report and mobile screenshots use read-only fictional fixtures. Mobile panels fit client width (375px at a 390px viewport) with 10px gutters. Public headings verified at 52px desktop and 38px mobile. No external endpoint was probed. Published as commit ad3190f376fd4c1b2bc9a15eb30aa493f39ebac3. The real [GitHub verification run](https://github.com/wasatnight/api-sentinel/actions/runs/49486275993) passed migrations, Ruff, backend tests, schema checks, 24 frontend tests, both builds, Pages asset checks and npm audit. [Pages deployment](https://github.com/wasatnight/api-sentinel/actions/runs/49486420063) succeeded from main:/docs. The live site was checked for loaded images, language/theme switching and the simulated 503-to-200 recovery. Local monitoring was not exposed publicly.
- Backend/PostgreSQL tests were not rerun in this refresh. Existing validation results above are historical.
