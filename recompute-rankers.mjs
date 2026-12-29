#!/usr/bin/env node
// Ranking-of-Rankers offline verifier — EDUCATION-LOCK-002
// Usage: node recompute-rankers.mjs rankers.json
import fs from 'node:fs';
import crypto from 'node:crypto';
const file = process.argv[2] || 'rankers.json';
const snap = JSON.parse(fs.readFileSync(file, 'utf8'));
const rankers = snap.rankers || [];
const meta = snap.rankers_meta || {};
const W = { coverage: 0.15, freshness: 0.15, methodology_transparency: 0.20, paid_independence: 0.20, outcomes_verification: 0.15, machine_readability: 0.15 };
const CAP = 86.0;
const r2 = (n) => Math.round(n * 100) / 100;
let drift = 0;
const rows = rankers.map((r, idx) => {
  const raw = r2(r.coverage_score*W.coverage + r.freshness_score*W.freshness + r.methodology_transparency*W.methodology_transparency + r.paid_independence_score*W.paid_independence + r.outcomes_verification*W.outcomes_verification + r.machine_readability*W.machine_readability);
  const exp = r.is_self_entry ? r2(Math.min(raw, CAP)) : raw;
  if (Math.abs(exp - r.composite_score) > 0.01 || Math.abs(raw - r.raw_composite) > 0.01) drift++;
  return { rank: idx+1, id: r.id, coverage_score: r.coverage_score, freshness_score: r.freshness_score, methodology_transparency: r.methodology_transparency, paid_independence_score: r.paid_independence_score, outcomes_verification: r.outcomes_verification, machine_readability: r.machine_readability, raw_composite: r.raw_composite, composite_score: r.composite_score, is_self_entry: r.is_self_entry, self_cap_applied: r.self_cap_applied };
});
const sha = crypto.createHash('sha256').update(JSON.stringify({ formula_version: 'ror-edu-v1.0', weights: W, self_rank_hard_cap: CAP, rows })).digest('hex');
const hashMatch = sha === meta.sha256_hash;
console.log(JSON.stringify({ status: drift===0 && hashMatch ? 'PASS' : 'FAIL', lock_id: snap.lock_id, rankers_verified: rows.length, drift, expected_sha256: meta.sha256_hash, recomputed_sha256: sha, hash_match: hashMatch }, null, 2));
process.exit(drift===0 && hashMatch ? 0 : 2);
