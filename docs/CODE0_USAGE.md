
# AI Development Experience – Code0

## Overview

Code0 was used to assist with architectural planning, security analysis and code review during the development of DevTrack.

Its recommendations were independently evaluated, implemented where appropriate and verified through manual and automated testing.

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

- Organized backend modules inside `src/`.
- Separated application configuration and server initialization.
- Selected User, Project and Issue as primary database entities.
- Added cookie-parser and express-rate-limit.
- Avoided unnecessary architectural complexity.

### Independent Verification

Verified the directory structure and dependencies. Evaluated recommendations against project requirements and verified the backend foundation through four automated tests.

### Outcome

Established a maintainable project architecture, database design and implementation roadmap.

### Evidence

![Architecture Review](screenshots/code0-activity-01-part-1.png)

![Database and Security Review](screenshots/code0-activity-01-part-2.png)

---

## Activity 2 – Authentication and Security Review

### Objective

Review authentication for security vulnerabilities, validation issues and testing requirements.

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
- Implemented 12 automated authentication integration tests.

### Independent Verification

- Reviewed the email enumeration finding against the registration controller.
- Manually tested authentication workflows using Postman.
- Verified password hashing and user persistence in MongoDB Atlas.
- Executed 12 automated authentication tests successfully.
- Verified cookie handling, protected routes, invalid credentials and CSRF mitigation.

JWT expiration and rate limiting require additional dedicated tests.

### Outcome

Identified and documented a security limitation and verified core authentication workflows. All 12 authentication integration tests passed.

### Evidence

![Authentication Review Prompt](screenshots/code0-activity-02-part-1.png)

![Authentication Security Findings](screenshots/code0-activity-02-part-2.png)

---

## Activity 3 – Project and Issue API Review

### Objective

Review project management, issue management and dashboard APIs for security, data integrity, validation and testing requirements.

### Prompt

Asked Code0 to review CRUD operations, ownership authorization, database relationships, indexes, input validation, search, filtering, pagination, dashboard aggregation and project deletion.

### Findings

| Severity | Finding |
|---|---|
| Medium | Project deletion and associated issue cleanup were separate database operations, creating a risk of inconsistent data and orphaned issues. |
| Low | JSON content-type enforcement rejected bodyless mutation requests, including conventional DELETE requests. |

Code0 reported no confirmed ownership authorization bypass or mass assignment vulnerability in the reviewed implementation.

### Recommendations

- Wrap project deletion and issue cleanup in a MongoDB transaction.
- Prevent concurrent issue creation during project deletion.
- Verify that unrelated issues remain unaffected during cascade deletion.
- Support bodyless mutations while maintaining CSRF protection.
- Add integration tests for ownership authorization, validation, filtering and dashboard statistics.

### Implementation

- Implemented transaction-based project deletion and issue cleanup.
- Coordinated issue creation and project deletion through transactional writes to the project document.
- Migrated transaction-dependent tests to MongoMemoryReplSet.
- Retained the existing JSON content-type requirement to preserve the current CSRF mitigation.
- Documented the bodyless mutation restriction as an API limitation.
- Implemented 31 issue integration tests and six dashboard integration tests.

### Independent Verification

- Reviewed the identified findings against the existing controllers and middleware.
- Manually verified project and issue workflows using Postman.
- Verified cascade deletion and preservation of unrelated issues.
- Simulated a database failure to verify transaction rollback.
- Tested concurrent issue creation and project deletion.
- Verified cross-user data isolation, field protection and query validation.
- Verified dashboard aggregation and completion rate calculations.
- Executed the complete backend test suite.

### Outcome

Improved database consistency through MongoDB transactions and coordinated concurrent writes.

Added 37 automated integration tests, bringing the total backend test count to 68 passing tests.

The bodyless mutation restriction was retained as a documented implementation decision.

Code0 performed a static review without modifying files, reading private credentials or executing tests.

### Evidence

![Project and Issue API Review Prompt](screenshots/code0-activity-03-part-1.png)

![Project and Issue API Review Findings](screenshots/code0-activity-03-part-2.png)
