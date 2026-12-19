
# DevTrack – Testing

## Testing Tools

- Vitest – Automated testing
- Supertest – API integration testing
- MongoDB Memory Server – Isolated database testing
- MongoDB Memory Replica Set – Transaction testing
- Postman – Manual API testing
- Browser Developer Tools – Frontend testing and debugging
- ESLint – Frontend code quality checks
- Vite – Production build verification

## Phase 1 – Backend Foundation

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-001 | Root endpoint | HTTP 200 | Passed |
| TC-002 | Healthy database connection (mocked) | HTTP 200 | Passed |
| TC-003 | Database unavailable (mocked) | HTTP 503 | Passed |
| TC-004 | Invalid route | HTTP 404 | Passed |

## Phase 2 – Authentication and Authorization

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-005 | User registration | HTTP 201 | Passed |
| TC-006 | Password hashing | Hashed password | Passed |
| TC-007 | Duplicate registration | HTTP 409 | Passed |
| TC-008 | Invalid registration | HTTP 400 | Passed |
| TC-009 | Valid login | HTTP 200 | Passed |
| TC-010 | Incorrect password | HTTP 401 | Passed |
| TC-011 | Unauthenticated access | HTTP 401 | Passed |
| TC-012 | Get authenticated user | HTTP 200 | Passed |
| TC-013 | Logout | Cookie cleared | Passed |
| TC-014 | Invalid JWT | HTTP 401 | Passed |
| TC-015 | Untrusted origin | HTTP 403 | Passed |
| TC-016 | Unsupported content type | HTTP 415 | Passed |

## Phase 3 – Project Management

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-017 | Create project | HTTP 201 | Passed |
| TC-018 | List projects | HTTP 200 | Passed |
| TC-019 | Get project | HTTP 200 | Passed |
| TC-020 | Update project | HTTP 200 | Passed |
| TC-021 | Delete project | HTTP 200 | Passed |
| TC-022 | Invalid project data | HTTP 400 | Passed |
| TC-023 | Invalid project ID | HTTP 400 | Passed |
| TC-024 | Empty project update | HTTP 400 | Passed |
| TC-025 | Nonexistent project | HTTP 404 | Passed |
| TC-026 | Unauthenticated access | HTTP 401 | Passed |
| TC-027 | Project list isolation | Own projects only | Passed |
| TC-028 | Unauthorized project access | HTTP 404 | Passed |
| TC-029 | Unauthorized project update | HTTP 404 | Passed |
| TC-030 | Unauthorized project deletion | HTTP 404 | Passed |
| TC-031 | Ownership modification | Owner unchanged | Passed |

## Phase 4 – Issue Management and Dashboard

### Issue Management

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-032 | Create issue | HTTP 201 | Passed |
| TC-033 | List issues | HTTP 200 | Passed |
| TC-034 | Get single issue | HTTP 200 | Passed |
| TC-035 | Update issue | HTTP 200 | Passed |
| TC-036 | Delete issue | HTTP 200 | Passed |
| TC-037 | Invalid issue title | HTTP 400 | Passed |
| TC-038 | Invalid enum values | HTTP 400 | Passed |
| TC-039 | Invalid issue ID | HTTP 400 | Passed |
| TC-040 | Nonexistent issue | HTTP 404 | Passed |
| TC-041 | Empty issue update | HTTP 400 | Passed |
| TC-042 | Search issues | Matching results | Passed |
| TC-043 | Filter by status | Matching results | Passed |
| TC-044 | Filter by priority | Matching results | Passed |
| TC-045 | Filter by type | Matching results | Passed |
| TC-046 | Filter by project | Matching results | Passed |
| TC-047 | Issue pagination | Correct page size | Passed |
| TC-048 | Issue sorting | Correct order | Passed |
| TC-049 | Unauthenticated access | HTTP 401 | Passed |
| TC-050 | Cross-user issue isolation | Own issues only | Passed |
| TC-051 | Unauthorized issue access | HTTP 404 | Passed |
| TC-052 | Unauthorized issue update | HTTP 404 | Passed |
| TC-053 | Unauthorized issue deletion | HTTP 404 | Passed |
| TC-054 | Unauthorized issue creation | HTTP 404 | Passed |
| TC-055 | Unauthorized project filter | HTTP 404 | Passed |
| TC-056 | Immutable field protection | Fields unchanged | Passed |
| TC-057 | Project cascade deletion | Related issues removed | Passed |
| TC-062 | Invalid query parameters | HTTP 400 | Passed |
| TC-063 | Regex search characters | Literal search | Passed |
| TC-064 | Transaction rollback | Project and issues preserved | Passed |
| TC-065 | Issue creation in deleted project | HTTP 404 | Passed |
| TC-066 | Concurrent creation and deletion | No orphaned issues | Passed |

### Dashboard

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-058 | Dashboard statistics | Correct counts | Passed |
| TC-059 | Empty dashboard | Zero counts | Passed |
| TC-060 | Dashboard data isolation | Own data only | Passed |
| TC-061 | Unauthenticated dashboard | HTTP 401 | Passed |
| TC-067 | Project without issues | Correct zero issue counts | Passed |
| TC-068 | Recent issues | Latest five issues | Passed |

## Phase 5 – Frontend Authentication and Layout

### Manual Frontend Test Cases

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| FT-001 | Unauthenticated application access | Redirect to login | Passed |
| FT-002 | Valid user registration | Account created and dashboard displayed | Passed |
| FT-003 | Duplicate registration | Error displayed | Passed |
| FT-004 | Weak password | Validation error displayed | Passed |
| FT-005 | Password confirmation mismatch | Validation error displayed | Passed |
| FT-006 | Valid login | Dashboard displayed | Passed |
| FT-007 | Invalid login | Authentication error displayed | Passed |
| FT-008 | Page refresh | Session retained | Passed |
| FT-009 | Authenticated access to login | Redirect to dashboard | Passed |
| FT-010 | Application navigation | Correct pages displayed | Passed |
| FT-011 | Logout | Redirect to login | Passed |
| FT-012 | Protected route after logout | Access prevented | Passed |
| FT-013 | Mobile sidebar | Opens and closes correctly | Passed |
| FT-014 | Password visibility toggle | Visibility changes correctly | Passed |
| FT-015 | Backend unavailable | Network error displayed | Passed |
| FT-016 | Invalid frontend route | 404 page displayed | Passed |

### Frontend Quality Checks

| Check | Command | Status |
|---|---|---|
| ESLint | `npm run lint` | Passed |
| Production build | `npm run build` | Passed |

## Manual Testing

The following workflows were verified using Postman, MongoDB Atlas, and browser-based frontend testing.

### Backend Foundation

- Backend availability and database connectivity.
- Health-check API and invalid route handling.

### Authentication

- Registration, login and logout.
- Duplicate registration and invalid credentials.
- Input validation and protected endpoints.
- Password hashing and database persistence.

### Project Management

- Project creation, retrieval, updating and deletion.
- Invalid project data and ID validation.
- Ownership authorization and cross-user data isolation.

### Issue Management

- Issue creation, retrieval, updating and deletion.
- Issue status, priority and type management.
- Search, filtering, sorting and pagination.
- Cross-user access prevention.
- Project deletion and associated issue cleanup.

### Dashboard

- Project and issue counts.
- Status, priority and type distribution.
- Completion rate calculation.
- User-specific statistics.

### Frontend Authentication and Layout

- User registration, login and logout.
- Frontend-backend API integration.
- Form validation and authentication error handling.
- Session persistence after page refresh.
- Protected and public route behavior.
- Dashboard, Projects and Issues page navigation.
- Responsive sidebar and application layout.
- Password visibility controls.
- Network error and invalid route handling.

## Issues and Resolutions

| Issue | Resolution |
|---|---|
| Missing Rolldown native binding | Reinstalled dependencies with optional packages |
| Deprecated express-rate-limit default import | Replaced with named import |
| Non-atomic project deletion | Implemented MongoDB transactions |
| Concurrent issue creation during deletion | Coordinated writes to the project document |
| Transaction testing on standalone MongoDB | Migrated relevant tests to MongoMemoryReplSet |
| Undefined MongoMemoryReplSet | Corrected the test file import |
| Incorrect frontend import paths | Corrected relative component imports in App.jsx |
| Missing default component export | Added default export to Projects.jsx |
| React Fast Refresh ESLint error | Applied targeted ESLint suppression to the context export |

## Test Summary

### Automated Backend Tests

| Module | Total Tests | Passed | Failed |
|---|---:|---:|---:|
| Backend Foundation | 4 | 4 | 0 |
| Authentication | 12 | 12 | 0 |
| Project Management | 15 | 15 | 0 |
| Issue Management | 31 | 31 | 0 |
| Dashboard | 6 | 6 | 0 |
| **Total** | **68** | **68** | **0** |

### Manual Frontend Tests

| Module | Total Tests | Passed | Failed |
|---|---:|---:|---:|
| Frontend Authentication and Layout | 16 | 16 | 0 |
| **Total** | **16** | **16** | **0** |

### Overall Testing Summary

| Category | Total Tests | Passed | Failed |
|---|---:|---:|---:|
| Automated backend tests | 68 | 68 | 0 |
| Manual frontend tests | 16 | 16 | 0 |
| **Total** | **84** | **84** | **0** |

### Frontend Quality Verification

- ESLint: Passed.
- Production build: Passed.

## Run Automated Tests

From the project root:

```bash
cd backend
npm install
npm test
```

Run individual test suites:

```bash
npm test -- tests/health.test.js
npm test -- tests/auth.test.js
npm test -- tests/project.test.js
npm test -- tests/issue.test.js
npm test -- tests/dashboard.test.js
```

Run test files sequentially if required:

```bash
npm test -- --no-file-parallelism
```

If the Rolldown native binding error occurs, remove
`node_modules` and `package-lock.json`, then run:

```bash
npm cache verify
npm install --include=optional
```

## Run Frontend Quality Checks

From the project root:

```bash
cd frontend
npm install
npm run lint
npm run build
```

Start the frontend development server:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

Ensure the backend server is running at `http://localhost:5000`
before performing manual frontend integration tests.

## Security and Data Integrity Measures

- bcrypt password hashing.
- JWT authentication with HttpOnly cookies.
- Request input validation.
- Authentication rate limiting.
- Restricted CORS and CSRF mitigation.
- Protected API endpoints.
- Password hashes excluded from API responses.
- Project ownership authorization.
- User-specific data isolation.
- Update field whitelisting.
- Immutable ownership and relationship fields.
- Escaped regex search input.
- Validated pagination parameters.
- Transaction-based project deletion and issue cleanup.
- Coordinated writes during issue creation and project deletion.
- Credential-enabled Axios API requests.
- Frontend protected and public routes.
- Authentication session initialization.
- Client-side registration and login validation.

## Known Limitations

- Email verification and password reset are not implemented.
- Duplicate registration responses may reveal registered email addresses.
- Logout clears cookies but does not revoke previously issued JWTs.
- Rate limiting uses an in-memory store and is disabled during automated tests.
- JWT expiration and rate limiting require dedicated tests.
- Projects currently support individual ownership only.
- Mutation requests require JSON content type, including DELETE requests.
- MongoDB transactions require a replica set or sharded cluster.
- Concurrency testing covers a limited scenario rather than exhaustive load testing.
- Production deployment requires HTTPS and appropriate cookie configuration.
- Automated frontend tests are not yet implemented.
- Dashboard, Projects and Issues interfaces currently contain placeholders.
- React context export uses a targeted Fast Refresh ESLint suppression.

## Current Testing Status

The backend foundation, authentication, project management,
issue management and dashboard APIs have been tested.

Frontend authentication, session management, route protection,
application navigation and responsive layout have been manually
verified.

The frontend successfully passes ESLint and production build checks.

Functional dashboard, project management and issue management
interfaces will be implemented and tested in Phase 6.

Final application screenshots will be captured after completing
the functional frontend.
