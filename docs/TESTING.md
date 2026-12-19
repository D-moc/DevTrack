
# Testing and Quality Assurance

## Overview

DevTrack was tested through automated backend integration tests, manual API testing, frontend functional testing, end-to-end integration testing and AI-assisted code review.

The testing process focused on functionality, security, data integrity, input validation, error handling, responsiveness and application reliability.

## Testing Tools

| Tool | Purpose |
|---|---|
| Vitest | Automated backend testing |
| Supertest | HTTP API integration testing |
| MongoDB Memory Server | Isolated test database |
| MongoMemoryReplSet | Transaction-dependent integration testing |
| Postman | Manual API testing |
| Browser DevTools | Frontend and network debugging |
| ESLint | Frontend code quality |
| Vite | Production build verification |
| Code0 | AI-assisted code review |

## 1. Automated Backend Testing

The backend test suite consists of 68 automated integration tests distributed across five test files.

### 1.1 API Health

**Test File:** `backend/tests/health.test.js`

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-001 | Root API endpoint | Successful API response | Passed |
| TC-002 | Healthy database connection | HTTP 200 | Passed |
| TC-003 | Unavailable database connection | HTTP 503 | Passed |
| TC-004 | Unknown API route | HTTP 404 | Passed |

### 1.2 Authentication

**Test File:** `backend/tests/auth.test.js`

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-005 | Successful user registration | Account created | Passed |
| TC-006 | Password hashing | Password securely hashed | Passed |
| TC-007 | Duplicate email registration | HTTP 409 | Passed |
| TC-008 | Invalid registration data | HTTP 400 | Passed |
| TC-009 | Successful login | Authentication cookie issued | Passed |
| TC-010 | Invalid login credentials | HTTP 401 | Passed |
| TC-011 | Unauthenticated user retrieval | HTTP 401 | Passed |
| TC-012 | Authenticated user retrieval | User details returned | Passed |
| TC-013 | Logout and session removal | Cookie cleared | Passed |
| TC-014 | Invalid authentication token | HTTP 401 | Passed |
| TC-015 | Untrusted request origin | HTTP 403 | Passed |
| TC-016 | Unsupported request content type | HTTP 415 | Passed |

### 1.3 Project Management

**Test File:** `backend/tests/project.test.js`

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-017 | Create project and verify persistence | Project stored | Passed |
| TC-018 | Retrieve owned projects | Owned projects returned | Passed |
| TC-019 | Retrieve project by ID | Project details returned | Passed |
| TC-020 | Update project | Project updated | Passed |
| TC-021 | Delete project | Project removed | Passed |
| TC-022 | Invalid project data | HTTP 400 | Passed |
| TC-023 | Invalid project ID | HTTP 400 | Passed |
| TC-024 | Empty project update | HTTP 400 | Passed |
| TC-025 | Nonexistent project | HTTP 404 | Passed |
| TC-026 | Unauthenticated project access | HTTP 401 | Passed |
| TC-027 | Project list ownership isolation | Own projects only | Passed |
| TC-028 | Cross-user project retrieval | HTTP 404 | Passed |
| TC-029 | Cross-user project modification | HTTP 404 | Passed |
| TC-030 | Cross-user project deletion | HTTP 404 | Passed |
| TC-031 | Project owner field tampering | Ownership unchanged | Passed |

### 1.4 Issue Management

**Test File:** `backend/tests/issue.test.js`

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-032 | Create issue and verify persistence | Issue stored | Passed |
| TC-033 | Retrieve issues | Issues returned | Passed |
| TC-034 | Retrieve issue by ID | Issue details returned | Passed |
| TC-035 | Update issue | Issue updated | Passed |
| TC-036 | Delete issue | Issue removed | Passed |
| TC-037 | Invalid issue title | HTTP 400 | Passed |
| TC-038 | Invalid issue attributes | HTTP 400 | Passed |
| TC-039 | Invalid issue ID | HTTP 400 | Passed |
| TC-040 | Nonexistent issue | HTTP 404 | Passed |
| TC-041 | Empty issue update | HTTP 400 | Passed |
| TC-042 | Issue search | Matching issues returned | Passed |
| TC-043 | Status filtering | Correct status results | Passed |
| TC-044 | Priority filtering | Correct priority results | Passed |
| TC-045 | Type filtering | Correct type results | Passed |
| TC-046 | Project filtering | Correct project results | Passed |
| TC-047 | Server-side pagination | Correct page and metadata | Passed |
| TC-048 | Issue sorting | Correct ordering | Passed |
| TC-049 | Unauthenticated issue access | HTTP 401 | Passed |
| TC-050 | Issue list ownership isolation | Own issues only | Passed |
| TC-051 | Cross-user issue retrieval | HTTP 404 | Passed |
| TC-052 | Cross-user issue modification | HTTP 404 | Passed |
| TC-053 | Cross-user issue deletion | HTTP 404 | Passed |
| TC-054 | Issue creation in another user's project | HTTP 404 | Passed |
| TC-055 | Filtering by unauthorized project | HTTP 404 | Passed |
| TC-056 | Immutable project and reporter fields | Fields unchanged | Passed |
| TC-057 | Transactional project cascade deletion | Associated issues removed | Passed |
| TC-062 | Invalid filters, sorting and pagination | HTTP 400 | Passed |
| TC-063 | Escaped regular expression search | Literal search behavior | Passed |
| TC-064 | Transaction rollback after simulated failure | Original records preserved | Passed |
| TC-065 | Issue creation after project deletion | HTTP 404 | Passed |
| TC-066 | Concurrent issue creation and project deletion | No orphaned issues | Passed |

### 1.5 Dashboard Analytics

**Test File:** `backend/tests/dashboard.test.js`

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-058 | Dashboard statistics and distributions | Correct aggregate values | Passed |
| TC-059 | Empty dashboard | Zero statistics | Passed |
| TC-060 | Dashboard ownership isolation | Own workspace statistics | Passed |
| TC-061 | Unauthenticated dashboard access | HTTP 401 | Passed |
| TC-067 | Project without issues | Correct empty statistics | Passed |
| TC-068 | Recent issue ordering and limit | Latest five issues or fewer | Passed |

### Automated Backend Test Summary

| Module | Total | Passed | Failed |
|---|---:|---:|---:|
| API Health | 4 | 4 | 0 |
| Authentication | 12 | 12 | 0 |
| Project Management | 15 | 15 | 0 |
| Issue Management | 31 | 31 | 0 |
| Dashboard Analytics | 6 | 6 | 0 |
| **Total** | **68** | **68** | **0** |

**Automated Test Pass Rate: 100%**

## 2. Manual API Testing

Postman was used during backend development to verify API functionality, request validation, authentication cookies, authorization and database persistence.

### Authentication APIs

- User registration.
- Duplicate email registration.
- Invalid registration data.
- Successful login.
- Invalid login credentials.
- Authentication cookie handling.
- Authenticated user retrieval.
- Logout.
- Protected endpoint access.

### Project APIs

- Project creation.
- Project listing.
- Individual project retrieval.
- Project modification.
- Project deletion.
- Invalid project data.
- Invalid resource identifiers.
- Cross-user access restrictions.

### Issue APIs

- Issue creation, retrieval, modification and deletion.
- Status, priority and type updates.
- Search by title and description.
- Individual and combined filters.
- Sorting and pagination.
- Invalid request validation.
- Resource ownership verification.
- Transactional project and issue cleanup.

### Dashboard APIs

- Total project and issue counts.
- Status distribution.
- Priority distribution.
- Type distribution.
- Completion rate.
- Recent issues.
- User-specific statistics.

## 3. Manual Frontend Testing

Frontend testing was performed using the React application connected to the Express backend and MongoDB Atlas.

### 3.1 Authentication and Application Layout

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| FT-001 | Unauthenticated route access | Redirect to login | Passed |
| FT-002 | User registration | Account created | Passed |
| FT-003 | Duplicate registration | Error displayed | Passed |
| FT-004 | Weak password validation | Validation enforced | Passed |
| FT-005 | Password confirmation mismatch | Validation error displayed | Passed |
| FT-006 | Successful login | Redirect to dashboard | Passed |
| FT-007 | Invalid login credentials | Error displayed | Passed |
| FT-008 | Session persistence after refresh | Session retained | Passed |
| FT-009 | Authenticated public route access | Redirect to dashboard | Passed |
| FT-010 | Application navigation | Correct pages displayed | Passed |
| FT-011 | Logout | Session cleared | Passed |
| FT-012 | Protected routes after logout | Redirect to login | Passed |
| FT-013 | Mobile sidebar | Responsive navigation | Passed |
| FT-014 | Password visibility toggle | Visibility changes correctly | Passed |
| FT-015 | Backend unavailable handling | Appropriate error displayed | Passed |
| FT-016 | Unknown route handling | Not Found page displayed | Passed |

### 3.2 Dashboard

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| FT-017 | Dashboard loading | Statistics displayed | Passed |
| FT-018 | Statistics cards | Correct counts | Passed |
| FT-019 | Status distribution | Correct chart values | Passed |
| FT-020 | Priority distribution | Correct chart values | Passed |
| FT-021 | Completion rate | Correct percentage | Passed |
| FT-022 | Recent issues | Latest five issues or fewer | Passed |
| FT-023 | Empty dashboard | Zero counts and empty states | Passed |
| FT-024 | Refresh dashboard | Updated statistics | Passed |
| FT-025 | Dashboard API failure | Error and retry displayed | Passed |
| FT-026 | Responsive dashboard | Correct layout | Passed |

### 3.3 Project Management

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| FT-027 | Project listing | Projects displayed | Passed |
| FT-028 | Empty project state | Empty state displayed | Passed |
| FT-029 | Create project | Project created | Passed |
| FT-030 | Project persistence | Data retained after refresh | Passed |
| FT-031 | Invalid project name | Validation error | Passed |
| FT-032 | Edit project | Project updated | Passed |
| FT-033 | Cancel project form | No changes saved | Passed |
| FT-034 | Delete confirmation | Warning displayed | Passed |
| FT-035 | Cancel project deletion | Project retained | Passed |
| FT-036 | Delete project | Project removed | Passed |
| FT-037 | Project-specific issue navigation | Correct project filter | Passed |
| FT-038 | Project API failure | Error and retry displayed | Passed |
| FT-039 | Project data isolation | Own projects only | Passed |
| FT-040 | Responsive project cards | Correct layout | Passed |

### 3.4 Issue Management

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| FT-041 | Issue listing | Issues displayed | Passed |
| FT-042 | Create issue | Issue created | Passed |
| FT-043 | View issue details | Correct details displayed | Passed |
| FT-044 | Edit issue | Issue updated | Passed |
| FT-045 | Update issue status | Status updated | Passed |
| FT-046 | Update priority and type | Fields updated | Passed |
| FT-047 | Delete confirmation | Warning displayed | Passed |
| FT-048 | Cancel issue deletion | Issue retained | Passed |
| FT-049 | Delete issue | Issue removed | Passed |
| FT-050 | Invalid issue title | Validation error | Passed |
| FT-051 | Required project selection | Validation enforced | Passed |
| FT-052 | Immutable project field | Project unchanged | Passed |
| FT-053 | Search by title | Matching issues displayed | Passed |
| FT-054 | Search by description | Matching issues displayed | Passed |
| FT-055 | Filter by status | Correct results | Passed |
| FT-056 | Filter by priority | Correct results | Passed |
| FT-057 | Filter by type | Correct results | Passed |
| FT-058 | Filter by project | Correct results | Passed |
| FT-059 | Combined filters | Matching issues displayed | Passed |
| FT-060 | Sort newest and oldest | Correct ordering | Passed |
| FT-061 | Sort by title | Alphabetical ordering | Passed |
| FT-062 | Sort by recently updated | Correct ordering | Passed |
| FT-063 | Page navigation | Correct page displayed | Passed |
| FT-064 | Change page size | Correct number of issues | Passed |
| FT-065 | Reset filters | Default filters restored | Passed |
| FT-066 | No matching issues | Empty state displayed | Passed |
| FT-067 | No available projects | Project creation guidance | Passed |
| FT-068 | Project-specific navigation | Filter applied automatically | Passed |
| FT-069 | Issue persistence | Data retained after refresh | Passed |
| FT-070 | Issue API failure | Error and retry displayed | Passed |
| FT-071 | Issue data isolation | Own issues only | Passed |
| FT-072 | Responsive issue table | Usable mobile layout | Passed |
| FT-073 | Pagination after deletion | Valid page displayed | Passed |
| FT-074 | Unavailable project filter | Appropriate message displayed | Passed |

## 4. End-to-End Integration Testing

### 4.1 Test Dataset

Realistic software development projects were used to verify application functionality and frontend-backend integration.

| Project | Description |
|---|---|
| PrivacyLens | AI-powered privacy policy analysis platform |
| DueLedger | Personal finance and loan management platform |

**Test Dataset:**

- Total sample projects: 2
- Total sample issues: 11
- Database: MongoDB Atlas
- Issue types: Bug, Feature, Improvement and Task
- Issue priorities: Low, Medium, High and Critical
- Issue statuses: Open, In Progress, Resolved and Closed

The dataset was used to verify project management, issue management, dashboard analytics, searching, filtering, sorting, pagination and database persistence.

### 4.2 Integration Test Cases

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| FT-075 | Project creation and dashboard | Project count updated | Passed |
| FT-076 | Issue creation and dashboard | Issue count updated | Passed |
| FT-077 | Issue resolution | Completion rate updated | Passed |
| FT-078 | Priority modification | Priority chart updated | Passed |
| FT-079 | Issue deletion and dashboard | Statistics updated | Passed |
| FT-080 | Project cascade deletion | Associated issues removed | Passed |
| FT-081 | Application refresh | Session and data retained | Passed |
| FT-082 | Multiple user accounts | Data isolation maintained | Passed |
| FT-083 | Logout and protected routes | Redirect to login | Passed |
| FT-084 | Backend failure and recovery | Application recovers | Passed |

## 5. Debugging and Problem Resolution

### 5.1 Rolldown Native Binding Error

**Problem:**

Vitest failed to start because a required Rolldown native dependency was missing.

**Resolution:**

Dependencies were reinstalled with optional dependencies enabled, and platform-specific dependency configuration was reviewed.

**Outcome:**

The automated testing environment was restored.

### 5.2 Express Rate Limit Deprecation Warning

**Problem:**

The default import from express-rate-limit generated a deprecation warning.

**Resolution:**

The middleware was updated to use the named `rateLimit` import.

**Outcome:**

The deprecated import was replaced without changing authentication rate-limiting behavior.

### 5.3 Non-Atomic Project Deletion

**Problem:**

Project deletion and associated issue cleanup were initially performed as separate database operations.

A failure during either operation could leave inconsistent records.

**Resolution:**

MongoDB transactions were introduced to perform project deletion and associated issue cleanup atomically.

Issue creation was also updated to write to the parent project within a transaction to coordinate concurrent creation and deletion operations.

**Verification:**

- Transactional cascade deletion.
- Preservation of unrelated issues.
- Transaction rollback after simulated failure.
- Issue creation after project deletion.
- Concurrent issue creation and project deletion.

**Outcome:**

Improved database consistency and prevention of orphaned issue records in the tested scenarios.

### 5.4 MongoDB Transaction Testing Configuration

**Problem:**

Standalone in-memory MongoDB does not support the required transaction operations.

**Resolution:**

Transaction-dependent integration tests were configured using MongoMemoryReplSet.

A missing replica-set import was also corrected.

**Outcome:**

Transaction-dependent automated tests executed successfully.

### 5.5 Frontend Import and Export Errors

**Problem:**

Incorrect relative import paths and a missing default page export prevented frontend compilation.

**Resolution:**

Component import paths and page exports were corrected.

**Outcome:**

Frontend compilation and navigation were restored.

### 5.6 React Fast Refresh ESLint Warning

**Problem:**

The authentication context file exports both the context object and provider component.

This triggered the React Fast Refresh ESLint rule.

**Resolution:**

A targeted ESLint suppression was added to the context export.

The existing authentication architecture was retained.

**Outcome:**

Frontend lint checks passed without unnecessary architectural changes.

### 5.7 Pagination Correction

**Problem:**

Deleting the only issue on the final page could briefly display stale issue rows while fetching the corrected page.

This issue was identified during the final Code0 review.

**Resolution:**

- Maintain the loading state during page correction.
- Clear stale issue rows when correcting an unavailable page.
- Remove deleted issues from local frontend state.
- Fetch the corrected page from the backend.

**Outcome:**

Pagination transitions correctly to an available page without displaying the deleted issue during the tested workflow.

### 5.8 MongoDB Deployment Requirement

**Problem:**

The requirement for transaction-capable MongoDB deployments needed explicit documentation.

**Resolution:**

README.md and backend/.env.example were updated to document supported configurations:

- MongoDB Atlas.
- MongoDB replica sets.
- MongoDB sharded clusters.

**Outcome:**

The database deployment requirements are clearly documented.

### 5.9 Mongoose Update Option Deprecation

**Problem:**

Mongoose generated deprecation warnings for the `new` option in findOneAndUpdate.

**Resolution:**

The deprecated option was replaced with `returnDocument: "after"`.

**Outcome:**

The implementation uses the recommended update option while preserving the expected behavior.

### 5.10 Frontend Bundle Size

**Problem:**

The initial production build generated a minified JavaScript chunk of approximately 826 kB.

**Resolution:**

Route-level lazy loading was introduced for:

- Dashboard.
- Projects.
- Issues.

React lazy and Suspense were used to load application pages on demand.

**Outcome:**

The frontend uses route-level code splitting to improve initial loading behavior.

## 6. Security Testing

Security verification focused on authentication, authorization, request validation and user-specific resource access.

| Security Check | Status |
|---|---|
| Secure password hashing | Passed |
| Password hash excluded from API responses | Passed |
| JWT authentication | Passed |
| Invalid token rejection | Passed |
| HttpOnly authentication cookies | Passed |
| SameSite cookie configuration | Passed |
| Protected backend endpoints | Passed |
| Protected frontend routes | Passed |
| Authentication rate-limiting configuration | Passed |
| Untrusted origin rejection | Passed |
| JSON content-type validation | Passed |
| Cross-user project access restrictions | Passed |
| Cross-user issue access restrictions | Passed |
| Dashboard data isolation | Passed |
| Request-field tampering protection | Passed |
| Invalid resource identifier validation | Passed |
| Escaped search expressions | Passed |
| Private environment files excluded from Git | Passed |

Production cookie security and origin configuration depend on the deployment environment.

## 7. AI-Assisted Code Review

Code0 was used throughout development to review application architecture, security, backend APIs and full-stack integration.

### Review Activities

| Activity | Review Area | Status |
|---|---|---|
| Activity 1 | Architecture and database design | Completed |
| Activity 2 | Authentication and security | Completed |
| Activity 3 | Project and issue APIs | Completed |
| Activity 4 | Full-stack quality assurance | Completed |

### Final Code0 Review Findings

| Finding | Severity | Resolution |
|---|---|---|
| Undocumented MongoDB transaction requirement | High | Deployment requirements documented |
| Stale issue rows during pagination correction | Medium | Loading and state management corrected |
| Mongoose update option deprecation | Optional | Recommended update option adopted |
| Large initial JavaScript bundle | Optional | Route-level lazy loading introduced |
| Automated frontend test coverage | Optional | Documented as future improvement |
| Search scalability | Optional | Documented as future improvement |
| Additional CSRF token protection | Optional | Documented as future improvement |

The final Code0 review reported:

- 68 automated backend tests passed.
- All five backend test files passed.
- Frontend ESLint passed.
- Production build succeeded.
- Two confirmed issues were identified.
- Five optional improvements were identified.

The confirmed findings were addressed through targeted changes without unnecessary architectural restructuring.

Detailed AI-assisted development activities and evidence are available in [CODE0_USAGE.md](CODE0_USAGE.md).

## 8. Post-Review Regression Testing

Additional regression scenarios were included after implementing the final Code0 recommendations.

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| FT-085 | Issue creation using MongoDB Atlas transactions | Issue created successfully | Passed |
| FT-086 | Transactional project deletion | Associated issues removed | Passed |
| FT-087 | Final-page deletion without stale rows | Correct page displayed | Passed |
| FT-088 | Lazy-loaded dashboard | Dashboard renders correctly | Passed |
| FT-089 | Lazy-loaded projects | Projects render correctly | Passed |
| FT-090 | Lazy-loaded issues | Issues render correctly | Passed |

### Final Quality Checks

| Check | Command or Method | Status |
|---|---|---|
| Backend automated regression tests | `npm test` | Passed |
| Frontend ESLint | `npm run lint` | Passed |
| Frontend production build | `npm run build` | Passed |
| Production preview | `npm run preview` | Passed |
| Environment configuration | Manual inspection | Passed |
| Core application workflows | Browser testing | Passed |
| Database persistence | MongoDB Atlas verification | Passed |
| Responsive layout | Browser device mode | Passed |
| Authentication and authorization | Automated and manual testing | Passed |

## 9. Overall Testing Summary

### Automated Backend Tests

| Module | Total | Passed | Failed |
|---|---:|---:|---:|
| API Health | 4 | 4 | 0 |
| Authentication | 12 | 12 | 0 |
| Project Management | 15 | 15 | 0 |
| Issue Management | 31 | 31 | 0 |
| Dashboard Analytics | 6 | 6 | 0 |
| **Total** | **68** | **68** | **0** |

### Manual Frontend and Integration Tests

| Module | Total | Passed | Failed |
|---|---:|---:|---:|
| Authentication and Layout | 16 | 16 | 0 |
| Dashboard | 10 | 10 | 0 |
| Project Management | 14 | 14 | 0 |
| Issue Management | 34 | 34 | 0 |
| End-to-End Integration | 10 | 10 | 0 |
| Post-Review Regression | 6 | 6 | 0 |
| **Total** | **90** | **90** | **0** |

### Combined Test Results

| Metric | Result |
|---|---:|
| Automated Backend Tests | 68 |
| Manual Frontend and Integration Tests | 90 |
| Total Documented Test Cases | 158 |
| Passed | 158 |
| Failed | 0 |
| Pending | 0 |
| Overall Pass Rate | 100% |

The combined total includes automated backend tests and manually executed frontend and integration scenarios.

Security verification and build-quality checks are supplementary checks and are not counted separately in the 158 test cases.

## 10. Running Tests

### Backend Automated Tests

From the project root:

```bash
cd backend
npm install
npm test
```

Expected test summary:

```text
Test Files  5 passed (5)
Tests       68 passed (68)
```

Run tests sequentially if parallel execution causes resource constraints:

```bash
npm test -- --no-file-parallelism
```

### Individual Backend Test Files

```bash
npm test -- tests/health.test.js
npm test -- tests/auth.test.js
npm test -- tests/project.test.js
npm test -- tests/issue.test.js
npm test -- tests/dashboard.test.js
```

The automated integration tests use isolated in-memory MongoDB databases and do not require access to the application's MongoDB Atlas database.

Transaction-dependent tests use MongoMemoryReplSet.

### Frontend Code Quality

From the project root:

```bash
cd frontend
npm install
npm run lint
npm run build
```

### Production Preview

```bash
npm run preview -- --port 5173 --strictPort
```

Stop the frontend development server before starting the production preview.

Ensure that the backend server is running and the configured frontend origin matches the backend CORS configuration.

### Manual Application Testing

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd frontend
npm run dev
```

Open:

http://localhost:5173

Register a test account and create projects and issues to verify application functionality.

### Dependency Audit

Dependency vulnerabilities can be reviewed by running the following command separately in the frontend and backend directories:

```bash
npm audit
```

Dependency updates should be evaluated for compatibility before applying fixes.

## 11. Known Limitations

- Automated frontend tests are not currently configured.
- Frontend workflows are verified through manual testing.
- Large-scale performance and load testing have not been performed.
- Real-time collaboration and shared project membership are not implemented.
- Issues cannot be transferred between projects.
- Email verification and password recovery are not implemented.
- Duplicate registration responses may reveal whether an email is registered.
- Logout clears the authentication cookie but does not revoke an already issued JWT.
- Authentication rate limiting uses an in-memory store.
- Dedicated automated token-expiration and rate-limit tests remain future improvements.
- Authentication rate limiting is disabled in the automated test environment.
- Transaction-dependent operations require a compatible MongoDB deployment.
- Mutation requests require JSON content type, including DELETE and logout requests.
- Concurrency testing covers selected scenarios rather than exhaustive workloads.
- Search scalability may require indexed search for larger datasets.
- Additional CSRF token protection may be considered as a defense-in-depth improvement.
- Production deployment requires HTTPS and appropriate cookie and origin configuration.


## 12. Testing Evidence

Testing and development evidence is maintained in the `docs/screenshots/` directory.

The evidence includes actual application screenshots and screenshots of Code0-assisted development and review activities.

### 12.1 Application Evidence

| Module | Evidence | Functionality Demonstrated |
|---|---|---|
| Login | [View Screenshot](screenshots/login.png) | User authentication |
| Registration | [View Screenshot](screenshots/register.png) | Account creation and registration form |
| Dashboard | [View Screenshot](screenshots/dashboard.png) | Statistics, charts and recent issues |
| Projects | [View Screenshot](screenshots/projects.png) | Project management and workspace |
| Issues | [View Screenshot](screenshots/issues.png) | Issue listing, filtering, sorting and pagination |
| Create Issue | [View Screenshot](screenshots/create-issue.png) | Issue creation form |
| Issue Details | [View Screenshot](screenshots/issue-details.png) | Detailed issue information |
| Responsive Design | [View Screenshot](screenshots/responsive-view.png) | Responsive application layout |

### 12.2 Code0 Development Evidence

#### Activity 1 – Architecture and Database Design Review

- [Architecture Review – Part 1](screenshots/code0-activity-01-part-1.png)
- [Architecture Review – Part 2](screenshots/code0-activity-01-part-2.png)

#### Activity 2 – Authentication and Security Review

- [Authentication Review – Part 1](screenshots/code0-activity-02-part-1.png)
- [Authentication Review – Part 2](screenshots/code0-activity-02-part-2.png)

#### Activity 3 – Project and Issue API Review

- [Backend API Review – Part 1](screenshots/code0-activity-03-part-1.png)
- [Backend API Review – Part 2](screenshots/code0-activity-03-part-2.png)

#### Activity 4 – Full-Stack Code Review and Quality Assurance

- [Full-Stack Review – Part 1](screenshots/code0-activity-04-part-1.png)
- [Full-Stack Review – Part 2](screenshots/code0-activity-04-part-2.png)
- [Full-Stack Review – Part 3](screenshots/code0-activity-04-part-3.png)
- [Full-Stack Review – Part 4](screenshots/code0-activity-04-part-4.png)

### 12.3 Evidence Summary

| Evidence Category | Total |
|---|---:|
| Application Screenshots | 8 |
| Code0 Activity 1 | 2 |
| Code0 Activity 2 | 2 |
| Code0 Activity 3 | 2 |
| Code0 Activity 4 | 4 |
| **Total Evidence Screenshots** | **18** |

The application screenshots demonstrate the implemented user interface and application workflows.

The Code0 screenshots document actual AI-assisted development activities, technical recommendations and review findings.

Screenshots supplement the automated and manual testing records and are not a replacement for executed test results.

### Related Documentation

- [Project README](../README.md)
- [AI-Assisted Development Experience](CODE0_USAGE.md)
- [Screenshot Directory](screenshots/)


## 13. Conclusion

DevTrack was developed and evaluated through automated backend integration testing, manual API verification, frontend functional testing, end-to-end integration testing and AI-assisted code review.

The testing process covered authentication, project management, issue management, dashboard analytics, data persistence, authorization, input validation, transaction integrity and error handling.

Code0 contributed to identifying architecture improvements, security limitations, database consistency risks, pagination edge cases and frontend optimization opportunities.

The documented test suite consists of 68 automated backend tests and 90 manual frontend and integration scenarios.

All 158 documented test cases passed.

The application provides a functional, maintainable and secure foundation for personal software issue and project management within the tested scope.

---

**Project:** DevTrack

**Developer:** Dinesh Bishokarma

**Assessment:** Frigga Cloud – Software Developer Internship Technical Assessment
