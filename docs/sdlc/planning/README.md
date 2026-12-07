# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Self-registration and sign-in for library members using email and password, with session-based auth and role separation between members and librarians.

Passwords stored using a strong one-way hash (e.g. bcrypt/argon2), never stored or displayed in plain text. Sign-in is session-based; sessions expire on inactivity, and signing out ends the session. Role-based access separates member and librarian capabilities.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Seeds an initial admin/librarian account at system setup and allows an existing librarian to promote members to the Librarian role, with librarian-only capabilities protected from members.

The system owner seeds at least one initial admin/librarian account at setup; all other users self-register as members. An existing admin/librarian can promote a member to the Librarian role. Librarian-only capabilities are protected from member access.

**Related:** US-004, US-005, US-006

### EPIC-003 · approved · source: planning:EPIC-003

Librarians manually create, edit and remove book records, each holding title, author, ISBN, total copy count and available copy count.

There is no external ISBN or catalogue lookup integration; all book data is entered by hand by librarians.

**Related:** US-007, US-008, US-009

### EPIC-004 · approved · source: planning:EPIC-004

Members and librarians can search the catalogue by title, author or ISBN, with each matching book showing its current available copy count.

Search covers title, author, and ISBN fields. Each result/detail view surfaces how many copies are currently available for borrowing.

**Related:** US-010, US-011

### EPIC-005 · approved · source: planning:EPIC-005

Members borrow available copies up to 3 active loans at a time, each lasting 14 days, and return books to release copies back to availability.

Borrowing is only possible when a copy is available and the member is not blocked by an unpaid fine. There are no reservations, holds, or renewals in scope.

**Related:** US-012, US-013, US-014

### EPIC-006 · approved · source: planning:EPIC-006

Each member has a dashboard showing their current loans with due dates and their total outstanding fine amount in USD.

Dashboard surfaces active loans (with overdue marking) and the member's total unpaid fine balance, defaulting to 0.00 USD when none is owed.

**Related:** US-015, US-016

### EPIC-007 · approved · source: planning:EPIC-007

Late returns accrue a fine of 0.50 USD per day, tracked against the member's account, and an unpaid fine blocks further borrowing until a librarian clears it.

Assumption surfaced in planning: fines are settled in person at the library; a librarian marks a fine as paid/cleared in the app to unblock borrowing. There is no online payment processing.

**Related:** US-017, US-018

### EPIC-008 · approved · source: planning:EPIC-008

Librarians view a report listing loans that are past their due date so they can follow up with members.

Report is librarian-only; it lists overdue loans or shows a clear no-overdue-loans message when none exist.

**Related:** US-019

### EPIC-009 · approved · source: planning:EPIC-009

A daily scheduled job finds loans due in 2 days and emails each affected member a reminder via a transactional email provider.

Assumption surfaced in planning: email is sent through a transactional email provider (e.g. SendGrid) configured with an API key supplied as a placeholder such as <your-email-provider-api-key>. Failures must be logged safely without corrupting loan data.

**Related:** US-020

### EPIC-010 · approved · source: planning:EPIC-010

The product is delivered as a single responsive web application that works on phone and desktop browsers.

Assumption surfaced in planning: there is no native mobile app; all pages must adapt usably to both large desktop screens and small phone screens without horizontal scrolling.

**Related:** US-021

### SPRINT-1 · approved · source: planning:SPRINT-1

First sprint of the approved v1 plan, focused on member/librarian accounts: registration, login, sessions, the seeded librarian account, and the role-based access guard.

Goal: 'Member/librarian accounts: registration, login, sessions, seeded librarian and role-based access guard'. Capacity: 20 points.

**Related:** EPIC-001, EPIC-002

### SPRINT-2 · approved · source: planning:SPRINT-2

Second sprint, focused on book catalogue management, search and availability.

Goal: 'Book catalogue management, search and availability'. Capacity: 20 points.

**Related:** EPIC-003, EPIC-004

### SPRINT-3 · approved · source: planning:SPRINT-3

Third sprint, focused on the core borrowing, returning and fine accrual rules.

Goal: 'Borrowing, returning and fine accrual core rules'. Capacity: 20 points.

**Related:** EPIC-005, EPIC-007

### SPRINT-4 · approved · source: planning:SPRINT-4

Fourth sprint, focused on fine settlement, the member dashboard, and daily email reminders.

Goal: 'Fine settlement, member dashboard and daily email reminders'. Capacity: 20 points.

**Related:** EPIC-007, EPIC-006, EPIC-009

### SPRINT-5 · approved · source: planning:SPRINT-5

Fifth and final sprint, focused on the overdue report and responsive polish across the app.

Goal: 'Overdue report and responsive polish across the app'. Capacity: 20 points.

**Related:** EPIC-008, EPIC-010
<!-- sdlc:auto:end narrative -->
