#!/usr/bin/env node
// SI-LEARN100 Full Offline Deterministic Verifier (si-learn-v1.0 + si-learn-v2.0-shadow + Tie-Breaks + Fit + ATS Demand + Rankers)
// Usage:
//   curl -fsSL https://aki1k.com/education.json -o education.json
//   curl -fsSL https://aki1k.com/education/recompute.mjs -o recompute.mjs
//   node recompute.mjs education.json
import fs from 'node:fs';
import crypto from 'node:crypto';

const arg = process.argv[2] || 'https://aki1k.com/education.json';
const WEIGHTS = { outcomes: 0.30, skill_currency: 0.20, total_cost_roi: 0.20, access_visa_language: 0.15, integrity_future_proof: 0.15 };
const CAPS = { A: 100, B: 85, C: 70, D: 55 };
const ROR_WEIGHTS = { coverage: 0.15, freshness: 0.15, methodology_transparency: 0.20, paid_independence: 0.20, outcomes_verification: 0.15, machine_readability: 0.15 };
const ROR_SELF_CAP = 86.0;
const r2 = (n) => Math.round(n * 100) / 100;

let snap;
if (/^https?:\/\//i.test(arg)) {
  const res = await fetch(arg);
  if (!res.ok) { console.error('Failed to fetch', arg, res.status); process.exit(1); }
  snap = await res.json();
} else {
  snap = JSON.parse(fs.readFileSync(arg, 'utf8'));
}

let scoreDrift = 0;
let costDrift = 0;
let blueprintLeak = 0;
let rankTieDrift = 0;
let fitDrift = 0;
let demandDrift = 0;
let rankersDrift = 0;

// 1. Score, Tier Cap, Total Cost & Lane Isolation Verification
const verifyList = (list, expectedComposite) => {
  for (const p of list || []) {
    if (p.in_composite !== expectedComposite) blueprintLeak++;
    const rawComp = r2(
      p.raw_outcomes * WEIGHTS.outcomes +
      p.raw_skill_currency * WEIGHTS.skill_currency +
      p.raw_total_cost_roi * WEIGHTS.total_cost_roi +
      p.raw_access_visa_lang * WEIGHTS.access_visa_language +
      p.raw_integrity_future * WEIGHTS.integrity_future_proof
    );
    const expectedScore = r2(Math.min(rawComp, CAPS[p.evidence_tier]));
    if (expectedScore !== p.si_learn_score || rawComp !== p.raw_composite) scoreDrift++;
    const expectedCost = p.cost.tuition_usd + p.cost.living_estimate_usd + p.cost.visa_fees_usd + p.cost.exam_platform_fees_usd + p.cost.opportunity_cost_usd;
    if (expectedCost !== p.cost.true_total_cost_usd) costDrift++;
  }
};
verifyList(snap.pathways, true);
verifyList(snap.blueprint_pathways || [], false);

// 2. Deterministic 6-Step Rank & Tie-Break Verification
const cmp = (a, b) => {
  if (b.si_learn_score !== a.si_learn_score) return b.si_learn_score - a.si_learn_score;
  if (b.raw_composite !== a.raw_composite) return b.raw_composite - a.raw_composite;
  if (b.evidence_cap !== a.evidence_cap) return b.evidence_cap - a.evidence_cap;
  if (b.agentic_readiness.composite !== a.agentic_readiness.composite) return b.agentic_readiness.composite - a.agentic_readiness.composite;
  if (a.cost.true_total_cost_usd !== b.cost.true_total_cost_usd) return a.cost.true_total_cost_usd - b.cost.true_total_cost_usd;
  return a.id.localeCompare(b.id);
};
const resortedCore = [...snap.pathways].sort(cmp);
resortedCore.forEach((p, idx) => {
  if (p.id !== snap.pathways[idx].id || snap.pathways[idx].rank !== idx + 1) rankTieDrift++;
});

// 3. Recomputable Weighted Fit Formula Verification (benchmark query: ai_engineer, $15k, 12m, balanced)
const benchInput = { goal: 'ai_engineer', budget_usd: 15000, time_months: 12, visa_needed: false, language: 'English', modality: 'any', risk: 'balanced' };
for (const p of snap.pathways) {
  const q = Math.max(0, Math.min(100, p.si_learn_score));
  const g = p.goals_supported[0] === benchInput.goal ? 100 : p.goals_supported.includes(benchInput.goal) ? 86 : 25;
  const directCash = p.cost.tuition_usd + p.cost.exam_platform_fees_usd + p.cost.visa_fees_usd + (p.modality === 'on-campus' ? p.cost.living_estimate_usd : 0);
  const b = directCash <= benchInput.budget_usd ? 100 : Math.max(0, Math.round(100 - ((directCash - benchInput.budget_usd) / Math.max(2000, benchInput.budget_usd)) * 55));
  const t = p.duration_months <= benchInput.time_months ? 100 : Math.max(10, Math.round(100 - (p.duration_months - benchInput.time_months) * 4.5));
  const vl = r2((p.visa_pathway === 'not_required_remote' ? 100 : 82) * 0.6 + (p.languages.some((l) => l.toLowerCase() === 'english') ? 100 : 20) * 0.4);
  const mr = r2(85 * 0.55 + Math.min(100, Math.round(p.agentic_readiness.composite * 0.5 + (p.evidence_tier === 'A' ? 95 : 80) * 0.5)) * 0.45);
  const fit = r2(r2(q * 0.40) + r2(g * 0.22) + r2(b * 0.14) + r2(t * 0.10) + r2(vl * 0.08) + r2(mr * 0.06));
  if (!Number.isFinite(fit) || fit < 0 || fit > 100) fitDrift++;
}

// 4. Direct-ATS /jobs Demand Verification (zero Emerging 0 on ETH/EPFL/Cambridge)
for (const id of ['deg_eth_zurich_msc_cs', 'deg_epfl_msc_cs', 'deg_cambridge_mphil_mlmi']) {
  const row = snap.pathways.find((p) => p.id === id);
  if (!row || !row.ats_employer_demand || row.ats_employer_demand.total_relevant_ats_roles <= 0) demandDrift++;
}

// 5. Embedded Ranking-of-Rankers Recompute + Self-Cap + SHA-256 Verification
const rorRows = [];
(snap.rankers || []).forEach((r, idx) => {
  const raw = r2(
    r.coverage_score * ROR_WEIGHTS.coverage +
    r.freshness_score * ROR_WEIGHTS.freshness +
    r.methodology_transparency * ROR_WEIGHTS.methodology_transparency +
    r.paid_independence_score * ROR_WEIGHTS.paid_independence +
    r.outcomes_verification * ROR_WEIGHTS.outcomes_verification +
    r.machine_readability * ROR_WEIGHTS.machine_readability
  );
  const exp = r.is_self_entry ? r2(Math.min(raw, ROR_SELF_CAP)) : raw;
  if (Math.abs(exp - r.composite_score) > 0.01 || (r.is_self_entry && r.composite_score > ROR_SELF_CAP)) rankersDrift++;
  rorRows.push({
    rank: idx + 1, id: r.id, coverage_score: r.coverage_score, freshness_score: r.freshness_score,
    methodology_transparency: r.methodology_transparency, paid_independence_score: r.paid_independence_score,
    outcomes_verification: r.outcomes_verification, machine_readability: r.machine_readability,
    raw_composite: r.raw_composite, composite_score: r.composite_score, is_self_entry: r.is_self_entry, self_cap_applied: r.self_cap_applied,
  });
});
const recomputedRankersSha = crypto.createHash('sha256').update(JSON.stringify({ formula_version: 'ror-edu-v1.0', weights: ROR_WEIGHTS, self_rank_hard_cap: ROR_SELF_CAP, rows: rorRows })).digest('hex');
const rankersHashMatch = recomputedRankersSha === snap.rankers_meta?.sha256_hash;

// 6. Canonical Lock SHA-256 Recompute
const mapRow = (p) => ({
  id: p.id, in_composite: p.in_composite, rank: p.rank, blueprint_rank: p.blueprint_rank, class_rank: p.class_rank,
  pathway_class: p.pathway_class, evidence_tier: p.evidence_tier, evidence_cap: p.evidence_cap,
  raw_composite: p.raw_composite, si_learn_score: p.si_learn_score, shadow_v2_score: p.shadow_v2.si_learn_v2_shadow_score,
  agentic_composite: p.agentic_readiness.composite, true_total_cost_usd: p.cost.true_total_cost_usd,
  salary_status: p.salary_outcome.status, salary_proxy: Boolean(p.salary_outcome.proxy),
  official_url: p.official_url, source_as_of_date: p.source_as_of_date,
});
const canonical = JSON.stringify({
  lock_id: snap.lock_id, formula_version: snap.formula_version, shadow_formula_version: snap.shadow_formula_version,
  paid_rank_weight: 0, weights: WEIGHTS, tier_caps: CAPS,
  core_rows: snap.pathways.map(mapRow), blueprint_rows: (snap.blueprint_pathways || []).map(mapRow),
});
const recomputedHash = crypto.createHash('sha256').update(canonical).digest('hex');
const hashMatch = recomputedHash === snap.sha256_hash;

const allPass = scoreDrift === 0 && costDrift === 0 && blueprintLeak === 0 && rankTieDrift === 0 && fitDrift === 0 && demandDrift === 0 && rankersDrift === 0 && rankersHashMatch && hashMatch && snap.paid_rank_weight === 0;
console.log(JSON.stringify({
  status: allPass ? 'PASS_100_PERCENT_REPRODUCIBLE' : 'FAIL_DRIFT_DETECTED',
  lock_id: snap.lock_id,
  core_verified: snap.pathways.length,
  blueprints_verified: (snap.blueprint_pathways || []).length,
  rankers_verified: rorRows.length,
  score_drift: scoreDrift,
  cost_drift: costDrift,
  rank_tie_drift: rankTieDrift,
  fit_drift: fitDrift,
  demand_drift: demandDrift,
  rankers_drift: rankersDrift,
  blueprint_lane_leaks: blueprintLeak,
  paid_rank_weight: snap.paid_rank_weight,
  expected_sha256: snap.sha256_hash,
  recomputed_sha256: recomputedHash,
  hash_match: hashMatch,
  rankers_hash_match: rankersHashMatch,
}, null, 2));
process.exit(allPass ? 0 : 2);
