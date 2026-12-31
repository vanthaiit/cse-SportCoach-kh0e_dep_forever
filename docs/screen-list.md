# DANH SÁCH KIỂM KÊ MÀN HÌNH DỰ ÁN SPORTCOACH

Tổng cộng toàn bộ web có **28 trang HTML** nằm trong thư mục `pages/` (cùng 1 file `index.html` ở thư mục gốc dùng để chuyển hướng đến `pages/index.html`), chia theo từng vai trò như bảng dưới đây:

## 1. Các trang dùng chung & trang hệ thống (10 trang)

| STT | Tên màn hình               | Tên file HTML                | Người phụ trách  | Ghi chú chức năng                                    |
| :-- | :------------------------- | :--------------------------- | :--------------- | :--------------------------------------------------- |
| 1   | Trang chủ                  | `pages/index.html`           | Vũ Hưng Thịnh    | Trang giới thiệu tổng quan về web SportCoach.        |
| 2   | Trang lợi ích              | `pages/benefits.html`        | Quách Văn Thái   | Giới thiệu các tính năng nổi bật cho SV và GV.       |
| 3   | Đăng nhập                  | `pages/login.html`           | Vũ Hưng Thịnh    | Form đăng nhập, phân quyền điều hướng theo role.     |
| 4   | Đăng ký                    | `pages/register.html`        | Vũ Hưng Thịnh    | Form tạo tài khoản mới.                              |
| 5   | Quên mật khẩu              | `pages/forgot-password.html` | Vũ Hưng Thịnh    | Form lấy lại mật khẩu khi quên.                      |
| 6   | Hồ sơ cá nhân              | `pages/profile.html`         | Nguyễn Viết Toàn | Xem, sửa thông tin cá nhân và đổi mật khẩu.          |
| 7   | Thông báo                  | `pages/notifications.html`   | Vũ Hưng Thịnh    | Danh sách các thông báo từ hệ thống hoặc giảng viên. |
| 8   | Hướng dẫn sử dụng          | `pages/guide.html`           | Vũ Hưng Thịnh    | Trang hướng dẫn cách dùng web cho người mới.         |
| 9   | Lỗi cấm truy cập (403)     | `pages/403.html`             | Vũ Hưng Thịnh    | Hiện ra khi cố tình vào trang của role khác.         |
| 10  | Lỗi không thấy trang (404) | `pages/404.html`             | Vũ Hưng Thịnh    | Hiện ra khi nhập sai đường dẫn URL.                  |

## 2. Vai trò Khách - Visitor (3 trang)

| STT | Tên màn hình           | Tên file HTML                        | Người phụ trách  | Ghi chú chức năng                            |
| :-- | :--------------------- | :----------------------------------- | :--------------- | :------------------------------------------- |
| 11  | Tổng quan môn thể thao | `pages/visitor-sport-overview.html`  | Nguyễn Viết Toàn | Danh sách các môn thể thao đang mở lớp.      |
| 12  | Xem thử video kỹ thuật | `pages/visitor-clip-preview.html`    | Nguyễn Viết Toàn | Cho phép khách xem trước một vài clip mẫu.   |
| 13  | Gửi phản hồi           | `pages/visitor-sport-feedback.html`  | Nguyễn Viết Toàn | Form gửi đánh giá hoặc câu hỏi cho hệ thống. |

## 3. Vai trò Sinh viên / Học sinh - Student (6 trang)

| STT | Tên màn hình           | Tên file HTML                      | Người phụ trách  | Ghi chú chức năng                                      |
| :-- | :--------------------- | :--------------------------------- | :--------------- | :----------------------------------------------------- |
| 14  | Dashboard Sinh viên    | `pages/student-dashboard.html`     | Nguyễn Viết Toàn | Màn hình chính của SV, xem lịch tập và thống kê nhanh. |
| 15  | Xem bài học & Kỹ thuật | `pages/student-lesson-view.html`   | Nguyễn Viết Toàn | Xem video hướng dẫn, lật flashcard, xem chú thích SVG. |
| 16  | Nhật ký tập luyện      | `pages/student-training-log.html`  | Nguyễn Viết Toàn | Có đồng hồ bấm giờ và form lưu lại kết quả buổi tập.   |
| 17  | Tiến độ tập luyện      | `pages/student-progress.html`      | Nguyễn Viết Toàn | Biểu đồ Canvas thống kê quá trình tập luyện.           |
| 18  | Đăng ký môn học        | `pages/student-registration.html`  | Nguyễn Viết Toàn | Danh sách lớp để sinh viên đăng ký tham gia.           |
| 19  | Bài tập video          | `pages/student-video-tasks.html`   | Nguyễn Viết Toàn | Xem nhiệm vụ video, nộp bài và theo dõi kết quả chấm.  |

## 4. Vai trò Giảng viên / Giáo viên - Teacher (6 trang)

| STT | Tên màn hình           | Tên file HTML                      | Người phụ trách | Ghi chú chức năng                                    |
| :-- | :--------------------- | :--------------------------------- | :-------------- | :--------------------------------------------------- |
| 20  | Dashboard Giảng viên   | `pages/teacher-dashboard.html`     | Quách Văn Thái  | Màn hình chính của GV, xem tổng quan lớp phụ trách.  |
| 21  | Quản lý giáo án        | `pages/teacher-lesson-plan.html`   | Quách Văn Thái  | Thêm, sửa, xóa và tìm kiếm giáo án dạy học.          |
| 22  | Quản lý video động tác | `pages/teacher-move-video.html`    | Quách Văn Thái  | Thêm, sửa, xóa các video hướng dẫn kỹ thuật.         |
| 23  | Chấm điểm kỹ thuật     | `pages/teacher-skill-grading.html` | Quách Văn Thái  | Lọc danh sách SV, nhập điểm và nhận xét kỹ thuật.    |
| 24  | Quản lý giải đấu       | `pages/teacher-tournament.html`    | Quách Văn Thái  | Tạo mới và cập nhật thông tin các giải đấu thể thao. |
| 25  | Giao & chấm bài video  | `pages/teacher-video-tasks.html`   | Quách Văn Thái  | Giao nhiệm vụ video, xem bài nộp và chấm điểm.       |

## 5. Vai trò Quản trị viên - Admin (3 trang)

| STT | Tên màn hình          | Tên file HTML                       | Người phụ trách | Ghi chú chức năng                                    |
| :-- | :-------------------- | :---------------------------------- | :-------------- | :--------------------------------------------------- |
| 26  | Dashboard Admin       | `pages/admin-dashboard.html`        | Vũ Hưng Thịnh   | Thống kê số lượng user, môn học trên toàn web.       |
| 27  | Quản lý người dùng    | `pages/admin-user-management.html`  | Vũ Hưng Thịnh   | Thêm, sửa, xóa tài khoản và đổi quyền (SV/GV/Admin). |
| 28  | Cấu hình môn thể thao | `pages/admin-sport-config.html`     | Vũ Hưng Thịnh   | Thêm/sửa danh mục môn thể thao và cài đặt chung.     |

---

**Tổng kết số lượng trang từng người (28 trang trong `pages/`):**

- **Nguyễn Viết Toàn:** 10 trang (`profile.html` + 3 trang Visitor + 6 trang Student)
- **Quách Văn Thái:** 7 trang (`benefits.html` + 6 trang Teacher)
- **Vũ Hưng Thịnh:** 11 trang (8 trang dùng chung/hệ thống + 3 trang Admin)

> **Lưu ý:** File `index.html` ở thư mục gốc chỉ đóng vai trò chuyển hướng (redirect) tới `pages/index.html`.
