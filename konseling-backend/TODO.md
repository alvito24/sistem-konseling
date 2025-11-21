# TODO List for School Counseling System Backend

## 1. Install Laravel Sanctum
- [ ] Add laravel/sanctum to composer.json
- [ ] Run composer install
- [ ] Publish Sanctum config and migrations
- [ ] Configure Sanctum for SPA

## 2. Create Migrations
- [ ] Add role column to users table
- [ ] Create students table (nis, nama, password, jenis_kelamin, no_hp, jurusan, minat_bakat, rencana_karir, foto_url, user_id)
- [ ] Create teachers table (nik_nip, nama, password, no_telp, jabatan, foto_url, user_id)
- [ ] Create counseling_requests table (id_jadwal_konseling, hari_konseling, jam_konseling, no_ruang, nama_guru, nis, nama_siswa, tgl_konseling, kategori_permasalahan, deskripsi_masalah, solusi, status_masalah, student_id, teacher_id)
- [ ] Create minimal counseling_schedules table (placeholder)
- [ ] Create minimal counseling_reports table (placeholder)
- [ ] Create minimal messages table (placeholder)
- [ ] Create minimal audits table (placeholder)

## 3. Update Models
- [ ] Update User model: add role, relationships to student/teacher
- [ ] Create Student model with relationships
- [ ] Create Teacher model with relationships
- [ ] Create CounselingRequest model with relationships
- [ ] Create minimal models for schedules, reports, messages, audits

## 4. Create Seeders
- [ ] Update DatabaseSeeder
- [ ] Create UserSeeder (1 admin, 3 teachers, 10 students)
- [ ] Create StudentSeeder
- [ ] Create TeacherSeeder
- [ ] Create CounselingRequestSeeder (20 requests)

## 5. Create FormRequest Classes
- [ ] LoginRequest
- [ ] RegisterRequest
- [ ] StudentStoreRequest
- [ ] StudentUpdateRequest
- [ ] TeacherStoreRequest
- [ ] TeacherUpdateRequest
- [ ] CounselingRequestStoreRequest
- [ ] CounselingRequestUpdateRequest

## 6. Create Policies
- [ ] UserPolicy
- [ ] StudentPolicy
- [ ] TeacherPolicy
- [ ] CounselingRequestPolicy

## 7. Create API Resource Controllers
- [ ] AuthController (login, register, logout, user)
- [ ] StudentController (CRUD)
- [ ] TeacherController (CRUD)
- [ ] CounselingRequestController (CRUD)
- [ ] FileUploadController
- [ ] DashboardController (stats)

## 8. Create API Routes
- [ ] Create routes/api.php
- [ ] Register routes with Sanctum middleware
- [ ] Apply RoleMiddleware where needed

## 9. Implement Middleware
- [ ] Create RoleMiddleware

## 10. Additional Features
- [ ] File upload endpoint with validation (5MB, pdf,jpg,png,docx)
- [ ] Dashboard stats endpoint

## 11. Create Tests
- [ ] AuthTest
- [ ] StudentCRUDTest
- [ ] CounselingRequestWorkflowTest

## 12. Configuration and Documentation
- [ ] Update .env.example with VITE_FRONTEND_URL
- [ ] Create docker-compose.yml (app, nginx, mysql, redis)
- [ ] Create docs/api.md with OpenAPI-style documentation
- [ ] Update README.md with setup steps, integration notes, example React fetch snippets

## 13. Final Steps
- [ ] Run php artisan migrate
- [ ] Run php artisan db:seed
- [ ] Run php artisan test
- [ ] Manual testing of API endpoints
