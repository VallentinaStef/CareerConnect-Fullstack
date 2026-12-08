# CareerConnect Backend

Backend NestJS untuk CareerConnect. Disusun untuk mendukung materi Pekan 9 (NestJS MVC + CRUD + DTO), Pekan 10 (PostgreSQL + Prisma), Pekan 11 (JWT + bcrypt + Guard + keamanan dasar), serta fondasi testing Pekan 12.

## Persyaratan
- Node.js LTS
- PostgreSQL lokal
- npm

## Instalasi
1. Salin `.env.example` menjadi `.env`.
2. Sesuaikan `DATABASE_URL`, `JWT_SECRET`, dan `FRONTEND_ORIGIN`.
3. Jalankan `npm install`.
4. Jalankan `npx prisma generate`.
5. Buat database PostgreSQL bernama `careerconnect`.
6. Jalankan `npx prisma migrate dev --name init`.
7. Jalankan `npm run start:dev`.

API tersedia di `http://localhost:3000/api`.

## Endpoint inti
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/profile` (Bearer token)
- GET `/api/jobs`
- GET `/api/jobs/:id`
- POST `/api/jobs` (EMPLOYER)
- PATCH `/api/jobs/:id` (EMPLOYER pemilik)
- DELETE `/api/jobs/:id` (EMPLOYER pemilik)
- POST `/api/applications` (JOB_SEEKER)
- GET `/api/applications/my` (JOB_SEEKER)
- GET `/api/applications/employer` (EMPLOYER)
- GET/POST/DELETE `/api/saved-jobs`
- GET/PATCH `/api/profile`
- GET/PUT `/api/cv`

## Bukti tugas
- JWT: screenshot response login berisi accessToken, request privat dengan Authorization Bearer, dan 401 tanpa token.
- Keamanan: tabel User menunjukkan bcrypt hash; Helmet headers; Throttler rate limit.
- MVC/CRUD: uji GET, POST, PATCH, DELETE endpoint jobs.
- Testing: `npm test`.
- Mitigasi SQL Injection: Prisma Client menggunakan parameterisasi query; hindari raw query dengan string concatenation.
- XSS: frontend tetap harus melakukan escaping output dan tidak menggunakan dangerouslySetInnerHTML untuk konten pengguna.
- CSRF: API menggunakan Bearer token di Authorization header, bukan autentikasi berbasis cookie otomatis; evaluasi ulang jika nanti memakai cookie.

## Catatan
Ini starter backend yang perlu diuji dan disesuaikan dengan environment lokal. Fitur upload file, email reset password, pagination, serta CRUD detail item CV belum termasuk. Role dipilih saat registrasi untuk keperluan prototipe; untuk produksi, role EMPLOYER sebaiknya diberikan melalui proses verifikasi/admin.
