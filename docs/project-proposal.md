# ĐỀ XUẤT DỰ ÁN — SPORTCOACH

**Tên dự án:** SportCoach — Hệ thống Quản lý Giáo án & Tập luyện Thể thao Học đường  
**Quy mô nhóm:** 3 thành viên (Nguyễn Viết Toàn, Quách Văn Thái, Vũ Hưng Thịnh)  
**Loại ứng dụng:** Web tĩnh (HTML5, CSS3, Vanilla JavaScript) sử dụng Mock API trên `localStorage`

---

## 1. Bối cảnh và vấn đề đặt ra

Trong công tác giảng dạy giáo dục thể chất tại trường học, nhiều hoạt động vẫn được thực hiện rời rạc:

- Giáo án, sơ đồ chiến thuật/sân tập và video động tác mẫu chưa được tập trung trên một nền tảng thống nhất.
- Học sinh khó xem lại hướng dẫn kỹ thuật, theo dõi nhật ký tập luyện và đo lường sự tiến bộ thể lực theo thời gian.
- Giáo viên mất nhiều thời gian tổng hợp bài tập video, chấm điểm kỹ thuật và tổ chức giải đấu.
- Quản trị viên thiếu công cụ trực quan để quản lý tài khoản, phân quyền và cấu hình danh mục môn thể thao.

## 2. Mục tiêu dự án

Xây dựng một ứng dụng web trực quan, dễ sử dụng và tương thích đa thiết bị (Desktop, Tablet, Mobile) nhằm:

1. Số hóa kho giáo án, sơ đồ sân tập SVG và video hướng dẫn kỹ thuật.
2. Hỗ trợ học sinh tự học, ghi nhật ký tập luyện, nộp bài tập video và theo dõi tiến độ thể lực.
3. Giúp giáo viên quản lý giáo án, video động tác, giao/chấm bài video, chấm điểm kỹ thuật và quản lý giải đấu.
4. Cung cấp khu vực quản trị cho Admin quản lý người dùng, phân quyền và cấu hình môn thể thao.
5. Đảm bảo trải nghiệm nhất quán với Design System, hỗ trợ Dark/Light mode và phân quyền rõ ràng theo vai trò.

## 3. Đối tượng sử dụng & Phân quyền

| Vai trò | Mô tả quyền hạn chính |
| :--- | :--- |
| **Khách (Visitor)** | Xem trang giới thiệu, lợi ích, tổng quan môn thể thao, xem trước clip kỹ thuật và gửi phản hồi. |
| **Học sinh (Student)** | Đăng ký môn học, xem bài học/flashcard/sơ đồ sân tập, ghi nhật ký tập luyện, nộp bài tập video và xem biểu đồ tiến độ. |
| **Giáo viên (Teacher)** | Quản lý giáo án & sơ đồ sân tập, quản lý video động tác, giao/chấm bài tập video, chấm điểm kỹ thuật và quản lý giải đấu. |
| **Quản trị viên (Admin)** | Xem thống kê hệ thống, quản lý tài khoản/phân quyền và cấu hình danh mục môn thể thao. |

## 4. Phạm vi chức năng chính

### 4.1. Luồng Khách & Dùng chung
- Trang chủ giới thiệu (`pages/index.html`), trang lợi ích (`pages/benefits.html`), hướng dẫn sử dụng (`pages/guide.html`).
- Xác thực: đăng nhập (`login.html`), đăng ký (`register.html`), quên mật khẩu (`forgot-password.html`).
- Hồ sơ cá nhân (`profile.html`), thông báo (`notifications.html`), trang báo lỗi `403.html` và `404.html`.
- Xem tổng quan môn thể thao, xem trước clip động tác và gửi phản hồi cho khách.

### 4.2. Luồng Học sinh
- Dashboard tổng quan lịch tập và thống kê nhanh.
- Đăng ký môn thể thao theo năm học / khối lớp.
- Xem bài học kết hợp video động tác, flashcard kỹ thuật và sơ đồ sân tập SVG.
- Nhật ký tập luyện có đồng hồ bấm giờ và biểu mẫu lưu kết quả.
- Nộp bài tập video cho giáo viên đánh giá.
- Biểu đồ tiến độ thể lực vẽ bằng HTML5 Canvas.

### 4.3. Luồng Giáo viên
- Dashboard tổng quan lớp và môn phụ trách.
- Quản lý giáo án (CRUD, tìm kiếm, thiết kế sơ đồ sân tập SVG).
- Quản lý thư viện video động tác mẫu (`assets/videos/`).
- Giao nhiệm vụ và chấm bài tập video của học sinh.
- Chấm điểm kỹ thuật kèm nhận xét cho từng học sinh.
- Quản lý giải đấu thể thao trong trường.

### 4.4. Luồng Quản trị viên
- Dashboard thống kê số lượng người dùng, môn học và hoạt động toàn hệ thống.
- Quản lý người dùng (CRUD, khóa/mở khóa, phân quyền).
- Cấu hình danh mục môn thể thao và thiết lập hệ thống.

## 5. Kiến trúc kỹ thuật dự kiến

- **Giao diện (UI/UX):** Thiết kế bằng Figma (xem [design/figma-link.txt](../design/figma-link.txt)), triển khai bằng HTML5/CSS3 với Design System (`css/style.css`) và Responsive (`css/responsive.css`), hỗ trợ Dark/Light mode.
- **Logic & Tương tác:** Vanilla JavaScript (`js/main.js`) kết hợp các module chuyên biệt:
  - `js/modules/chart.js`: Biểu đồ Canvas tiến độ thể lực.
  - `js/modules/courts.js`: Sơ đồ sân tập SVG & tương tác.
  - `js/modules/move-player.js`: Trình điều khiển video động tác.
- **Lưu trữ & Mock API:** `js/seed.js` khởi tạo dữ liệu mẫu, `js/api.js` cung cấp tầng Mock API thao tác với `localStorage` (`sportcoach_db_v2`) kèm độ trễ giả lập để thể hiện trạng thái tải. `db.json` lưu dữ liệu tham chiếu.
- **Tài nguyên đa phương tiện:** 10 icon SVG (`assets/icons/`), ảnh nền (`assets/images/olympic-stadium.webp`) và 16 clip MP4 (`assets/videos/`).

## 6. Giới hạn & Hướng phát triển

### Giới hạn hiện tại
- Dữ liệu lưu cục bộ trên `localStorage` của trình duyệt, chưa có backend/cơ sở dữ liệu thật.
- Xác thực và phân quyền thực hiện ở phía client để phục vụ mục đích demo/học tập.

### Hướng phát triển tiếp theo
- Tích hợp RESTful API / Backend thật (Node.js hoặc Firebase/Supabase) và cơ sở dữ liệu quan hệ.
- Mã hóa mật khẩu, xác thực JWT và phân quyền phía server.
- Hỗ trợ upload video trực tiếp lên cloud storage thay vì lưu tĩnh trong `assets/videos/`.
