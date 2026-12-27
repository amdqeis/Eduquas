<div align="center">
  <img src="frontend/public/eduquas-logo.png" alt="Logo EduQuas" width="84" />
  <h1>【 EduQuas 】</h1>
  <p>Platform ujian online dengan pemantauan browser real-time, bank soal, dan pengelolaan hasil belajar.</p>
</div>

<div align="center">

![Last Commit](https://img.shields.io/github/last-commit/amdqeis/Eduquas?style=for-the-badge&color=5b428d&logo=git&logoColor=ffffff&labelColor=17171a)
![License](https://img.shields.io/badge/LICENSE-MIT-7867d9?style=for-the-badge&logo=open-source-initiative&logoColor=ffffff&labelColor=17171a)
![Repo Size](https://img.shields.io/github/repo-size/amdqeis/Eduquas?style=for-the-badge&color=9b7ac8&logo=files&logoColor=ffffff&label=SIZE&labelColor=17171a)

</div>

<div align="center">
  <h2>• overview •</h2>
</div>

<details>
  <summary>Features</summary>

  - **Ujian &amp; Ruang Tunggu Peserta**: pembuatan ujian per tingkat, kelas, dan mata pelajaran dengan kode akses unik, acak soal/opsi, kebijakan pelanggaran, serta alur persetujuan peserta masuk ruang ujian.
  - **Bank Soal &amp; Impor XML**: pengelolaan paket soal bersama dengan pratinjau draf, lampiran media, dukungan editor rich text dan rumus matematika (Tiptap, KaTeX, MathLive), serta impor/ekspor XML.
  - **Kelas, Mata Pelajaran &amp; Siswa**: struktur tingkat (`GradeLevel`), kelas (`Classroom`), mata pelajaran (`Subject`), impor Excel daftar siswa berbasis NISN, serta rollover tahun ajaran baru.
  - **Monitoring &amp; Web-Based Proctoring**: pemantauan sesi aktif secara langsung via Socket.IO, deteksi perpindahan tab, keluar layar penuh, devtools, percobaan salin/tempel, tangkapan layar, penguncian otomatis, pengiriman peringatan, dan buka kunci oleh pengawas.
  - **Hasil, Penilaian &amp; Ekspor**: antrean penilaian otomatis (`GradingJob`), rekap nilai per tingkat dan kelas, peninjauan jawaban peserta, serta ekspor CSV/XLSX dan log pelanggaran.
  - **Manajemen Guru &amp; RBAC**: peran `ADMIN` dan `TEACHER` dengan kontrol aktif/nonaktif akun dan reset kata sandi.

</details>

<details>
  <summary>Tech stack</summary>

  | Layer | Technology | Purpose |
  | --- | --- | --- |
  | Frontend | Next.js 16, React 19, TypeScript, Framer Motion | Portal peserta ujian dan dashboard guru/administrator |
  | Editor &amp; Math | Tiptap 3, KaTeX, MathLive | Penyusunan soal rich text dan notasi matematika |
  | Backend | Node.js, TypeScript, Next.js 15 API, Socket.IO 4 | REST API, otorisasi, penilaian, dan pemantauan sesi real-time |
  | Database &amp; Cache | PostgreSQL, Prisma ORM 5, Redis (opsional) | Penyimpanan relasional ujian/proctoring dan cache ringkasan dashboard |
  | Data Processing | ExcelJS, `csv-writer`, `fast-xml-parser`, Zod | Impor/ekspor XLSX, CSV, XML bank soal, dan validasi input |
  | Security &amp; Auth | `bcryptjs`, JWT (`jsonwebtoken`) | Hashing kata sandi, access/refresh token guru, dan lease sesi browser siswa |
  | Deployment | Docker, Docker Compose, GitHub Actions | Build image GHCR dan deploy otomatis ke server produksi |

</details>

<details>
  <summary>Quick start (prerequisites &amp; installation)</summary>

  Prasyarat:
  - Node.js `>= 20` dan npm
  - PostgreSQL
  - Redis (opsional untuk cache ringkasan dashboard; bila `REDIS_URL` kosong, backend langsung membaca PostgreSQL)

  Langkah menjalankan secara lokal:

  ```bash
  git clone https://github.com/amdqeis/Eduquas.git
  cd Eduquas

  npm install
  cp backend/.env.example backend/.env
  ```

  Atur `DATABASE_URL` serta ketiga secret acak minimal 64 karakter di `backend/.env` (`JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `STUDENT_SESSION_SECRET`), lalu buat skema database dan isi data contoh non-produksi:

  ```bash
  npx --workspace=backend prisma generate
  npx --workspace=backend prisma db push --skip-generate
  EDUQUAS_ALLOW_DEMO_SEED=1 npm run prisma:seed --workspace=backend
  ```

  Catatan: direktori `backend/prisma/migrations/` tidak menyertakan migrasi baseline awal untuk database kosong, sehingga penyiapan database lokal baru menggunakan `prisma db push --skip-generate`.

  Jalankan backend (`http://localhost:3001`) dan frontend (`http://localhost:3000`):

  ```bash
  ./start.sh
  ```

  Atau jalankan kedua workspace sekaligus dengan `npm run dev`.

</details>

<details>
  <summary>Repository structure &amp; architecture overview</summary>

  ```text
  .
  ├── Assets/                        # Aset pendukung proyek
  ├── backend/
  │   ├── prisma/                    # schema.prisma, migrations, dan seed.ts
  │   ├── scripts/                   # Skrip migrasi dan guard deployment
  │   ├── src/
  │   │   ├── app/api/               # Route handlers REST API
  │   │   ├── lib/                   # Auth, Prisma, Redis, proctoring, XML, dan rate-limit
  │   │   └── services/              # Parser soal, penilaian, dan penguncian sesi
  │   └── server.ts                  # Entrypoint HTTP + Socket.IO server
  ├── docs/                          # Aset preview aplikasi
  ├── frontend/
  │   ├── public/                    # Logo, ikon, dan font MathLive
  │   └── src/
  │       ├── app/                   # Halaman login, dashboard, dan sesi ujian siswa
  │       └── components/            # Komponen UI dashboard, monitoring, dan bank soal
  ├── .github/workflows/deploy.yml   # Pipeline build image dan deploy produksi
  ├── docker-compose.yml             # Konfigurasi Compose backend &amp; frontend
  └── start.sh                       # Script peluncur development lokal
  ```

  Alur arsitektur sistem:

  ```text
  [Browser: Peserta Ujian &amp; Dashboard Guru (Next.js 16)]
                  |
                  v  REST API (/api/*) + WebSocket (Socket.IO)
  [Backend Server: server.ts + Next.js 15 API]
     |-- Auth JWT / Refresh Token &amp; Student Browser Lease
     |-- Proctoring Event Pipeline &amp; GradingJob
          |                           |
          v                           v
    [PostgreSQL]               [Redis (opsional)]
  (ujian, soal, siswa,         (cache ringkasan
   event proctoring)              dashboard)
  ```

</details>

<div align="center">
  <h2>• preview •</h2>
</div>

| Ringkasan, Ujian, Bank Soal &amp; Kelas | Monitoring, Hasil, Siswa &amp; Guru |
| :---: | :---: |
| <img src="docs/demo-dashboard-ujian.gif" alt="Preview Ringkasan, Ujian, Bank Soal, dan Kelas EduQuas" /> | <img src="docs/demo-proctoring-monitoring.gif" alt="Preview Monitoring, Hasil, Siswa, dan Guru EduQuas" /> |
| Proctoring Guru: Riwayat Pelanggaran, Peringatan &amp; Buka Kunci | Alur Peserta: Masuk Kode Ujian, Pengerjaan &amp; Pengumpulan |
| <img src="docs/demo-guru-proctoring.gif" alt="Preview Proctoring Guru EduQuas" /> | <img src="docs/demo-siswa-ujian.gif" alt="Preview Pengerjaan Ujian Peserta EduQuas" /> |

<div align="center">
  <h2>• api, authentication &amp; configuration •</h2>
</div>

<details>
  <summary>Authentication &amp; browser session lease</summary>

  - **Staf (`ADMIN` &amp; `TEACHER`)**: login lewat `POST /api/auth/login` (dilindungi rate limit per IP) menggunakan kata sandi ter-hash `bcryptjs`. Backend menerbitkan JWT access token dan refresh token yang disimpan sebagai hash SHA-256 pada tabel `refresh_tokens`, serta mendukung invalidasi via `sessionVersion`.
  - **Peserta Ujian**: bergabung menggunakan kode akses ujian dan NISN (`/api/join`), memperoleh identitas browser (`BrowserIdentity`) dan lease aktif (`StudentBrowserLease`) agar satu sesi siswa tidak berjalan ganda di perangkat berbeda tanpa persetujuan pengawas (`takeover`).

</details>

<details>
  <summary>API endpoints &amp; examples</summary>

  | Method | Endpoint | Description |
  | --- | --- | --- |
  | `GET` | `/api/health` | Status kesehatan server dan koneksi PostgreSQL |
  | `POST` | `/api/auth/login`, `/refresh`, `/logout` | Autentikasi staf dan rotasi/pencabutan refresh token |
  | `GET/PATCH` | `/api/auth/me`, `/api/auth/me/profile` | Profil akun guru/admin yang sedang masuk |
  | `GET` | `/api/dashboard/overview`, `/results` | Ringkasan dashboard, facet, grup, dan ekspor hasil |
  | `GET/POST/PATCH/DELETE` | `/api/academic/grade-levels`, `/classrooms`, `/api/subjects` | Struktur tingkat, kelas, mata pelajaran, dan daftar siswa per kelas |
  | `GET/POST/PATCH/DELETE` | `/api/exams`, `/api/exams/[id]` | Pengelolaan ujian, soal, duplikasi, kode akses, dan status |
  | `GET/POST` | `/api/exams/[id]/students`, `/accept-all`, `/[sid]/unlock`, `/warn`, `/kick` | Ruang tunggu, peringatan, buka kunci, dan tindakan pengawas |
  | `GET` | `/api/exams/[id]/export/csv`, `/xlsx`, `/violations` | Ekspor nilai CSV/XLSX dan log pelanggaran proctoring |
  | `GET/POST` | `/api/question-banks`, `/drafts`, `/xml/preview`, `/xml/import`, `/media` | Manajemen bank soal, draf, media, dan impor/ekspor XML |
  | `POST` | `/api/join`, `/api/exam-session/*` | Validasi NISN, heartbeat, autosave jawaban, submit, dan pemulihan sesi |
  | `POST` | `/api/proctoring/event`, `/events/batch` | Pencatatan event pelanggaran proctoring tunggal atau batch |
  | `GET/POST/PATCH/DELETE` | `/api/admin/students`, `/teachers`, `/academic-year/rollover` | Manajemen siswa, guru, reset kata sandi, dan rollover tahun ajaran |

  Contoh `POST /api/auth/login`:

  ```json
  {
    "email": "admin@eduquas.id",
    "password": "your-password",
    "rememberMe": false
  }
  ```

  Contoh `GET /api/health` (`200 OK`):

  ```json
  {
    "success": true,
    "data": {
      "status": "ok",
      "timestamp": "2026-12-27T03:00:00.000Z",
      "database": "connected",
      "uptime": 42.15
    }
  }
  ```

  Contoh `POST /api/proctoring/event` (memerlukan sesi peserta aktif):

  ```json
  {
    "eventType": "tab_switch",
    "durationMs": 4500,
    "metadata": {
      "reason": "Pindah tab browser"
    }
  }
  ```

</details>

<details>
  <summary>Environment variables</summary>

  Variabel backend mengacu pada [backend/.env.example](backend/.env.example) dan source kode aplikasi.

  | Variable | Required | Description |
  | --- | --- | --- |
  | `DATABASE_URL` | Yes | DSN koneksi PostgreSQL |
  | `JWT_ACCESS_SECRET` | Yes | Secret JWT access token (minimal 64 karakter acak) |
  | `JWT_REFRESH_SECRET` | Yes | Secret JWT refresh token (berbeda dari access secret) |
  | `STUDENT_SESSION_SECRET` | Yes | Secret token sesi peserta ujian |
  | `ALLOWED_ORIGINS` | Yes (prod) | Daftar origin yang diizinkan untuk CORS Socket.IO (dipisah koma) |
  | `REDIS_URL` | No | URL Redis opsional untuk cache ringkasan dashboard |
  | `PORT` | No | Port backend server (default `3001`) |
  | `NODE_ENV` | No | Mode runtime (`development` atau `production`) |
  | `EDUQUAS_TRUST_PROXY_HOPS` | No | Jumlah hop reverse proxy tepercaya (default `0` lokal, `1` produksi) |
  | `INTERNAL_BACKEND_URL` | No | URL backend internal untuk server frontend Next.js |

</details>

<div align="center">
  <h2>• testing, ci &amp; deployment •</h2>
</div>

<details>
  <summary>Testing &amp; CI</summary>

  Perintah pemeriksaan lokal:

  ```bash
  npm run type-check --workspace=backend
  npm run type-check --workspace=frontend
  npm run lint
  npm run build
  ```

  File pengujian unit dan integrasi API (`*.test.ts`) tersedia di `backend/src/` dan dapat dijalankan memakai test runner Node/TypeScript sesuai skenario database uji (`EDUQUAS_TEMP_DB_TEST`).

  Pipeline [.github/workflows/deploy.yml](.github/workflows/deploy.yml) membangun dan mendorong image container `backend` dan `frontend` ke GitHub Container Registry saat terjadi push ke branch `production` (atau `workflow_dispatch`), lalu menjalankan migrasi terkontrol dan pembaruan layanan di server produksi.

</details>

<details>
  <summary>Deployment</summary>

  Deployment produksi menggunakan [docker-compose.yml](docker-compose.yml) yang menjalankan layanan `backend` dan `frontend` pada jaringan `caddy_net` dengan volume persisten untuk media bank soal, unggahan ujian, dan cadangan.

</details>

<div align="center">
  <h2>• versioning, contributing &amp; license •</h2>
</div>

<details>
  <summary>Versioning &amp; changelog</summary>

  Proyek ini mengikuti **Semantic Versioning** (`MAJOR.MINOR.PATCH`) dengan rilis resmi dicatat di GitHub Releases.

  | Version | Summary |
  | --- | --- |
  | `v1.0.0` | Rilis perdana EduQuas dengan portal ujian peserta, dashboard guru/admin, bank soal XML, pemantauan proctoring real-time Socket.IO, penilaian otomatis, serta pipeline Docker/GHCR |

</details>

<details>
  <summary>Contributing &amp; code of conduct</summary>

  1. **Fork** repositori `amdqeis/Eduquas` dan buat **feature branch** dari `main`.
  2. Salin `backend/.env.example` menjadi `backend/.env`, siapkan PostgreSQL lokal, lalu jalankan `npm install`.
  3. Jalankan `npm run type-check --workspace=backend`, `npm run type-check --workspace=frontend`, `npm run lint`, dan `npm run build`.
  4. Gunakan gaya **Conventional Commits** (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).
  5. Perbarui pengujian dan dokumentasi yang relevan, lalu buka **Pull Request** lengkap dengan nomor isu terkait dan tangkapan layar bila mengubah antarmuka.

  **Code of Conduct**: jaga komunikasi teknis tetap profesional dan saling menghargai. Jangan mengunggah data siswa asli, file `.env`, kunci JWT, atau kredensial ke repositori.

</details>

<details>
  <summary>License</summary>

  Proyek ini dilisensikan di bawah [MIT License](LICENSE).

</details>
