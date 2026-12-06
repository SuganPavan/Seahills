# Sea Hills Hotels & Resorts — Local Load Testing Report (Grafana k6)

**Environment:** LOCAL ONLY (`http://127.0.0.1:4325` via `npm run preview` / `astro preview`)  
**Production Domain Targeted:** None (strictly blocked by `localhost` / `127.0.0.1` guard in `journeys.js`)  
**Tooling:** Grafana `k6 v2.2.0 (windows/amd64)`  
**Astro Build:** `npm run build` (`astro build`, exit code `0`, `50.98s`, `118` routes built)  
**Status:** **Profile 1 (Smoke Test — 5 VUs, 1 min) PASSED** | **Profile 2 (Normal Load — 10 VUs, 2 min) STOPPED BY SAFETY GUARD (Host RAM 96% > 95%)** — Paused for review.

---

## 1. Test Configuration

### Safety Controls Enforced
- Strictly targets `127.0.0.1:4325` (`astro preview` local production build). Any non-local `BASE_URL` throws an immediate abort error.
- Read-only `GET` page requests only — zero form submissions, zero email/WhatsApp triggers, zero payment flows, zero external API calls, and zero Cloudinary uploads/deletions.
- Realistic think time (`0.4s–1.1s`) between page navigations.

### Scripts Created in `performance-tests/`
| File | Profile | Target VUs & Duration | Status |
|---|---|---|---|
| `performance-tests/journeys.js` | Shared journeys & safety guard | 3 realistic visitor journeys across 16 actual routes | Active |
| `performance-tests/smoke-test.js` | Profile 1 — Smoke Test | 5 VUs, 1m (`10s` ramp-up, `40s` hold, `10s` ramp-down) | **Executed (PASS)** |
| `performance-tests/normal-load.js` | Profiles 2 & 3 — Normal Load | `PROFILE=10vu` (10 VUs, 2m) / `PROFILE=25vu` (25 VUs, 3m) | **Profile 2 Aborted at 5.6s (Host RAM 96%)** |
| `performance-tests/heavy-load.js` | Profiles 4 & 5 — Heavy Load | `PROFILE=50vu` (50 VUs, 5m) / `PROFILE=100vu` (100 VUs, 5m) | Ready (Awaiting approval) |
| `performance-tests/stress-test.js` | Profile 6 — Stress Test | Ramp up to 250 VUs (run only after earlier profiles pass) | Ready (Awaiting approval) |

### Realistic Visitor Journeys Tested (Real Routes Only)
- **Journey A:** `/` → `/havelock` → `/havelock/rooms/bamboo-saa-rooms` or `/havelock/rooms/la-bougainvillea-bathtub` → `/offers`
- **Journey B:** `/` → `/sri-vijaya-puram-port-blair` → `/rooms` → one of the 5 Port Blair room detail pages (`/port-blair/rooms/standard-rooms`, `premium-deluxe-rooms`, `premium-pool-view-suites`, `premium-sea-view-suites`, `vip-lounge-room`)
- **Journey C:** `/` → `/blogs` → one of 5 real blog detail pages (e.g. `/blogs/andaman-nicobar-beach`, `/blogs/havelock-island-guide-2025---best-beaches-ferry-activities`, etc.) → `/gallery`

---

## 2. Test Results — Profile 1: Smoke Test (5 VUs, 1 Minute)

| Metric | Measured Result | Target / Threshold | Assessment |
|---|---|---|---|
| **Actual Virtual Users Achieved** | **5 VUs** (`min: 1`, `max: 5`) | 5 VUs | **PASS** |
| **Test Duration** | **61.1 s** (`83` complete iterations, `0` interrupted) | 1m00s + graceful finish | **PASS** |
| **Total HTTP Requests** | **332** | — | — |
| **Requests per Second (RPS)** | **5.44 req/s** | — | — |
| **Average Response Time (`avg`)** | **57.54 ms** | — | **EXCELLENT** |
| **Median Response Time (`med`)** | **50.65 ms** | — | **EXCELLENT** |
| **p90 Response Time** | **87.48 ms** | — | **EXCELLENT** |
| **p95 Response Time** | **100.18 ms** | `< 2500 ms` | **PASS** (25× faster than target) |
| **p99 Response Time** | **122.18 ms** | — | **EXCELLENT** |
| **Min / Max Response Time** | **24.83 ms / 227.32 ms** | — | **EXCELLENT** |
| **HTTP Failure Percentage** | **0.00%** (`0 / 332`) | `< 1%` | **PASS** |
| **HTTP 4xx Responses** | **0** | `0` | **PASS** |
| **HTTP 5xx Responses** | **0** | `0` | **PASS** |
| **Checks Passed / Failed** | **664 passed / 0 failed (100%)** | `100%` | **PASS** |
| **Data Received / Sent** | **42.14 MB** (`690 KB/s`) / **46.3 KB** | — | — |

### Timing Breakdown (`http_req_duration`)
- **Waiting (Server TTFB):** avg `27.38 ms`, p95 `69.98 ms`, max `115.73 ms`
- **Receiving (Body Transfer):** avg `30.11 ms`, p95 `75.57 ms`, max `206.77 ms`
- **Connecting / Blocked:** avg `0.03 ms` / `0.07 ms` (HTTP keep-alive working cleanly)

---

## 3. Local Server Performance vs. Load-Generator Machine Resources

It is critical to separate the **local Astro static preview server's performance** from the **host machine's resource limits** (the same Windows laptop ran the OS, editor/agent, `astro preview`, and `k6` simultaneously):

| Host Resource (`8` logical CPU cores, `7.69 GB` RAM) | Measured During 5-VU Smoke Test (`23` samples) | Observation |
|---|---|---|
| **Host CPU Utilization** | Avg **57.1%** / Peak **62.6%** | Comfortable headroom for 10–25 VUs; shared with background desktop processes |
| **Host Memory Utilization** | Avg **90.1%** / Peak **93.0%** (`7.18 GB / 7.69 GB`) | **High baseline host RAM pressure** — not caused by `astro preview`, but leaves only ~`0.5–0.8 GB` free RAM on this machine |

### Key Distinction
- **Local `astro preview` Server:** Handled all `332` HTML document requests effortlessly (`p95 = 100.18 ms`, `0` errors, `0` dropped connections). Because Sea Hills is a fully static Astro build (`output: 'static'`), production hosting on Vercel Edge CDN will serve these static HTML documents globally with even lower latency and zero Node.js single-process bottleneck.
- **Load-Generator Computer Bottleneck:** With `7.69 GB` total system RAM currently at `90–93%` utilization, high-concurrency profiles (`100` VUs and especially `250` VUs) could hit local OS memory/socket limits on this machine before stressing the static Astro build itself.

---

## 4. Errors, Bottlenecks & Pass/Fail Assessment

- **Errors:** `0` HTTP failures, `0` 4xx responses, `0` 5xx responses, `0` failed checks, `0` interrupted iterations.
- **Server Bottlenecks Observed at 5 VUs:** None (`p95 = 100.18 ms` vs `2500 ms` threshold).
- **Overall Smoke Test Verdict:** **PASS**

---

## 5. Profile 2: Normal Load (`10 VUs`, `2 Minutes`) — Stopped by Safety Guard

- **Execution Attempt:** `k6 run -e PROFILE=10vu -e BASE_URL=http://127.0.0.1:4325 performance-tests/normal-load.js`
- **Outcome:** **STOPPED AT `5.57 s`** by the Windows resource safety guard (`k6` and `astro preview` terminated cleanly).
- **Trigger Reason:** **Host physical RAM exceeded 95%** — reached **`96%` (`7.44 GB / 7.69 GB` used)** within 5 seconds of starting (at `2/10` VUs ramped, `1` completed iteration, `0` interrupted before kill).
- **Host CPU During 5.57s Window:** Avg **`79.2%`** / Max **`83.2%`** (`2` samples across `8` logical cores).
- **k6 Summary Metrics:** Not generated because `k6` was intentionally terminated before completion to prevent Windows memory exhaustion/instability.
- **Comparison with Profile 1 (5-VU Smoke Test):**
  - During the **5-VU Smoke Test**, host RAM was already at **`90.1%` avg / `93.0%` peak (`7.18 / 7.69 GB`)** due to baseline desktop processes (OS + IDE + background apps) on a `7.69 GB` machine, while `astro preview` itself served `332` requests at **`p95 = 100.18 ms`** with `0` errors.
  - When **Profile 2** started, baseline + `astro preview` + `k6` pushed total physical RAM from ~`93%` to **`96%`**, immediately tripping the `> 95%` safety threshold.
  - **Root Cause:** This is a **load-generator / host machine RAM constraint (`7.69 GB` total RAM)**, not a failure of the Astro static site or `astro preview` server.

---

## 6. Recommendations & Next Steps

1. **Do NOT run Profiles 2–6 on this machine while system RAM is near 90%+** without first freeing memory (closing heavy browser tabs, background apps, or running `k6` with `astro preview` from a minimal terminal session).
2. **Re-test Profile 2 (`10 VUs`, 2m)** only after baseline free RAM on the Windows host is at least `2.0–2.5 GB` (below ~`70–75%` baseline RAM usage).
3. **Stop automatically if RAM exceeds `95%` or CPU pins at `100%`** during any future local run.
4. Remember that `astro preview` is a single-process local Node preview server — real production traffic on Vercel Edge CDN will scale orders of magnitude higher for this static site.
