# SportCoach — Hệ thống Quản lý Giáo án & Tập luyện Thể thao Học đường

**SportCoach** là ứng dụng web tĩnh (Front-end) hỗ trợ quản lý giảng dạy giáo dục thể chất và theo dõi quá trình tập luyện thể thao trong nhà trường. Dự án phục vụ 4 nhóm đối tượng chính: **Khách (Visitor)**, **Học sinh (Student)**, **Giáo viên (Teacher)** và **Quản trị viên (Admin)**.

---

## 1. Quy ước chia nhánh Git của nhóm

Để tránh bị conflict code khi làm chung, nhóm chia nhánh như sau:

- `main`: Nhánh chính dùng để nộp bài.
- `dev`: Nhánh gom code chung của cả 3 thành viên.
- `feature/...`: Nhánh làm tính năng riêng của từng người (`feature/visitor-pages`, `feature/student-pages`, `feature/teacher-pages`, `feature/mock-api`, `feature/admin-pages`, `feature/common-layout`).

---

## 2. Thành viên nhóm

| STT | Họ và tên | Vai trò chính |
| :-- | :--- | :--- |
| 1 | **Quách Văn Thái (Trưởng nhóm)** | Giáo viên (Teacher) + Dữ liệu & Mock API + Review Code + Tích hợp & Báo cáo |
| 2 | **Nguyễn Viết Toàn** | Khách (Visitor) + Học sinh (Student) + Responsive + JS Modules tương tác |
| 3 | **Vũ Hưng Thịnh** | Admin + Trang dùng chung + Design System + Tài nguyên giao diện & Thiết kế |

Xem chi tiết phân công tại [docs/team-assignment.md](docs/team-assignment.md).

---

## 3. Tính năng chính

- **Khách (Visitor):** Xem tổng quan các môn thể thao, xem trước clip kỹ thuật mẫu, gửi phản hồi/góp ý.
- **Học sinh (Student):** Dashboard học tập, đăng ký môn thể thao, xem giáo án & sơ đồ sân tập SVG, lật flashcard kỹ thuật, xem video động tác, ghi nhật ký tập luyện (kèm bấm giờ), nộp bài tập video, theo dõi tiến độ thể lực bằng biểu đồ Canvas.
- **Giáo viên (Teacher):** Dashboard lớp phụ trách, quản lý giáo án (CRUD + thiết kế sơ đồ sân tập), quản lý kho video động tác, giao & chấm bài tập video, chấm điểm kỹ thuật, quản lý giải đấu thể thao.
- **Quản trị viên (Admin):** Dashboard thống kê toàn hệ thống, quản lý người dùng (CRUD, phân quyền), cấu hình danh mục môn thể thao.
- **Dùng chung:** Đăng nhập/Đăng ký/Quên mật khẩu, hồ sơ cá nhân, thông báo, hướng dẫn sử dụng, trang lỗi `403`/`404`, giao diện **Dark/Light theme** và thiết kế **Responsive** (Desktop / Tablet / Mobile).

---

## 4. Công nghệ sử dụng

- **HTML5 / CSS3:** Design System tùy biến với CSS variables (`css/style.css`), Responsive layout (`css/responsive.css`).
- **JavaScript (Vanilla ES6+):** Không phụ thuộc framework nặng.
  - `js/seed.js`: Dữ liệu mẫu khởi tạo.
  - `js/api.js`: Mock API & lưu trữ bằng `localStorage` (giả lập độ trễ mạng 350ms, key `sportcoach_db_v2`).
  - `js/main.js`: Quản lý session, phân quyền, điều hướng/sidebar, Dark/Light theme, toast, status.
  - `js/modules/chart.js`: Vẽ biểu đồ tiến độ thể lực bằng HTML5 Canvas.
  - `js/modules/courts.js`: Vẽ và thiết kế sơ đồ sân tập bằng SVG.
  - `js/modules/move-player.js`: Bộ điều khiển phát video động tác.
- **Dữ liệu mẫu:** `db.json` (tương thích dữ liệu tham chiếu) và `assets/videos/` (16 clip MP4 động tác).

---

## 5. Cấu trúc thư mục dự án

```text
.
├── index.html                  # Trang chuyển hướng đến pages/index.html
├── README.md                   # Tổng quan dự án và hướng dẫn chạy
├── db.json                     # Dữ liệu mẫu dạng JSON
├── assets/
│   ├── icons/                  # 10 icon SVG dùng chung
│   ├── images/                 # olympic-stadium.webp
│   └── videos/                 # 16 video MP4 hướng dẫn kỹ thuật
├── css/
│   ├── style.css               # Design System, Dark/Light theme, component chung
│   └── responsive.css          # Responsive desktop / tablet / mobile
├── design/
│   ├── figma-link.txt          # Đường dẫn file thiết kế & prototype Figma
│   └── mockups/                # Ảnh chụp tổng quan & 28 màn hình chi tiết từ Figma
├── docs/
│   ├── project-proposal.md     # Đề xuất dự án
│   ├── screen-list.md          # Danh sách kiểm kê màn hình (28 trang)
│   └── team-assignment.md      # Phân công công việc & lưu trữ file
├── js/
│   ├── api.js                  # Mock API + LocalStorage service
│   ├── main.js                 # Core UI, session, theme, toast
│   ├── seed.js                 # Dữ liệu mẫu khởi tạo hệ thống
│   └── modules/
│       ├── chart.js            # Biểu đồ Canvas tiến độ thể lực
│       ├── courts.js           # Sơ đồ sân tập SVG
│       └── move-player.js      # Trình điều khiển video động tác
└── pages/                      # 28 trang HTML theo từng vai trò
```

---

## 6. Hướng dẫn chạy thử

1. Tải hoặc clone repository về máy.
2. Mở file `index.html` ở thư mục gốc bằng trình duyệt (hoặc chạy bằng **Live Server** trong VS Code để tránh hạn chế một số trình duyệt với đường dẫn/video).
3. `index.html` sẽ tự động chuyển hướng sang `pages/index.html`.

### Tài khoản demo

| Vai trò | Tên đăng nhập | Mật khẩu |
| :--- | :--- | :--- |
| **Admin** | `admin` | `123` |
| **Giáo viên** | `teacher` / `teacher2` | `123` |
| **Học sinh** | `student` / `student2` | `123` |

*(Dữ liệu được lưu cục bộ trong `localStorage` của trình duyệt với khóa `sportcoach_db_v2`.)*

---

## 7. Tài liệu & Thiết kế

- **Figma Design & Prototype:** Xem tại [design/figma-link.txt](design/figma-link.txt)
- **Đề xuất dự án:** [docs/project-proposal.md](docs/project-proposal.md)
- **Danh sách màn hình:** [docs/screen-list.md](docs/screen-list.md)
- **Phân công nhóm:** [docs/team-assignment.md](docs/team-assignment.md)
