# Storefront Backend Project

## Project Overview

This is a RESTful API for an online storefront backend built with Node.js, Express, and PostgreSQL. The API provides endpoints for managing users, products, and orders with JWT authentication for secure access.

## Technology Stack

- **PostgreSQL** - Database
- **Node.js & Express** - Application server
- **TypeScript** - Type-safe JavaScript
- **dotenv** - Environment variable management
- **db-migrate** - Database migrations
- **jsonwebtoken** - JWT authentication
- **bcrypt** - Password hashing
- **Jasmine** - Testing framework
- **supertest** - HTTP endpoint testing

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- Docker and Docker Compose (recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nd0067-c2-creating-an-api-with-postgresql-and-express-project-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   Create a `.env` file in the project root with the following variables:
   ```
   POSTGRES_HOST=127.0.0.1
   POSTGRES_DB=storefront_dev
   POSTGRES_TEST_DB=storefront_test
   POSTGRES_USER=ali_postgres
   POSTGRES_PASSWORD=ali123
   ENV=dev
   BCRYPT_PASSWORD=your-secret-pepper
   SALT_ROUNDS=10
   TOKEN_SECRET=your-jwt-secret
   ```
   
   **Note for Reviewers**: For submission purposes, the `.env` file with actual values will be included in the zip file.

### Database Setup

#### Option 1: Using Docker (Recommended)

1. **Start PostgreSQL container**
   ```bash
   docker-compose up -d
   ```

2. **Verify container is running**
   ```bash
   docker ps
   ```

3. **Create databases**
   ```bash
   docker exec storefront_postgres psql -U ali_postgres -c "CREATE DATABASE storefront_dev;"
   docker exec storefront_postgres psql -U ali_postgres -c "CREATE DATABASE storefront_test;"
   ```

4. **Run migrations**
   ```bash
   npm run migrate-up
   ```

#### Option 2: Using Local PostgreSQL

1. **Ensure PostgreSQL service is stopped** (to avoid port conflicts with Docker)
   ```bash
   sudo systemctl stop postgresql
   sudo systemctl disable postgresql
   ```

2. **Follow Docker steps above**

### Database Connection

The application connects to PostgreSQL on:
- **Host**: 127.0.0.1
- **Port**: 5432
- **Development Database**: storefront_dev
- **Test Database**: storefront_test
- **User**: ali_postgres

The connection pool is configured in `src/database.ts` and automatically switches between dev and test databases based on the `ENV` variable.

### Database Schema

The database consists of 4 tables:

1. **users** - User accounts with hashed passwords
2. **products** - Product catalog
3. **orders** - Customer orders
4. **order_products** - Junction table for order-product relationships

For detailed schema and API routes, see `REQUIREMENTS.md`.

## Running the Application

### Development Mode

```bash
npm run build
npm run start
```

The server will start on `http://localhost:3000`

### Running Tests

```bash
ENV=test npm run test
```

This will:
1. Build the TypeScript code
2. Run all unit tests (models)
3. Run all integration tests (endpoints)

**Test Results**: All 50 tests should pass (31 model tests + 19 endpoint tests)

## API Endpoints

The API server runs on port `3000`. All endpoints are documented in `REQUIREMENTS.md`.

### Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

Tokens are obtained by:
- Creating a new user: `POST /users`
- Authenticating: `POST /users/authenticate`

## Project Structure

```
├── migrations/          # Database migration files
├── spec/               # Jasmine test configuration
├── src/
│   ├── handlers/       # Express route handlers
│   ├── middleware/     # Authentication middleware
│   ├── models/         # Database models
│   ├── tests/          # Test files
│   ├── types/          # TypeScript type definitions
│   ├── database.ts     # Database connection
│   └── server.ts       # Express app entry point
├── .env                # Environment variables (not in git)
├── database.json       # db-migrate configuration
├── docker-compose.yml  # PostgreSQL container setup
├── package.json        # Dependencies and scripts
└── tsconfig.json       # TypeScript configuration
```

## Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Start the server
- `npm run test` - Run all tests
- `npm run jasmine` - Run Jasmine tests only
- `npm run migrate-up` - Run database migrations
- `npm run migrate-down` - Rollback database migrations

## Port Information

- **API Server**: 3000
- **PostgreSQL**: 5432

## Troubleshooting

### PostgreSQL Connection Issues

If you encounter "password authentication failed" errors:

1. Ensure the host PostgreSQL service is not running:
   ```bash
   sudo systemctl stop postgresql
   ```

2. Restart the Docker container:
   ```bash
   docker restart storefront_postgres
   ```

3. Verify connection:
   ```bash
   PGPASSWORD=ali123 psql -h 127.0.0.1 -U ali_postgres -d storefront_test -c "SELECT 1;"
   ```

## Original Project Requirements

## Steps to Completion

### 1. Plan to Meet Requirements

In this repo there is a `REQUIREMENTS.md` document which outlines what this API needs to supply for the frontend, as well as the agreed upon data shapes to be passed between front and backend. This is much like a document you might come across in real life when building or extending an API. 

Your first task is to read the requirements and update the document with the following:
- Determine the RESTful route for each endpoint listed. Add the RESTful route and HTTP verb to the document so that the frontend developer can begin to build their fetch requests.    
**Example**: A SHOW route: 'blogs/:id' [GET] 

- Design the Postgres database tables based off the data shape requirements. Add to the requirements document the database tables and columns being sure to mark foreign keys.   
**Example**: You can format this however you like but these types of information should be provided
Table: Books (id:varchar, title:varchar, author:varchar, published_year:varchar, publisher_id:string[foreign key to publishers table], pages:number)

**NOTE** It is important to remember that there might not be a one to one ratio between data shapes and database tables. Data shapes only outline the structure of objects being passed between frontend and API, the database may need multiple tables to store a single shape. 

### 2.  DB Creation and Migrations

Now that you have the structure of the databse outlined, it is time to create the database and migrations. Add the npm packages dotenv and db-migrate that we used in the course and setup your Postgres database. If you get stuck, you can always revisit the database lesson for a reminder. 

You must also ensure that any sensitive information is hashed with bcrypt. If any passwords are found in plain text in your application it will not pass.

### 3. Models

Create the models for each database table. The methods in each model should map to the endpoints in `REQUIREMENTS.md`. Remember that these models should all have test suites and mocks.

### 4. Express Handlers

Set up the Express handlers to route incoming requests to the correct model method. Make sure that the endpoints you create match up with the enpoints listed in `REQUIREMENTS.md`. Endpoints must have tests and be CORS enabled. 

### 5. JWTs

Add JWT functionality as shown in the course. Make sure that JWTs are required for the routes listed in `REQUIUREMENTS.md`.

### 6. QA and `README.md`

Before submitting, make sure that your project is complete with a `README.md`. Your `README.md` must include instructions for setting up and running your project including how you setup, run, and connect to your database. 

Before submitting your project, spin it up and test each endpoint. If each one responds with data that matches the data shapes from the `REQUIREMENTS.md`, it is ready for submission!
