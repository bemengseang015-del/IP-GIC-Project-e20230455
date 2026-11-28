# Aharupokar — UI Wireframes

## 1. Project Overview

Aharupokar is a scholarship discovery and application tracking platform. It helps students find scholarships, view eligibility requirements, save opportunities, and track their applications.

**User roles:**
- Student: Discover scholarships, save scholarships, and manage applications.
- Admin: Create, update, delete, and publish scholarship listings.

## 2. Home Page

**Purpose:** Introduce the platform and help students discover scholarships.

**Main sections:**
- Navigation bar: Home, Scholarships, Saved, My Tracker, Login.
- Hero section: Platform introduction and call-to-action buttons.
- Search bar: Search scholarships by keyword.
- Featured scholarships: Display selected scholarship cards.
- Benefits section: Explain the platform's main features.
- Footer: Copyright and project information.

**Main actions:**
- Browse scholarships.
- Search scholarships.
- Open scholarship details.
- Navigate to login or registration.

## 3. Scholarship List Page

**Purpose:** Allow students to browse and filter available scholarships.

**Main sections:**
- Page title and description.
- Search input.
- Country filter.
- Degree-level filter.
- Scholarship cards showing title, provider, destination, funding type, and deadline.
- Loading, empty, and error states.

**Main actions:**
- Search scholarships.
- Filter by country and degree level.
- Open scholarship details.

## 4. Scholarship Detail Page

**Purpose:** Display complete information about one scholarship.

**Main sections:**
- Scholarship title and provider.
- Destination country and degree level.
- Funding information.
- Description.
- Eligibility requirements.
- Application deadline.
- Last verified date.
- Official application website.

**Main actions:**
- Save or remove a scholarship from saved items.
- Add scholarship to the application tracker.
- Visit the official application website.
- Return to the scholarship list.

## 5. Login Page

**Purpose:** Allow existing users to sign in.

**Main sections:**
- Email input.
- Password input.
- Login button.
- Link to registration.
- Validation and feedback messages.

**Main actions:**
- Enter email and password.
- Submit login form.
- Navigate to registration.

## 6. Registration Page

**Purpose:** Allow new students to create an account.

**Main sections:**
- Full name input.
- Email input.
- Password input.
- Confirm password input.
- Register button.
- Link to login.
- Validation and feedback messages.

**Main actions:**
- Enter account information.
- Validate required fields.
- Submit registration form.
- Navigate to login.

## 7. Saved Scholarships Page

**Purpose:** Allow students to manage their saved scholarship opportunities.

**Main sections:**
- Page title.
- Saved scholarship cards.
- Scholarship deadline and destination.
- Remove button.
- Empty, loading, and error states.

**Main actions:**
- View saved scholarship details.
- Remove a saved scholarship.
- Browse more scholarships.

## 8. Application Tracker Page

**Purpose:** Help students monitor their scholarship application progress.

**Main sections:**
- Page title.
- Application list.
- Scholarship name.
- Application status.
- Notes and application date where available.
- Empty, loading, and error states.

**Application statuses:**
- Interested
- Preparing
- Submitted
- Accepted
- Rejected
- Withdrawn

**Main actions:**
- View scholarship details.
- Change application status.
- Remove an application.

## 9. Admin Scholarship Management Page

**Purpose:** Allow administrators to manage scholarship listings.

**Main sections:**
- Admin page title.
- Scholarship management table.
- Scholarship title and provider.
- Destination country.
- Application deadline.
- Publication status.
- Create scholarship button.
- Edit, delete, publish, and unpublish actions.

**Create/Edit form fields:**
- Scholarship title.
- Provider.
- Description.
- Destination country.
- Degree level.
- Funding type.
- Eligibility requirements.
- Application deadline.
- Official application URL.
- Publication status.

**Main actions:**
- Create a scholarship.
- Edit scholarship information.
- Delete a scholarship.
- Publish or unpublish a scholarship.
- View loading, empty, and error states.

## 10. Responsive Design

The interface should support:

- Desktop: Full navigation and multi-column scholarship cards.
- Tablet: Flexible layouts and adjusted card widths.
- Mobile: Compact navigation, single-column cards, and full-width forms.

## 11. Design Direction

- Primary color: Purple.
- Background: White and light lavender.
- Style: Modern, clean, friendly, and student-focused.
- Typography: Clear and readable.
- Components: Consistent buttons, cards, forms, and navigation.

## 12. M1 Prototype Notes

- Frontend is built with Vue 3, TypeScript, and Vite.
- Vue Router handles page navigation.
- Pinia manages shared application state.
- JSON Server provides mock API data.
- Forms include client-side validation.
- Loading, empty, and error states are included.
- Authentication and the real admin backend will be implemented in later milestones.