# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Member/librarian accounts: registration, login, sessions, seeded librarian and role-based access guard

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Member self-registration | 5 | backend-agent | — |
| US-002 | Story | Member and librarian sign-in | 5 | backend-agent | US-001 |
| US-003 | Story | Session expiry and sign-out | 3 | backend-agent | US-002 |
| US-004 | Story | Seed initial librarian account at setup | 2 | devops-agent | — |
| US-006 | Story | Enforce role-based access to librarian features | 5 | backend-agent | US-002, US-003 |

## Sprint 2: Sprint 2

Book catalogue management, search and availability

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-005 | Story | Promote a member to librarian | 3 | backend-agent | US-004, US-006 |
| US-007 | Story | Add a book record | 3 | backend-agent | US-006 |
| US-008 | Story | Edit a book record | 5 | backend-agent | US-007 |
| US-009 | Story | Remove a book record | 2 | backend-agent | US-007 |
| US-010 | Story | Search the catalogue | 5 | backend-agent | US-007 |
| US-011 | Story | See available copies on each book | 2 | frontend-agent | US-010 |

## Sprint 3: Sprint 3

Borrowing, returning and fine accrual core rules

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-012 | Story | Borrow a book | 8 | backend-agent | US-010, US-011, US-002 |
| ↳ US-012-T1 | Task | Implement loan eligibility checks | — | backend-agent | — |
| ↳ US-012-T2 | Task | Implement loan creation and due-date logic | — | backend-agent | — |
| ↳ US-012-T3 | Task | Add borrowing rule test suite | — | qa-agent | — |
| US-013 | Story | Borrowing blocked by unpaid fine | 3 | backend-agent | US-012, US-017 |
| US-014 | Story | Return a book | 5 | backend-agent | US-012 |
| US-017 | Story | Accrue late-return fines | 3 | backend-agent | US-014 |

## Sprint 4: Sprint 4

Fine settlement, member dashboard and daily email reminders

Capacity: 20 points · Committed: 16

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-015 | Story | View current loans and due dates | 3 | frontend-agent | US-012, US-014 |
| US-016 | Story | View outstanding fines | 2 | frontend-agent | US-015, US-017 |
| US-018 | Story | Librarian marks a fine as paid | 3 | backend-agent | US-017 |
| US-020 | Story | Daily reminder for loans due in 2 days | 8 | integration-agent | US-012, US-014 |
| ↳ US-020-T1 | Task | Configure Celery beat schedule on Redis | — | devops-agent | — |
| ↳ US-020-T2 | Task | Implement due-in-2-days loan query | — | integration-agent | — |
| ↳ US-020-T3 | Task | Integrate SendGrid send with safe failure handling | — | integration-agent | — |
| ↳ US-020-T4 | Task | Add reminder job test suite | — | qa-agent | — |

## Sprint 5: Sprint 5

Overdue report and responsive polish across the app

Capacity: 20 points · Committed: 10

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-019 | Story | View overdue loans report | 5 | backend-agent | US-014, US-017, US-006 |
| US-021 | Story | Use the app on phone and desktop browsers | 5 | frontend-agent | US-010, US-011, US-012, US-014, US-015, US-016 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
