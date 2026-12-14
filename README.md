# Procedure Prep Assistant

A plain-language guide that helps patients get ready for common heart procedures. They pick a procedure and see what to do before, what happens that day, what recovery looks like and when to call for help. There's a checklist they can tick off and print.

I'm a cardiovascular RN in a cath lab and EP unit. The same questions come up before almost every case: *Can I take my pills? Who drives me home? When can I shower? Is this lump normal?* This demo answers those questions the way a good pre-procedure call does, and it stays inside the lines a nurse stays inside.

**[Try the demo →](https://davidspriggs-rn.github.io/procedure-prep-assistant/)**

## What it covers
12 procedures: pacemaker, ICD, left and right heart cath, ablation, TEE, cardioversion, Watchman (LAAO), loop recorder, stress test, echo, and Holter/event monitors.

Patients can search by the words they actually use ("Zio", "heart cath", "battery change"), not only by clinical names.

## Safety design
Patient-facing health content fails in predictable ways, so the rules are written into the content and enforced by automated checks:

| Rule | How it's enforced |
|---|---|
| What to expect and what to do only. Never medical advice or diagnosis. | `checks.js` blocks direct medicine instructions ("stop taking", "increase your dose") and reassurance or diagnosis language ("nothing to worry about"). |
| Medicines are always the care team's call | Any line that mentions the patient's own medicines must defer to the care team in that same line. Sedation and numbing given during the procedure don't count. |
| Every answer is sourced | Each procedure cites dated patient-education material from major heart centers or national bodies (Cleveland Clinic, UW Medicine, NHLBI, AHA, ASNC and others), with links shown to the patient. |
| Emergencies are never buried | A 911 line stays pinned on every screen. "When to call" always opens with the 911 signs (chest pain, trouble breathing, fainting, stroke signs), and every catheter procedure carries a bleeding plan with its own 911 line. |
| No generic fasting rules | Eating and drinking cutoffs vary by patient and procedure, so the guide never gives hours. It sends patients to their nurse's exact cutoff, and the checks block any generic "nothing after midnight" rule. |
| Plain language | Average reading level must stay at grade 8 or below (currently about 4.7). |
| The care team wins | Every procedure opens with: their written instructions come first. |

Run the checks:
```
node checks.js
```
They fail the build if any rule breaks. The first run caught 4 procedures with no 911 guidance in "When to call" and 2 medicine lines that didn't defer to the care team. An outside AI review then flagged generic fasting times, missing cardiac 911 signs and a bleeding plan that waited too long on fast bleeding. All of it was fixed before the first release, and each fix became a check so it can't come back.

## How it would work for a real practice
This demo uses general published guidance. A real version would:
1. Load the practice's own protocols in place of the demo content.
2. Check them against the same sources and run the same safety checks.
3. Have a physician approve every line before patients see it.
4. Collect no patient information. It's a static page with nothing stored or sent anywhere.

## Files
- `index.html`: the patient-facing page (no build step, no dependencies)
- `kb.js`: procedure content and sources
- `checks.js`: safety and plain-language checks (Node, no dependencies)

## Disclaimer
This is a portfolio demo, not medical advice, and not for clinical use. Procedures and recovery vary. Patients should always follow their own care team's instructions.

Built by David Spriggs, RN. © 2026, all rights reserved (see LICENSE). Public for viewing; reuse requires written permission.
