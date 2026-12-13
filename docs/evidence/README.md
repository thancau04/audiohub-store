# Verification & Benchmark Raw Evidence Logs

All filenames in this folder use **UTC dates** to match ISO-8601 UTC timestamps recorded inside the raw JSON outputs. Local Vietnam time (**GMT+7**) is +7 hours ahead of UTC.

| File | Timestamp (UTC) | Timestamp (GMT+7, Report) | Contents |
| --- | --- | --- | --- |
| `live_qa_and_concurrency_2026-12-12_UTC.json` | `2026-12-12T18:19Z` | `2026-12-13 01:19 GMT+7` | 26/26 live functional/security/RBAC checks + 10-worker `SELECT ... FOR UPDATE` concurrency stress test (`5x 302 / 5x 400 / 0x 500`, post-commit `ce87c43`) |
| `multi_tier_load_benchmark_2026-12-12_UTC.json` | `2026-12-12T18:20:31Z` | `2026-12-13 01:20:31 GMT+7` | Multi-tier Render live load test (`50 / 100 / 200` reqs) + `330`-request `/api/products` burst + 5x `/health` probes |
| `db_and_images_verification_2026-12-13_UTC.txt` | `2026-12-13T11:06Z` | `2026-12-13 18:06 GMT+7` | Live PostgreSQL 18.7 totals (`84` products, `1,129` units, `24` low-stock, `10` orders, `88M / 55.51M` revenue, `26` stock movements reconciliation), `66/66` external image check, and `RateLimit-Remaining` header probes |
| `cold_start_measurement_2026-12-13_UTC.txt` | `2026-12-13T12:46:58Z` | `2026-12-13 19:46:58 GMT+7` | Verified Render Free cold start after ~27m 38s idle: `13.50 s` (`13,498.1 ms`, `uptimeSec = 5`) vs. `87.3 ms` warm `/health` avg (~155x speedup) |

