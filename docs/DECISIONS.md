# Decisions
1. VTU 2022 scheme assumed; configurable in DB.
2. Min attendance 75% per subject; configurable.
3. Attendance statuses: Present, Absent, On-duty; configurable.
4. HOD reviews marks; Admin/Principal publishes.
5. English only.
6. Stack: Flutter + NestJS + Prisma + PostgreSQL, all free tiers.
7. Local database via Homebrew PostgreSQL (no Docker on this machine).
8. Backend: NestJS, CJS + jest. NestJS Observe and agent skills declined (no third-party data sharing).
10. Users hold credentials/role/status only; academic profiles (student/teacher/HOD assignment) arrive in Phase 2.
11. Password hashing: bcryptjs (cost 12), chosen over argon2 to avoid native-build risk. Revisit later.
12. Generated Prisma client lives in backend/src/generated/prisma (gitignored) so the Nest build output stays in dist/.
