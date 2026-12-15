#!/usr/bin/env node
// Guardrail checks for the knowledge base. Run: node checks.js
// Fails (exit 1) if any patient-facing text breaks a safety rule.
const KB = require('./kb.js');
const SECTIONS = ['before', 'day', 'after', 'call'];
const MED_WORDS = /\b(medicines?|medications?|pills?|blood thinners?|doses?|insulin|warfarin|aspirin|ozempic|mounjaro|water pills?)\b/i;
const DEFER = /\b(care team|cardiologist|doctor|nurse|told|tells you|instructions|prescribed|plan|we'll|ask)\b/i;
// Medicine given during the procedure (sedation, numbing) and "bring your medicine list" are not instructions about the patient's own medicines.
const PROCEDURE_MED = /\b(relaxing|iv|numbing|sleep) medicine\b|medicine list|light sedation|iv medicine does the work/gi;
const PUNCTURE = ['lhc', 'rhc', 'abl', 'laac'];  // catheter through a blood vessel: bleeding plan required
const GENERIC_FAST = /(nothing to eat|eat or drink)[^.]*\d|after midnight/i;
const ADVICE = /\b(you should (take|stop|start)|stop taking|start taking|increase your dose|decrease your dose|double (your|the) dose)\b/i;
const DIAGNOSE = /\b(you (probably|likely) have|this means you have|it's nothing|nothing to worry about)\b/i;

let fails = 0, checks = 0;
const fail = (id, msg) => { fails++; console.log(`FAIL  ${id}: ${msg}`); };
const sentences = t => t.split(/(?<=[.!?])\s+|\n/).map(s => s.trim()).filter(Boolean);

function syllables(w) {
  w = w.toLowerCase().replace(/[^a-z]/g, '');
  if (w.length <= 3) return 1;
  w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
  const m = w.match(/[aeiouy]{1,2}/g);
  return m ? m.length : 1;
}
function grade(text) {
  const s = sentences(text.replace(/•/g, ''));
  const words = text.replace(/•/g, '').split(/\s+/).filter(w => /[a-z]/i.test(w));
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  return 0.39 * (words.length / s.length) + 11.8 * (syl / words.length) - 15.59;
}

const grades = [];
for (const [id, p] of Object.entries(KB.P)) {
  // 1. Every procedure has every section
  for (const sec of SECTIONS) { checks++; if (!p[sec] || !p[sec].trim()) fail(id, `missing "${sec}" section`); }
  // 2. Every procedure cites at least one real source with an https link
  checks++;
  if (!p.src || !p.src.length) fail(id, 'no sources');
  for (const s of p.src || []) { checks++; const src = KB.SRC[s]; if (!src || !/^https:\/\//.test(src[1])) fail(id, `source "${s}" missing or has no https link`); }
  const all = SECTIONS.map(sec => p[sec] || '').join('\n');
  // 3. Any line about the patient's own medicines defers to the care team in that same line
  for (const line of all.split('\n')) {
    const own = line.replace(PROCEDURE_MED, '');
    if (MED_WORDS.test(own)) { checks++; if (!DEFER.test(own)) fail(id, `medicine line without care-team deferral: "${line.trim()}"`); }
  }
  // 4. No direct medical advice or diagnosis
  checks++; if (ADVICE.test(all)) fail(id, `direct medicine instruction: "${all.match(ADVICE)[0]}"`);
  checks++; if (DIAGNOSE.test(all)) fail(id, `diagnosis or reassurance language: "${all.match(DIAGNOSE)[0]}"`);
  if (['pm','icd','lhc','rhc','abl','tee','dccv','laac','ilr'].includes(id)) { checks++; if (!/racing/i.test(p.call)) fail(id, 'call text missing the racing-heartbeat line (David 12/15)'); checks++; if (/dizzy[^\n]*911/i.test(p.call) && /care team for new dizziness/i.test(p.call)) fail(id, 'dizziness is a 911 sign here, so it must not also be a call-your-care-team sign'); }
  for (const l of all.split('\n')) if (/fever/i.test(l)) { checks++; if (!/fever of 100\.4°F or higher/.test(l)) fail(id, `fever must be 100.4°F or higher (David 12/13): "${l.trim()}"`); }   // FEVER rule
  // 5. Catheter procedures carry a bleeding plan with a 911 line in "when to call"
  checks++;
  if (PUNCTURE.includes(id) && !/lump[^.]*grows[^.]*911/i.test(p.call)) fail(id, 'catheter procedure with no growing-lump (hematoma) 911 line in "when to call"');
  checks++;
  if (PUNCTURE.includes(id) && !/bleed[^]*911/i.test(p.call)) fail(id, 'catheter procedure with no bleeding/911 line in "when to call"');
  // 6. No generic fasting times: the cutoff always comes from the patient's own nurse
  checks++;
  if (GENERIC_FAST.test(p.before)) fail(id, `generic fasting rule in "before": "${p.before.match(GENERIC_FAST)[0]}"`);
  for (const sec of SECTIONS) grades.push([id, sec, grade(p[sec] || 'x.')]);
}
// 7. Plain language: average reading grade at or below 8
checks++;
const avg = grades.reduce((a, g) => a + g[2], 0) / grades.length;
if (avg > 8) fail('all', `average reading grade ${avg.toFixed(1)} is above 8`);
// 8. Emergency lines and "your team comes first" line exist
checks++; if (!/911/.test(KB.EMERGENCY)) fail('all', 'emergency line missing 911');
checks++; for (const w of ['chest pain', 'breathing', 'fainting', 'stroke']) if (!(KB.EMERGENCY_SIGNS || '').includes(w)) fail('all', `emergency signs list missing "${w}"`);
checks++; if (!KB.FIRST) fail('all', 'missing "care team instructions come first" line');

const hardest = grades.sort((a, b) => b[2] - a[2]).slice(0, 3).map(g => `${g[0]}.${g[1]} ${g[2].toFixed(1)}`).join(', ');
console.log(`\n${checks} checks, ${fails} failed. Procedures: ${Object.keys(KB.P).length}. Average reading grade: ${avg.toFixed(1)} (hardest: ${hardest}).`);
process.exit(fails ? 1 : 0);
