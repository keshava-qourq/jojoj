# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-SUMMARY · approved · source: architecture:summary

Approved (v1) lightweight architecture for a single-branch library book-lending system covering self-registration, catalogue search, borrowing/returning, fines, and librarian management.

Stack: React 19 responsive SPA, FastAPI 0.115 backend, PostgreSQL 16 for all relational data and title/author/ISBN search, Redis (redis:7-alpine) as Celery broker/scheduler for the daily due-date reminder job, SendGrid for transactional email, all on AWS. Members self-register, search the catalogue, borrow up to 3 books for 14 days, and return them; librarians manage books, clear fines and view overdue reports. Sign-in uses server-side sessions with an opaque Bearer token because the SPA and API are served from separate origins. Fines accrue at 0.50 USD/day on late returns and block borrowing until a librarian marks them paid. A daily Redis-scheduled job emails members whose loans are due in two days.

**Related:** ARCH-COMPONENT-WEB, ARCH-COMPONENT-API, ARCH-COMPONENT-WORKER, ARCH-COMPONENT-DB, ARCH-COMPONENT-QUEUE, ARCH-COMPONENT-EMAIL

### ARCH-COMPONENT-WEB · approved · source: architecture:component:web

Member & Librarian Web App: a responsive React 19 SPA covering registration, sign-in, catalogue search, borrowing/returning, member dashboard, and librarian catalogue/fine/overdue management.

Built with React 19. Stores the opaque session token issued at login and sends it as an Authorization: Bearer header on every API call. Served as a static build from its own origin, separate from the API's origin.

**Related:** ARCH-API-ENDPOINTS

### ARCH-COMPONENT-API · approved · source: architecture:component:api

Library API: the FastAPI 0.115 service implementing authentication, role-based access, catalogue CRUD/search, borrowing/returning rules, fine accrual and settlement, and dashboard/overdue reporting.

Issues and revokes opaque session tokens for sign-in/sign-out. Enforces borrowing rules (max 3 active loans, no blocking fine, copy availability) and fine accrual (0.50 USD/day on late return). Integrates with the Celery reminder worker and PostgreSQL for all persistence.

**Related:** ARCH-API-ENDPOINTS, ARCH-COMPONENT-DB, ARCH-COMPONENT-WORKER

### ARCH-COMPONENT-WORKER · approved · source: architecture:component:worker

Reminder Scheduler & Worker: a FastAPI/Celery (worker + beat) process that runs the daily job emailing members whose loans are due in exactly 2 days.

Implemented as Celery worker + beat on Python 3.12/FastAPI 0.115 stack. Scans for loans due in exactly 2 days and sends one reminder email per loan via SendGrid. Fails safely and logs if the SendGrid API key is missing or invalid, without blocking the web API.

**Related:** ARCH-CRITICALPATH-REMINDER, ARCH-COMPONENT-QUEUE, ARCH-COMPONENT-EMAIL

### ARCH-COMPONENT-DB · approved · source: architecture:component:db

PostgreSQL Database: the single relational store for users, sessions, books, loans and fines, also providing title/author/ISBN full-text search.

PostgreSQL 16. Stores users, sessions, books with total/available copies, and loans with due dates and fines. Enforces relationships and copy-count rules (e.g., available_copies vs total_copies) and provides built-in full-text search for the catalogue, avoiding the need for a separate search service.

**Related:** ARCH-DATA-MODEL

### ARCH-COMPONENT-QUEUE · approved · source: architecture:component:queue

Redis Queue & Scheduler: backs the Celery broker and beat schedule so the daily reminder job runs in the background without blocking the web API.

Uses Redis image redis:7-alpine. Sole stated purpose is to back the Celery broker and beat schedule for the reminder worker's daily run.

**Related:** ARCH-COMPONENT-WORKER, ARCH-CRITICALPATH-REMINDER

### ARCH-COMPONENT-EMAIL · approved · source: architecture:component:email

Email Provider: SendGrid delivers transactional account emails and due-date reminder emails via API key.

External SaaS, accessed via API key. Used both for transactional account emails and for the daily due-date reminder emails sent by the worker. The worker logs and skips safely if the key is missing or invalid.

**Related:** ARCH-COMPONENT-WORKER, ARCH-CRITICALPATH-REMINDER

### ARCH-CRITICALPATH-BORROW · approved · source: architecture:critical-path:borrow

Borrow-a-book path: a member borrows an available copy, subject to the 3-active-loan limit, no blocking fine, and copy availability.

The API checks the active-loan limit (max 3), that no unpaid fine blocks the member, and that a copy is available, then creates a loan with a 14-day due date and decrements available_copies atomically.

**Related:** ARCH-COMPONENT-API, ARCH-COMPONENT-DB

### ARCH-CRITICALPATH-RETURN · approved · source: architecture:critical-path:return

Return-and-fine path: a member returns an active loan; the API closes it, frees the copy, and accrues a fine if returned late.

The API closes the loan, increments available_copies, and if returned after the due date adds a 0.50 USD/day fine to the member's account.

**Related:** ARCH-COMPONENT-API, ARCH-COMPONENT-DB

### ARCH-CRITICALPATH-REMINDER · approved · source: architecture:critical-path:reminder

Daily due-date reminder path: Celery beat triggers a daily task that emails members whose loans are due in exactly 2 days.

Celery beat triggers a daily task that queries loans due in exactly 2 days and sends one reminder email per loan through SendGrid, logging and skipping safely if the email key is missing or invalid.

**Related:** ARCH-COMPONENT-WORKER, ARCH-COMPONENT-QUEUE, ARCH-COMPONENT-EMAIL

### ARCH-CRITICALPATH-SIGNIN · approved · source: architecture:critical-path:signin

Sign-in path: a registered user authenticates and receives an opaque server-side session token used as a Bearer token thereafter.

A registered user signs in. The API verifies the password against the stored hash, creates a server-side session with an expiry, and returns an opaque token in the body. The SPA stores it and sends it as a Bearer token on subsequent calls. This design is used because the SPA and API are served from separate origins.

**Related:** ARCH-COMPONENT-API, ARCH-COMPONENT-WEB

### ARCH-DATA-MODEL · approved · source: architecture:entities

Relational data model covering users, sessions, books, loans and fines.

users: id, email, password_hash, role, created_at. sessions: token, user_id, created_at, expires_at. books: id, title, author, isbn, total_copies, available_copies, created_at. loans: id, user_id, book_id, borrowed_at, due_date, returned_at, status. fines: id, user_id, loan_id, amount, paid, created_at, paid_at.

**Related:** ARCH-COMPONENT-DB

### ARCH-API-ENDPOINTS · approved · source: architecture:endpoints

Full set of 13 Library API endpoints spanning auth, catalogue, loans, fines and reporting.

POST /auth/register - self-register a Member with email/password; rejects duplicate email or weak/invalid input; stores only a hash. POST /auth/login - verifies password against stored hash, returns opaque session token in the body; generic error on failure. POST /auth/logout - revokes the current session. GET /books - search by title/author/ISBN, returns matches with available_copies or empty list. GET /books/{id} - book detail with available copy count and unavailable indicator. POST /books - Librarian adds a book; available_copies initialised to total_copies (>=1); validates required fields. PUT /books/{id} - Librarian edits a book; total cannot drop below copies on loan; available adjusts by the same change. DELETE /books/{id} - Librarian removes a book; refused if copies are on loan. POST /loans - Member borrows; enforces max 3 active loans, no blocking fine, available copy; sets due date 14 days out. POST /loans/{id}/return - Member returns a loan; closes it, increments available, accrues 0.50 USD/day fine if late. GET /me/dashboard - Member's current loans with titles/due dates (overdue flagged) and total outstanding fine in USD. POST /fines/{id}/pay - Librarian marks a fine paid, lifting the borrowing block when nothing remains outstanding. GET /reports/overdue - Librarian overdue report: each overdue loan with book title, member, due date and fine accrued to date; message when none. POST /users/{id}/promote - Librarian promotes a member to the Librarian role.

**Related:** ARCH-COMPONENT-API, ARCH-CRITICALPATH-BORROW, ARCH-CRITICALPATH-RETURN, ARCH-CRITICALPATH-SIGNIN

### ARCH-DEPLOYMENT · approved · source: architecture:deployment-nodes

AWS deployment topology: static SPA on S3/CloudFront, API and worker on App Runner/ECS, managed PostgreSQL and Redis, SendGrid as external SaaS.

SPA Host: S3 + CloudFront serving the static React 19 build. API Service: AWS App Runner running FastAPI 0.115 on Python 3.12. Reminder Worker: AWS App Runner or ECS task running the Celery worker + beat on Python 3.12/Celery. PostgreSQL: Amazon RDS for PostgreSQL 16. Redis: Amazon ElastiCache for Redis, redis:7-alpine compatible, Redis 7. SendGrid: external SaaS providing the transactional email API.

**Related:** ARCH-COMPONENT-WEB, ARCH-COMPONENT-API, ARCH-COMPONENT-WORKER, ARCH-COMPONENT-DB, ARCH-COMPONENT-QUEUE, ARCH-COMPONENT-EMAIL

### ARCH-TECH-FRONTEND · approved · source: architecture:tech-decision:frontend

Frontend chosen: React 19, over Vue and Svelte.

Builds the single responsive SPA for search/borrow/dashboard on phone and desktop, storing the opaque session token and sending it as a Bearer header; served as a static build from its own origin. Alternatives considered: Vue, Svelte.

**Related:** ARCH-COMPONENT-WEB

### ARCH-TECH-BACKEND · approved · source: architecture:tech-decision:backend

Backend chosen: FastAPI 0.115, over Django REST Framework and Flask.

Hosts the borrow/return rules, fine accrual, role-based access, and the API that issues and revokes opaque session tokens; integrates cleanly with the Celery reminder worker. Alternatives considered: Django REST Framework, Flask.

**Related:** ARCH-COMPONENT-API, ARCH-COMPONENT-WORKER

### ARCH-TECH-DATABASE · approved · source: architecture:tech-decision:database

Database chosen: PostgreSQL 16, over MySQL and SQLite.

Holds members, books with total/available copies, loans with due dates and fines; enforces relationships and copy-count consistency. Its built-in full-text search covers title/author/ISBN at this scale with no extra search service needed. Alternatives considered: MySQL, SQLite.

**Related:** ARCH-COMPONENT-DB, ARCH-DATA-MODEL

### ARCH-TECH-CLOUD · approved · source: architecture:tech-decision:cloud

Cloud platform chosen: AWS, over GCP and Azure.

Hosts the SPA (S3/CloudFront), API, the daily scheduled worker, PostgreSQL (RDS) and Redis (ElastiCache) in one low-cost account, with room for email and backups. Alternatives considered: GCP, Azure.

**Related:** ARCH-DEPLOYMENT
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web | Member & Librarian Web App | React 19 | Responsive SPA for registration, sign-in, catalogue search, borrowing/returning, member dashboard, and librarian catalogue/fine/overdue management. Stores the opaque session token and sends it as Authorization: Bearer on every call. | api |
| api | Library API | FastAPI 0.115 | FastAPI service implementing authentication, role-based access, catalogue CRUD and search, borrowing/returning rules, fine accrual and settlement, dashboard and overdue report endpoints. Issues and revokes opaque session tokens. | db, queue, email |
| worker | Reminder Scheduler & Worker | FastAPI 0.115 (Celery worker + beat) | Runs the daily scheduled job that scans for loans due in exactly 2 days and sends one reminder email per loan via SendGrid, failing safely and logging if the email key is missing or invalid. | db, queue, email |
| db | PostgreSQL Database | PostgreSQL 16 | Stores users, sessions, books with total/available copies, loans with due dates and fines; enforces relationships and copy-count rules; provides full-text search for title/author/ISBN. | — |
| queue | Redis Queue & Scheduler | Redis (redis:7-alpine) | Backs the Celery broker and beat schedule so the daily reminder job runs in the background without blocking the web API. | — |
| email | Email Provider | SendGrid | Delivers transactional account emails and due-date reminder emails via API key. | — |

```mermaid
graph TD
  c_web["Member & Librarian Web App"]
  c_api["Library API"]
  c_worker["Reminder Scheduler & Worker"]
  c_db["PostgreSQL Database"]
  c_queue["Redis Queue & Scheduler"]
  c_email["Email Provider"]
  c_web --> c_api
  c_api --> c_db
  c_api --> c_queue
  c_api --> c_email
  c_worker --> c_db
  c_worker --> c_queue
  c_worker --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Borrow a book

A member borrows an available copy. The API checks the active-loan limit (max 3), that no unpaid fine blocks the member, and that a copy is available, then creates a loan with a 14-day due date and decrements available_copies atomically.

- **Components:** web, api, db
- **Modules:** loans, fines, books, auth
- **Key functions:** borrow_book(user_id, book_id), count_active_loans(user_id), has_blocking_fine(user_id), decrement_available(book_id)

```mermaid
sequenceDiagram
  participant U as Web
  participant A as API
  participant D as DB
  U->>A: POST /loans with Bearer token
  A->>D: count active loans and unpaid fines
  D-->>A: counts
  A->>D: check available_copies > 0
  D-->>A: available
  A->>D: insert loan, due in 14 days, decrement available
  D-->>A: loan created
  A-->>U: 201 loan with due date
```

### Return a book and accrue fine

A member returns an active loan. The API closes the loan, increments available_copies, and if returned after the due date adds a 0.50 USD/day fine to the member's account.

- **Components:** web, api, db
- **Modules:** loans, fines, books
- **Key functions:** return_book(user_id, loan_id), days_late(due_date, today), accrue_fine(loan_id, days_late), increment_available(book_id)

```mermaid
sequenceDiagram
  participant U as Web
  participant A as API
  participant D as DB
  U->>A: POST /loans/{id}/return with Bearer token
  A->>D: load loan, verify owner and active
  D-->>A: loan
  A->>A: compute days late
  A->>D: close loan, increment available, insert fine if late
  D-->>A: committed
  A-->>U: 200 loan closed, fine if any
```

### Daily due-date reminder job

Celery beat triggers a daily task that queries loans due in exactly 2 days and sends one reminder email per loan through SendGrid, logging and skipping safely if the email key is missing or invalid.

- **Components:** worker, db, queue, email
- **Modules:** scheduler, reminders, email_client
- **Key functions:** run_daily_reminders(), find_loans_due_in(days), send_reminder(member_email, loan)

```mermaid
sequenceDiagram
  participant Q as Redis Beat
  participant W as Worker
  participant D as DB
  participant E as SendGrid
  Q->>W: trigger daily reminder task
  W->>D: select loans due in exactly 2 days
  D-->>W: due loans
  loop each loan
    W->>E: send reminder email
    E-->>W: accepted or error logged
  end
  W-->>Q: task complete
```

### Sign-in with opaque session token

A registered user signs in. The API verifies the password against the stored hash, creates a server-side session with an expiry, and returns an opaque token in the body. The SPA stores it and sends it as a Bearer token.

- **Components:** web, api, db
- **Modules:** auth, sessions, users
- **Key functions:** login(email, password), verify_password(password, hash), create_session(user_id), revoke_session(token)

```mermaid
sequenceDiagram
  participant U as Web
  participant A as API
  participant D as DB
  U->>A: POST /auth/login email and password
  A->>D: fetch user by email
  D-->>A: user with password hash
  A->>A: verify password against hash
  A->>D: create session row with expiry
  D-->>A: session token
  A-->>U: 200 opaque token in body
  U->>A: subsequent calls with Authorization Bearer token
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Host | S3 + CloudFront (static SPA origin) | Static React 19 build | CDN-cached, single branch load | dev |
| API Service | AWS App Runner (FastAPI) | Python 3.12 / FastAPI 0.115 | 1 instance (hundreds of users) | dev |
| Reminder Worker | AWS App Runner / ECS task (Celery worker + beat) | Python 3.12 / Celery | 1 instance | dev |
| PostgreSQL | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single small instance | dev |
| Redis | Amazon ElastiCache for Redis (redis:7-alpine compatible) | Redis 7 | Single node | dev |
| SendGrid | SendGrid (external SaaS) | Transactional email API | Managed | dev |

| Source | Target | Protocol |
|---|---|---|
| SPA Host | API Service | HTTPS |
| API Service | PostgreSQL | TCP/TLS |
| API Service | Redis | TCP |
| API Service | SendGrid | HTTPS |
| Reminder Worker | PostgreSQL | TCP/TLS |
| Reminder Worker | Redis | TCP |
| Reminder Worker | SendGrid | HTTPS |

```mermaid
graph LR
  n_SPA_Host["SPA Host<br/>S3 + CloudFront (static SPA origin)"]
  n_API_Service["API Service<br/>AWS App Runner (FastAPI)"]
  n_Reminder_Worker["Reminder Worker<br/>AWS App Runner / ECS task (Celery worker + beat)"]
  n_PostgreSQL["PostgreSQL<br/>Amazon RDS for PostgreSQL 16"]
  n_Redis["Redis<br/>Amazon ElastiCache for Redis (redis:7-alpine compatible)"]
  n_SendGrid["SendGrid<br/>SendGrid (external SaaS)"]
  n_SPA_Host -->|"HTTPS"| n_API_Service
  n_API_Service -->|"TCP/TLS"| n_PostgreSQL
  n_API_Service -->|"TCP"| n_Redis
  n_API_Service -->|"HTTPS"| n_SendGrid
  n_Reminder_Worker -->|"TCP/TLS"| n_PostgreSQL
  n_Reminder_Worker -->|"TCP"| n_Redis
  n_Reminder_Worker -->|"HTTPS"| n_SendGrid
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
