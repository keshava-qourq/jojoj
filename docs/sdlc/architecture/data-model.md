# Data Model

<!-- sdlc:auto:start entities -->
### users

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | citext | False | — | False |
| password_hash | text | False | — | False |
| role | varchar(16) | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| token | varchar(64) | True | — | False |
| user_id | uuid | False | users.id | False |
| created_at | timestamptz | False | — | False |
| expires_at | timestamptz | False | — | False |

### books

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| title | varchar(255) | False | — | False |
| author | varchar(255) | False | — | False |
| isbn | varchar(20) | False | — | False |
| total_copies | integer | False | — | False |
| available_copies | integer | False | — | False |
| created_at | timestamptz | False | — | False |

### loans

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| book_id | uuid | False | books.id | False |
| borrowed_at | timestamptz | False | — | False |
| due_date | date | False | — | False |
| returned_at | timestamptz | False | — | True |
| status | varchar(16) | False | — | False |

### fines

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| loan_id | uuid | False | loans.id | False |
| amount | numeric(8,2) | False | — | False |
| paid | boolean | False | — | False |
| created_at | timestamptz | False | — | False |
| paid_at | timestamptz | False | — | True |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| users | sessions | one-to-many |
| users | loans | one-to-many |
| books | loans | one-to-many |
| users | fines | one-to-many |
| loans | fines | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  users {
    uuid id PK
    citext email
    text password_hash
    varchar_16_ role
    timestamptz created_at
  }
  sessions {
    varchar_64_ token PK
    uuid user_id FK
    timestamptz created_at
    timestamptz expires_at
  }
  books {
    uuid id PK
    varchar_255_ title
    varchar_255_ author
    varchar_20_ isbn
    integer total_copies
    integer available_copies
    timestamptz created_at
  }
  loans {
    uuid id PK
    uuid user_id FK
    uuid book_id FK
    timestamptz borrowed_at
    date due_date
    timestamptz returned_at
    varchar_16_ status
  }
  fines {
    uuid id PK
    uuid user_id FK
    uuid loan_id FK
    numeric_8_2_ amount
    boolean paid
    timestamptz created_at
    timestamptz paid_at
  }
  users ||--o{ sessions : "one-to-many"
  users ||--o{ loans : "one-to-many"
  books ||--o{ loans : "one-to-many"
  users ||--o{ fines : "one-to-many"
  loans ||--o{ fines : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
