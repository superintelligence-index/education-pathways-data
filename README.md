# ASI SI — Education Pathways Data

SI-LEARN100 AI Education Decision OS — open data mirror.

- Canonical: https://aki1k.com/education
- Lock: **EDUCATION-LOCK-002** sealed 2026-12-29T13:54:36.727Z
- Canonical SHA-256: `37dad1bdd1ec1d964bd47af4a9816b29c63f8211c2d969dc36a4070fd0b1f876`
- Next lock: 2027-01-04T06:00:00.000Z
- Cohort: 67 validated core pathways + 6 separated blueprints (in_composite=false) + 480 ROR watchlist (never padded)
- Paid rank weight: **0**
- Licence: **CC-BY-4.0**

## Verify offline

```sh
node recompute.mjs education.json
node recompute-rankers.mjs rankers.json
sha256sum -c SHA256SUMS.txt
```

Canonical source is aki1k.com; this repository is a non-authoritative mirror.
