# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK-001 · approved · source: requirements:technology-stack

Product owner approved a fixed stack: FastAPI backend, PostgreSQL database, React frontend, on AWS. Design must use exactly these, no substitutions.

- Backend: FastAPI 0.115 -- expresses borrow-limit/loan/fine business rules clearly, hosts the daily reminder job and email sending; platform default, pairs with PostgreSQL.
- Cloud: AWS -- low-cost single-account host for one web app, one database, one daily scheduled job, plus email and backups; platform default.
- Database: PostgreSQL 16 -- relational structure fits members/books/loans/fines, enforces copy-count and active-loan rules, built-in text search covers title/author/ISBN search; platform default.
- Frontend: React 19 -- responsive single app for phone and desktop search/borrow flows without full page reloads; platform default, broad developer pool.

### REQ-SERVICES-001 · approved · source: requirements:services

Two runtime services approved: SendGrid for transactional email and Redis as a background job queue for the daily reminder scan.

- Email: SendGrid (SaaS, env SENDGRID_API_KEY) -- sends 2-day-ahead due-date reminders and account emails reliably, avoiding spam filters.
- Queue: Redis as a queue (container redis:7-alpine) -- backs the daily scheduled job that scans loans due in 2 days and sends reminders without blocking the web app.
API keys needed: REDIS_URL, SENDGRID_API_KEY.

### REQ-SCOPE-001 · approved · source: requirements:scope

Lightweight delivery scope, requirements version 1, approved. Covers member self-service lending workflows and basic librarian catalogue/fine administration for one branch.

In scope: member self-registration and login; catalogue search by title/author/ISBN; book records with total and available copy counts shown per book; borrowing up to 3 books at a time with 14-day loans and due dates; member dashboard of current loans and due dates; returning books; late-return fine accrual at 0.50 USD/day shown on dashboard; basic book record entry and editing; email/password login with strong password hashing; session-based sign-in; responsive web app for phone and desktop.

### REQ-FEAT-SIGNIN · approved · source: requirements:functional-requirements:Sign-in & accounts

Covers member self-registration, email/password sign-in, and sign-out/session expiry.

- Member self-registration: create account with email + rule-compliant password; email must be valid format and not already registered; new account gets Member role.
- Email and password sign-in: correct credentials grant role-based access; incorrect email or password refused with a generic message that doesn't reveal which field was wrong.
- Sign out and session expiry: signing out ends the session; a session also ends after inactivity, after which the next protected action prompts re-sign-in.

### REQ-FEAT-STAFF · approved · source: requirements:functional-requirements:Staff & roles

Covers the seeded librarian account, promotion of members to librarian, and role-based feature restriction.

- Initial librarian account: at least one Librarian-role account exists after setup so someone can manage books and promote staff; its password is set at first login and stored only as a hash.
- Promote a member to librarian: a signed-in librarian can promote an existing member; a member cannot promote any account.
- Role-based access to features: librarian-only features (add books, overdue report, promote members, clear fines) are hidden/refused to members; anyone not signed in is refused protected actions and prompted to sign in.

### REQ-FEAT-CATALOG · approved · source: requirements:functional-requirements:Catalogue management

Covers librarian add/edit/remove of book records, entered manually.

- Add a book record: librarian adds title, author, ISBN and total copy count (>=1), entered by hand; available copies initialised equal to total; missing fields or count below one are rejected with guidance.
- Edit a book record: librarian updates title/author/ISBN/total copy count; total cannot go below copies currently on loan; any total change adjusts available count by the same amount.
- Remove a book record: librarian can remove a book with no copies on loan, after which it no longer appears in search; removal refused if any copies are on loan.

### REQ-FEAT-SEARCH · approved · source: requirements:functional-requirements:Search & availability

Covers catalogue search and visibility of available copy counts.

- Search the catalogue: signed-in user searches by title, author or ISBN and sees all matches; a clear no-results message is shown when nothing matches, not an error.
- Show available copies: each book shows current available copies in search results and detail view; when all copies are on loan it shows zero and is marked unavailable to borrow.

### REQ-FEAT-BORROW · approved · source: requirements:functional-requirements:Borrowing & returning

Covers borrowing limits/rules, fine-based borrowing block, and returns.

- Borrow a book: a member with fewer than 3 active loans, no blocking unpaid fine, and an available copy can borrow; loan due date is 14 days out, available count drops by one; refused at the 3-book limit or when no copy is available, with no reservation offered.
- Borrowing blocked by unpaid fine: a member with an outstanding unpaid fine is refused and told to clear it first; once a librarian marks it paid, borrowing resumes subject to the 3-book limit.
- Return a book: returning closes the loan, increases available count by one, removes it from active loans; on-time or early returns incur no fine, late returns add a fine for that loan.

### REQ-FEAT-DASHBOARD · approved · source: requirements:functional-requirements:Member dashboard

Covers the member-facing dashboard of loans and fines.

- View current loans and due dates: dashboard lists each active loan with book title and due date, clearly marking overdue loans; a friendly message is shown when there are no active loans.
- View outstanding fines: dashboard shows total outstanding fine in USD; shows 0.00 USD when nothing is owed.

### REQ-FEAT-FINES · approved · source: requirements:functional-requirements:Fines & settlement

Covers fine accrual on late returns and librarian-only settlement.

- Accrue late-return fines: a loan returned after its due date adds a fine of 0.50 USD per day late to the member's account; on-time or early returns add no fine.
- Librarian marks a fine paid: a librarian can mark a fine paid/cleared, reducing the outstanding amount and lifting the borrowing block when nothing remains; members cannot clear fines; no online payment option is offered since fines are settled in person.

### REQ-FEAT-REPORTS · approved · source: requirements:functional-requirements:Reports & reminders

Covers the librarian overdue report and the daily email reminder job.

- Overdue loans report: librarian opens a report listing every overdue loan with book title, member, due date and accrued fine to date; a clear message is shown when nothing is overdue; members cannot open the report.
- Daily due-date email reminders: a daily scheduled job finds active loans due in exactly two days and emails each affected member one reminder; when nothing is due in two days the job completes without sending email.

### REQ-NFR-001 · approved · source: requirements:NFR-001

[security] Passwords must be stored only as a strong one-way hash, never in plain text.

Member and librarian passwords must be stored only as a strong one-way hash and never kept or shown in plain text; the entered password must never be stored or logged in plain text when checked at sign-in.

### REQ-NFR-002 · approved · source: requirements:NFR-002

[security] Sessions must expire on sign-out and after inactivity.

A signed-in session must end when the user signs out and after a period of inactivity, so that any subsequent protected action requires signing in again and an unattended device cannot keep using the account.

### REQ-NFR-003 · approved · source: requirements:NFR-003

[security] Sign-in failure messages must be generic.

When sign-in fails, the message must be generic and must not reveal whether the email or the password was wrong.

### REQ-NFR-004 · approved · source: requirements:NFR-004

[security] Librarian-only features must be restricted by role regardless of access method.

Librarian-only capabilities (adding/editing/removing books, promoting members, clearing fines, the overdue report) must be refused to members and to anyone not signed in, regardless of how the action is attempted.

### REQ-NFR-005 · approved · source: requirements:NFR-005

[privacy] Members may see only their own loans and fines.

A member's loans, due dates and fine totals must be visible only to that member, with staff fine and overdue management limited to librarians.

### REQ-NFR-006 · approved · source: requirements:NFR-006

[compatibility] App must be a responsive single web app usable on phone and desktop.

The app must be delivered as a single responsive web application that renders usably on desktop browsers and adapts the catalogue, dashboard and borrowing flows to small phone screens so all actions work without horizontal scrolling.

### REQ-NFR-007 · approved · source: requirements:NFR-007

[availability] Reminder emails must fail safely on provider/API key issues.

If the email provider API key is missing or invalid, reminder sending must fail safely: the failure is logged for the operator and no loan data is corrupted.

### REQ-NFR-008 · approved · source: requirements:NFR-008

[scalability] System is sized for one small library branch, no fixed deadline.

The system only needs to serve a single small library branch of roughly hundreds of members and hundreds of books, with no fixed delivery deadline. Target: roughly hundreds of members and hundreds of books, one branch.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-07

**Capabilities in scope:** Member self-registration and login, Catalogue search by title, author or ISBN, Book records with total and available copies, Available-copy count shown on each book, Borrow a book, up to 3 at a time, 14-day loan with due date, Member dashboard of current loans and due dates, Return a book, Late-return fine accrual at 0.50 USD per day, Fine amount shown on the member dashboard, Basic book record entry and editing, Email and password login with strong password hashing, Session-based sign-in, Responsive web app for phone and desktop browsers

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | The rules here -- borrow limits of 3, 14-day loans, 0.50/day fines, blocking members with unpaid fines -- are straightforward business logic, and FastAPI lets a small team express them clearly and quickly with no fixed deadline pressure. It also hosts the daily reminder job and the email sending cleanly. It is the platform default and pairs naturally with PostgreSQL. |
| cloud | AWS | A single-branch library tool needs a reliable, low-cost host for one web app, one database and a daily scheduled job, with room to send email and store backups. AWS covers all of that in one account and is the platform default, so there is no need to spread this small system across vendors. |
| database | PostgreSQL | Everything here is structured and relational: members, books with total/available copies, loans with due dates, and fines tied to accounts. PostgreSQL enforces these relationships and handles the counting rules (available copies, active loans per member) reliably, and its built-in text search comfortably covers title/author/ISBN search at this scale. It is the platform default and a safe long-term home for library records. |
| frontend | React | Your members use the app on both phones and desktops to search, borrow and check due dates. React is well suited to a responsive, interactive single app that behaves the same on both, and it keeps the search-and-borrow screens snappy without full page reloads. It is the platform default and the broadest pool of developers can maintain it later. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Member Accounts and Authentication

Self-registration and sign-in for library members using email and password. Passwords are stored using a strong one-way hash (e.g. bcrypt/argon2) and are never stored or displayed in plain text. Sign-in is session-based, sessions expire, and signing out ends the session. Role-based access separates member and librarian capabilities.

### US-001: Member self-registration

**Priority:** critical

> As a prospective library member, I want to register an account with my email and a password, so that I can sign in and use the catalogue and borrowing features.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the registration page and no account exists for my email | I submit a valid email and a password that meets the password rules | my account is created with the Member role and I am signed in or directed to sign in |
| AC-002 | I am on the registration page | I submit an email that already has an account | registration is rejected with a message that the email is already registered and no duplicate account is created |
| AC-003 | my account has just been created | the account is stored | my password is stored only as a strong one-way hash and never in plain text |
| AC-004 | I am on the registration page | I submit an invalid email format or a password that does not meet the rules | registration is rejected with a message explaining what to correct |

### US-002: Member and librarian sign-in

**Priority:** critical

> As a registered user, I want to sign in with my email and password, so that I can access the features available to my role.

| ID | Given | When | Then |
|---|---|---|---|
| AC-005 | I have a registered account | I submit my correct email and password | I am signed in and a session is established that grants access according to my role |
| AC-006 | I have a registered account | I submit an incorrect email or password | sign-in is refused with a generic error that does not reveal which field was wrong |
| AC-007 | I enter my password during sign-in | the credentials are checked | the entered password is compared against the stored hash and never stored or logged in plain text |

### US-003: Session expiry and sign-out

**Priority:** high

> As a signed-in user, I want my session to end when I sign out or after it expires, so that my account cannot be used by someone else on an unattended device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I am signed in | I choose to sign out | my session ends and I must sign in again to access any member or librarian feature |
| AC-009 | I am signed in and my session has reached its expiry period of inactivity | I next attempt a protected action | I am treated as signed out and prompted to sign in again |

## EPIC-002: Librarian Provisioning and Role-Based Access

The system owner seeds at least one initial admin/librarian account at setup. All other users self-register as members, and an existing admin/librarian can promote a member to the Librarian role. Librarian-only capabilities are protected from members.

### US-004: Seed initial librarian account at setup

**Priority:** critical

> As a system owner, I want an initial admin/librarian account to exist after setup, so that someone can manage books and promote other librarians from day one.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | the system has just been set up | setup completes | at least one account with the Librarian role exists, with its password set via a placeholder such as <set-at-first-login> and stored only as a hash |
| AC-011 | the seeded librarian account exists | the librarian signs in for the first time | they can access all librarian capabilities |

### US-005: Promote a member to librarian

**Priority:** high

> As a librarian, I want to promote an existing member to the Librarian role, so that additional staff can manage the catalogue and fines.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I am signed in as a librarian and a member account exists | I promote that member to the Librarian role | the member gains librarian capabilities on their next access and the change is reflected on their account |
| AC-013 | I am signed in as a member without the librarian role | I attempt to promote any account | the action is refused |

### US-006: Enforce role-based access to librarian features

**Priority:** critical

> As a member, I want librarian-only features to be unavailable to me, so that catalogue and fine management stay restricted to authorised staff.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I am signed in as a member | I attempt to reach a librarian-only feature such as adding a book, viewing the overdue report, promoting a member, or marking a fine paid | access is refused and the feature is not shown to me |
| AC-015 | I am not signed in | I attempt any member or librarian protected action | access is refused and I am prompted to sign in |

## EPIC-003: Book Catalogue Management

Librarians manually create, edit and remove book records. Each record holds title, author, ISBN, a total copy count and an available copy count. There is no external ISBN or catalogue lookup integration; all data is entered by hand.

### US-007: Add a book record

**Priority:** critical

> As a librarian, I want to add a new book record with its details and copy count, so that members can find and borrow the book.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | I am signed in as a librarian | I submit a new book with title, author, ISBN and a total copy count of at least one | the record is created and its available copy count is initialised equal to the total copy count |
| AC-017 | I am adding a book | I leave a required field (title, author, ISBN or total copies) blank or enter a total copy count below one | the record is not created and I am told what to correct |
| AC-018 | the project assumes no external ISBN lookup | I add a book | all details are entered manually and no external catalogue service is called |

### US-008: Edit a book record

**Priority:** high

> As a librarian, I want to edit an existing book's details and copy counts, so that the catalogue stays accurate as stock changes.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | I am signed in as a librarian viewing an existing book | I update its title, author, ISBN or total copy count and save | the record reflects the new values |
| AC-020 | a book has copies currently on loan | I reduce the total copy count | the total cannot be set below the number of copies currently on loan and I am warned if I try |
| AC-021 | I increase or decrease the total copy count | I save | the available copy count is adjusted by the same change so it stays consistent with copies on loan |

### US-009: Remove a book record

**Priority:** medium

> As a librarian, I want to remove a book record, so that withdrawn titles no longer appear in the catalogue.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I am signed in as a librarian and a book has no copies currently on loan | I remove the book | the record no longer appears in search results |
| AC-023 | a book has one or more copies currently on loan | I attempt to remove it | removal is refused and I am told the book cannot be removed while copies are on loan |

## EPIC-004: Catalogue Search and Availability

Members and librarians search the catalogue by title, author or ISBN. Each matching book shows how many copies are currently available.

### US-010: Search the catalogue

**Priority:** critical

> As a signed-in user, I want to search the catalogue by title, author or ISBN, so that I can find the book I am looking for.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | books exist in the catalogue | I search using a title, author or ISBN term | all books whose title, author or ISBN match the term are listed |
| AC-025 | no book matches my search term | the search completes | I see a clear 'no results' message rather than an error |

### US-011: See available copies on each book

**Priority:** high

> As a signed-in user, I want to see how many copies of a book are available, so that I know whether I can borrow it now.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | a book has one or more copies not on loan | I view it in search results or its detail view | its available copy count is shown |
| AC-027 | all copies of a book are currently on loan | I view it | it shows zero available copies and is indicated as unavailable to borrow |

## EPIC-005: Borrowing and Returning Books

Members borrow available copies, up to 3 active loans at a time, each lasting 14 days from the borrow date. Borrowing is only possible when a copy is available and the member is not blocked by an unpaid fine. Members return books, which releases a copy back to availability. There are no reservations, holds or renewals.

### US-012: Borrow a book

**Priority:** critical

> As a member, I want to borrow an available book, so that I can read it and return it later.

| ID | Given | When | Then |
|---|---|---|---|
| AC-028 | I am a member with fewer than 3 active loans, no blocking unpaid fine, and the book has at least one available copy | I borrow the book | a loan is created, the book's available copy count decreases by one, and a due date 14 days from today is set |
| AC-029 | I already have 3 active loans | I attempt to borrow another book | borrowing is refused with a message that I have reached the 3-book limit |
| AC-030 | the book has zero available copies | I attempt to borrow it | borrowing is refused because no copy is available, and no reservation or hold is offered |

### US-013: Borrowing blocked by unpaid fine

**Priority:** high

> As a member with an outstanding fine, I want to understand why I cannot borrow, so that I know to settle my fine to resume borrowing.

| ID | Given | When | Then |
|---|---|---|---|
| AC-031 | I have an outstanding unpaid fine | I attempt to borrow any book | borrowing is refused with a message that I must clear my outstanding fine first |
| AC-032 | my outstanding fine has been marked paid by a librarian | I attempt to borrow an available book | borrowing is allowed again, subject to the 3-book limit |

### US-014: Return a book

**Priority:** critical

> As a member, I want to return a book I have borrowed, so that the loan is closed and the copy becomes available to others.

| ID | Given | When | Then |
|---|---|---|---|
| AC-033 | I have an active loan on a book | I return it | the loan is closed, the book's available copy count increases by one, and the loan leaves my active loans list |
| AC-034 | I return a book on or before its due date | the return is recorded | no fine is applied for that loan |
| AC-035 | I return a book after its due date | the return is recorded | a fine of 0.50 USD per day late is added to my account for that loan |

## EPIC-006: Member Dashboard

Each member has a dashboard showing their current loans with due dates and their total outstanding fine amount in USD.

### US-015: View current loans and due dates

**Priority:** high

> As a member, I want to see my current loans and their due dates, so that I know what I have borrowed and when it is due.

| ID | Given | When | Then |
|---|---|---|---|
| AC-036 | I am signed in as a member with one or more active loans | I open my dashboard | each active loan is listed with its book title and due date |
| AC-037 | I have an active loan that is past its due date | I view my dashboard | that loan is clearly marked as overdue |
| AC-038 | I have no active loans | I open my dashboard | I see a message that I have no current loans rather than an empty error |

### US-016: View outstanding fines

**Priority:** high

> As a member, I want to see my total outstanding fine amount, so that I know how much I owe before I can borrow again.

| ID | Given | When | Then |
|---|---|---|---|
| AC-039 | I have one or more unpaid fines | I open my dashboard | my total outstanding fine is shown in USD |
| AC-040 | I have no unpaid fines | I open my dashboard | my outstanding fine is shown as 0.00 USD |

## EPIC-007: Fine Accrual and In-Person Settlement

Late returns accrue a fine of 0.50 USD per day. Fines are tracked against the member's account and an unpaid fine blocks further borrowing. Assumption to surface: fines are settled in person at the library and a librarian marks a fine as paid/cleared in the app to unblock borrowing; there is no online payment processing.

### US-017: Accrue late-return fines

**Priority:** high

> As a library, I want late returns to accrue a fine of 0.50 USD per day, so that members are encouraged to return books on time.

| ID | Given | When | Then |
|---|---|---|---|
| AC-041 | a loan is returned after its due date | the return is recorded | a fine equal to 0.50 USD multiplied by the number of days late is added to the member's account |
| AC-042 | a loan is returned on or before its due date | the return is recorded | no fine is added for that loan |

### US-018: Librarian marks a fine as paid

**Priority:** high

> As a librarian, I want to mark a member's fine as paid in the app, so that the member is unblocked from borrowing after settling in person.

| ID | Given | When | Then |
|---|---|---|---|
| AC-043 | the assumption that fines are settled in person with no online payment, and a member has an outstanding fine | I am signed in as a librarian and mark the fine as paid/cleared | the member's outstanding fine is reduced accordingly and the borrowing block is lifted when nothing remains outstanding |
| AC-044 | I am signed in as a member | I attempt to mark any fine as paid | the action is refused because only librarians may clear fines, and no online payment option is presented |

## EPIC-008: Overdue Report

Librarians view a report listing loans that are past their due date, so they can follow up with members.

### US-019: View overdue loans report

**Priority:** medium

> As a librarian, I want to see a report of all overdue loans, so that I can follow up with members who have not returned books.

| ID | Given | When | Then |
|---|---|---|---|
| AC-045 | I am signed in as a librarian and some loans are past their due date | I open the overdue report | each overdue loan is listed with the book title, the member, the due date and the accrued fine to date |
| AC-046 | I am signed in as a librarian and no loans are overdue | I open the overdue report | I see a message that there are no overdue loans |
| AC-047 | I am signed in as a member | I attempt to open the overdue report | access is refused |

## EPIC-009: Due-Date Email Reminders

A daily scheduled job finds loans due in 2 days and emails each affected member a reminder via a transactional email provider. Assumption to surface: emails are sent through a transactional email provider (e.g. SendGrid) configured with an API key supplied as a placeholder such as <your-email-provider-api-key>.

### US-020: Daily reminder for loans due in 2 days

**Priority:** medium

> As a member, I want an email reminder 2 days before a loan is due, so that I can return the book on time and avoid a fine.

| ID | Given | When | Then |
|---|---|---|---|
| AC-048 | a daily scheduled job runs and I have an active loan due in exactly 2 days | the job executes | I am sent one reminder email for that loan via the transactional email provider |
| AC-049 | the assumption that email is sent via a transactional provider requiring an API key configured as <your-email-provider-api-key> | the API key is missing or invalid | reminder sending fails safely, the failure is logged for the operator, and no loan data is corrupted |
| AC-050 | the daily job runs | no loans are due in 2 days | no reminder emails are sent and the job completes without error |

## EPIC-010: Responsive Web Platform

The product is delivered as a single responsive web application that works on phone and desktop browsers. Assumption to surface: there is no native mobile app.

### US-021: Use the app on phone and desktop browsers

**Priority:** high

> As a user, I want the app to work well on both phone and desktop browsers, so that I can use it from whatever device I have.

| ID | Given | When | Then |
|---|---|---|---|
| AC-051 | the assumption that delivery is a single responsive web app with no native mobile app | I open the app in a desktop browser | all pages render usably with a layout suited to a large screen |
| AC-052 | I open the app in a phone browser | I navigate the catalogue, dashboard and borrowing flows | the layout adapts to the small screen and all actions remain usable without horizontal scrolling |
<!-- sdlc:auto:end epics -->
