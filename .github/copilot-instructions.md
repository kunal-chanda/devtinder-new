# DevTinder - AI Coding Agent Instructions

## Project Overview

DevTinder is a full-stack dating app backend with Express.js and MongoDB/Mongoose. The architecture separates concerns into a main app server ([src/app.js](src/app.js)), database configuration ([src/config/database.js](src/config/database.js)), and a User model ([src/models/user.js](src/models/user.js)).

## Critical Architecture Patterns

### 1. Mongoose Schema with Validation

- User model uses Mongoose with **strict field-level validation** (see [src/models/user.js](src/models/user.js))
- Email: validated as unique, lowercase, trimmed using `validator.isEmail()`
- Password: must be strong password (validated via `validator.isStrongPassword()`) with 8+ character minimum
- Age: minimum 15 years old
- When adding new fields to User schema, always include appropriate validators and defaults

### 2. Password Security

- **Passwords are hashed using bcrypt** with salt rounds of 10 in [src/app.js](src/app.js#L5)
- Always use `bcrypt.hash(password, 10)` on signup, `bcrypt.compare()` on login
- Never store plaintext passwords or use weak hashing

### 3. Authentication Pattern (Current)

- Login API sets static cookie token (hardcoded - needs improvement)
- **Future: Replace hardcoded token with JWT or proper session management**
- Authenticate by checking cookie on protected routes

## API Conventions

### Request/Response Structure

- All endpoints use async/await with try-catch error handling
- Error responses: `res.status(500).send("Internal Server Error: " + error.message)`
- Success responses: `res.status(200).send()` or `res.status(201).send()` for creation

### Current Endpoints

- **POST /signUp**: Create user (requires firstName, lastName, email, password)
- **POST /login**: Verify credentials, set cookie (requires email, password)
- **GET /feed**: Return all users (no parameters)
- **GET /user**: Query users by email and age (body params)
- **DELETE /user**: Remove user by ID (body param: \_id)

### Known Issues to Address

- GET endpoints use request body for query parameters (should use query params instead)
- Missing input validation for empty/null fields on POST requests
- No authorization checks on DELETE endpoint (any user can delete any user)

## Database Connection

- MongoDB connection in [src/config/database.js](src/config/database.js)
- Connection string hardcoded (should move to environment variables)
- Called via `require("./config/database")` in [src/app.js](src/app.js#L2-L3)

## Development Workflow

### Starting the Server

- **Development**: `npm run dev` (uses nodemon for auto-reload)
- **Production**: `npm start` (runs [src/app.js](src/app.js) directly)

### Dependencies

- **express** ^5.1.0 - HTTP server framework
- **mongoose** ^8.18.1 - MongoDB ODM with schema validation
- **bcrypt** ^6.0.0 - Password hashing
- **validator** ^13.15.15 - String validation utilities
- **cookie-parser** ^1.4.7 - Cookie middleware
- **mongodb** ^6.19.0 - Native MongoDB driver (included with mongoose)

## Code Quality Notes

- No test suite currently configured (`"test": "echo \"Error: no test specified\"`)
- Error handling: Some routes console.error, others rely on catch blocks
- Middleware: express.json() automatically parses JSON bodies, cookieParser() handles cookies

## When Adding Features

1. **New endpoints**: Follow async/await + try-catch pattern from existing routes
2. **Data validation**: Use Mongoose schema validators or validator.js library
3. **User modifications**: Always bcrypt-hash passwords before storing
4. **Database changes**: Update [src/models/user.js](src/models/user.js) schema, test with sample data
5. **Error scenarios**: Include both 4xx (validation) and 5xx (server) responses
