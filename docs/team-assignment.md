# PHÂN CÔNG CÔNG VIỆC & LƯU TRỮ FILE — DỰ ÁN SPORTCOACH

**Quy mô nhóm:** 3 thành viên  
**Quy ước:**
- **FILE CHÍNH CHỦ (OWNER):** File từng thành viên trực tiếp sở hữu, chỉnh sửa và trình bày khi bảo vệ.
- **FILE PHỤ THUỘC ĐỂ CHẠY THỬ:** Mỗi thành viên cần giữ bản mới nhất của khung dùng chung (`css/style.css`, `css/responsive.css`, `js/seed.js`, `js/api.js`, `js/main.js`).

---

## 1. Thành viên 1: Quách Văn Thái (Trưởng nhóm)
**Vai trò:** Trưởng nhóm + Giáo viên (Teacher) + Dữ liệu & Mock API + Review Code + Tích hợp & Báo cáo  
**Nhánh Git:** `feature/teacher-pages`, `feature/mock-api`, `release/v1.0`

### File chính chủ (OWNER)
- **Trang HTML (7 trang trong `pages/`):**
  - `pages/teacher-dashboard.html`
  - `pages/teacher-lesson-plan.html`
  - `pages/teacher-move-video.html`
  - `pages/teacher-skill-grading.html`
  - `pages/teacher-tournament.html`
  - `pages/teacher-video-tasks.html`
  - `pages/benefits.html`
- **Dữ liệu & Mock API:**
  - `db.json`
  - `js/api.js` (Mock API + LocalStorage service)
  - `js/seed.js` (Dữ liệu mẫu khởi tạo cho hệ thống)
- **Thư mục tài nguyên dữ liệu / video:**
  - `assets/videos/` (Lưu trữ 16 clip MP4 động tác)
  - `assets/data/` *(thư mục dữ liệu mở rộng nếu có)*
- **Tài liệu & Báo cáo tích hợp:**
  - `README.md`
  - `docs/project-proposal.md`
  - `docs/screen-list.md`
  - `docs/team-assignment.md`

### Trách nhiệm điều phối & kỹ thuật
- Review Pull Request, kiểm tra chất lượng code và nghiệp vụ dữ liệu của cả nhóm.
- Tích hợp toàn dự án, kiểm thử luồng chung, tổng hợp báo cáo, build release và điều phối demo sản phẩm.

---

## 2. Thành viên 2: Nguyễn Viết Toàn
**Vai trò:** Khách (Visitor) + Học sinh (Student) + Responsive + Module tương tác  
**Nhánh Git:** `feature/student-pages`, `feature/visitor-pages`

### File chính chủ (OWNER)
- **Trang HTML (10 trang trong `pages/`):**
  - `pages/visitor-sport-overview.html`
  - `pages/visitor-clip-preview.html`
  - `pages/visitor-sport-feedback.html`
  - `pages/student-dashboard.html`
  - `pages/student-registration.html`
  - `pages/student-lesson-view.html`
  - `pages/student-training-log.html`
  - `pages/student-progress.html`
  - `pages/student-video-tasks.html`
  - `pages/profile.html`
- **CSS phụ trách chính:**
  - `css/responsive.css` (Responsive desktop / tablet / mobile toàn dự án)
- **JavaScript Modules phụ trách chính:**
  - `js/modules/chart.js` (Canvas chart tiến độ thể lực)
  - `js/modules/courts.js` (Sơ đồ sân tập SVG & tooltip động tác)
  - `js/modules/move-player.js` (Video controls phát clip động tác)

---

## 3. Thành viên 3: Vũ Hưng Thịnh
**Vai trò:** Admin + Trang dùng chung + Design System + Tài nguyên giao diện & Thiết kế  
**Nhánh Git:** `feature/admin-pages`, `feature/common-layout`

### File chính chủ (OWNER)
- **Trang HTML Admin (3 trang trong `pages/`):**
  - `pages/admin-dashboard.html`
  - `pages/admin-user-management.html`
  - `pages/admin-sport-config.html`
- **Trang HTML dùng chung & Xác thực (8 trang trong `pages/`):**
  - `pages/index.html`
  - `pages/login.html`
  - `pages/register.html`
  - `pages/forgot-password.html`
  - `pages/notifications.html`
  - `pages/guide.html`
  - `pages/403.html`
  - `pages/404.html`
- **Design System & Khung điều hướng:**
  - `css/style.css` (Design System, biến màu, Dark/Light theme, component chung)
  - `js/main.js` (Session, Navbar/Topbar, Theme Dark/Light, Toast, Status)
- **Tài nguyên giao diện & Thiết kế:**
  - `assets/images/olympic-stadium.webp`
  - `assets/icons/` (10 icon SVG)
  - `design/figma-link.txt`
  - `design/mockups/figma-overview.png`

---

## 4. Bảng tóm tắt số lượng file chính chủ

| Thành viên | Trang HTML (`pages/`) | CSS | JS | Dữ liệu / Tài liệu / Tài nguyên |
| :--- | :---: | :--- | :--- | :--- |
| **Quách Văn Thái (Trưởng nhóm)** | 7 | — | `api.js`, `seed.js` | `db.json`, `assets/videos/`, `README.md`, `docs/` |
| **Nguyễn Viết Toàn** | 10 | `css/responsive.css` | `chart.js`, `courts.js`, `move-player.js` | — |
| **Vũ Hưng Thịnh** | 11 | `css/style.css` | `main.js` | `design/`, `assets/images/`, `assets/icons/` |
| **Tổng cộng** | **28** | **2** | **6** | — |
