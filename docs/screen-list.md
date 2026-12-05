# DANH SÁCH KIỂM KÊ MÀN HÌNH DỰ ÁN SPORTCOACH

Tổng cộng toàn bộ web có **26 trang HTML**, chia theo từng vai trò như bảng dưới đây:

## 1. Các trang dùng chung & trang hệ thống (10 trang)

| STT | Tên màn hình               | Tên file HTML          | Người phụ trách  | Ghi chú chức năng                                    |
| :-- | :------------------------- | :--------------------- | :--------------- | :--------------------------------------------------- |
| 1   | Trang chủ                  | `index.html`           | Vũ Hưng Thịnh    | Trang giới thiệu tổng quan về web SportCoach.        |
| 2   | Trang lợi ích              | `benefits.html`        | Quách Văn Thái   | Giới thiệu các tính năng nổi bật cho SV và GV.       |
| 3   | Đăng nhập                  | `login.html`           | Vũ Hưng Thịnh    | Form đăng nhập, phân quyền điều hướng theo role.     |
| 4   | Đăng ký                    | `register.html`        | Vũ Hưng Thịnh    | Form tạo tài khoản mới.                              |
| 5   | Quên mật khẩu              | `forgot-password.html` | Vũ Hưng Thịnh    | Form lấy lại mật khẩu khi quên.                      |
| 6   | Hồ sơ cá nhân              | `profile.html`         | Nguyễn Viết Toàn | Xem, sửa thông tin cá nhân và đổi mật khẩu.          |
| 7   | Thông báo                  | `notifications.html`   | Vũ Hưng Thịnh    | Danh sách các thông báo từ hệ thống hoặc giảng viên. |
| 8   | Hướng dẫn sử dụng          | `guide.html`           | Vũ Hưng Thịnh    | Trang hướng dẫn cách dùng web cho người mới.         |
| 9   | Lỗi cấm truy cập (403)     | `403.html`             | Vũ Hưng Thịnh    | Hiện ra khi cố tình vào trang của role khác.         |
| 10  | Lỗi không thấy trang (404) | `404.html`             | Vũ Hưng Thịnh    | Hiện ra khi nhập sai đường dẫn URL.                  |

## 2. Vai trò Khách - Visitor (3 trang)

| STT | Tên màn hình           | Tên file HTML                 | Người phụ trách  | Ghi chú chức năng                            |
| :-- | :--------------------- | :---------------------------- | :--------------- | :------------------------------------------- |
| 11  | Tổng quan môn thể thao | `visitor-sport-overview.html` | Nguyễn Viết Toàn | Danh sách các môn thể thao đang mở lớp.      |
| 12  | Xem thử video kỹ thuật | `visitor-clip-preview.html`   | Nguyễn Viết Toàn | Cho phép khách xem trước một vài clip mẫu.   |
| 13  | Gửi phản hồi           | `visitor-sport-feedback.html` | Nguyễn Viết Toàn | Form gửi đánh giá hoặc câu hỏi cho hệ thống. |

## 3. Vai trò Sinh viên - Student (5 trang)

| STT | Tên màn hình           | Tên file HTML               | Người phụ trách  | Ghi chú chức năng                                      |
| :-- | :--------------------- | :-------------------------- | :--------------- | :----------------------------------------------------- |
| 14  | Dashboard Sinh viên    | `student-dashboard.html`    | Nguyễn Viết Toàn | Màn hình chính của SV, xem lịch tập và thống kê nhanh. |
| 15  | Xem bài học & Kỹ thuật | `student-lesson-view.html`  | Nguyễn Viết Toàn | Xem video hướng dẫn, lật flashcard, xem chú thích SVG. |
| 16  | Nhật ký tập luyện      | `student-training-log.html` | Nguyễn Viết Toàn | Có đồng hồ bấm giờ và form lưu lại kết quả buổi tập.   |
| 17  | Tiến độ tập luyện      | `student-progress.html`     | Nguyễn Viết Toàn | Biểu đồ Canvas thống kê quá trình tập luyện.           |
| 18  | Đăng ký môn học        | `student-registration.html` | Nguyễn Viết Toàn | Danh sách lớp để sinh viên đăng ký tham gia.           |

## 4. Vai trò Giảng viên - Teacher (5 trang)

| STT | Tên màn hình           | Tên file HTML                | Người phụ trách | Ghi chú chức năng                                    |
| :-- | :--------------------- | :--------------------------- | :-------------- | :--------------------------------------------------- |
| 19  | Dashboard Giảng viên   | `teacher-dashboard.html`     | Quách Văn Thái  | Màn hình chính của GV, xem tổng quan lớp phụ trách.  |
| 20  | Quản lý giáo án        | `teacher-lesson-plan.html`   | Quách Văn Thái  | Thêm, sửa, xóa và tìm kiếm giáo án dạy học.          |
| 21  | Quản lý video động tác | `teacher-move-video.html`    | Quách Văn Thái  | Thêm, sửa, xóa các video hướng dẫn kỹ thuật.         |
| 22  | Chấm điểm kỹ thuật     | `teacher-skill-grading.html` | Quách Văn Thái  | Lọc danh sách SV, nhập điểm và nhận xét kỹ thuật.    |
| 23  | Quản lý giải đấu       | `teacher-tournament.html`    | Quách Văn Thái  | Tạo mới và cập nhật thông tin các giải đấu thể thao. |

## 5. Vai trò Quản trị viên - Admin (3 trang)

| STT | Tên màn hình          | Tên file HTML                | Người phụ trách | Ghi chú chức năng                                    |
| :-- | :-------------------- | :--------------------------- | :-------------- | :--------------------------------------------------- |
| 24  | Dashboard Admin       | `admin-dashboard.html`       | Vũ Hưng Thịnh   | Thống kê số lượng user, môn học trên toàn web.       |
| 25  | Quản lý người dùng    | `admin-user-management.html` | Vũ Hưng Thịnh   | Thêm, sửa, xóa tài khoản và đổi quyền (SV/GV/Admin). |
| 26  | Cấu hình môn thể thao | `admin-sport-config.html`    | Vũ Hưng Thịnh   | Thêm/sửa danh mục môn thể thao và cài đặt chung.     |

---

**Tổng kết số lượng trang từng người:**

- **Nguyễn Viết Toàn:** 9 trang
- **Quách Văn Thái:** 6 trang
- **Vũ Hưng Thịnh:** 11 trang
