
# DevTrack – Testing

## Testing Tools

- Vitest – Automated testing
- Supertest – API integration testing
- MongoDB Memory Server – Isolated database testing
- Postman – Manual API testing

## Phase 1 – Backend Foundation

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| TC-001 | Root endpoint | HTTP 200 | Passed |
| TC-002 | Healthy database connection (mocked) | HTTP 200 | Passed |
| TC-003 | Database unavailable (mocked) | HTTP 503 | Passed |
| TC-004 | Invalid route | HTTP 404 | Passed |

### Dependency Issue and Resolution

Vitest failed to start due to a missing Rolldown native binding.

The issue was resolved by removing `node_modules` and `package-lock.json`, verifying the npm cache and reinstalling dependencies using:

```bash
npm install --include=optional
```

Vitest started successfully after reinstalling dependencies.

## Phase 2 – Authentication and Authorization

Authentication APIs were tested using an isolated MongoDB instance to avoid modifying the development database.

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

Project APIs were tested for CRUD operations, input validation, authentication and ownership authorization.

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

## Manual Testing

The following workflows were successfully verified using Postman and MongoDB Atlas:

### Backend Foundation

- Backend availability and database connectivity.
- Health-check API and invalid route handling.

### Authentication

- User registration and duplicate registration.
- Invalid input validation.
- Login with valid and invalid credentials.
- Authenticated user retrieval.
- Logout and unauthorized access after logout.
- Password hashing and user persistence in MongoDB.

### Project Management

- Project creation, retrieval, updating and deletion.
- Invalid project data and MongoDB ID validation.
- Protected project endpoints.
- Ownership authorization using separate user accounts.
- Prevention of unauthorized project access, modification and deletion.

## Test Summary

| Module | Total Tests | Passed | Failed |
|---|---:|---:|---:|
| Backend Foundation | 4 | 4 | 0 |
| Authentication | 12 | 12 | 0 |
| Project Management | 15 | 15 | 0 |
| **Total** | **31** | **31** | **0** |

## Run Automated Tests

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
```

## Security Measures

- bcrypt password hashing.
- JWT authentication with HttpOnly cookies.
- Request input validation.
- Authentication rate limiting.
- Restricted CORS and CSRF mitigation.
- Protected API endpoints.
- Password hashes excluded from API responses.
- Project ownership authorization.
- User-specific data isolation.
- Prevention of unauthorized ownership modification.

## Known Limitations

- Email verification and password reset are not implemented.
- Duplicate registration responses may reveal registered email addresses.
- Logout clears cookies but does not revoke previously issued JWTs.
- Rate limiting uses an in-memory store and is disabled during automated tests.
- JWT expiration and rate limiting require dedicated tests.
- Projects currently support individual ownership only.
- Production deployment requires HTTPS and appropriate cookie configuration.
