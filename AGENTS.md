# CampusNRD – AI working rules
Read in order: docs/STATE.md → docs/CHECKLIST.md → docs/DECISIONS.md → relevant part of docs/PROJECT_BRIEF.md.
Rules:
- Work one phase at a time; never start the next until the current is verified.
- Backend enforces all authorization; the Flutter UI is never the security layer.
- No hardcoded schemes or assessment patterns. No fake buttons or placeholder workflows.
- Never mark a feature done without running its tests. Say exactly what was run.
- Ambiguous business rule → ask the human, then record the answer in DECISIONS.md.
- Never commit secrets. Use .env.example.
- Before ending: update STATE.md, CHECKLIST.md, DECISIONS.md, add a session note, and tell the human what to commit.
- The human is a beginner on macOS (Apple Silicon). Give one step at a time with a check after each.
