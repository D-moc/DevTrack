# AI-Assisted Development Experience

## Overview

DevTrack was developed using Code0 as an AI-assisted development and code review tool.

Code0 was used at four important stages of development to review architecture, authentication, backend APIs and full-stack application quality.

The recommendations were evaluated against project requirements, existing code and practical implementation constraints.

Code0 was used to support engineering decisions rather than replace independent development and verification.

## Development Environment

- IDE: Visual Studio Code
- AI Assistant: Code0 (CodeZero)
- AI Provider: GitHub Copilot
- Project: DevTrack
- Technology Stack: MERN

## Activity Summary

| Activity | Development Task | Primary Contribution |
|---|---|---|
| 1 | Architecture and database design | Structural planning and security recommendations |
| 2 | Authentication and security | Security review and test recommendations |
| 3 | Project and issue APIs | Transactional consistency and authorization review |
| 4 | Full-stack quality assurance | Pagination correction, deployment requirements and optimization |

---

## Activity 1 – Architecture and Database Design Review

### Objective

Review the initial project structure and establish a maintainable architecture before implementing application features.

### Prompt Summary

Code0 was asked to review the existing MERN project structure and recommend improvements related to:

- Frontend and backend organization.
- MongoDB collections and relationships.
- Authentication and authorization.
- Input validation and security.
- API design.
- Implementation sequence.
- Maintainability and testing.

The review was requested without automatically modifying files.

### AI Recommendations

Code0 recommended:

- Separating frontend and backend responsibilities.
- Maintaining separate controllers, routes, models and middleware.
- Separating Express application configuration from server startup.
- Using User, Project and Issue collections.
- Establishing references between related documents.
- Enforcing unique user email addresses.
- Adding indexes for frequently queried fields.
- Using bcrypt for password hashing.
- Using JWT authentication with HttpOnly cookies.
- Implementing centralized error handling.
- Validating and whitelisting request fields.
- Enforcing resource ownership.
- Adding automated integration tests.

### Implementation and Decisions

The recommended layered backend architecture was adopted.

The Express application and server startup were separated to simplify testing.

User, Project and Issue models were implemented using Mongoose references.

The frontend retained a dedicated services directory for API communication.

Optional team membership, roles, assignees and additional service layers were deferred to avoid unnecessary complexity.

### Independent Verification

The architecture was evaluated against the planned authentication, project management, issue management and dashboard workflows.

The project structure was verified through implementation, successful application startup and API integration tests.

### Outcome

The review established a clear implementation sequence and a maintainable foundation for the application.

### Evidence

- [Activity 1 – Part 1](screenshots/code0-activity-01-part-1.png)
- [Activity 1 – Part 2](screenshots/code0-activity-01-part-2.png)

---

## Activity 2 – Authentication and Security Review

### Objective

Review the authentication implementation and identify security weaknesses before developing protected application modules.

### Prompt Summary

Code0 was asked to inspect:

- User registration and login.
- Password hashing.
- JWT creation and verification.
- Authentication middleware.
- Cookie configuration.
- CORS and CSRF-related protections.
- Authentication rate limiting.
- Request validation.
- Existing and missing authentication tests.

Private environment files and credentials were excluded from the review request.

### AI Findings

Code0 identified one low-severity finding.

#### Registration Account Enumeration

Affected file:

`backend/src/controllers/authController.js`

The registration endpoint returns a different response when an email address is already registered.

This behavior may allow someone to determine whether a particular email address exists in the application.

Code0 recommended considering neutral registration responses as part of a future email verification workflow.

No other confirmed issues were reported in the reviewed password hashing, JWT verification, cookie flags, origin checks or authentication rate limiting.

### Additional Recommendations

Code0 recommended tests covering:

- Password hashing.
- Registration validation.
- Invalid login credentials.
- Authentication cookie flags.
- Logout behavior.
- Missing and invalid JWTs.
- Origin and content-type restrictions.
- Token expiration.
- Rate limiting.

### Implementation and Decisions

The existing duplicate-email response was retained to provide clear registration feedback.

Account enumeration was documented as a known limitation.

The authentication module retained:

- bcrypt password hashing.
- JWT verification.
- HttpOnly cookies.
- SameSite cookie configuration.
- Origin validation.
- JSON request enforcement.
- Authentication rate limiting.

Twelve automated authentication tests were implemented.

### Independent Verification

Authentication workflows were verified using Postman and automated integration tests.

The tests covered registration, password hashing, duplicate registration, validation, login, invalid credentials, authenticated user retrieval, logout, invalid JWTs and request security.

Token-expiration and rate-limit-specific tests remain future improvements.

### Outcome

The authentication implementation was reviewed and its security controls were supported by automated integration tests.

The identified account enumeration limitation was documented rather than incorrectly described as resolved.

### Evidence

- [Activity 2 – Part 1](screenshots/code0-activity-02-part-1.png)
- [Activity 2 – Part 2](screenshots/code0-activity-02-part-2.png)

---

## Activity 3 – Project and Issue API Review

### Objective

Review project and issue management APIs for authorization, validation, data consistency and edge cases.

### Prompt Summary

Code0 was asked to inspect:

- Project and issue CRUD operations.
- Resource ownership enforcement.
- Request-field whitelisting.
- Search and filtering.
- Sorting and pagination.
- Dashboard statistics.
- Project deletion and associated issue cleanup.
- Existing and missing integration tests.

### AI Findings

#### Finding 1 – Non-Atomic Project Deletion

Severity: Medium

Affected file:

`backend/src/controllers/projectController.js`

Project deletion and associated issue cleanup were initially performed as separate database operations.

If one operation failed, the application could retain inconsistent data.

Code0 recommended MongoDB transactions and additional verification of concurrent issue creation and project deletion.

#### Finding 2 – JSON Requirement for Bodyless Requests

Severity: Low

Affected file:

`backend/src/middleware/csrfMiddleware.js`

The JSON content-type requirement rejects mutation requests that do not provide the expected content type, including conventional bodyless DELETE requests.

Code0 recommended reviewing the request contract and testing bodyless and cross-origin requests.

### Implementation and Decisions

The project deletion workflow was updated to use MongoDB transactions.

Project deletion and associated issue cleanup now execute within the same transaction.

Issue creation was also updated to write to the parent project within a transaction. This coordinates concurrent issue creation and project deletion through transaction conflicts and retries.

Transaction-dependent integration tests were configured using MongoMemoryReplSet.

The JSON requirement for mutation requests was retained as an intentional API contract.

The frontend sends an empty JSON object for DELETE and logout requests when no request data is required.

### Independent Verification

Automated tests were added for:

- Project and issue ownership.
- Cross-user resource access.
- Request-field tampering.
- Search and filter validation.
- Sorting and pagination.
- Transactional project deletion.
- Transaction rollback.
- Concurrent issue creation and project deletion.
- Dashboard statistics and data isolation.

The final Code0 review subsequently reported all 68 backend tests passing.

### Outcome

The review led to a significant improvement in database consistency and strengthened verification of authorization and transaction-dependent workflows.

### Evidence

- [Activity 3 – Part 1](screenshots/code0-activity-03-part-1.png)
- [Activity 3 – Part 2](screenshots/code0-activity-03-part-2.png)

---

## Activity 4 – Full-Stack Code Review and Quality Assurance

### Objective

Perform a final review of the complete MERN application to identify functional defects, deployment requirements, maintainability issues and performance improvements.

### Prompt Summary

Code0 was asked to review:

- Frontend-backend integration.
- React hooks and asynchronous state management.
- Authentication and authorization.
- Input validation and error handling.
- Project and issue management workflows.
- Search, filtering, sorting and pagination.
- Dashboard calculations and visualizations.
- Responsive layouts and accessibility.
- Automated test coverage.
- Production readiness.

Findings were requested with severity, affected files, impact, recommended fixes and verification steps.

The review was requested without automatic file modifications or access to private credentials.

### AI Findings

#### Finding 1 – Undocumented MongoDB Transaction Requirement

Severity: High

Affected files:

- `backend/src/controllers/issueController.js`
- `backend/src/controllers/projectController.js`

Issue creation and project deletion depend on MongoDB transactions.

A standalone MongoDB deployment does not support the required transaction operations.

Code0 recommended explicitly documenting the supported database configurations and verifying the workflows against the intended deployment.

#### Finding 2 – Stale Issue Rows During Pagination Correction

Severity: Medium

Affected file:

`frontend/src/pages/Issues.jsx`

When deleting the only issue on the final page, the application could briefly render stale issue rows while requesting the corrected page.

Code0 recommended maintaining the loading state until the corrected page was retrieved.

### Optional Recommendations

Code0 also suggested:

- Adding automated frontend tests.
- Improving search scalability through indexed search.
- Introducing route-level code splitting.
- Considering additional CSRF token protection.
- Replacing deprecated Mongoose update options.

### Implementation and Decisions

The selected corrective changes were:

- Documenting transaction-capable MongoDB deployment requirements.
- Maintaining the loading state during pagination correction.
- Clearing stale issue rows when correcting an unavailable page.
- Removing deleted issues from local frontend state after successful deletion.
- Replacing deprecated Mongoose `new` options with `returnDocument: "after"`.
- Introducing route-level lazy loading for Dashboard, Projects and Issues.

Automated frontend testing, indexed search and additional CSRF token protection were retained as future improvements.

### Independent Verification

Code0 executed the existing quality checks and reported:

| Check | Result |
|---|---|
| Backend automated tests | 68 passed |
| Backend test files | 5 passed |
| Frontend ESLint | Passed |
| Frontend production build | Passed |
| Initial JavaScript bundle | Approximately 826 kB |

The initial production build included a chunk-size warning.

### Post-Change Regression Verification

The final regression checklist covers:

- Backend automated regression tests (68 test cases).
- Frontend ESLint and production build.
- MongoDB Atlas transaction workflows.
- Last-page deletion and pagination correction.
- Lazy-loaded Dashboard, Projects and Issues routes.

Detailed results are maintained in [TESTING.md](TESTING.md).

The Code0 review results above were obtained before the final corrective changes. Post-change results should reflect the actual local regression run.

### Outcome

The review identified two confirmed issues and five optional improvement areas.

It provided actionable recommendations for deployment documentation, pagination correctness, dependency compatibility and frontend loading performance.

No additional substantiated issues were reported in ownership isolation, request-field whitelisting, API response handling or dashboard calculations.

### Evidence

- [Activity 4 – Part 1](screenshots/code0-activity-04-part-1.png)
- [Activity 4 – Part 2](screenshots/code0-activity-04-part-2.png)
- [Activity 4 – Part 3](screenshots/code0-activity-04-part-3.png)
### Evidence

- [Activity 4 – Part 1](screenshots/code0-activity-04-part-1.png)
- [Activity 4 – Part 2](screenshots/code0-activity-04-part-2.png)
- [Activity 4 – Part 3](screenshots/code0-activity-04-part-3.png)
- [Activity 4 – Part 4](screenshots/code0-activity-04-part-4.png)

---

## Overall AI Development Experience

Code0 contributed to four meaningful engineering activities throughout the development lifecycle.

Its main contributions included:

- Improving initial architecture decisions.
- Reviewing authentication and security controls.
- Identifying database consistency risks.
- Recommending transaction-based solutions.
- Identifying missing integration test scenarios.
- Detecting a pagination edge case.
- Improving deployment documentation.
- Recommending frontend bundle optimization.

Recommendations were evaluated according to their impact, implementation complexity and relevance to the assessment.

The application was independently developed, integrated and tested, with AI assistance used to support technical decisions and identify improvement opportunities.

## Responsible AI Usage

- AI recommendations were reviewed before implementation.
- Unnecessary architectural changes were avoided.
- Security findings were evaluated individually.
- Deferred recommendations were documented transparently.
- Test results were not assumed from generated suggestions.
- Private credentials were excluded from AI review requests.
- Screenshots were retained as evidence of actual Code0 interactions.

Code0 served as a development assistant, reviewer and quality assurance tool throughout the project.
