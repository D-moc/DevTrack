# DevTrack – Software Issue & Bug Management System

DevTrack is a full-stack web application built using the MERN stack to help developers organize projects, report bugs, prioritize issues and track their resolution through a centralized platform.

## Problem Statement

Managing software bugs and development tasks manually can lead to missed issues, inefficient prioritization and difficulty tracking project progress.

DevTrack aims to address these challenges by providing a structured, secure and user-friendly issue management platform.

## Planned Features

- User registration and authentication
- Secure authentication and authorization
- Project creation and management
- Issue creation, viewing, updating and deletion
- Issue priority and status tracking
- Search and filtering
- Dashboard statistics and analytics
- Responsive user interface
- Input validation and centralized error handling
- Automated API testing

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS, Lucide React |
| API Integration | Axios |
| Data Visualization | Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt, HttpOnly Cookies |
| Security | Helmet, CORS, Express Rate Limit |
| Validation | Express Validator |
| Testing | Vitest, Supertest, Postman |
| Code Quality | ESLint |
| Version Control | Git, GitHub |
| AI Development Tool | Code0 |

## Application Architecture

The application follows a modular client-server architecture with separation of concerns between frontend components, backend routes, controllers, middleware and database models.

## Project Structure

```text
DevTrack/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── utils/
│   │   └── app.js
│   ├── tests/
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── docs/
│   ├── screenshots/
│   ├── CODE0_USAGE.md
│   └── TESTING.md
├── .gitignore
└── README.md
```

## AI-Assisted Development

Code0 is used during development to assist with architectural planning, implementation review, debugging, security improvements and testing.

All AI-generated recommendations are independently reviewed and verified before implementation.

Detailed development activities are documented in [Code0 Development Experience](docs/CODE0_USAGE.md).

## Development Status

Currently under development as part of the Frigga Cloud Software Developer Intern technical assessment.

## Author

**Dinesh Bishokarma**

GitHub: [D-moc](https://github.com/D-moc)