
# AI Development Experience – Code0

## Overview

Code0 was used to assist with architectural planning, code review and security analysis during the development of DevTrack. Its recommendations were independently evaluated before implementation.

## Activity 1 – Architecture and Database Design

### Objective

Review the initial MERN project structure, database design, security practices and implementation roadmap.

### Prompt

Asked Code0 to review the existing project structure and recommend architectural, database and security improvements without modifying files.

### Recommendations

- Organize backend modules inside `src/`.
- Separate `app.js` and `server.js`.
- Use User, Project and Issue collections with Mongoose references.
- Implement database indexes and input validation.
- Use bcrypt, JWT and HttpOnly cookies.
- Implement authorization, rate limiting and centralized error handling.
- Use Vitest and Supertest for API testing.

### Implementation

- Reorganized backend modules into `src/`.
- Separated application configuration and server initialization.
- Selected User, Project and Issue as primary database entities.
- Added cookie-parser and express-rate-limit.
- Deferred unnecessary architectural complexity.

### Independent Verification

Verified the directory structure using PowerShell and reviewed dependencies in `package.json`. Evaluated recommendations against project requirements and verified the backend foundation through four automated tests.

### Outcome

Established a maintainable project architecture, database design and implementation roadmap.

### Evidence

![Architecture Review](screenshots/code0-activity-01-part-1.png)

![Database and Security Review](screenshots/code0-activity-01-part-2.png)

---

## Activity 2 – Authentication and Security Review

### Objective

Review the authentication implementation for security vulnerabilities, validation issues and testing requirements.

### Prompt

Asked Code0 to review password hashing, authentication controllers, JWT, cookie security, middleware, input validation, rate limiting and CSRF protection.

### Recommendations

- Identified a low-severity email enumeration issue during registration.
- Suggested neutral registration responses with email verification.
- Recommended testing password hashing, input validation and invalid credentials.
- Recommended testing JWT handling, cookie security, logout, CSRF protection and rate limiting.
- Reported no additional confirmed issues in the reviewed authentication components.

### Implementation

- Retained HTTP 409 for duplicate registration to provide clear user feedback.
- Documented email enumeration as a known limitation.
- Deferred email verification to future development.
- Implemented 12 automated authentication integration tests using Vitest, Supertest and MongoDB Memory Server.

### Independent Verification

- Reviewed the email enumeration finding against the registration controller.
- Manually tested authentication workflows using Postman.
- Verified user persistence and password hashing in MongoDB Atlas.
- Executed 12 automated authentication tests successfully.
- Verified cookie handling, protected routes, invalid credentials and CSRF mitigation.

JWT expiration and rate limiting require additional dedicated tests.

### Outcome

Identified and documented a security limitation and verified the core authentication workflows. All 12 authentication integration tests passed. No files were directly modified by Code0.

### Evidence

![Authentication Review Prompt](screenshots/code0-activity-02-part-1.png)

![Authentication Security Findings](screenshots/code0-activity-02-part-2.png)
