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
      videoSrc: "assets/videos/dap-cau.mp4",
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
      videoSrc: "assets/videos/phat-cau-cao-sau.mp4",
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
      videoSrc: "assets/videos/nem-ro.mp4",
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
      videoSrc: "assets/videos/re-bong.mp4",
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
      videoSrc: "assets/videos/dap-bong-chuyen.mp4",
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
      videoSrc: "assets/videos/chuyen-bong-nhi.mp4",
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
      videoSrc: "assets/videos/chay-100m.mp4",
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
      videoSrc: "assets/videos/nhay-xa.mp4",
      desc: "Chạy đà, bật nhảy mạnh tại ván giậm nhảy, giữ tư thế bước bộ – ngồi trên không và rơi an toàn vào hố cát.",
      views: 103,
      steps: [
        { label: "Chạy đà cuối – bước căng, tốc độ tối đa" },
        { label: "Bật nhảy – chân đạp ván duỗi thẳng" },
        { label: "Giai đoạn bay – tư thế bước trong không khí" },
        { label: "Rơi – đưa 2 chân ra trước, khuỵu gối" }
      ]
    },
    {
      id: "mv9", sportId: "sp1", name: "Cầm vợt & di chuyển cơ bản (Grip & Footwork)", level: "Cơ bản", status: "active",
      videoSrc: "assets/videos/cam-vot-di-chuyen.mp4",
      desc: "Kỹ thuật cầm vợt thuận tay chữ V (Forehand), tư thế sẵn sàng kiễng gót hạ trọng tâm, bước đệm – chùng gối đón cầu và thu hồi về tâm sân.",
      views: 112,
      steps: [
        { label: "Cầm vợt Forehand chữ V – thả lỏng cổ tay" },
        { label: "Tư thế sẵn sàng – kiễng gót, khuỵu gối ~135°" },
        { label: "Bước đệm & chân phải chùng gối ~90° đón cầu" },
        { label: "Đạp bật chân trước thu hồi nhanh về tâm sân" }
      ]
    },
    {
      id: "mv10", sportId: "sp1", name: "Bỏ nhỏ sát lưới thuận tay (Net Drop)", level: "Trung bình", status: "active",
      videoSrc: "assets/videos/bo-nho-sat-luoi.mp4",
      desc: "Bước đệm sớm áp sát lưới, chân phải tiếp gót chùng gối ~90°, mở mặt vợt ngang mép lưới 1.55m và dùng cổ tay đẩy/cắt êm cho cầu lật sát mép lưới.",
      views: 94,
      steps: [
        { label: "Bước đệm sớm lên lưới, nâng vợt sẵn trước mặt" },
        { label: "Chân phải tiếp gót chùng gối ~90°, mở mặt vợt ngang lưới" },
        { label: "Đẩy/cắt êm bằng cổ tay & ngón tay lật cầu sát mép lưới" },
        { label: "Thu vợt gọn không chạm lưới, đạp lùi về tâm sân" }
      ]
    },
    {
      id: "mv11", sportId: "sp2", name: "Chuyền bóng hai tay trước ngực (Chest Pass)", level: "Cơ bản", status: "active",
      videoSrc: "assets/videos/chuyen-bong-nguc.mp4",
      desc: "Cầm bóng hai tay hình chữ W cách ngực 15–20cm (hở lòng bàn tay), bước chân tạo đà, đẩy thẳng tay và xoay úp cổ tay tạo xoáy ngược tới ngực đồng đội.",
      views: 136,
      steps: [
        { label: "Chân trước chân sau, ôm bóng chữ W cách ngực 15–20cm" },
        { label: "Bước chân lên hướng chuyền, đạp chân sau truyền lực" },
        { label: "Duỗi thẳng hai tay, xoay cổ tay úp ra ngoài (Backspin)" },
        { label: "Theo đà ngón cái chỉ xuống đất, thu thế di chuyển" }
      ]
    },
    {
      id: "mv12", sportId: "sp2", name: "Lên rổ hai bước (Lay-up)", level: "Trung bình", status: "active",
      videoSrc: "assets/videos/len-ro-hai-buoc.mp4",
      desc: "Quy tắc hai bước Dài (chân phải) – Ngắn (chân trái giậm nhảy), nâng cao gối phải tạo đà thẳng đứng và miết mềm bóng vào góc ô vuông bảng rổ 3.05m.",
      views: 148,
      steps: [
        { label: "Bắt bóng gọn hai tay, bước 1 dài bằng chân phải" },
        { label: "Bước 2 ngắn chân trái giậm bật thẳng lên cao, nâng gối phải" },
        { label: "Vươn cao hết tầm thả bóng mềm vào góc ô vuông bảng rổ" },
        { label: "Tiếp đất đồng thời hai mũi chân, khuỵu gối giảm chấn" }
      ]
    },
    {
      id: "mv13", sportId: "sp3", name: "Đệm bóng thấp tay (Forearm Pass)", level: "Cơ bản", status: "active",
      videoSrc: "assets/videos/dem-bong-thap-tay.mp4",
      desc: "Tư thế trung bình thấp, ghép hai bàn tay ngón cái song song, khóa thẳng khuỷu 180° (góc cẳng tay ~30°), đạp duỗi gối tiếp xúc 1/3 cẳng tay gần cổ tay.",
      views: 131,
      steps: [
        { label: "Di chuyển đón điểm rơi, hạ trọng tâm gối chùng sâu" },
        { label: "Ghép hai bàn tay ngón cái song song, khóa thẳng khuỷu 180°" },
        { label: "Đạp chân duỗi gối tiếp xúc chuẩn 1/3 cẳng tay (góc ~30°)" },
        { label: "Vươn tay theo bóng dừng ngang vai, tách tay thủ thế" }
      ]
    },
    {
      id: "mv14", sportId: "sp3", name: "Phát bóng thấp tay chính diện (Underhand Serve)", level: "Cơ bản", status: "active",
      videoSrc: "assets/videos/phat-bong-thap-tay.mp4",
      desc: "Đứng sau vạch cuối sân không dẫm vạch, chân trái trước, tay trái tung nhẹ bóng cao 20–30cm, tay phải vung con lắc đánh phần dưới phía sau bóng qua lưới.",
      views: 105,
      steps: [
        { label: "Chân trái đặt sau vạch cuối sân, trọng tâm dồn chân sau" },
        { label: "Tay trái tung nhẹ bóng 20–30cm, tay phải vung thẳng ra sau" },
        { label: "Chuyển trọng tâm lên chân trái, đánh phần dưới – sau bóng" },
        { label: "Vung tay theo hướng bóng, bước chân sau vào sân phòng thủ" }
      ]
    },
    {
      id: "mv15", sportId: "sp4", name: "Trao nhận tín gậy tiếp sức (Relay Exchange)", level: "Trung bình", status: "active",
      videoSrc: "assets/videos/chay-tiep-suc.mp4",
      desc: "Phối hợp chạy tiếp sức 4×100m theo vạch mốc tín hiệu, bứt tốc không quay đầu và trao gậy từ trên xuống (Downsweep) trong vùng quy định 20m.",
      views: 119,
      steps: [
        { label: "Xuất phát cao ở vùng chờ, quan sát vạch mốc tín hiệu" },
        { label: "Chạm mốc lập tức tăng tốc đồng tốc – tuyệt đối không quay đầu" },
        { label: "Hô 'Hợp!' – đưa tay ngửa chữ V, trao gậy từ trên xuống trong 20m" },
        { label: "Người nhận nắm chắc gậy bứt tốc, người trao giữ làn giảm tốc" }
      ]
    },
    {
      id: "mv16", sportId: "sp4", name: "Nhảy cao kiểu bước qua (Scissors High Jump)", level: "Trung bình", status: "active",
      videoSrc: "assets/videos/nhay-cao-buoc-qua.mp4",
      desc: "Chạy đà chếch 30°–40° so với xà, đặt gót bật thẳng đứng kết hợp đá thẳng chân lăng cao qua xà, gập nhẹ thân kéo chân giậm bước qua và tiếp đệm êm.",
      views: 98,
      steps: [
        { label: "Chạy đà chếch 30°–40° so với xà, tăng nhịp 3 bước đà cuối" },
        { label: "Đặt gót bật thẳng đứng, đá cao chân lăng & đánh tay ngang vai" },
        { label: "Chân lăng qua xà hạ trước, gập thân nhẹ kéo chân giậm bước qua" },
        { label: "Tiếp đệm bằng chân lăng trước, khuỵu gối giảm chấn an toàn" }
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
    /* ==================== CẦU LÔNG (sp1) – 4 TUẦN ==================== */
    {
      id: "lp1",
      title: "Tuần 1 – Nhập môn cầu lông: cầm vợt & di chuyển cơ bản",
      sportId: "sp1",
      class: "10A1",
      week: 1,
      teacherId: "t1",
      videoId: "mv9",
      objectives: "Học sinh nắm chuẩn cách cầm vợt Forehand chữ V, tư thế sẵn sàng tách chân và chuỗi bộ pháp bước đệm – chùng gối – thu hồi tâm sân.",
      content: "Khởi động 10' – Học kỹ thuật cầm vợt 15' – Di chuyển bước chân 15' – Thả lỏng 10'",
      courtNote: "Nửa sân bên trái, chia 4 nhóm xếp hàng dọc, đặt mốc X tại tâm sân",
      document: "## Mục tiêu bài học\n- Nhận biết cấu tạo vợt và cách cầm vợt Forehand chữ V / Backhand đúng kỹ thuật, thả lỏng cổ tay.\n- Thực hiện tư thế sẵn sàng (kiễng nhẹ gót, khuỵu gối ~135°, đầu vợt ngang ngực) và bước tách chân (Split-step).\n- Thực hiện chuỗi bộ pháp di chuyển bước đệm – bước dài chân phải tiếp gót chùng gối ~90° đón cầu và đạp bật thu hồi về tâm sân.\n\n## Dụng cụ & sân bãi\n- Vợt cầu lông, quả cầu, lưới chuẩn cao 1,55m, mốc đánh dấu tâm sân.\n- Chia 4 nhóm xếp hàng dọc, mỗi nhóm dùng nửa sân bên trái.\n\n## Tiến trình giảng dạy\n- Khởi động chung 10 phút: xoay khớp cổ tay, vai, hông, gối, cổ chân; chạy bước nhỏ, ép dẻo.\n- Học cầm vợt 15 phút: dựng mặt vợt vuông góc sân, nắm kiểu bắt tay sao cho ngón cái và ngón trỏ tạo chữ V.\n- Tập tư thế sẵn sàng & tách chân 5 phút: chân rộng hơn vai, kiễng nhẹ gót, gối khuỵu ~135°.\n- Di chuyển bước chân 15 phút: bước đệm tiến lên góc lưới, bước cuối chân phải tiếp gót chùng gối ~90°, sau đó đạp ngược thu hồi về dấu X.\n- Thả lỏng 10 phút: vươn thở, rũ tay chân.\n\n## Đánh giá\n- Quan sát khe chữ V cầm vợt, độ thấp trọng tâm và phản xạ thu hồi về tâm sân từng học sinh.",
      status: "published",
      createdAt: "2026-09-06"
    },
    {
      id: "lp-badminton-week-2",
      title: "Tuần 2 – Cầu lông: phát cầu cao sâu",
      sportId: "sp1",
      class: "10A1",
      week: 2,
      teacherId: "t1",
      videoId: "mv2",
      objectives: "Phát cầu chéo sân vào vùng cuối ô giao cầu đối diện và trở về tư thế sẵn sàng.",
      content: "Khởi động 8 phút · Quan sát kỹ thuật 7 phút · Luyện phát cầu theo cặp 20 phút · Đếm số lần cầu vào ô đích 7 phút · Thả lỏng 3 phút.",
      courtNote: "Chia cặp đứng trong hai ô giao cầu chéo nhau. Đặt mốc đích gần cuối ô nhận cầu.",
      document: "## Mục tiêu bài học\n- Phát cầu cao sâu chéo sân vào đúng vùng cuối ô giao cầu đối diện.\n- Trở về tư thế sẵn sàng ngay sau khi phát cầu.\n\n## Dụng cụ & sân bãi\n- Vợt, quả cầu, mốc đích đặt gần cuối ô nhận cầu.\n- Chia cặp đứng trong hai ô giao cầu chéo nhau.\n\n## Tiến trình giảng dạy\n- Khởi động 8 phút: xoay cổ tay, cổ chân, chạy tại chỗ.\n- Quan sát kỹ thuật 7 phút: giáo viên làm mẫu phát cầu cao sâu.\n- Luyện phát cầu theo cặp 20 phút: mỗi học sinh phát 10 quả, bạn còn lại quan sát.\n- Đếm số lần cầu vào ô đích 7 phút: ghi lại kết quả từng lượt.\n- Thả lỏng 3 phút.\n\n## Lưu ý kỹ thuật\n- Thả cầu ngang tầm ngực, vung tay vẩy cổ tay mạnh về phía trước.\n- Điểm chạm cầu ở phía trước thân, không để cầu rơi quá thấp.",
      status: "published",
      createdAt: "2026-09-13"
    },
    {
      id: "lp2",
      title: "Tuần 3 – Cầu lông: đập cầu cao trào",
      sportId: "sp1",
      class: "10A1",
      week: 3,
      teacherId: "t1",
      videoId: "mv1",
      objectives: "Thực hiện đúng động tác đập cầu ở điểm cao nhất.",
      content: "Khởi động 10' – Xem video kỹ thuật 10' – Luyện đập cầu 20' – Trận nhỏ 10'",
      courtNote: "Cả sân, chia nhóm đôi mỗi sân nhỏ",
      document: "## Mục tiêu bài học\n- Thực hiện đúng động tác đập cầu ở điểm chạm cầu cao nhất.\n- Phối hợp nhịp nhàng bước chân và vung vợt.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: xoay khớp vai, cổ tay, chạy bước nhỏ.\n- Xem video kỹ thuật 10 phút: phân tích điểm chạm và gập cổ tay.\n- Luyện đập cầu 20 phút: theo cặp, một người treo cầu cao.\n- Trận nhỏ 10 phút: áp dụng đập cầu trong tình huống thực tế.\n\n## Lưu ý an toàn\n- Giữ khoảng cách giữa các cặp, không vung vợt khi có người phía sau.",
      status: "published",
      createdAt: "2026-09-20"
    },
    {
      id: "lp-badminton-week-4",
      title: "Tuần 4 – Cầu lông: bỏ nhỏ sát lưới thuận tay",
      sportId: "sp1",
      class: "10A1",
      week: 4,
      teacherId: "t1",
      videoId: "mv10",
      objectives: "Di chuyển bước đệm sớm lên lưới, chùng gối phải tiếp gót và dùng lực cổ tay – ngón tay đẩy cầu lật sát mép lưới rơi vào vùng trước sân đối phương.",
      content: "Khởi động 10' – Xem video & mô phỏng không cầu 10' – Luyện bỏ nhỏ theo cặp 20' – Thi đua bỏ nhỏ trúng đích 7' – Thả lỏng 3'",
      courtNote: "Đặt vòng tròn mục tiêu cách lưới 0,8–1,2m bên sân đối phương, chia cặp đứng đối diện hai bên lưới.",
      document: "## Mục tiêu bài học\n- Thực hiện đúng bộ pháp bước đệm lên lưới sớm và bước cuối chân phải tiếp gót chùng gối ~90°.\n- Mở nghiêng mặt vợt ~30° ở độ cao ngang mép lưới 1,55m, thả lỏng cổ tay và ngón tay đẩy/cắt êm giúp cầu lật sát mép lưới.\n- Thu vợt gọn không chạm lưới và đạp ngược chân phải lùi nhanh về tâm sân.\n\n## Dụng cụ & sân bãi\n- Vợt, quả cầu, lưới chuẩn cao 1,55m, 4 vòng đích đặt sát mép lưới vùng trước sân.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: xoay cổ tay, ép dọc ép ngang, bước đệm lên lưới không cầu.\n- Hình thành kỹ thuật 10 phút: xem video mẫu, phân tích cách hãm lực cánh tay chỉ dùng cổ tay – ngón tay.\n- Luyện tập theo cặp 20 phút: bạn tập tung cầu ngắn sát lưới, học sinh bước lên bỏ nhỏ thuận tay rồi lùi về tâm sân (15 lượt/người).\n- Trò chơi vận dụng 7 phút: thi đua giữa các nhóm bỏ nhỏ cầu rơi trúng vòng tròn mục tiêu.\n- Thả lỏng 3 phút và sửa lỗi thường gặp (vung cả cánh tay quá mạnh, đợi cầu rơi quá thấp).\n\n## Lưu ý an toàn\n- Chân phải luôn tiếp đất bằng gót trước để phanh lực êm, giữ khoảng cách an toàn tránh chạm lưới.",
      status: "published",
      createdAt: "2026-09-27"
    },

    /* ==================== BÓNG RỔ (sp2) – 4 TUẦN ==================== */
    {
      id: "lp-basketball-week-1",
      title: "Tuần 1 – Bóng rổ: tư thế cơ bản & rê bóng đổi tay",
      sportId: "sp2",
      class: "11A2",
      week: 1,
      teacherId: "t1",
      videoId: "mv4",
      objectives: "Thực hiện tư thế cơ bản trọng tâm thấp, dẫn bóng không nhìn bóng và đổi tay (Crossover) chữ V sắc nét qua trước thân.",
      content: "Khởi động 10' – Làm quen cảm giác bóng 8' – Học rê bóng đổi tay 17' – Dẫn bóng luồn cọc 10' – Thả lỏng 5'",
      courtNote: "Sân bóng rổ, xếp 4 hàng cọc mốc cách nhau 2m dọc chiều dài nửa sân.",
      document: "## Mục tiêu bài học\n- Nắm vững tư thế cơ bản: hai chân rộng hơn vai, gối khuỵu, trọng tâm thấp, mắt quan sát toàn sân.\n- Dùng đầu ngón tay và cổ tay ấn bóng nảy thấp dưới tầm đầu gối, thực hiện đổi tay chéo hình chữ V qua trước thân (Crossover) nhanh gọn.\n\n## Dụng cụ & sân bãi\n- Bóng rổ chuẩn size 6/7 (1 quả/2 học sinh), 16 cọc nấm chia 4 làn tập.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ 2 vòng sân, xoay cổ tay – khớp vai – gối, bật nhảy tại chỗ.\n- Làm quen bóng 8 phút: vỗ bóng đầu ngón tay, xoay bóng quanh eo và số 8 quanh hai chân.\n- Học rê bóng đổi tay 17 phút: dẫn bóng tại chỗ tay phải/trái, tập đẩy bóng thấp hình chữ V qua trước thân, hạ vai tăng tốc.\n- Dẫn bóng luồn cọc 10 phút: chia 4 đội tiếp sức dẫn bóng đổi tay vượt chướng ngại vật.\n- Thả lỏng 5 phút: hít thở, căng cơ đùi và bắp chân.\n\n## Lưu ý kỹ thuật\n- Không dùng lòng bàn tay đập bóng; giữ mắt nhìn thẳng thay vì cúi nhìn xuống bóng.",
      status: "published",
      createdAt: "2026-09-07"
    },
    {
      id: "lp3",
      title: "Tuần 2 – Bóng rổ: ném rổ bật nhảy",
      sportId: "sp2",
      class: "11A2",
      week: 2,
      teacherId: "t1",
      videoId: "mv3",
      objectives: "Bật nhảy thẳng lên, giữ khuỷu tay 90° theo công thức B.E.E.F và thả bóng ở điểm cao nhất.",
      content: "Khởi động 10' – Xem video 10' – Luyện ném rổ từng bước 20' – Đua ném rổ 10'",
      courtNote: "Sân bóng rổ trong nhà, 4 cột rổ",
      document: "## Mục tiêu bài học\n- Bật nhảy thẳng lên và thả bóng ở điểm cao nhất của cú nhảy theo nguyên tắc B.E.E.F.\n- Dùng cử động gập cổ tay (tay ngỗng) tạo xoáy ngược đưa bóng vào rổ.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ, xoay khớp cổ tay, vai.\n- Xem video 10 phút: phân tích chuỗi khuỵu gối – bật – thả bóng.\n- Luyện ném rổ từng bước 20 phút: không bóng rồi có bóng từ cự ly gần tới vạch ném phạt.\n- Đua ném rổ 10 phút: chia đội, đếm số lần vào rổ.\n\n## Lưu ý\n- Tiếp đất bằng cả hai chân, khuỵu gối để giảm chấn thương.",
      status: "published",
      createdAt: "2026-09-14"
    },
    {
      id: "lp-basketball-week-3",
      title: "Tuần 3 – Bóng rổ: chuyền bóng hai tay trước ngực",
      sportId: "sp2",
      class: "11A2",
      week: 3,
      teacherId: "t1",
      videoId: "mv11",
      objectives: "Cầm bóng hình chữ W cách ngực 15–20cm (hở lòng bàn tay), bước chân tạo đà, duỗi thẳng tay và xoay úp cổ tay chuyền bóng chính xác tới ngực đồng đội.",
      content: "Khởi động 10' – Xem video & mô phỏng 8' – Chuyền bắt theo cặp tại chỗ 15' – Chuyền di chuyển ngang 12' – Thả lỏng 5'",
      courtNote: "Chia 2 hàng ngang đứng đối diện nhau cách 3–4m dọc hai bên sân bóng rổ.",
      document: "## Mục tiêu bài học\n- Nắm chuẩn tư thế chân trước chân sau, hai tay ôm nửa sau bóng tạo hình chữ W cách ngực 15–20cm, lòng bàn tay không chạm bóng, khuỷu tay khép gọn bên thân.\n- Phối hợp bước chân lên hướng chuyền, đạp chân sau truyền lực, duỗi thẳng hai tay và xoay úp cổ tay ra ngoài (ngón cái chỉ xuống đất) tạo xoáy ngược Backspin.\n- Thực hành đón bóng chủ động bằng đầu ngón tay và thu êm bóng về ngực.\n\n## Dụng cụ & sân bãi\n- Bóng rổ (1 quả/cặp), cọc mốc giới hạn cự ly 3m và 4,5m.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ quanh sân, xoay kỹ cổ tay và các ngón tay, tâng bóng qua lại.\n- Hình thành kỹ thuật 8 phút: xem video mẫu, phân tích pha kết thúc hai lòng bàn tay hướng ra ngoài.\n- Luyện tập tại chỗ 15 phút: từng cặp đứng cách 3–4m chuyền – bắt liên tục 20 lượt, kiểm soát bóng đi thẳng ngang ngực.\n- Luyện tập di chuyển 12 phút: 2 học sinh trượt ngang song song dọc sân kết hợp chuyền bóng hai tay trước ngực.\n- Thả lỏng 5 phút và sửa lỗi thường gặp (dang khuỷu tay kiểu cánh gà, đứng yên không bước chân).\n\n## Đánh giá\n- Chấm theo tiêu chí: đúng chữ W, bước chân truyền lực, bóng đi thẳng ngang tầm ngực đồng đội.",
      status: "published",
      createdAt: "2026-09-21"
    },
    {
      id: "lp-basketball-week-4",
      title: "Tuần 4 – Bóng rổ: kỹ thuật lên rổ hai bước (Lay-up)",
      sportId: "sp2",
      class: "11A2",
      week: 4,
      teacherId: "t1",
      videoId: "mv12",
      objectives: "Thực hiện chuẩn quy tắc bước Dài (chân phải) – Ngắn (chân trái giậm nhảy), nâng cao gối phải tạo đà thẳng đứng và thả bóng mềm vào góc ô vuông bảng rổ.",
      content: "Khởi động 10' – Tập nhịp chân không bóng 10' – Lên rổ góc 45° có bóng 18' – Phối hợp chuyền & lên rổ 7' – Thả lỏng 5'",
      courtNote: "Xếp hàng chéo góc 45° bên phải rổ, đặt 2 mốc đánh dấu vị trí Bước 1 (Phải – Dài) và Bước 2 (Trái – Ngắn) trong khu vực hình thang.",
      document: "## Mục tiêu bài học\n- Hiểu và thực hiện đúng luật hai bước không phạm lỗi chạy bước theo quy tắc Dài – Ngắn: Bước 1 dài bằng chân phải tận dụng đà lao; Bước 2 ngắn bằng chân trái hãm đà ngang chuyển thành lực bật thẳng đứng.\n- Phối hợp giậm nhảy chân trái (ngược tay ném) kết hợp nâng cao gối phải tạo đà trên không, duỗi hết tay phải thả/miết mềm bóng vào góc trên ô vuông bảng rổ 3,05m.\n- Tiếp đất an toàn đồng thời bằng cả hai mũi chân, khuỵu gối hấp thụ chấn động.\n\n## Dụng cụ & sân bãi\n- Bóng rổ, 2 cột rổ chuẩn 3,05m, mốc đặt vị trí giậm bước tại góc 45°.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ, bật nhảy một chân nâng cao gối, xoay khớp cổ chân và gối.\n- Tập nhịp chân không bóng 10 phút: hô to nhịp 'Phải dài – Trái ngắn – Bật cao!' qua các mốc đặt sẵn.\n- Luyện lên rổ có bóng 18 phút: cầm bóng chạy 2 bước lên rổ (giai đoạn 1), sau đó kết hợp 1 nhịp nhồi bóng – ôm bóng – 2 bước lên rổ (giai đoạn 2).\n- Phối hợp nhóm 7 phút: HS A chuyền bóng trước ngực cho HS B băng vào thực hiện Lay-up ghi điểm.\n- Thả lỏng 5 phút, nhắc sửa lỗi giậm sai chân cùng bên tay ném hoặc bước 2 quá dài.\n\n## Lưu ý an toàn\n- Đợi bạn phía trước tiếp đất và di chuyển ra khỏi khu vực dưới bảng rổ mới thực hiện lượt tiếp theo.",
      status: "published",
      createdAt: "2026-09-28"
    },

    /* ==================== BÓNG CHUYỀN (sp3) – 4 TUẦN ==================== */
    {
      id: "lp-volleyball-week-1",
      title: "Tuần 1 – Bóng chuyền: tư thế chuẩn bị & đệm bóng thấp tay",
      sportId: "sp3",
      class: "11A2",
      week: 1,
      teacherId: "t2",
      videoId: "mv13",
      objectives: "Nắm chuẩn tư thế trung bình thấp, ghép hai bàn tay ngón cái song song, khóa thẳng khuỷu 180° (góc cẳng tay ~30°) và đạp duỗi gối đệm bóng bằng 1/3 cẳng tay.",
      content: "Khởi động 10' – Xem video & tập ghép tay 10' – Đệm bóng tự tâng & theo cặp 20' – Thi đua giữ bóng 5' – Thả lỏng 5'",
      courtNote: "Sân bóng chuyền ngoài trời, chia từng cặp đứng cách nhau 3–4m dọc hai bên vạch 3m.",
      document: "## Mục tiêu bài học\n- Thực hiện đúng tư thế trung bình thấp: hai chân rộng hơn vai, gối chùng sâu (~90°–115°), lưng đổ nhẹ về trước đón đúng điểm rơi.\n- Ghép hai bàn tay bọc nhau, hai ngón cái song song, gập cổ tay xuống và khóa thẳng tuyệt đối khớp khuỷu (180°) tạo mặt phẳng cẳng tay hợp với mặt sân góc ~30°.\n- Dùng lực đạp chân – duỗi gối nâng toàn thân tiếp xúc bóng tại 1/3 cẳng tay gần cổ tay, vươn tay theo bóng và dừng gọn ngang vai.\n\n## Dụng cụ & sân bãi\n- Bóng chuyền chuẩn (1 quả/2 học sinh), sân bóng chuyền phẳng.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ, xoay khớp vai – cổ tay – gối, di chuyển bước đệm ngang.\n- Hình thành kỹ thuật 10 phút: xem video mẫu, tập tư thế ghép tay và khóa khuỷu thẳng 180°.\n- Luyện tập 20 phút: tự tung bóng nảy 1 nhịp rồi đệm lên cao (5 phút); sau đó theo cặp một bạn tung bóng thấp nhẹ, bạn kia đệm trả chuẩn về vị trí chuyền hai (15 phút).\n- Trò chơi củng cố 5 phút: nhóm 4 người đứng vòng tròn thi đua đệm bóng liên tục không rơi đất.\n- Thả lỏng 5 phút và sửa lỗi (co gập khuỷu tay, chạm nắm đấm/cổ tay, vung tay quá vai).\n\n## Đánh giá\n- Học sinh thực hiện được tối thiểu 5 lượt đệm bóng liên tiếp đúng vị trí 1/3 cẳng tay.",
      status: "published",
      createdAt: "2026-09-07"
    },
    {
      id: "lp-volleyball-week-2",
      title: "Tuần 2 – Bóng chuyền: phát bóng thấp tay chính diện",
      sportId: "sp3",
      class: "11A2",
      week: 2,
      teacherId: "t2",
      videoId: "mv14",
      objectives: "Đứng đúng luật sau vạch cuối sân (chân trái trước), tung bóng nhẹ 20–30cm và vung tay phải con lắc đánh phần dưới phía sau bóng bay vòng cung vượt lưới.",
      content: "Khởi động 10' – Xem video & tập tung bóng 8' – Phát bóng từ vạch 3m 12' – Phát bóng sau vạch cuối sân 15' – Thả lỏng 5'",
      courtNote: "Xếp 2 hàng ngang hai bên sân đối diện lưới; giai đoạn 1 phát tại vạch 3m, giai đoạn 2 lùi hoàn toàn sau vạch cuối sân 9m.",
      document: "## Mục tiêu bài học\n- Thực hiện đúng tư thế sau vạch cuối sân (không dẫm vạch): chân trái đặt trước mũi chân hướng lưới, chân phải đặt sau, gối hơi khuỵu, trọng tâm dồn chân sau, tay trái đỡ bóng ngang thắt lưng.\n- Tung nhẹ bóng rời tay thẳng đứng cao 20–30cm ngay trước trục vung tay phải, kết hợp đạp chân sau chuyển trọng tâm lên chân trước đánh vào phần dưới phía sau quả bóng.\n- Đưa bóng bay vòng cung vượt lưới (2,24m nữ / 2,43m nam) vào sân đối phương; chỉ bước chân sau qua vạch vào sân sau khi bóng đã rời tay.\n\n## Dụng cụ & sân bãi\n- Bóng chuyền, lưới chuẩn 2,24–2,43m, còi, vạch giới hạn cuối sân rõ nét.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: xoay khớp vai, đánh tay vòng cung con lắc, ép dẻo vai và lưng.\n- Hình thành kỹ thuật 8 phút: xem video mẫu, tập tung bóng thẳng đứng đúng tầm 20–30cm.\n- Luyện tập cự ly gần 12 phút: đứng tại vạch 3m phát bóng qua lưới cho bạn đối diện bắt và phát lại.\n- Luyện tập cự ly chuẩn 15 phút: lùi về sau vạch cuối sân, thực hiện 10 quả phát bóng tính tỷ lệ qua lưới không dẫm vạch.\n- Thả lỏng 5 phút và sửa lỗi thường gặp (dẫm vạch cuối sân, đánh bóng dính trên tay chưa tung, vung tay lệch ngang).\n\n## Lưu ý an toàn\n- Chỉ phát bóng khi có hiệu lệnh còi của giáo viên và hai bên sân đã sẵn sàng quan sát.",
      status: "published",
      createdAt: "2026-09-14"
    },
    {
      id: "lp-volleyball-week-3",
      title: "Tuần 3 – Bóng chuyền: chuyền bóng cao tay (Chuyền nhị)",
      sportId: "sp3",
      class: "11A2",
      week: 3,
      teacherId: "t2",
      videoId: "mv6",
      objectives: "Tạo khung tay hình vòm trên trán và dùng 10 đầu ngón tay kết hợp duỗi toàn thân chuyền bóng cao tay chính xác cho đồng đội.",
      content: "Khởi động 10' – Xem video & tập khung tay 8' – Chuyền bóng tại chỗ theo cặp 17' – Phối hợp Bước 1 (Đệm) – Bước 2 (Chuyền nhị) 10' – Thả lỏng 5'",
      courtNote: "Chia nhóm 3 người theo tam giác tại khu vực sát vạch 3m và sát lưới.",
      document: "## Mục tiêu bài học\n- Nắm đúng tư thế hạ trọng tâm, mở 10 đầu ngón tay hình vòm (ngón cái và ngón trỏ tạo cửa sổ tam giác ngay trước trán, hở lòng bàn tay).\n- Phối hợp nhịp nhàng duỗi gối – duỗi hông – duỗi tay đẩy bóng bổng, êm và không phạm lỗi dính bóng.\n- Bước đầu phối hợp chuỗi Đệm bóng bước 1 → Chuyền nhị bước 2 ra biên.\n\n## Dụng cụ & sân bãi\n- Bóng chuyền, lưới, sân bóng chuyền chuẩn.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: khởi động kỹ các khớp ngón tay, cổ tay, chạy di chuyển bước chéo.\n- Hình thành kỹ thuật 8 phút: xem video mẫu, tập đón và giữ bóng trên trán bằng 10 đầu ngón tay.\n- Luyện tập theo cặp 17 phút: tự chuyền bóng lên cao tại chỗ, sau đó chuyền qua lại cự ly 3–4m.\n- Phối hợp nhóm 3 người 10 phút: Người 1 tung bóng → Người 2 đệm bước 1 → Người 3 đứng vị trí chuyền hai đẩy bóng cao ra biên.\n- Thả lỏng 5 phút, sửa lỗi chạm bằng lòng bàn tay hoặc đón bóng quá thấp ngang ngực.\n\n## Đánh giá\n- Quan sát quỹ đạo bóng bổng đều, đúng điểm rơi và tiếng chạm gọn không dính bóng.",
      status: "published",
      createdAt: "2026-09-21"
    },
    {
      id: "lp4",
      title: "Tuần 4 – Bóng chuyền: đập bóng theo đội hình",
      sportId: "sp3",
      class: "11A2",
      week: 4,
      teacherId: "t2",
      videoId: "mv5",
      objectives: "Phối hợp chuyền nhị – đập bóng trong đội hình 6 người.",
      content: "Khởi động 10' – Ôn chuyền nhị 15' – Đập bóng theo đội hình 15' – Thả lỏng 10'",
      courtNote: "Sân ngoài trời, 2 sân với lưới giữa",
      document: "## Mục tiêu bài học\n- Phối hợp chuyền nhị và đập bóng trong đội hình 6 người.\n- Đúng nhịp chạy đà 3 bước trước khi bật nhảy đập bóng.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ quanh sân, xoay khớp.\n- Ôn chuyền nhị 15 phút: theo cặp, dùng 10 đầu ngón tay đẩy bóng.\n- Đập bóng theo đội hình 15 phút: chia 2 sân, luân phiên đập.\n- Thả lỏng 10 phút.\n\n## Lưu ý an toàn\n- Không đứng dưới lưới khi bạn đang chạy đà, tránh va chạm.",
      status: "published",
      createdAt: "2026-09-28"
    },

    /* ==================== ĐIỀN KINH (sp4) – 4 TUẦN ==================== */
    {
      id: "lp5",
      title: "Tuần 1 – Điền kinh: chạy cự ly ngắn 100m",
      sportId: "sp4",
      class: "12A1",
      week: 1,
      teacherId: "t2",
      videoId: "mv7",
      objectives: "Chạy đúng kỹ thuật xuất phát thấp, đạp sau mạnh, vung tay 90° nhịp nhàng và tiếp đất nửa trước bàn chân.",
      content: "Khởi động 12' – Xem video & phân tích 8' – Chạy đoạn ngắn 20' – Thả lỏng 10'",
      courtNote: "Đường chạy 100m sân trường, chia 4 làn chạy song song",
      document: "## Mục tiêu bài học\n- Thực hiện đúng kỹ thuật xuất phát thấp (vào chỗ – sẵn sàng – chạy), đạp sau mạnh và giữ độ nghiêng chạy lao sau xuất phát.\n- Chạy giữa quãng đúng tư thế: nâng đùi cao, đánh tay góc 90° nhịp nhàng, tiếp đất bằng nửa trước bàn chân.\n\n## Tiến trình giảng dạy\n- Khởi động 12 phút: chạy nhẹ, ép dẻo, bổ trợ chạy bước nhỏ – nâng cao đùi – gót chạm mông.\n- Xem video & phân tích 8 phút: so sánh kỹ thuật đúng/sai.\n- Chạy đoạn ngắn 20 phút: 4–6 lần x 40–60m, nghỉ hồi phục giữa hiệp.\n- Thả lỏng 10 phút.\n\n## Lưu ý an toàn\n- Kiểm tra mặt đường trước khi chạy, không chạy ngược chiều và giảm tốc từ từ sau vạch đích.",
      status: "published",
      createdAt: "2026-09-08"
    },
    {
      id: "lp-athletics-week-2",
      title: "Tuần 2 – Điền kinh: chạy tiếp sức 4×100m & trao nhận tín gậy",
      sportId: "sp4",
      class: "12A1",
      week: 2,
      teacherId: "t2",
      videoId: "mv15",
      objectives: "Xuất phát theo vạch mốc tín hiệu, tăng tốc đồng tốc tuyệt đối không quay đầu và thực hiện trao – nhận tín gậy từ trên xuống (Downsweep) trong vùng quy định 20m.",
      content: "Khởi động 10' – Xem video & tập trao gậy tại chỗ 10' – Trao nhận tốc độ trung bình 15' – Tiếp sức vùng 20m 10' – Thả lỏng 5'",
      courtNote: "Đường chạy 4 làn, kẻ rõ vạch mốc tín hiệu (trước 5–7m), vùng phụ trội 10m và hai vạch giới hạn vùng trao nhận 20m.",
      document: "## Mục tiêu bài học\n- Nắm vững quy định vùng trao nhận tín gậy dài 20m (vùng phụ trội chạy đà 10m trước vạch đầu) và cách xác định vạch mốc tín hiệu (dấu nhìn).\n- Thực hiện chính xác kỹ thuật trao – nhận tín gậy từ trên xuống (Downsweep): nghe khẩu lệnh 'Hợp!', người nhận tuyệt đối không quay đầu, duỗi tay ra sau lòng bàn tay ngửa chữ V để người trao đánh gậy từ trên xuống gọn gàng.\n- Thực hiện đúng quy tắc an toàn: người trao giữ nguyên làn giảm tốc sau khi hoàn tất trao gậy.\n\n## Dụng cụ & sân bãi\n- Tín gậy tiếp sức (8–10 cây), còi, phấn/băng dính đánh dấu vạch mốc và vùng 20m trên đường chạy.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ, nâng cao đùi, chạy đạp sau, xoay vai.\n- Tập trao nhận tại chỗ & đi bộ 10 phút: tập khẩu lệnh 'Hợp!/Bắt!' và động tác đánh gậy từ trên xuống vào lòng bàn tay ngửa.\n- Trao nhận tốc độ trung bình 15 phút: chia cặp đo vạch mốc, thực hành xuất phát cao ngay khi đồng đội chạm mốc.\n- Chạy tiếp sức vùng 20m 10 phút: thi đua 4 đội tiếp sức 4×50m / 4×100m kiểm tra trao gậy đúng phạm vi 20m.\n- Thả lỏng 5 phút và tổng kết lỗi thường gặp (ngoái đầu nhìn lại, xuất phát sai mốc, rẽ ngang làn).\n\n## Lưu ý an toàn\n- Người trao sau khi đưa gậy tiếp tục chạy thẳng trong làn của mình để giảm tốc, tránh va chạm với các làn bên cạnh.",
      status: "published",
      createdAt: "2026-09-15"
    },
    {
      id: "lp-athletics-week-3",
      title: "Tuần 3 – Điền kinh: kỹ thuật nhảy xa kiểu ngồi",
      sportId: "sp4",
      class: "12A1",
      week: 3,
      teacherId: "t2",
      videoId: "mv8",
      objectives: "Đo đà chính xác không phạm ván, giậm nhảy mạnh tại ván giậm, giữ thăng bằng tư thế bước bộ – ngồi trên không và tiếp đất an toàn vào hố cát.",
      content: "Khởi động 10' – Đo đà & giậm nhảy đà ngắn 12' – Thực hành nhảy xa hoàn chỉnh vào hố cát 20' – Thả lỏng 8'",
      courtNote: "Đường chạy đà 20–25m dẫn tới ván giậm nhảy và hố cát đã xới tơi phẳng.",
      document: "## Mục tiêu bài học\n- Đo đà ổn định (7–9 bước chạy đà) sao cho chân giậm đặt chính xác trên ván giậm không phạm quy.\n- Chuyển hóa tốc độ chạy ngang thành lực bật nhảy lên cao – về trước, giữ tư thế bước bộ – ngồi trên không và gập thân đưa hai chân ra trước khi tiếp cát.\n\n## Dụng cụ & sân bãi\n- Hố cát nhảy xa đã làm tơi phẳng, ván giậm nhảy, thước dây, cào san cát.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: chạy nhẹ, ép dẻo khớp háng, bật cóc và bật nhảy một chân tại chỗ.\n- Đo đà & bổ trợ 12 phút: tập 3 bước đà giậm nhảy giữ tư thế bước bộ trên không.\n- Thực hành hoàn chỉnh 20 phút: từng học sinh chạy đà 7–9 bước giậm nhảy vào hố cát, giáo viên đo thành tích và sửa kỹ thuật.\n- Thả lỏng 8 phút: đi bộ thả lỏng, căng cơ đùi sau và lưng.\n\n## Lưu ý an toàn\n- Kiểm tra hố cát không có vật cứng, san phẳng cát sau mỗi lượt và đi thoát ra phía trước hố cát sau khi tiếp đất.",
      status: "published",
      createdAt: "2026-09-22"
    },
    {
      id: "lp-athletics-week-4",
      title: "Tuần 4 – Điền kinh: kỹ thuật nhảy cao kiểu bước qua",
      sportId: "sp4",
      class: "12A1",
      week: 4,
      teacherId: "t2",
      videoId: "mv16",
      objectives: "Chạy đà chếch 30°–40° so với xà, đặt gót bật thẳng đứng kết hợp đá thẳng chân lăng cao qua xà, cắt kéo qua xà và tiếp đệm an toàn bằng chân lăng.",
      content: "Khởi động 10' – Tập đá lăng & 3 bước giậm nhảy qua dây chun 12' – Nhảy cao bước qua nâng dần mức xà 20' – Thả lỏng 8'",
      courtNote: "Khu vực nhảy cao gồm đường chạy đà chếch 30°–40°, bộ cột xà, dây chun/thanh xà chuẩn và đệm tiếp đất dày phía sau xà.",
      document: "## Mục tiêu bài học\n- Xác định đúng chân giậm nhảy (chân ngoài xa xà), góc chạy đà chếch 30°–40° so với thanh xà và điểm giậm nhảy cách xà khoảng 1 cánh tay (lệch về 1/3 xà phía chạy đà).\n- Thực hiện tăng nhịp 3 bước đà cuối, đặt gót chân giậm chuyển cả bàn chân bật thẳng đứng, đồng thời đá thẳng chân lăng lên cao qua xà và đánh 2 tay ngang vai dừng đột ngột.\n- Vượt xà theo đúng thứ tự: chân lăng qua và hạ trước → thân trên gập nhẹ nâng hông → xoay hông kéo chân giậm bước qua, tiếp đệm êm bằng chân lăng khuỵu gối.\n\n## Dụng cụ & sân bãi\n- Bộ cột xà nhảy cao, dây chun tập (giai đoạn đầu) & thanh xà tiêu chuẩn, đệm mút tiếp đất dày, phấn đánh dấu điểm giậm.\n\n## Tiến trình giảng dạy\n- Khởi động 10 phút: xoay khớp háng, ép dọc ép ngang, đá lăng chân thẳng cao.\n- Bổ trợ kỹ thuật 12 phút: đứng tại chỗ đá lăng chân trong 15 lần, sau đó chạy 3 bước đà giậm nhảy bước qua dây chun ở mức thấp.\n- Thực hành qua xà 20 phút: chạy đà 5–7 bước chếch 30°–40°, thực hiện nhảy cao kiểu bước qua nâng dần mức xà từ 90cm đến 115cm theo nhóm thể lực.\n- Thả lỏng 8 phút: rũ cơ chân, căng cơ đùi – hông và tổng kết đánh giá cuối chủ đề.\n\n## Lưu ý an toàn\n- Kiểm tra đệm không bị xê dịch; tiếp đất bằng nửa trước bàn chân lăng khuỵu gối mềm, tuyệt đối không chống thẳng tay xuống đệm.",
      status: "published",
      createdAt: "2026-09-29"
    }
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
    { id: "n4", icon: "📚", title: "Đầy đủ bộ giáo án 4 tuần cho cả 4 môn thể thao", body: "Cầu lông, Bóng rổ, Bóng chuyền và Điền kinh đều đã cập nhật đủ 4 tuần học kèm video kỹ thuật từng bước chuẩn GDPT 2018.", sportId: "sp4", targetClass: "Khối 12", authorId: "t2", authorName: "Trần Văn Bảo", date: "2026-11-15" },
    { id: "n5", icon: "📝", title: "Nhà trường đã chốt danh sách đăng ký theo khối", body: "Mỗi môn chỉ học 1 lần và xếp lớp tách riêng từng khối. Kiểm tra lại tại trang Đăng ký môn.", sportId: "", targetClass: "", authorId: "t1", authorName: "Nguyễn Thị Hồng", date: "2026-11-10" },
    { id: "n6", icon: "🌧️", title: "Buổi tập bóng chuyền thứ 5 dời lịch do mưa", body: "Tiết GDTT môn Bóng chuyền lớp 11A2 thứ 5 được dời sang thứ 6 cùng tuần.", sportId: "sp3", targetClass: "11A2", authorId: "t2", authorName: "Trần Văn Bảo", date: "2026-11-08" }
  ]
};

if (typeof module !== "undefined") module.exports = SC_SEED;
