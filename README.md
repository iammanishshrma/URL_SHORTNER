# URL Shortener Service

A modern URL shortening service built with Node.js, Express, and PostgreSQL, featuring user authentication and secure URL management.

## Features

-   🔗 URL Shortening: Create shortened versions of long URLs
-   👤 User Authentication: Secure signup and login functionality
-   🔒 Protected Routes: URL management tied to user accounts
-   📊 PostgreSQL Database: Reliable data storage with Drizzle ORM
-   ✨ Input Validation: Request validation using Zod
-   🚀 Modern JavaScript: ESM modules and latest Node.js features

## Prerequisites

-   Node.js (Latest LTS version recommended)
-   PostgreSQL
-   pnpm (v10.16.1 or later)
-   Docker (optional, for containerized database)

## Setup Instructions

1. Clone the repository:

    ```bash
    git clone https://github.com/iammanishshrma/URL_SHORTNER.git
    cd URL_SHORTNER
    ```

2. Install dependencies:

    ```bash
    pnpm install
    ```

3. Environment Setup:
   Create a `.env` file in the root directory with the following variables:

    ```env
    PORT=REPLACE_WITH_YOUR_PORT
    DATABASE_URL=REPLACE_WITH_YOUR_DB_URL
    JWT_SECRET=REPLACE_WITH_YOUR_JWT_SECRET
    ```

4. Database Setup:

    - If using Docker:
        ```bash
        docker-compose up -d
        ```
    - Run database migrations:
        ```bash
        pnpm db:push
        ```

5. Start the development server:
    ```bash
    pnpm dev
    ```

## API Endpoints

### Authentication

-   `POST /api/auth/signup` - Create a new user account
-   `POST /api/auth/login` - Login to existing account

### URL Management

-   `POST /api/url/shorten` - Create a shortened URL
-   `GET /api/url/:shortId` - Redirect to original URL
-   `GET /api/url/list` - Get list of user's URLs
-   `DELETE /api/url/:shortId` - Delete a shortened URL

## Tech Stack

-   **Runtime**: Node.js with Express
-   **Database**: PostgreSQL
-   **ORM**: Drizzle ORM
-   **Authentication**: JWT
-   **Validation**: Zod
-   **Development Tools**: pnpm, Docker

## Development Tools

-   `pnpm dev` - Start development server with hot reload
-   `pnpm db:push` - Push database schema changes
-   `pnpm db:studio` - Open Drizzle Studio for database management

## License

ISC

---

Built with ❤️ using Node.js and PostgreSQL
