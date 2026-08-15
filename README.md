# Project Setup

## Prerequisites

Pastikan sudah terinstall:

* Node.js
* npm
* PostgreSQL

## Installation

### 1. Install Dependencies

Setelah pertama kali membuka atau melakukan clone project, jalankan:

```bash
npm install
```

### 2. Setup PostgreSQL

Pastikan PostgreSQL sudah terinstall dan sedang berjalan.

Buat database PostgreSQL untuk project ini, kemudian buat file `.env` pada root project.

Contoh:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/nama_database"
```

Sesuaikan `username`, `password`, dan `nama_database` dengan konfigurasi PostgreSQL di komputer masing-masing.

### 3. Setup Database

Pastikan folder `prisma/migrations` sudah tersedia di dalam project.

Jalankan:

```bash
npx prisma migrate deploy
```

Perintah ini akan menerapkan migration yang sudah tersedia di repository ke database PostgreSQL.

> **Jangan menjalankan `npx prisma migrate dev` saat pertama kali melakukan setup project.**
>
> `migrate dev` digunakan ketika melakukan perubahan pada `schema.prisma` dan ingin membuat migration baru.

### 4. Generate Prisma Client

Jalankan:

```bash
npx prisma generate
```

Perintah ini akan membuat Prisma Client berdasarkan `schema.prisma`.

### 5. Jalankan Project

Setelah semua setup selesai, jalankan:

```bash
npm run start-dev
```

## Quick Setup

Jika PostgreSQL dan database sudah siap, jalankan:

```bash
npm install
npx prisma migrate deploy
npx prisma generate
npm run start-dev
```
