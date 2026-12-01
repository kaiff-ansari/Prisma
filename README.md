# Prisma ORM with PostgreSQL

Prisma is an **ORM (Object-Relational Mapper)** for Node.js and TypeScript applications. It makes it easier to work with databases using JavaScript/TypeScript instead of writing SQL for every operation.

## What is ORM?

**ORM = Object-Relational Mapper**

An ORM connects your application code with database tables.

For example, instead of writing SQL:

```sql
SELECT * FROM User;
```

With Prisma, you can write:

```javascript
const users = await prisma.user.findMany();
```

Prisma converts your code into the required SQL and communicates with the database.

### Why use Prisma?

- Easier database queries
- Type-safe database operations
- Database migrations
- Easy CRUD operations
- Works well with Node.js and TypeScript
- Less manual SQL

---

# 1. Create a Node.js Project

```bash
mkdir prisma-project
cd prisma-project
npm init -y
```

### What these commands do:

- `mkdir prisma-project` → Creates a new project folder.
- `cd prisma-project` → Moves into the project folder.
- `npm init -y` → Creates a `package.json` file with default settings.

---

# 2. Install Prisma

### JavaScript

```bash
npm install prisma@7 --save-dev
npm install @prisma/client@7 @prisma/adapter-pg pg dotenv
```

### TypeScript

```bash
npm install typescript
npm install prisma@7 @types/node @types/pg --save-dev
npm install @prisma/client@7 @prisma/adapter-pg pg dotenv
```

### What they are used for:

- `prisma` → Prisma CLI and development tools.
- `@prisma/client` → Allows your application to communicate with the database.
- `@prisma/adapter-pg` → PostgreSQL adapter for Prisma.
- `pg` → PostgreSQL driver for Node.js.
- `dotenv` → Loads environment variables from `.env`.
- `typescript` → Adds TypeScript support.
- `@types/node` → TypeScript types for Node.js.
- `@types/pg` → TypeScript types for PostgreSQL.

For TypeScript:

```bash
npx tsc --init
```

This creates a `tsconfig.json` file for TypeScript configuration.

---

# 3. Initialize Prisma

```bash
npx prisma init --datasource-provider postgresql
```

This initializes Prisma in your project.

It creates files such as:

```text
prisma/
  schema.prisma

prisma.config.ts
.env
```

### Command explanation

- `npx` → Runs a package command.
- `prisma init` → Creates the basic Prisma setup.
- `--datasource-provider postgresql` → Tells Prisma that PostgreSQL is being used.

---

# 4. Configure Database Connection

Open `.env`:

```env
DATABASE_URL="postgresql://username:password@host:5432/database?sslmode=require"
```

This is the connection string Prisma uses to connect to PostgreSQL.

Replace:

- `username` → PostgreSQL username
- `password` → PostgreSQL password
- `host` → Database host
- `5432` → PostgreSQL port
- `database` → Database name

**Important:** Never share or commit your `.env` file.

---

# 5. Configure Prisma

Open `prisma.config.ts`:

```typescript
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
```

### What this does

This tells Prisma:

- Where the Prisma schema is located.
- Where migrations should be stored.
- Which database URL should be used.

---

# 6. Create Database Models

Open:

```text
prisma/schema.prisma
```

Example:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
}

model User {
  id       Int    @id @default(autoincrement())
  username String @unique
  email    String @unique
  password String
}

model Todo {
  id          Int     @id @default(autoincrement())
  title       String
  description String
  done        Boolean @default(false)
}
```

### Important Prisma keywords

| Keyword | Meaning |
|---|---|
| `model` | Defines a database table |
| `Int` | Integer/number |
| `String` | Text |
| `Boolean` | `true` or `false` |
| `@id` | Primary key |
| `@unique` | Value must be unique |
| `@default()` | Sets a default value |
| `autoincrement()` | Automatically increases the ID |

For example:

```prisma
id Int @id @default(autoincrement())
```

means:

> `id` is the primary key and its value is automatically generated.

---

# 7. Generate Prisma Client

```bash
npx prisma generate
```

This generates **Prisma Client** based on your `schema.prisma`.

Prisma Client is what your Node.js application uses to communicate with the database.

For example:

```javascript
prisma.user.findMany()
```

---

# 8. Create Database Migration

```bash
npx prisma migrate dev --name init
```

This creates and applies a database migration.

### What happens?

1. Prisma checks your schema.
2. Creates a migration.
3. Applies the migration to PostgreSQL.
4. Updates the database structure.

If you change your model later:

```bash
npx prisma migrate dev --name add-user-fields
```

The new migration applies the changes.

### Common migration command

```bash
npx prisma migrate deploy
```

This applies existing migrations in a production environment.

---

# 9. Configure Prisma Client

Prisma 7 uses a PostgreSQL driver adapter when connecting through `pg`.

### JavaScript

Create:

```text
src/config/prisma.js
```

```javascript
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

export default prisma;
```

### TypeScript

Create:

```text
src/config/prisma.ts
```

```typescript
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

export default prisma;
```

Now you can import `prisma` anywhere in your application.

---

# 10. Use Prisma Client

Example: Create a user.

```javascript
import prisma from "./config/prisma.js";

async function createUser() {
  const user = await prisma.user.create({
    data: {
      username: "Kaif",
      email: "kaif@example.com",
      password: "hashed-password",
    },
  });

  console.log(user);
}

createUser()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Here:

```javascript
prisma.user.create()
```

means:

> Create a new record in the `User` table.

Prisma also provides methods such as:

```javascript
prisma.user.findMany()
prisma.user.findUnique()
prisma.user.update()
prisma.user.delete()
```

These are commonly used for **CRUD** operations.

### CRUD

- **C** → Create
- **R** → Read
- **U** → Update
- **D** → Delete

---

# 11. Useful Prisma Commands

| Command | Simple Explanation |
|---|---|
| `npx prisma init --datasource-provider postgresql` | Create Prisma setup |
| `npx prisma generate` | Generate Prisma Client |
| `npx prisma migrate dev --name init` | Create and apply a migration |
| `npx prisma migrate deploy` | Apply migrations in production |
| `npx prisma studio` | Open a visual database browser |
| `npx prisma db pull` | Get schema from an existing database |
| `npx prisma validate` | Check if Prisma schema is valid |

---

# 12. Prisma Studio

```bash
npx prisma studio
```

Prisma Studio opens a visual interface where you can view and manage your database records.

It is useful for checking your tables and data during development.

---

# 13. Pull an Existing Database

```bash
npx prisma db pull
```

This reads an existing database and updates your Prisma schema based on the database structure.

This is useful when the database already exists.

---

# 14. Validate Prisma Schema

```bash
npx prisma validate
```

This checks whether your Prisma schema is valid.

If there is a configuration or schema error, Prisma will report it.

---

# Prisma Project Structure

A simple project can look like this:

```text
prisma-project/
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── src/
│   └── config/
│       └── prisma.js
│
├── .env
├── prisma.config.ts
├── package.json
└── README.md
```

---

# Important Things to Remember

- `schema.prisma` → Defines your database models.
- `prisma.config.ts` → Prisma configuration.
- `.env` → Stores environment variables.
- `PrismaClient` → Used to communicate with the database.
- `migrate dev` → Creates and applies migrations during development.
- `migrate deploy` → Applies existing migrations in production.
- `prisma generate` → Generates Prisma Client.
- `prisma studio` → Opens a visual database interface.
- `db pull` → Reads an existing database structure.
- `validate` → Checks the Prisma schema.

## Simple Prisma Flow

```text
Node.js Application
        ↓
   Prisma Client
        ↓
   Prisma Schema
        ↓
   PostgreSQL
        ↓
     Database
```

### In short

**Prisma = a tool that makes working with PostgreSQL easier from Node.js/TypeScript.**

Instead of writing SQL for every database operation, you can use JavaScript/TypeScript methods such as:

```javascript
prisma.user.create()
prisma.user.findMany()
prisma.user.update()
prisma.user.delete()
```
