/* Dữ liệu mẫu của SportCoach. */
const SC_SEED = {
  users: [
    { id: "u1", username: "admin", password: "123", name: "Quản Trị Viên", role: "admin", email: "admin@sportcoach.vn", class: "—", grade: null, status: "active", createdAt: "2026-08-01" },
    { id: "t1", username: "teacher", password: "123", name: "Nguyễn Thị Hồng", role: "teacher", email: "hong@sportcoach.vn", class: "—", grade: null, status: "active", createdAt: "2026-08-02" },
    { id: "t2", username: "teacher2", password: "123", name: "Trần Văn Bảo", role: "teacher", email: "bao@sportcoach.vn", class: "—", grade: null, status: "active", createdAt: "2026-08-02" },
    { id: "s1", username: "student", password: "123", name: "Nguyễn Văn An", role: "student", email: "an@sportcoach.vn", class: "10A1", grade: 10, status: "active", createdAt: "2026-08-10" },
    { id: "s2", username: "student2", password: "123", name: "Trần Thị Bình", role: "student", email: "binh@sportcoach.vn", class: "11A2", grade: 11, status: "active", createdAt: "2026-08-10" },
    { id: "s3", username: "student3", password: "123", name: "Lê Quốc Cương", role: "student", email: "cuong@sportcoach.vn", class: "12A1", grade: 12, status: "active", createdAt: "2026-08-11" },
    { id: "s4", username: "student4", password: "123", name: "Phạm Thu Dung", role: "student", email: "dung@sportcoach.vn", class: "10A1", grade: 10, status: "active", createdAt: "2026-08-12" },
    { id: "s5", username: "student5", password: "123", name: "Vũ Minh Đức", role: "student", email: "duc@sportcoach.vn", class: "11A2", grade: 11, status: "archived", createdAt: "2026-08-12" },
    { id: "s6", username: "student6", password: "123", name: "Hoàng Gia Huy", role: "student", email: "huy@sportcoach.vn", class: "10A1", grade: 10, status: "active", createdAt: "2026-08-13" },
    { id: "s7", username: "student7", password: "123", name: "Đặng Ngọc Lan", role: "student", email: "lan@sportcoach.vn", class: "10A1", grade: 10, status: "active", createdAt: "2026-08-13" },
    { id: "s8", username: "student8", password: "123", name: "Bùi Tiến Mạnh", role: "student", email: "manh@sportcoach.vn", class: "10A1", grade: 10, status: "active", createdAt: "2026-08-14" },
    { id: "s9", username: "student9", password: "123", name: "Ngô Khánh Nhi", role: "student", email: "nhi@sportcoach.vn", class: "11A2", grade: 11, status: "active", createdAt: "2026-08-14" },
    { id: "s10", username: "student10", password: "123", name: "Đỗ Hải Phong", role: "student", email: "phong@sportcoach.vn", class: "11A2", grade: 11, status: "active", createdAt: "2026-08-15" },
    { id: "s11", username: "student11", password: "123", name: "Lý Thảo Quyên", role: "student", email: "quyen@sportcoach.vn", class: "12A1", grade: 12, status: "active", createdAt: "2026-08-15" },
    { id: "s12", username: "student12", password: "123", name: "Phan Quang Sơn", role: "student", email: "son@sportcoach.vn", class: "12A1", grade: 12, status: "active", createdAt: "2026-08-16" }
  ],

  sports: [
    { id: "sp1", name: "Cầu lông", icon: "🏸", color: "#1d8a4e", desc: "Kỹ thuật phát cầu, đập cầu, di chuyển bước chân trên sân đơn/đôi.", lessonsPerWeek: 2, equipment: "Vợt, cầu, lưới, sân cầu lông", status: "active", grades: [10, 11, 12] },
    { id: "sp2", name: "Bóng rổ", icon: "🏀", color: "#c96a12", desc: "Rê bóng, chuyền bóng, ném rổ, kỹ thuật phòng ngự và phản công.", lessonsPerWeek: 2, equipment: "Bóng rổ, cột rổ, sân nhựa", status: "active", grades: [10, 11, 12] },
    { id: "sp3", name: "Bóng chuyền", icon: "🏐", color: "#1467c8", desc: "Phát bóng, chuyền nhị, đập bóng, phối hợp đội hình trên sân.", lessonsPerWeek: 2, equipment: "Bóng chuyền, lưới, cột phát", status: "active", grades: [10, 11, 12] },
    { id: "sp4", name: "Điền kinh", icon: "🏃", color: "#c0392b", desc: "Chạy cự ly ngắn, tiếp sức, nhảy xa – nền tảng thể lực toàn diện.", lessonsPerWeek: 2, equipment: "Đường chạy, cột tiếp sức, thước đo", status: "active", grades: [10, 11, 12] }
  ],

  moves: [
    {
      id: "mv1", sportId: "sp1", name: "Đập cầu (Smash)", level: "Trung bình", status: "active",
      desc: "Kỹ thuật đập cầu mạnh xuống sân đối phương, điểm chạm cầu cao nhất trước mặt.",
      views: 128,
      steps: [
        { label: "Chuẩn bị – nâng tay vợt sau đầu" },
        { label: "Duỗi tay vung vợt lên cao" },
        { label: "Đập cầu – điểm chạm cao nhất" },
        { label: "Kết thúc – tay đưa chéo xuống" }
      ]
    },
    {
      id: "mv2", sportId: "sp1", name: "Phát cầu cao sâu", level: "Cơ bản", status: "active",
      desc: "Phát cầu cao về cuối sân đối phương, tạo thời gian bố trí đội hình.",
      views: 96,
      steps: [
        { label: "Tư thế phát cầu – chân trước chân sau" },
        { label: "Thả cầu, vung tay ra sau" },
        { label: "Vung tay vẩy cổ tay vợt" },
        { label: "Kết thúc – chuyển về tư thế sẵn sàng" }
      ]
    },
    {
      id: "mv3", sportId: "sp2", name: "Ném rổ bật nhảy (Jump shot)", level: "Trung bình", status: "active",
      desc: "Bật nhảy, đưa bóng lên điểm cao rồi thả bóng vào rổ bằng cử động cổ tay.",
      views: 154,
      steps: [
        { label: "Khuỵu gối, cầm bóng trước ngực" },
        { label: "Bật nhảy, duỗi người đưa bóng lên" },
        { label: "Điểm cao nhất – thả bóng cổ tay" },
        { label: "Tiếp đất, khuỵu gối hấp thụ" }
      ]
    },
    {
      id: "mv4", sportId: "sp2", name: "Rê bóng đổi tay (Crossover)", level: "Cơ bản", status: "active",
      desc: "Đổi tay rê bóng nhanh qua trước thân để vượt qua người phòng ngự.",
      views: 121,
      steps: [
        { label: "Rê bóng tay phải – thân thấp" },
        { label: "Đẩy bóng chéo qua trước thân" },
        { label: "Tay trái tiếp bóng, bước chân phải" },
        { label: "Tăng tốc thoát khỏi đối thủ" }
      ]
    },
    {
      id: "mv5", sportId: "sp3", name: "Đập bóng chuyền (Spike)", level: "Nâng cao", status: "active",
      desc: "Chạy đà – bật nhảy – vung tay đập bóng mạnh xuống sân đối phương.",
      views: 142,
      steps: [
        { label: "Chạy đà 3 bước, tay phải đưa ra sau" },
        { label: "Bật nhảy, vung tay lên cao" },
        { label: "Đập bóng – gập cổ tay mạnh" },
        { label: "Tiếp đất, giữ thăng bằng 2 chân" }
      ]
    },
    {
      id: "mv6", sportId: "sp3", name: "Chuyền bóng nhị (Set)", level: "Cơ bản", status: "active",
      desc: "Dùng 10 đầu ngón tay đẩy bóng lên cao cho đồng đội đập.",
      views: 88,
      steps: [
        { label: "Hạ thấp trọng tâm, tay mở hình vòm" },
        { label: "Đón bóng bằng 10 đầu ngón tay" },
        { label: "Duỗi người đẩy bóng lên cao" },
        { label: "Kết thúc – cổ tay hướng về đích" }
      ]
    },
    {
      id: "mv7", sportId: "sp4", name: "Chạy cự ly ngắn (Sprint)", level: "Cơ bản", status: "active",
      desc: "Kỹ thuật chạy nhanh 100m: đạp sau mạnh, đưa gối cao, vung tay nhịp nhàng.",
      views: 167,
      steps: [
        { label: "Xuất phát – tư thế thấp, dồn lực chân sau" },
        { label: "Đạp sau mạnh – vung tay ngược pha" },
        { label: "Giai đoạn bay – đưa gối cao về trước" },
        { label: "Tiếp đất bằng nửa trước bàn chân" }
      ]
    },
    {
      id: "mv8", sportId: "sp4", name: "Nhảy xa (Long jump)", level: "Trung bình", status: "active",
      desc: "Chạy đà, single-arm swing bật nhảy tại ván, tư thế bụng chớm trước khi rơi.",
      views: 103,
      steps: [
        { label: "Chạy đà cuối – bước căng, tốc độ tối đa" },
        { label: "Bật nhảy – chân đạp ván duỗi thẳng" },
        { label: "Giai đoạn bay – tư thế bước trong không khí" },
        { label: "Rơi – đưa 2 chân ra trước, khuỵu gối" }
      ]
    }
  ],

  registrations: [
    { id: "rg1", studentId: "s1", year: 10, sportId: "sp1", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-01", updatedAt: "2026-09-05" },
    { id: "rg2", studentId: "s1", year: 11, sportId: "sp2", classGroup: "Khối 11", status: "confirmed", note: "", createdAt: "2026-09-02", updatedAt: "2026-09-06" },
    { id: "rg3", studentId: "s2", year: 10, sportId: "sp3", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-03", updatedAt: "2026-09-07" },
    { id: "rg3b", studentId: "s2", year: 11, sportId: "sp1", classGroup: "Khối 11", status: "confirmed", note: "", createdAt: "2026-09-03", updatedAt: "2026-09-07" },
    { id: "rg4a", studentId: "s3", year: 10, sportId: "sp1", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-04", updatedAt: "2026-09-08" },
    { id: "rg4b", studentId: "s3", year: 11, sportId: "sp2", classGroup: "Khối 11", status: "confirmed", note: "", createdAt: "2026-09-04", updatedAt: "2026-09-08" },
    { id: "rg4", studentId: "s3", year: 12, sportId: "sp4", classGroup: "Khối 12", status: "confirmed", note: "", createdAt: "2026-09-04", updatedAt: "2026-09-08" },
    { id: "rg5", studentId: "s4", year: 10, sportId: "sp2", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-05", updatedAt: "2026-09-09" },
    { id: "rg6", studentId: "s6", year: 10, sportId: "sp1", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-05", updatedAt: "2026-09-09" },
    { id: "rg7", studentId: "s7", year: 10, sportId: "sp1", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-05", updatedAt: "2026-09-09" },
    { id: "rg8", studentId: "s8", year: 10, sportId: "sp1", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-05", updatedAt: "2026-09-09" },
    { id: "rg9a", studentId: "s9", year: 10, sportId: "sp4", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-05", updatedAt: "2026-09-09" },
    { id: "rg9b", studentId: "s9", year: 11, sportId: "sp2", classGroup: "Khối 11", status: "confirmed", note: "", createdAt: "2026-09-05", updatedAt: "2026-09-09" },
    { id: "rg10a", studentId: "s10", year: 10, sportId: "sp2", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-06", updatedAt: "2026-09-10" },
    { id: "rg10b", studentId: "s10", year: 11, sportId: "sp3", classGroup: "Khối 11", status: "confirmed", note: "", createdAt: "2026-09-06", updatedAt: "2026-09-10" },
    { id: "rg11a", studentId: "s11", year: 10, sportId: "sp3", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-06", updatedAt: "2026-09-10" },
    { id: "rg11b", studentId: "s11", year: 11, sportId: "sp1", classGroup: "Khối 11", status: "confirmed", note: "", createdAt: "2026-09-06", updatedAt: "2026-09-10" },
    { id: "rg11c", studentId: "s11", year: 12, sportId: "sp4", classGroup: "Khối 12", status: "confirmed", note: "", createdAt: "2026-09-06", updatedAt: "2026-09-10" },
    { id: "rg12a", studentId: "s12", year: 10, sportId: "sp2", classGroup: "Khối 10", status: "confirmed", note: "", createdAt: "2026-09-06", updatedAt: "2026-09-10" },
    { id: "rg12b", studentId: "s12", year: 11, sportId: "sp3", classGroup: "Khối 11", status: "confirmed", note: "", createdAt: "2026-09-06", updatedAt: "2026-09-10" },
    { id: "rg12c", studentId: "s12", year: 12, sportId: "sp4", classGroup: "Khối 12", status: "confirmed", note: "", createdAt: "2026-09-06", updatedAt: "2026-09-10" }
  ],

  lessonPlans: [
    { id: "lp1", title: "Tuần 1 – Nhập môn cầu lông: cầm vợt & di chuyển cơ bản", sportId: "sp1", class: "10A1", week: 1, teacherId: "t1", videoId: "mv1", objectives: "Học sinh nắm được cách cầm vợt, tư thế sẵn sàng, bước RUNNING.", content: "Khởi động 10' – Học kỹ thuật cầm vợt 15' – Di chuyển bước chân 15' – Thả lỏng 10'", courtNote: "Nửa sân bên trái, chia 4 nhóm xếp hàng dọc", document: "## Mục tiêu bài học\n- Nhận biết cấu tạo vợt và cách cầm vợt forehand/backhand đúng.\n- Thực hiện tư thế sẵn sàng và bước di chuyển cơ bản (trượt ngang, bước đuổi).\n- Hình thành thói quen khởi động và thả lỏng đúng cách.\n\n## Dụng cụ & sân bãi\n- Vợt cầu lông, quả cầu, lưới, sân cầu lông.\n- Chia 4 nhóm xếp hàng dọc, mỗi nhóm dùng nửa sân bên trái.\n\n## Tiến trình giảng dạy\n- Khởi động chung 10 phút: xoay khớp, chạy bước nhỏ, ép dẻo.\n- Học cầm vợt 15 phút: cầm kiểu bắt tay, ngón trỏ đặt cao hơn các ngón còn lại.\n- Tập tư thế sẵn sàng 5 phút: chân rộng bằng vai, gối hơi khuỵu, trọng tâm thấp.\n- Di chuyển bước chân 15 phút: bước trượt ngang, bước đuổi về trước và về sau.\n- Thả lỏng 10 phút: vươn thở, rũ tay chân.\n\n## Đánh giá\n- Quan sát tư thế cầm vợt và bước di chuyển, nhắc nhở trực tiếp từng học sinh.", status: "published", createdAt: "2026-09-06" },
    { id: "lp-badminton-week-2", title: "Tuần 2 – Cầu lông: phát cầu cao sâu", sportId: "sp1", class: "10A1", week: 2, teacherId: "t1", videoId: "mv2", objectives: "Phát cầu chéo sân vào vùng cuối ô giao cầu đối diện và trở về tư thế sẵn sàng.", content: "Khởi động 8 phút · Quan sát kỹ thuật 7 phút · Luyện phát cầu theo cặp 20 phút · Đếm số lần cầu vào ô đích 7 phút · Thả lỏng 3 phút.", courtNote: "Chia cặp đứng trong hai ô giao cầu chéo nhau. Đặt mốc đích gần cuối ô nhận cầu.", document: "## Mục tiêu bài học\n- Phát cầu cao sâu chéo sân vào đúng vùng cuối ô giao cầu đối diện.\n- Trở về tư thế sẵn sàng ngay sau khi phát cầu.\n\n## Dụng cụ & sân bãi\n- Vợt, quả cầu, mốc đích đặt gần cuối ô nhận cầu.\n- Chia cặp đứng trong hai ô giao cầu chéo nhau.\n\n## Tiến trình giảng dạy\n- Khởi động 8 phút: xoay cổ tay, cổ chân, chạy tại chỗ.\n- Quan sát kỹ thuật 7 phút: giáo viên làm mẫu phát cầu cao sâu.\n- Luyện phát cầu theo cặp 20 phút: mỗi học sinh phát 10 quả, bạn còn lại quan sát.\n- Đếm số lần cầu vào ô đích 7 phút: ghi lại kết quả từng lượt.\n- Thả lỏng 3 phút.\n\n## Lưu ý kỹ thuật\n- Thả cầu ngang tầm ngực, vung tay vẩy cổ tay mạnh về phía trước.\n- Điểm chạm cầu ở phía trước thân, không để cầu rơi quá thấp.", status: "published", createdAt: "2026-09-13" },
    { id: "lp2", title: "Tuần 3 – Cầu lông: đập cầu cao trào", sportId: "sp1", class: "10A1", week: 3, teacherId: "t1", videoId: "mv1", objectives: "Thực hiện đúng động tác đập cầu ở điểm cao nhất.", content: "Khởi động 10' – Xem video kỹ thuật 10' – Luyện đập cầu 20' – Trận nhỏ 10'", courtNote: "Cả sân, chia nhóm đôi mỗi sân nhỏ", document: "## Mục tiêu bài học\n- Thực hiện đúng động tác đập cầu ở điểm chạm cầu cao nhất.\n- Phối hợp nhịp nhàng bước chân và vung vợt.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: xoay khớp vai, cổ tay, chạy bước nhỏ.\n- Xem video kỹ thuật 10 phút: phân tích điểm chạm và gập cổ tay.\n- Luyện đập cầu 20 phút: theo cặp, một người treo cầu cao.\n- Trận nhỏ 10 phút: áp dụng đập cầu trong tình huống thực tế.\n\n## Lưu ý an toàn\n- Giữ khoảng cách giữa các cặp, không vung vợt khi có người phía sau.", status: "published", createdAt: "2026-09-20" },
    { id: "lp3", title: "Tuần 2 – Bóng rổ: ném rổ bật nhảy", sportId: "sp2", class: "11A2", week: 2, teacherId: "t1", videoId: "mv3", objectives: "Bật nhảy thẳng lên, thả bóng ở điểm cao nhất.", content: "Khởi động 10' – Xem video 10' – Luyện ném rổ từng bước 20' – Đua ném rổ 10'", courtNote: "Sân bóng rổ trong nhà, 4 cột rổ", document: "## Mục tiêu bài học\n- Bật nhảy thẳng lên và thả bóng ở điểm cao nhất của cú nhảy.\n- Dùng cử động gập cổ tay để đưa bóng vào rổ.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ, xoay khớp cổ tay, vai.\n- Xem video 10 phút: phân tích chuỗi khuỵu gối – bật – thả bóng.\n- Luyện ném rổ từng bước 20 phút: không bóng rồi có bóng.\n- Đua ném rổ 10 phút: chia đội, đếm số lần vào rổ.\n\n## Lưu ý\n- Tiếp đất bằng cả hai chân, khuỵu gối để giảm chấn thương.", status: "draft", createdAt: "2026-09-14" },
    { id: "lp4", title: "Tuần 4 – Bóng chuyền: đập bóng theo đội hình", sportId: "sp3", class: "11A2", week: 4, teacherId: "t2", videoId: "mv5", objectives: "Phối hợp chuyền nhị – đập bóng trong đội hình 6 người.", content: "Khởi động 10' – Ôn chuyền nhị 15' – Đập bóng theo đội hình 15' – Thả lỏng 10'", courtNote: "Sân ngoài trời, 2 sân với lưới giữa", document: "## Mục tiêu bài học\n- Phối hợp chuyền nhị và đập bóng trong đội hình 6 người.\n- Đúng nhịp chạy đà 3 bước trước khi bật nhảy đập bóng.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ quanh sân, xoay khớp.\n- Ôn chuyền nhị 15 phút: theo cặp, dùng 10 đầu ngón tay đẩy bóng.\n- Đập bóng theo đội hình 15 phút: chia 2 sân, luân phiên đập.\n- Thả lỏng 10 phút.\n\n## Lưu ý an toàn\n- Không đứng dưới lưới khi bạn đang chạy đà, tránh va chạm.", status: "published", createdAt: "2026-09-28" },
    { id: "lp5", title: "Tuần 5 – Điền kinh: chạy cự ly ngắn 100m", sportId: "sp4", class: "12A1", week: 5, teacherId: "t2", videoId: "mv7", objectives: "Chạy đúng kỹ thuật đạp sau, vung tay nhịp nhàng.", content: "Khởi động 12' – Xem video & phân tích 8' – Chạy đoạn ngắn 20' – Thả lỏng 10'", courtNote: "Đường chạy 100m sân trường", document: "## Mục tiêu bài học\n- Chạy đúng kỹ thuật đạp sau mạnh, vung tay nhịp nhàng.\n- Tiếp đất bằng nửa trước bàn chân, giữ thân người thẳng.\n\n## Tiến trình giảng dạy\n- Khởi động 12 phút: chạy nhẹ, ép dẻo, bổ trợ gót chạm mông.\n- Xem video & phân tích 8 phút: so sánh kỹ thuật đúng/sai.\n- Chạy đoạn ngắn 20 phút: 4–6 lần x 40–60m, nghỉ giữa hiệp.\n- Thả lỏng 10 phút.\n\n## Lưu ý an toàn\n- Kiểm tra mặt đường trước khi chạy, không chạy ngược chiều.", status: "published", createdAt: "2026-10-05" }
  ],

  trainingLogs: [
    { id: "tl1", studentId: "s1", date: "2026-10-06", sportId: "sp1", distanceKm: 2.0, laps: 4, minutes: 45, intensity: "Trung bình", note: "Luyện bước chân quanh sân", status: "completed", createdAt: "2026-10-06" },
    { id: "tl2", studentId: "s1", date: "2026-10-13", sportId: "sp1", distanceKm: 2.5, laps: 5, minutes: 50, intensity: "Trung bình", note: "Đập cầu 20 phút, chạy bẫm quanh sân", status: "completed", createdAt: "2026-10-13" },
    { id: "tl3", studentId: "s1", date: "2026-10-20", sportId: "sp1", distanceKm: 3.0, laps: 6, minutes: 55, intensity: "Cao", note: "Tăng cường chạy bướm – khó thở nhẹ cuối buổi", status: "completed", createdAt: "2026-10-20" },
    { id: "tl4", studentId: "s1", date: "2026-10-27", sportId: "sp1", distanceKm: 3.5, laps: 7, minutes: 60, intensity: "Cao", note: "Cảm giác nhẹ hơn tuần trước", status: "completed", createdAt: "2026-10-27" },
    { id: "tl5", studentId: "s1", date: "2026-11-03", sportId: "sp1", distanceKm: 4.0, laps: 8, minutes: 65, intensity: "Cao", note: "Ghi nhận tốt, bỏ lỡ 1 buổi do mưa", status: "completed", createdAt: "2026-11-03" },
    { id: "tl6", studentId: "s1", date: "2026-11-10", sportId: "sp1", distanceKm: 4.5, laps: 9, minutes: 70, intensity: "Rất cao", note: "Chạy thử 100m đạt 15.2s", status: "completed", createdAt: "2026-11-10" },
    { id: "tl7", studentId: "s1", date: "2026-11-17", sportId: "sp2", distanceKm: 3.2, laps: 6, minutes: 60, intensity: "Trung bình", note: "Bắt đầu học bóng rổ năm học 11", status: "completed", createdAt: "2026-11-17" },
    { id: "tl8", studentId: "s2", date: "2026-11-12", sportId: "sp3", distanceKm: 2.8, laps: 5, minutes: 50, intensity: "Trung bình", note: "Luyện phát bóng", status: "completed", createdAt: "2026-11-12" }
  ],

  skillScores: [
    { id: "ss1", studentId: "s1", sportId: "sp1", skill: "Đập cầu", score: 7.5, teacherId: "t1", comment: "Điểm chạm cầu còn thấp, cần bật nhảy mạnh hơn.", status: "completed", gradedAt: "2026-10-25" },
    { id: "ss2", studentId: "s1", sportId: "sp1", skill: "Di chuyển bước chân", score: 8.5, teacherId: "t1", comment: "Bước RUNNING tiến bộ rõ, giữ trọng tâm thấp tốt.", status: "completed", gradedAt: "2026-10-25" },
    { id: "ss3", studentId: "s2", sportId: "sp3", skill: "Phát bóng", score: 7.0, teacherId: "t2", comment: "Bóng phát còn chạm lưới nhiều lần.", status: "completed", gradedAt: "2026-11-05" },
    { id: "ss4", studentId: "s3", sportId: "sp4", skill: "Chạy 100m", score: 9.0, teacherId: "t2", comment: "Tốt! Xuất phát chưa nhanh, luyện phản ứng còi.", status: "pending", gradedAt: "" },
    { id: "ss5", studentId: "s4", sportId: "sp2", skill: "Rê bóng", score: 6.5, teacherId: "t1", comment: "Cần hạ thấp trọng tâm khi đổi tay.", status: "pending", gradedAt: "" }
  ],

  tournaments: [
    { id: "tn1", name: "Giải cầu lông khối 10", sportId: "sp1", class: "10A1", date: "2026-11-28", format: "Loại trực tiếp", status: "upcoming", standings: [], createdAt: "2026-11-10" },
    { id: "tn2", name: "Giải bóng rổ lớp 11A2", sportId: "sp2", class: "11A2", date: "2026-10-30", format: "Vòng tròn tính điểm", status: "finished",
      standings: [
        { rank: 1, team: "Đội A – Vũ Minh Đức", points: 9, diff: "+18" },
        { rank: 2, team: "Đội B – Trần Thị Bình", points: 6, diff: "+5" },
        { rank: 3, team: "Đội C – Ngô Khánh Nhi", points: 3, diff: "-8" }
      ], createdAt: "2026-10-12" }
  ],

  feedbacks: [
    { id: "fb1", name: "Nguyễn Gia Hưng", email: "hung@example.com", sportId: "sp2", message: "Mong trường bổ sung thêm giờ tập bóng rổ buổi chiều cho khối 10.", status: "new", createdAt: "2026-11-18" },
    { id: "fb2", name: "Ẩn danh", email: "", sportId: "sp4", message: "Đường chạy cần sơn lại vạch chia làn.", status: "resolved", createdAt: "2026-11-05" }
  ],

  videoTasks: [
    {
      id: "vt1",
      title: "Thực hành động tác đập cầu (Smash)",
      sportId: "sp1",
      moveId: "mv1",
      class: "Tất cả",
      teacherId: "t1",
      description: "Sau giờ học lý thuyết kỹ thuật đập cầu trên lớp, học sinh quay video 15–30 giây thực hiện tối thiểu 5 cú đập cầu đúng điểm chạm cao nhất và gập cổ tay dứt khoát.",
      dueDate: "2026-12-22",
      status: "open",
      createdAt: "2026-12-10"
    },
    {
      id: "vt2",
      title: "Thực hành ném rổ bật nhảy (Jump shot)",
      sportId: "sp2",
      moveId: "mv3",
      class: "Tất cả",
      teacherId: "t1",
      description: "Quay video góc ngang thực hiện 5 lượt ném rổ bật nhảy: khuỵu gối – bật thẳng – thả bóng ở điểm cao nhất bằng cổ tay.",
      dueDate: "2026-12-25",
      status: "open",
      createdAt: "2026-12-11"
    },
    {
      id: "vt3",
      title: "Thực hành chạy đà đập bóng chuyền (Spike)",
      sportId: "sp3",
      moveId: "mv5",
      class: "11A2",
      teacherId: "t2",
      description: "Quay clip thực hiện chuỗi chạy đà 3 bước – bật nhảy – vung tay đập bóng và tiếp đất giữ thăng bằng bằng hai chân.",
      dueDate: "2026-12-28",
      status: "open",
      createdAt: "2026-12-12"
    }
  ],

  videoSubmissions: [
    { id: "vs1", taskId: "vt1", studentId: "s1", videoUrl: "assets/videos/dap-cau.mp4", videoName: "an-dap-cau.mp4", note: "Em quay góc nghiêng 45 độ, thực hiện 5 lần đập cầu liên tiếp.", submittedAt: "2026-12-11", status: "graded", score: 9.2, comment: "Điểm chạm cầu cao, bật nhảy dứt khoát và gập cổ tay rất tốt!", teacherId: "t1", gradedAt: "2026-12-12" },
    { id: "vs2", taskId: "vt1", studentId: "s6", videoUrl: "assets/videos/dap-cau.mp4", videoName: "huy-dap-cau.mp4", note: "Em tập cùng bạn chuyền cầu bổng.", submittedAt: "2026-12-11", status: "graded", score: 9.5, comment: "Kỹ thuật chuẩn mực, lực đập mạnh và tiếp đất giữ thăng bằng xuất sắc!", teacherId: "t1", gradedAt: "2026-12-12" },
    { id: "vs3", taskId: "vt1", studentId: "s7", videoUrl: "assets/videos/dap-cau.mp4", videoName: "lan-dap-cau.mp4", note: "Em quay tại sân cầu lông trường.", submittedAt: "2026-12-11", status: "graded", score: 8.9, comment: "Tư thế chuẩn bị đẹp, cần tăng thêm tốc độ vẩy cổ tay ở cuối động tác.", teacherId: "t1", gradedAt: "2026-12-12" },
    { id: "vs4", taskId: "vt1", studentId: "s4", videoUrl: "assets/videos/dap-cau.mp4", videoName: "dung-dap-cau.mp4", note: "Em thực hiện 5 cú đập cầu cuối sân.", submittedAt: "2026-12-11", status: "graded", score: 8.6, comment: "Tốt, nhịp di chuyển chân khá linh hoạt, chú ý đưa khuỷu tay cao hơn.", teacherId: "t1", gradedAt: "2026-12-12" },
    { id: "vs5", taskId: "vt1", studentId: "s8", videoUrl: "assets/videos/dap-cau.mp4", videoName: "manh-dap-cau.mp4", note: "Clip quay buổi chiều sau giờ học.", submittedAt: "2026-12-12", status: "graded", score: 8.4, comment: "Lực tay tốt nhưng góc đập còn hơi ngang, cần chạm cầu phía trước thân hơn.", teacherId: "t1", gradedAt: "2026-12-12" },
    { id: "vs6", taskId: "vt1", studentId: "s2", videoUrl: "assets/videos/dap-cau.mp4", videoName: "binh-dap-cau.mp4", note: "Em mới luyện thêm động tác bật nhảy.", submittedAt: "2026-12-12", status: "graded", score: 8.1, comment: "Có cố gắng, bước chân tiến bộ, cần giữ thân người ổn định khi tiếp đất.", teacherId: "t1", gradedAt: "2026-12-13" },
    { id: "vs7", taskId: "vt1", studentId: "s9", videoUrl: "assets/videos/dap-cau.mp4", videoName: "nhi-dap-cau.mp4", note: "Em nộp bài thực hành đập cầu tuần này.", submittedAt: "2026-12-12", status: "graded", score: 7.9, comment: "Động tác đúng thứ tự, cần luyện thêm sức bật để tăng điểm chạm cầu.", teacherId: "t1", gradedAt: "2026-12-13" },
    { id: "vs8", taskId: "vt1", studentId: "s10", videoUrl: "assets/videos/dap-cau.mp4", videoName: "phong-dap-cau.mp4", note: "Em quay đủ 5 lượt đập cầu.", submittedAt: "2026-12-12", status: "graded", score: 7.6, comment: "Cầm vợt đúng, chú ý mở vai rộng hơn trước khi vung vợt.", teacherId: "t1", gradedAt: "2026-12-13" },
    { id: "vs9", taskId: "vt1", studentId: "s3", videoUrl: "assets/videos/dap-cau.mp4", videoName: "cuong-dap-cau.mp4", note: "Em quay góc chính diện.", submittedAt: "2026-12-12", status: "graded", score: 7.3, comment: "Đạt yêu cầu cơ bản, lần sau nên quay góc nghiêng để dễ quan sát điểm chạm.", teacherId: "t1", gradedAt: "2026-12-13" },
    { id: "vs10", taskId: "vt1", studentId: "s11", videoUrl: "assets/videos/dap-cau.mp4", videoName: "quyen-dap-cau.mp4", note: "Em tập đập cầu tại sân khu phố.", submittedAt: "2026-12-13", status: "graded", score: 7.0, comment: "Cần chú ý thả lỏng cổ tay trước khi chạm cầu để cú đập có lực hơn.", teacherId: "t1", gradedAt: "2026-12-13" },
    { id: "vs11", taskId: "vt1", studentId: "s12", videoUrl: "assets/videos/dap-cau.mp4", videoName: "son-dap-cau.mp4", note: "Em nộp bài đập cầu.", submittedAt: "2026-12-13", status: "graded", score: 6.5, comment: "Điểm chạm cầu còn hơi thấp, em ôn lại video mẫu và luyện thêm bước lùi nhé.", teacherId: "t1", gradedAt: "2026-12-13" },
    { id: "vs12", taskId: "vt2", studentId: "s4", videoUrl: "assets/videos/nem-ro.mp4", videoName: "dung-nem-ro.mp4", note: "Em quay 5 lượt ném rổ từ vạch ném phạt.", submittedAt: "2026-12-13", status: "pending", score: null, comment: "", teacherId: "", gradedAt: "" },
    { id: "vs13", taskId: "vt3", studentId: "s2", videoUrl: "assets/videos/dap-bong-chuyen.mp4", videoName: "binh-dap-bong.mp4", note: "Em thực hiện chạy đà 3 bước và đập bóng.", submittedAt: "2026-12-14", status: "pending", score: null, comment: "", teacherId: "", gradedAt: "" }
  ],

  notifications: [
    { id: "n1", icon: "🏆", title: "Giải cầu lông khối 10 sắp diễn ra", body: "Giải diễn ra ngày 28/11 tại nhà thi đấu trường. Đăng ký thi đấu trước 25/11.", sportId: "sp1", targetClass: "Khối 10", authorId: "t1", authorName: "Nguyễn Thị Hồng", date: "2026-11-20" },
    { id: "n2", icon: "🎬", title: "Nhiệm vụ quay video động tác mới", body: "Sau tiết lý thuyết tuần này, các em nhớ quay video thực hành và nộp trong mục Nhiệm vụ & BXH để tranh Top 10 cộng điểm thi!", sportId: "", targetClass: "", authorId: "t1", authorName: "Nguyễn Thị Hồng", date: "2026-12-11" },
    { id: "n3", icon: "🧮", title: "Điểm kỹ thuật mới đã được chấm", body: "Cô Nguyễn Thị Hồng vừa cập nhật điểm kỹ thuật môn Cầu lông. Các em kiểm tra bảng điểm trên Tổng quan.", sportId: "sp1", targetClass: "10A1", authorId: "t1", authorName: "Nguyễn Thị Hồng", date: "2026-11-18" },
    { id: "n4", icon: "📚", title: "Giáo án mới cho tuần 5 – Điền kinh", body: "Giáo án 'Điền kinh: chạy cự ly ngắn 100m' đã được xuất bản cho khối 12.", sportId: "sp4", targetClass: "Khối 12", authorId: "t2", authorName: "Trần Văn Bảo", date: "2026-11-15" },
    { id: "n5", icon: "📝", title: "Nhà trường đã chốt danh sách đăng ký theo khối", body: "Mỗi môn chỉ học 1 lần và xếp lớp tách riêng từng khối. Kiểm tra lại tại trang Đăng ký môn.", sportId: "", targetClass: "", authorId: "t1", authorName: "Nguyễn Thị Hồng", date: "2026-11-10" },
    { id: "n6", icon: "🌧️", title: "Buổi tập bóng chuyền thứ 5 dời lịch do mưa", body: "Tiết GDTT môn Bóng chuyền lớp 11A2 thứ 5 được dời sang thứ 6 cùng tuần.", sportId: "sp3", targetClass: "11A2", authorId: "t2", authorName: "Trần Văn Bảo", date: "2026-11-08" }
  ]
};

if (typeof module !== "undefined") module.exports = SC_SEED;
