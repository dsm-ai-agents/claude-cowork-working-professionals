# Claude Cowork for Working Professionals — Project Status

Last updated: 2026-08-20 15:43 IST

## Live product

- Production URL: https://claude-cowork-working-professionals.vercel.app
- GitHub: https://github.com/dsm-ai-agents/claude-cowork-working-professionals
- Deployment: Vercel production, verified with HTTP 200 and browser checks.

## Current landing page

- $9 live Claude Cowork workshop offer with six bonuses.
- Dynamic weekly workshop timing: Thursday 6:00 AM IST before the cutoff; Saturday 8:00 PM IST after it. The page renders separate IST, Eastern, Central, and Pacific time rows with DST-aware abbreviations.
- Role-specific and everyday-work pain copy: Friday updates, spreadsheet cleanup, meeting follow-ups, decks, urgent documents, and last-minute stakeholder questions.
- Workflow proof: raw files → quality check → insights → dashboard/editable deck → review/scheduled refresh.
- Explains specialist-agent workflow, live “build one step / execute one step” delivery, Claude Pro requirement, recording/material access, security boundaries, onboarding, 14-day policy, and booking FAQs.

## Verified implementation

- `test_schedule.js` covers the three weekly schedule branches.
- Browser-verified: dynamic times, six role cards, six logistics cards, seven FAQs, workflow strip, and everyday-pain section.
- Latest deployed site commit before this status file: `091b870 Ground workflow section in daily work pain`.

## Open improvement task

Improve landing-page conversion and completion:

1. Replace the mailto booking CTA with the actual payment/registration path.
2. Verify every public commercial claim against the final workshop operations: replay policy, 14-day policy, onboarding delivery, and Claude Pro/tool costs.
3. Review mobile conversion path and refine copy/spacing from visitor feedback.
4. Add privacy-safe proof/social proof only after source and consent are available.
