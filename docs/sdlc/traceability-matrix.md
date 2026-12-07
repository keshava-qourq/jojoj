# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Member self-registration | US-001 | 1 | POST /auth/register, api, db, users, web | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-002 | EPIC-001 | Member and librarian sign-in | US-002 | 1 | POST /auth/login, api, db, sessions, users, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-003 | EPIC-001 | Session expiry and sign-out | US-003 | 1 | POST /auth/logout, api, db, sessions, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-004 | EPIC-002 | Seed initial librarian account at setup | US-004 | 1 | api, db, users | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-005 | EPIC-002 | Promote a member to librarian | US-005 | 2 | POST /users/{id}/promote, api, db, users | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Enforce role-based access to librarian features | US-006 | 1 | DELETE /books/{id}, GET /reports/overdue, POST /books, POST /fines/{id}/pay, POST /users/{id}/promote, api, users | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-007 | EPIC-003 | Add a book record | US-007 | 2 | POST /books, api, books, db, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-008 | EPIC-003 | Edit a book record | US-008 | 2 | PUT /books/{id}, api, books, db, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-009 | EPIC-003 | Remove a book record | US-009 | 2 | DELETE /books/{id}, api, books, db, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-010 | EPIC-004 | Search the catalogue | US-010 | 2 | GET /books, api, books, db, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-004 | See available copies on each book | US-011 | 2 | GET /books, GET /books/{id}, books, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-005 | Borrow a book | US-012, US-012-T1, US-012-T2, US-012-T3 | 3 | POST /loans, api, books, db, loans, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-013 | EPIC-005 | Borrowing blocked by unpaid fine | US-013 | 3 | POST /loans, api, db, fines, loans | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-005 | Return a book | US-014 | 3 | POST /loans/{id}/return, api, books, db, loans, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-015 | EPIC-006 | View current loans and due dates | US-015 | 4 | GET /me/dashboard, api, loans, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-016 | EPIC-006 | View outstanding fines | US-016 | 4 | GET /me/dashboard, api, fines, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-017 | EPIC-007 | Accrue late-return fines | US-017 | 3 | POST /loans/{id}/return, api, db, fines, loans | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-018 | EPIC-007 | Librarian marks a fine as paid | US-018 | 4 | POST /fines/{id}/pay, api, db, fines, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-019 | EPIC-008 | View overdue loans report | US-019 | 5 | GET /reports/overdue, api, fines, loans, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-020 | EPIC-009 | Daily reminder for loans due in 2 days | US-020, US-020-T1, US-020-T2, US-020-T3, US-020-T4 | 4 | db, email, loans, queue, worker | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-021 | EPIC-010 | Use the app on phone and desktop browsers | US-021 | 5 | web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->
