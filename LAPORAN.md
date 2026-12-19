# Laporan Mobile Computing

## Sistem Informasi Absensi Berbasis RFID dan Aplikasi Mobile BASIC

**Repositori:** [https://github.com/Neonomora/basicmobile](https://github.com/Neonomora/basicmobile)  
**Dokumen:** `LAPORAN.md`  
**Catatan:** laporan ini disusun berdasarkan kode aplikasi, dokumentasi API, dan lingkungan deployment yang tersedia. Data uji menggunakan dataset contoh. Jika memakai repo clean baru, ganti URL repository di bagian ini.

---

## 1. Bagian Perancangan

### 1.1 Judul dan Deskripsi Proyek

**Judul:** Sistem Informasi Absensi Berbasis RFID dan Aplikasi Mobile BASIC

Proyek ini adalah aplikasi mobile dan sistem backend untuk membantu kehadiran mahasiswa di kampus. Mahasiswa melakukan presensi dengan memindahkan kartu RFID ke pembaca perangkat berbasis ESP8266. Data kartu dan hasil pembaca dikirim ke server, lalu disimpan dan ditampilkan dalam rekap kehadiran. Admin dapat mengelola mahasiswa, akun, kartu RFID, perangkat, dan data kehadiran melalui aplikasi mobile.

Aplikasi BASIC juga menyediakan mode tamu untuk meninjau contoh data tanpa kredensial, serta halaman KTM digital untuk mahasiswa.

### 1.2 Latar Belakang

Absensi kampus umumnya masih dilakukan secara manual atau kertas. Prosedur tersebut dapat lambat, rawan kesalahan pencatatan, dan sulit dipantau secara real-time. Pembacaan kartu RFID menawarkan cara yang lebih cepat dan terdokumentasi, tetapi masih perlu aplikasi pendukung untuk menghubungkan kartu mahasiswa, data akademik, dan rekap kehadiran.

Selain itu, pengelolaan perangkat pembaca RFID dan penjadwalan absensi memerlukan kendali admin. Dengan aplikasi mobile, admin dapat mengelola data dan memantau hasil tanpa harus menggunakan komputer langsung.

### 1.3 Identifikasi Masalah

1. Absensi manual dapat lambat dan tidak terstruktur.
2. Keterhubungan kartu RFID dengan mahasiswa perlu dikelola agar tidak salah identifikasi.
3. Perlu ada rekap kehadiran per mahasiswa dan per mata kuliah.
4. Admin memerlukan pembaruan data mahasiswa, akun, kartu, dan perangkat.
5. Perlu penanganan kondisi koneksi terputus, data tidak valid, dan autentikasi yang jelas.

### 1.4 Tujuan

1. Membuat proses presensi berbasis RFID yang lebih cepat dan terdokumentasi.
2. Menyediakan aplikasi Android untuk mahasiswa melihat rekap dan KTM.
3. Menyediakan admin panel untuk mengelola data dan memantau kehadiran.
4. Mengintegrasikan perangkat IoT, backend, dan aplikasi mobile.
5. Menjamin autentikasi, otorisasi peran, dan penanganan error yang jelas.

### 1.5 Kebutuhan Fungsional

| No | Fitur | Deskripsi |
|---|---|---|
| 1 | Login/logout | Mahasiswa dan admin login dengan NIM/username serta kata sandi. |
| 2 | Mode tamu | Masuk tanpa kredensial untuk melihat data contoh; akses admin tidak tersedia. |
| 3 | Rekap mahasiswa | Menampilkan riwayat kehadiran per mata kuliah dan status. |
| 4 | KTM digital | Menampilkan identitas mahasiswa dan KTM digital. |
| 5 | Manajemen mahasiswa | Admin membuat, mengubah, menonaktifkan, dan menghapus permanen mahasiswa. |
| 6 | Manajemen akun | Admin membuat akun mahasiswa/admin, mengubah status, dan menonaktifkan akun. |
| 7 | Manajemen kartu RFID | Admin mendaftarkan UID kartu, memetakan ke mahasiswa, dan mengelola status. |
| 8 | Manajemen perangkat | Admin membuat, mengubah, menonaktifkan, dan mengaktifkan perangkat. |
| 9 | Rekap admin | Admin menfilter rekap berdasarkan jurusan dan menghapus riwayat tertentu. |
| 10 | Integrasi IoT | Pembaca RFID mengirim UID ke server untuk pendaftaran/presensi. |
| 11 | Penanganan error | Aplikasi menampilkan error koneksi, data tidak valid, dan state loading/empty. |

### 1.6 Kebutuhan Nonfungsional

- **Keamanan:** JWT untuk API, token disimpan di SecureStore/web storage yang sesuai, otorisasi role admin/mahasiswa, kata sandi tidak ditampilkan.
- **Keterandalan:** penanganan timeout koneksi, state loading, retry, empty state, dan pesan error.
- **Kinerja:** aplikasi responsif di layar ponsel; data diambil dari API dengan pagination/pencarian bila perlu.
- **Keterpindaan:** responsive, terbaca di layar kecil, dan konsisten dengan desain aplikasi.
- **Pemeliharaan:** kode modular, konfigurasi API melalui environment, dokumentasi endpoint.
- **Keterjangkauan:** prototipe untuk jaringan dan trafik kecil; backend berjalan di VM dengan resource terbatas.

### 1.7 Arsitektur Sistem

```mermaid
flowchart LR
    U[Mahasiswa/Admin] --> A[Aplikasi Android BASIC]
    A -- HTTPS + JWT --> API[Node.js API]
    API -- SQL --> DB[(PostgreSQL)]
    ESP[ESP8266 + MFRC522/LCD] -- WiFi HTTPS --> API
    I[Internet] -- Tailscale Funnel --> API
```

**Keterangan:**
- Aplikasi mobile berjalan di ponsel dan berkomunikasi dengan API melalui HTTPS.
- API berjalan di VM Ubuntu dan menggunakan PostgreSQL.
- Perangkat ESP8266 membaca kartu RFID, menampilkan status di LCD/buzzer, lalu mengirim data lewat WiFi/HTTPS.
- Tailscale Funnel memperluas API lokal ke internet tanpa membuka port database secara publik.

### 1.8 Flowchart Presensi

```mermaid
flowchart TD
    A[Mulai] --> B[Tempelkan kartu RFID]
    B --> C[Baca UID MFRC522]
    C --> D[Kirim UID ke server via HTTPS]
    D --> E{Validasi UID/device?}
    E -- Tidak valid --> F[Tampilkan pesan gagal di LCD/buzzer]
    E -- Valid --> G[Simpan/cari data kehadiran]
    G --> H[Kirim respons ke perangkat]
    H --> I[Tampilkan hasil di LCD]
    I --> J[Selesai/ kembali idle]
    F --> J
```

Untuk rekap/admin, alurnya adalah aplikasi mengambil data dari API, memfilter per jurusan/mahasiswa, dan menampilkan status kehadiran.

### 1.9 ERD / Rancangan Database

Kerangka ERD ringkas (PostgreSQL):

```mermaid
erDiagram
    USERS ||--o| STUDENTS : "memiliki akun mahasiswa"
    MAJORS ||--o{ STUDENTS : "mengandung"
    STUDENTS ||--o{ RFID_CARDS : "memiliki kartu"
    STUDENTS ||--o{ ATTENDANCE : "mengikuti kehadiran"
    DEVICES ||--o{ DEVICE_SCANS : "memiliki riwayat scan"
```

Tabel/inti data:

| Tabel | Feld utama | Keterangan |
|---|---|---|
| `users` | `id`, `username`, `password_hash`, `role`, `is_active` | Akun login dan peran. |
| `students` | `id`, `nim`, `name`, `major_id`, `semester`, `is_active`, `user_id` | Data akademik mahasiswa. |
| `majors` | `id`, `name` | Program studi/jurusan. |
| `rfid_cards` | `id`, `uid`, `person_id`, `card_name`, `is_active`, `registered_at`, `last_scan_at` | Pemetaan kartu RFID ke mahasiswa. |
| `devices` | `id`, `device_code`, `device_name`, `location`, `device_type`, `is_active`, `firmware_version`, `battery_level`, `last_seen_at` | Manajemen perangkat. |
| `attendance` | `id`, `student_id`, `course`, `status`, `happened_at`, `note` | Rekap kehadiran. |
| `device_scans` | `id`, `device_id`, `uid`, `person_id`, `scanned_at`, `result`, `metadata` | Opsional: riwayat scan per perangkat. |

Catatan: nama tabel/kolom perlu diselaraskan dengan migration PostgreSQL yang benar-benar dipakai di VM. Tabel `device_scans` bersifat opsional dan dapat ditambah bila perlu riwayat per perangkat.

---

## 2. Bagian Implementasi

### 2.1 IoT

**Perangkat:**
- ESP8266/NodeMCU.
- Pembaca RFID MFRC522/RC522.
- LCD I2C untuk menampilkan status.
- Buzzer untuk notifikasi berhasil/gagal.

**Peran:**
- Membaca UID kartu saat mahasiswa memindahkan kartu.
- Menampilkan proses baca dan hasil pada LCD.
- Mengirim UID ke server melalui HTTP POST over WiFi.
- Memberi notifikasi suara untuk keberhasilan/kegagalan.

**Alur komunikasi:**
1. ESP8266 tersambung WiFi dan memeriksa koneksi server.
2. Kartu dipindahkan ke pembaca; UID dibaca dan dikonversi ke hex.
3. UID dikirim ke endpoint scan/attendance server.
4. Server memvalidasi kartu/mahasiswa dan memproses data kehadiran.
5. Respons server ditampilkan di LCD; buzzer berbunyi.
6. Aplikasi mobile mengambil rekap terbaru dari API.

**Protokol:** HTTP POST over WiFi/HTTPS, bukan MQTT/WebSocket. Sketch memakai `ESP8266HTTPClient`, `MFRC522`, `LiquidCrystal_I2C`, dan `Wire/SPI`.

**Catatan integrasi:** sketch RFID memakai path `/api/iot/scan` dan `/api/attendance/tap`, sedangkan API yang terdokumentasi/dijalankan mempublikasikan `/api/v1/iot/scan` dan endpoint absensi mahasiswa/admin. Path ini perlu disesuaikan atau dibuatkan alias sebelum uji end-to-end, supaya tidak ada asumsi path yang tidak ada.

### 2.2 Backend dan Database

**Lingkungan:**
- Node.js 26.15 LTS di VM Ubuntu Server 26.04.
- PostgreSQL 18.7, hanya di localhost.
- API terdengar di `127.0.0.1:3000` dan diakses publik melalui Tailscale Funnel.
- URL publik: `https://basic.tailfee0e5.ts.net`.

**Struktur endpoint utama:**

| Method | Endpoint | Aksi | Autentikasi |
|---|---|---|---|
| POST | `/api/v1/auth/login` | Login dan JWT | Publik |
| GET | `/api/v1/me` | Profil user | JWT |
| GET | `/api/v1/devices` | Daftar perangkat | Admin/JWT |
| POST | `/api/v1/devices` | Buat perangkat | Admin/JWT |
| PUT | `/api/v1/devices/:id` | Ubah perangkat | Admin/JWT |
| DELETE | `/api/v1/devices/:id` | Nonaktifkan perangkat | Admin/JWT |
| GET | `/api/v1/student/attendance` | Rekap mahasiswa | JWT mahasiswa |
| GET | `/api/v1/admin/attendance` | Rekap admin | JWT admin |
| DELETE | `/api/v1/admin/attendance/:id` | Hapus satu riwayat | JWT admin |
| DELETE | `/api/v1/admin/attendance/student/:personId` | Hapus semua riwayat mahasiswa | JWT admin |
| GET/POST | `/api/v1/admin/students` | Daftar/tambah mahasiswa | JWT admin |
| PUT/DELETE | `/api/v1/admin/students/:id` | Ubah/hapus permanen mahasiswa | JWT admin |
| GET/POST | `/api/v1/admin/users` | Daftar/tambah akun | JWT admin |
| PUT/DELETE | `/api/v1/admin/users/:id` | Ubah status/hapus akun | JWT admin |
| GET | `/api/v1/admin/majors` | Daftar jurusan | JWT admin |
| GET/POST | `/api/v1/admin/rfid-cards` | Daftar/tambah kartu RFID | JWT admin |
| PUT/DELETE | `/api/v1/admin/rfid-cards/:id` | Ubah/hapus permanen kartu | JWT admin |
| POST | `/api/v1/iot/scan` | Scan dari perangkat | Device token |

**Catatan:** file `src-routes-devices.js` di lingkungan kerja masih memakai `PUT /api/v1/devices` dengan kunci `device_code` dan belum memiliki `DELETE`; aplikasi saat ini memanggil `PUT/DELETE /api/v1/devices/:id`. Backend perlu diselaraskan agar kedua sisi sama. Ini penting untuk uji CRUD device terhadap server produksi.

**Validasi input:**
- NIM/username/kode wajib dan unik sesuai entitas.
- Kata sandi minimal 8 karakter untuk pembuatan akun.
- UID RFID memenuhi pola `^[A-F0-9]{1,32}$`.
- `device_type` valid (mis. `scanner`, `iot`, `other`).
- `is_active` boolean.
- `battery_level` integer 0–100 atau null.
- `device_code` unik dan umumnya tidak berubah setelah dibuat.
- Input dikosongkan/trim; error 400 bila format/field wajib salah.

**Penanganan error:**
- Respons JSON seragam `{ "error": "..." }`.
- HTTP 400 validasi, 401 token invalid/kedaluwarsa, 403 role, 404 tidak ditemukan, 409 duplikat, 500 server.
- Tidak menampilkan stack trace/detail database ke klien.
- Aplikasi memetakan error ke pesan pengguna, menampilkan loading/retry/empty, dan membatalkan permintaan lama bila perlu.

**Data uji:**
- 4 mahasiswa: `2301001`–`2301004`, dengan dua aktif dan satu nonaktif.
- 3 akun: admin dan dua mahasiswa.
- 3 kartu RFID dengan UID contoh dan status aktif/nonaktif.
- 3 perangkat: dua scanner dan satu gateway/IoT.
- 4 record kehadiran dengan status Hadir, Izin, dan Sakit.
- Screenshot dan data diambil dari build web dengan dataset contoh.

### 2.3 Aplikasi Android

**Fitur utama:**
- Login/logout dengan NIM/username dan kata sandi.
- Mode tamu tanpa kredensial dengan data contoh.
- Beranda/rekap kehadiran.
- KTM digital.
- Manajemen mahasiswa, akun, kartu RFID, dan perangkat untuk admin.
- Pencarian, jumlah data, state loading/empty, dan tombol kembali.
- Penanganan sesi: token disimpan dengan SecureStore/web storage; 401 memicu logout.
- Polling rekap mahasiswa setiap 10 detik saat aplikasi aktif.

**Autentikasi dan otorisasi:**
- Login menghasilkan JWT; aplikasi mengirim `Authorization: Bearer <token>`.
- Peran admin memiliki akses manajemen; mahasiswa hanya rekap/KTM.
- Tamu tidak memiliki token dan tidak mengakses endpoint admin.
- Token dan profil disimpan di storage yang aman menurut platform; logout membersihkan token/sesi.
- Aplikasi tidak menyimpan kata sandi dalam plain text.

**Screenshot antarmuka:**

Login:

![Halaman login](docs/screenshots/01-login.png)

Rekap admin:

![Rekap admin](docs/screenshots/02-rekap-admin.png)

Menu Data:

![Menu Data](docs/screenshots/03-data-menu.png)

Data Mahasiswa:

![Data Mahasiswa](docs/screenshots/04-data-mahasiswa.png)

Akun:

![Akun](docs/screenshots/05-akun.png)

Kartu RFID:

![Kartu RFID](docs/screenshots/06-kartu-rfid.png)

Data Perangkat:

![Data Perangkat](docs/screenshots/07-data-perangkat.png)

**Penanganan error:**
- Koneksi terputus/timeout: pesan “Tidak dapat terhubung ke server” atau opsi coba lagi.
- Data tidak valid: validasi form dan pesan field.
- Data tidak ditemukan/empty: state terpisah.
- Token invalid: logout dan arahkan ke login.
- Perangkat IoT offline: perangkat tetap dapat dikelola admin; status online/offline berdasarkan `last_seen_at`/data server.

### 2.4 Integrasi

- Aplikasi mobile dan IoT saling terhubung melalui API yang sama.
- IoT mengirim UID; backend memvalidasi dan menyimpan/memproses data.
- Admin dan mahasiswa mengambil rekap dari API.
- Screenshot dan data uji menunjukkan alur aplikasi berjalan dengan backend/mock.
- **Catatan:** uji end-to-end penuh (kartu fisik → ESP8266 → server → aplikasi) masih perlu dijalankan setelah path endpoint IoT diselaraskan dan koneksi WiFi/server diverifikasi. Build Android APK juga belum dijalankan setelah perbaikan identitas EAS.

---

## 3. Bagian Pendukung

### 3.1 Panduan Instalasi dan Konfigurasi

**Aplikasi mobile:**
```bash
git clone https://github.com/Neonomora/basicmobile.git
cd basicmobile
npm install
npx expo start
```

Jika API berbeda dari default, atur:
```bash
EXPO_PUBLIC_API_URL=https://basic.tailfee0e5.ts.net
```

**Build Android internal/APK:**
```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```
Pastikan project EAS yang dipakai adalah project dengan slug `basic-mobile` dan projectId `28b33a6b-aef9-4376-bd1f-69c9cc57e210`. Untuk memastikan output APK, tambahkan:
```json
"android": {
  "buildType": "apk"
}
```
di profil `preview` pada `eas.json`.

**Build lokal (opsional):** butuh Android Studio/SDK dan JDK; `npx expo run:android` membangun/memasang build debug. Build release lokal memerlukan konfigurasi keystore/signing.

**Backend:** API dan PostgreSQL berjalan di VM Ubuntu 26.04; Node.js 26.15, PostgreSQL 18.7, dan Tailscale Funnel. Konfigurasi lingkungan disimpan di file `.env` di server, bukan di Git. Pastikan database tidak terbuka publik dan CORS/allow-origin dibatasi.

**IoT:** flash sketch ESP8266 dengan Arduino IDE dan library `ESP8266WiFi`, `ESP8266HTTPClient`, `SPI`, `MFRC522`, `LiquidCrystal_I2C`. Sesuaikan SSID, password WiFi, alamat server, dan pin LCD/RFID pada sketch; jangan mengunggah kredensial WiFi ke repositori publik.

### 3.2 Link Repository dan Pembagian Tugas

**Repository:** https://github.com/Neonomora/basicmobile

| Anggota | Peran | Kontribusi ringkas |
|---|---|---|
| Neonomora (Abdillah) | Android/Full-stack | Aplikasi mobile, fitur data, API devices, dokumentasi, build |
| ichan156 (Ichsan) | Full-stack/Backend | Aplikasi awal, manajemen data, integrasi API |
| Firdaus445 (Firdaus) | IoT | Sketch ESP8266/RFID dan koneksi server |

Tabel ini disusun berdasarkan riwayat/kontribusi yang terlihat; sesuaikan nama, NIM, dan pembagian tugas dengan tim Anda.

### 3.3 Library, Framework, dan Referensi

**Aplikasi:**
- Expo ~58.1.2
- React 19.3.0 / React Native 0.88.2
- NativeWind 4.2.7 dan Tailwind CSS 3.4.19
- `expo-secure-store`, `expo-status-bar`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-web`
- `@expo/vector-icons`, ESLint/Expo ESLint config

**Backend/infrastruktur:**
- Node.js 26.15 LTS
- PostgreSQL 18.7
- Tailscale Funnel
- VirtualBox/Ubuntu Server 26.04

**IoT:**
- ESP8266/NodeMCU
- MFRC522/RC522
- LiquidCrystal_I2C
- Buzzer
- Library Arduino: `ESP8266WiFi`, `ESP8266HTTPClient`, `SPI`, `Wire`

**Referensi:**
- Expo Docs: https://docs.expo.dev/
- EAS Build: https://docs.expo.dev/build/
- Android APK/AAB: https://docs.expo.dev/build-reference/apk/
- React Native: https://reactnative.dev/
- PostgreSQL: https://www.postgresql.org/docs/
- Tailscale Funnel: https://tailscale.com/kb/1282/tailscale-funnel
- ESP8266 Arduino core/MFRC522 library

### 3.4 Hasil Demonstrasi dan Uji Fungsional

| Uji | Cara | Hasil |
|---|---|---|
| Login admin | Masuk kredensial uji admin di mock | Berhasil; masuk rekap/dashboard admin. |
| Login tamu | Klik “Masuk sebagai Tamu” | Berhasil; data contoh tampil, akses admin tidak tersedia. |
| Logout | Klik “Keluar” | Berhasil; kembali ke halaman login. |
| Menu Data | Periksa jumlah data | Data Mahasiswa 4, Akun 3, Kartu RFID 3, Data Perangkat 3. |
| Data Mahasiswa | Buka menu Data → Data Mahasiswa | Daftar 4 mahasiswa dan status aktif/nonaktif tampil. |
| Akun | Buka menu Data → Akun | Tiga akun tampil dengan peran/status. |
| Kartu RFID | Buka menu Data → Kartu RFID | Tiga kartu dan pemetaan mahasiswa tampil. |
| Data Perangkat | Buka menu Data → Data Perangkat | Tiga perangkat, tipe/firmware/baterai/status tampil. |
| CRUD device | Uji create/edit/nonaktifkan/aktifkan dengan mock | Berhasil pada mock; endpoint backend `/:id` perlu dipastikan di server. |
| Lint/export | `npm run lint`, `npx expo export` | Lolos. |
| Build EAS | Build profil preview | Gagal di identitas slug/projectId sebelum perbaikan; perbaikan sudah commit, build ulang belum dijalankan. |

**Batasan dan langkah lanjutan:**
- Uji end-to-end RFID fisik masih perlu dijalankan setelah path endpoint IoT diselaraskan.
- Build Android APK setelah perbaikan identitas EAS belum dijalankan.
- Pastikan backend mendukung `PUT/DELETE /api/v1/devices/:id` dan endpoint IoT yang dipakai sketch.
- Untuk publikasi, perhatikan history repo publik dan jangan menyertakan kredensial/keystore. Gunakan repo clean bila diperlukan.