# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Self-registration and session-based sign-in for members using email/password, with strong password hashing, session expiry and sign-out, and role separation between member and librarian.

Epic goal: provide secure account creation and sign-in so members can access catalogue and borrowing features, with passwords stored only as a strong one-way hash.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Seed an initial librarian account at setup, allow librarians to promote members, and protect librarian-only capabilities from member access.

Epic goal: ensure staff access exists from day one and that librarian-only features (catalogue, fines, reports) remain restricted to authorised staff.

**Related:** US-004, US-005, US-006

### EPIC-003 · approved · source: planning:EPIC-003

Librarians manually create, edit and remove book records (title, author, ISBN, total/available copies); no external ISBN lookup integration.

Epic goal: give librarians full manual control of catalogue records while keeping total/available copy counts consistent with active loans.

**Related:** US-007, US-008, US-009

### EPIC-004 · approved · source: planning:EPIC-004

Members and librarians can search the catalogue by title, author or ISBN and see each book's available copy count.

Epic goal: let signed-in users find books and know availability before attempting to borrow.

**Related:** US-010, US-011

### EPIC-005 · approved · source: planning:EPIC-005

Members borrow available copies (up to 3 active loans, 14-day due date) when not blocked by an unpaid fine, and return books to release copies. No reservations, holds, or renewals.

Epic goal: implement core lending workflow with borrow limits, fine-based blocking, and simple returns.

**Related:** US-012, US-013, US-014

### EPIC-006 · approved · source: planning:EPIC-006

Each member has a dashboard showing current loans with due dates (overdue flagged) and total outstanding fine in USD.

Epic goal: give members visibility into their own loan and fine status at a glance.

**Related:** US-015, US-016

### EPIC-007 · approved · source: planning:EPIC-007

Late returns accrue 0.50 USD/day fines; fines are settled in person and cleared by a librarian in the app, with no online payment processing.

Epic goal: enforce fine accrual on late returns and let librarians unblock borrowing once a fine is settled in person.

**Related:** US-017, US-018

### EPIC-008 · approved · source: planning:EPIC-008

Librarians can view a report of all overdue loans (book, member, due date, accrued fine) to follow up with members.

Epic goal: give librarians an operational view of overdue loans; members cannot access this report.

**Related:** US-019

### EPIC-009 · approved · source: planning:EPIC-009

A daily scheduled job emails members a reminder 2 days before their loan is due, via a transactional email provider (e.g. SendGrid) configured with an API key placeholder.

Epic goal: reduce late returns via proactive reminders, failing safely (logged, no data corruption) if the email API key is missing or invalid.

**Related:** US-020

### EPIC-010 · approved · source: planning:EPIC-010

Deliver the product as a single responsive web application usable on both desktop and phone browsers; no native mobile app.

Epic goal: ensure catalogue, dashboard and borrowing flows adapt to small screens with no horizontal scrolling, and render usably on desktop.

**Related:** US-021
<!-- sdlc:auto:end narrative -->
