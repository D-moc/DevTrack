# AI Development Experience – Code0

## Overview

Code0 was used as an AI-assisted development tool during the development of DevTrack. Its recommendations were independently reviewed and evaluated before implementation.

## Activity 1: Architecture and Database Design

### Objective

Review the initial MERN project structure and identify improvements in maintainability, separation of concerns, database design, security and testability.

### Prompt

I asked Code0 to review the existing project structure, suggest architectural improvements, recommend MongoDB collections and relationships, identify important security practices and propose a suitable implementation sequence without modifying any files.

### Code0 Recommendations

- Organize backend application modules inside a dedicated `src/` directory.
- Separate Express application configuration from server initialization.
- Use User, Project and Issue collections with Mongoose references.
- Add database indexes for frequently used filters.
- Implement bcrypt password hashing and JWT authentication.
- Validate request bodies, query parameters and MongoDB IDs.
- Enforce authorization for project and issue operations.
- Use centralized error handling and restricted CORS configuration.
- Consider authentication rate limiting and secure cookie-based authentication.
- Implement focused automated API tests using Vitest and Supertest.

### Changes Implemented

- Reorganized backend application modules into a dedicated `src/` directory.
- Retained separate `app.js` and `server.js` files.
- Selected User, Project and Issue as the primary database entities.
- Added cookie-parser and express-rate-limit dependencies.
- Deferred unnecessary service layers and advanced role management to keep the initial application scope manageable.

### Independent Verification

I reviewed Code0's recommendations against the project requirements and existing folder structure.

I manually verified the updated directory structure using PowerShell and checked the installed dependencies in `package.json`.

The proposed database relationships and security recommendations were evaluated before implementation. Their functional correctness will be verified during subsequent development and API testing.

### Outcome

Established a maintainable project architecture and a clear implementation roadmap. Code0 assisted with architectural planning and identifying security considerations, while the final implementation decisions remained under my control.

### Evidence

**Part 1 – Architecture Review**

![Architecture Review](screenshots/code0-activity-01-part-1.png)

**Part 2 – Database Design and Security Recommendations**

![Database and Security Review](screenshots/code0-activity-01-part-2.png)