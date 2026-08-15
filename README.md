# Project Setup

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* PostgreSQL

## Installation

### 1. Install Dependencies

After opening or cloning the project for the first time, run:

```bash
npm install
```

### 2. Set Up PostgreSQL

Make sure PostgreSQL is installed and running.

Create a PostgreSQL database for this project, then create a `.env` file in the project root.

Example:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
```

Replace `username`, `password`, and `database_name` with your PostgreSQL configuration.

### 3. Set Up the Database

Make sure the `prisma/migrations` folder is available in the project.

Run:

```bash
npx prisma migrate deploy
```

This command applies the existing migrations from the repository to the PostgreSQL database.

> **Do not run `npx prisma migrate dev` during the initial project setup.**
>
> `migrate dev` is used when you make changes to `schema.prisma` and want to create a new migration.

### 4. Generate Prisma Client

Run:

```bash
npx prisma generate
```

This command generates the Prisma Client based on `schema.prisma`.

### 5. Run the Project

After completing all setup steps, run:

```bash
npm run start-dev
```

## Quick Setup

If PostgreSQL and the database are already configured, run:

```bash
npm install
npx prisma migrate deploy
npx prisma generate
npm run start-dev
```
