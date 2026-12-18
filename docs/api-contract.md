# Aharupokar API Contract

## 1. Overview

Aharupokar is a Scholarship Discovery and Tracker application.
The API allows users to discover scholarships, save scholarships,
and track their scholarship applications.

**Base URL:** `http://localhost:3000`

**Content-Type:** `application/json`

## 2. Resources and Fields

### 2.1 Scholarship

| Field | Type | Required | Rules |
|---|---|---|---|
| id | string | Server-generated | Unique identifier; read-only |
| title | string | Yes | 3–150 characters |
| provider | string | Yes | 2–100 characters |
| description | string | Yes | 1–2000 characters |
| destinationCountry | string | Yes | 2–100 characters |
| degreeLevel | string | Yes | 2–50 characters |
| fundingType | string | Yes | 2–50 characters |
| eligibilityRequirements | string | Yes | 1–2000 characters |
| applicationDeadline | string | Yes | Valid date in YYYY-MM-DD format |
| officialApplicationUrl | string | Yes | Valid HTTP or HTTPS URL |
| lastVerifiedAt | string or null | No | Valid ISO date/time or null |
| isPublished | boolean | No | Defaults to false |
| createdAt | string | Server-generated | Creation timestamp |
| updatedAt | string | Server-generated | Last update timestamp |

### 2.2 Scholarship Application

| Field | Type | Required | Rules |
|---|---|---|---|
| id | string | Server-generated | Unique identifier; read-only |
| scholarshipId | string | Yes | Must reference an existing scholarship |
| status | string | Yes | Interested, Preparing, Submitted, Accepted, Rejected, or Withdrawn |
| notes | string | No | Maximum 1000 characters; defaults to empty string |
| appliedAt | string or null | No | Valid date/time or null |
| createdAt | string | Server-generated | Creation timestamp |

### 2.3 Saved Scholarship

| Field | Type | Required | Rules |
|---|---|---|---|
| id | string | Server-generated | Unique identifier; read-only |
| scholarshipId | string | Yes | Must reference an existing scholarship |

A user cannot save the same scholarship more than once.

## 3. API Endpoints

| Method | Path | Request Body | Success | Error Statuses |
|---|---|---|---|---|
| GET | /scholarships | None | 200 OK | 500 |
| GET | /scholarships/:id | None | 200 OK | 404, 500 |
| POST | /scholarships | Scholarship fields | 201 Created | 400, 401, 403 |
| PATCH | /scholarships/:id | Partial scholarship fields | 200 OK | 400, 401, 403, 404 |
| DELETE | /scholarships/:id | None | 204 No Content | 401, 403, 404 |
| GET | /applications | None | 200 OK | 401, 500 |
| POST | /applications | scholarshipId, status, notes, appliedAt | 201 Created | 400, 401, 404 |
| PATCH | /applications/:id | Partial application fields | 200 OK | 400, 401, 404 |
| DELETE | /applications/:id | None | 204 No Content | 401, 404 |
| GET | /savedScholarships | None | 200 OK | 401, 500 |
| POST | /savedScholarships | scholarshipId | 201 Created | 400, 401, 404, 409 |
| DELETE | /savedScholarships/:id | None | 204 No Content | 401, 404 |

### Implementation Status

The first NestJS module currently implements the five
Scholarship endpoints using in-memory storage.

Applications, Saved Scholarships, authentication,
and role-based authorization are planned for later
development.

### Authentication endpoints (planned for Week 8)

| Method | Path | Request Body | Success | Error Statuses |
|---|---|---|---|---|
| POST | /auth/register | name, email, password | 201 Created | 400, 409 |
| POST | /auth/login | email, password | 200 OK | 400, 401 |

## 4. Authentication and Authorization

The API will use JWT authentication when login is implemented.

There are two roles:

- **User:** A registered user who can manage their own saved scholarships and applications.
- **Admin:** An administrator who can manage scholarships.

### Public access

- GET /scholarships
- GET /scholarships/:id
- POST /auth/register
- POST /auth/login

Public users can view published scholarships but cannot create, edit, or delete scholarships.

### User access (JWT required)

- GET /applications
- POST /applications
- PATCH /applications/:id
- DELETE /applications/:id
- GET /savedScholarships
- POST /savedScholarships
- DELETE /savedScholarships/:id

Users can only view and manage their own applications and saved scholarships.

### Admin access (JWT and Admin role required)

- POST /scholarships
- PATCH /scholarships/:id
- DELETE /scholarships/:id

Admins can create, edit, publish, unpublish, and delete scholarships.
These authorization rules describe the planned API behavior.
JWT guards and role-based access control will be implemented
in Week 8.

## 5. General API Rules

- Request and response data use JSON.
- Invalid request data returns 400 Bad Request.
- Unauthenticated requests return 401 Unauthorized.
- Requests with insufficient permissions return 403 Forbidden.
- Missing resources return 404 Not Found.
- Duplicate saved scholarships return 409 Conflict.
- Successful DELETE requests return 204 No Content.
- Server-generated fields such as id, createdAt, and updatedAt cannot be set by clients.
- The backend validates all incoming data using DTOs.
