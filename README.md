# Aharupokar — Scholarship Discovery & Tracker

Aharupokar is a scholarship discovery and application tracking web application designed to help students find scholarship opportunities, save interesting scholarships, and monitor their application progress.

**Course:** Internet Programming I\
**Academic Year:** 2026–2027\
**Milestone:** M1 — Frontend Prototype\
**Technology:** Vue 3, TypeScript, Vite, Pinia, Vue Router, JSON Server

---

## 1. Project Overview

Aharupokar provides a centralized platform where students can:

- Discover available scholarship opportunities.
- Search and browse scholarship listings.
- View detailed scholarship information.
- Save scholarships for later.
- Track scholarship application progress.
- Access login and registration interfaces.

The application also provides an admin interface for managing scholarship listings.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Vue 3 | Frontend framework |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| Vue Router | Client-side routing |
| Pinia | Shared state management |
| JSON Server | Mock REST API |
| ESLint | Code quality and linting |
| Playwright | Automated responsive testing |

## 3. Installation and Setup

### Prerequisites

- Node.js
- npm

### Clone or open the project

```bash
cd ~/Documents/aharupokar
```

### Install dependencies

```bash
npm install
```

## 4. Running the Application

Start the frontend and mock API in separate terminals.

**Terminal 1 — Frontend**

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

**Terminal 2 — Mock REST API**

```bash
npm run api
```

API endpoints:

- http://localhost:3001/scholarships
- http://localhost:3001/applications
- http://localhost:3001/savedScholarships

The mock API uses `db.json` as its data source.

## 5. Application Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/scholarships` | Browse scholarships |
| `/scholarships/:id` | Scholarship details |
| `/saved` | Saved scholarships |
| `/tracker` | Application tracker |
| `/login` | Login interface |
| `/register` | Registration interface |
| `/admin` | Scholarship management |

## 6. Main Features

### Student Features

- Browse scholarship opportunities.
- View scholarship details.
- Save and remove scholarships.
- Add scholarships to the application tracker.
- Update application statuses.
- Remove tracked applications.
- Login and registration form validation.

### Admin Features

- Create scholarship listings.
- Edit scholarship information.
- Publish and unpublish scholarships.
- Delete scholarship listings.

### Application Tracking

Supported application statuses:

- Interested
- Preparing
- Submitted
- Accepted
- Rejected
- Withdrawn

## 7. Project Structure

```text
aharupokar/
├── docs/
│   └── wireframes/
├── public/
├── scripts/
│   └── responsive-check.mjs
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── scholarships/
│   │   └── applications/
│   ├── layouts/
│   ├── router/
│   │   └── index.ts
│   ├── services/
│   │   ├── scholarshipService.ts
│   │   ├── savedScholarshipService.ts
│   │   └── applicationService.ts
│   ├── stores/
│   │   ├── scholarship.ts
│   │   ├── savedScholarship.ts
│   │   └── application.ts
│   ├── types/
│   ├── utils/
│   ├── views/
│   │   ├── scholarships/
│   │   ├── applications/
│   │   ├── auth/
│   │   ├── admin/
│   │   └── HomeView.vue
│   ├── App.vue
│   ├── main.ts
│   └── style.css
├── db.json
├── index.html
├── package.json
└── README.md
```

## 8. Code Quality and Testing

### Run ESLint

```bash
npm run lint
```

### Build for production

```bash
npm run build
```

### Run responsive tests

Make sure both the frontend and JSON Server are running, then open another terminal:

```bash
npm run test:responsive
```

The automated responsive test checks seven application routes at four viewport sizes:

| Device | Viewport |
|---|---|
| Mobile | 375 × 812 |
| Tablet | 768 × 1024 |
| Small Laptop | 1024 × 768 |
| Desktop | 1440 × 900 |

**Latest responsive test result:** 28/28 checks passed, with zero failures.

## 9. Wireframes and Design

Project wireframes are documented in:

`docs/wireframes/README.md`

They cover the home page, scholarship listings, scholarship details, authentication pages, saved scholarships, application tracker, admin management, and responsive design.

## 10. M1 Prototype Scope

This milestone focuses on the frontend prototype and mock REST API.

- Scholarship, saved scholarship, and application workflows use mock API data.
- Login and registration demonstrate client-side form validation.
- Authentication is not connected to a real authentication backend.
- The application uses responsive layouts for mobile, tablet, and desktop screens.

---

## 11. M2 — NestJS Backend API

The M2 backend introduces a REST API built with NestJS to manage scholarship data.

### Backend Technology Stack

| Technology | Purpose |
|---|---|
| NestJS | Backend framework |
| TypeScript | Backend programming language |
| class-validator | DTO validation |
| class-transformer | Request data transformation |
| Jest | Unit testing |

### Backend Setup

Open a separate terminal:

```bash
cd api
npm install
npm run start:dev
```

Backend URL:

http://localhost:3000

### Scholarship API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/scholarships` | Create a scholarship |
| GET | `/scholarships` | Get published scholarships |
| GET | `/scholarships/:id` | Get a scholarship by ID |
| PATCH | `/scholarships/:id` | Update a scholarship |
| DELETE | `/scholarships/:id` | Delete a scholarship |

### Validation and Error Handling

- Uses DTOs to validate incoming scholarship data.
- Validates required fields, string lengths, dates, and URLs.
- Rejects unexpected properties using `forbidNonWhitelisted`.
- Returns HTTP 400 for invalid request data.
- Returns HTTP 404 when a scholarship does not exist.
- Uses HTTP 201 for creation and HTTP 204 for deletion.

### Backend Testing

Run the backend unit tests:

```bash
cd api
npm test -- --runInBand
```

Latest unit test result: 3 tests passed across 3 test suites.

Build the backend:

```bash
npm run build
```

### Current Backend Storage

Scholarship records are currently stored in an in-memory array.

Data is temporary and will be lost when the backend process restarts. Database persistence has not yet been implemented.

### Frontend and Backend Integration

The Vue frontend currently uses JSON Server on port 3001. The NestJS backend runs separately on port 3000. Full frontend integration with NestJS is not yet completed.

---
