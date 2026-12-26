
(function () {
  const line = (x1, y1, x2, y2, extra) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${extra ? " " + extra : ""}/>`;

  const TYPE_META = {
    zone: { label: "Khu vực kỹ thuật", icon: "🟦" },
    position: { label: "Vị trí đứng", icon: "📍" },
    path: { label: "Đường chạy / Luồng vận động", icon: "🏃" }
  };

  const COURTS = {
    sp1: {
      defaultVariant: "doubles",
      variants: {
        doubles: {
          label: "👥 Đánh đôi (2v2)",
          title: "Sân cầu lông đánh đôi (2v2 – BWF)",
          size: "13,40 × 6,10 m · Dùng toàn bộ chiều rộng (gồm 2 hành lang biên dọc) · Vạch giao cầu đôi cách biên cuối 0,76 m",
          width: 13.4,
          height: 6.1,
          marginX: 0.75,
          marginY: 0.55,
          color: "#1e6b52",
          strokeW: 0.055,
          pinR: 0.34,
          pathW: 0.11,
          labelSize: 0.28,
          marks:
            [0.46, 5.64].map(y => line(0, y, 13.4, y)).join("") +
            [0.76, 4.72, 8.68, 12.64].map(x => line(x, 0, x, 6.1)).join("") +
            line(0, 3.05, 4.72, 3.05) +
            line(8.68, 3.05, 13.4, 3.05) +
            line(6.7, -0.18, 6.7, 6.28, 'stroke="#fef08a" stroke-width="0.11" stroke-dasharray="0.22 0.14"'),
          zones: [
            {
              id: "z1", x: 4.72, y: 0, w: 1.98, h: 6.1, fill: "rgba(56, 189, 248, 0.24)", stroke: "#7dd3fc",
              short: "Vùng lưới (Đôi)",
              title: "Khu vực lưới đánh đôi (1,98 × 6,10 m)",
              tech: "Chụp lưới · Đẩy cầu nhanh · Bắt cầu tạt",
              desc: "Người đứng trước kiểm soát toàn bộ chiều ngang 6,10 m sát lưới, giữ đầu vợt cao sẵn sàng chụp cầu nhanh."
            },
            {
              id: "z2", x: 0.76, y: 3.05, w: 3.96, h: 3.05, fill: "rgba(250, 204, 21, 0.22)", stroke: "#fde047",
              short: "Ô giao cầu đôi",
              title: "Ô giao cầu đôi (rộng 3,05 m · ngắn 3,96 m)",
              tech: "Phát cầu ngắn trái tay sát lưới",
              desc: "Trong đánh đôi, ô giao cầu rộng ra tận biên ngoài nhưng ngắn hơn 0,76 m ở phía cuối sân. Ưu tiên phát cầu ngắn sát mép lưới."
            },
            {
              id: "z3", x: 0, y: 0, w: 2.35, h: 6.1, fill: "rgba(249, 115, 22, 0.24)", stroke: "#fdba74",
              short: "Cuối sân (Đôi)",
              title: "Khu vực tấn công cuối sân (rộng 6,10 m)",
              tech: "Đập cầu (Smash) · Bỏ nhỏ chéo sân",
              desc: "Người đứng sau bao quát toàn bộ 6,10 m cuối sân, thực hiện đập cầu cắm xuống giữa 2 đối thủ để người trước chụp lưới."
            },
            {
              id: "z4", x: 8.68, y: 0, w: 3.96, h: 3.05, fill: "rgba(74, 222, 128, 0.22)", stroke: "#86efac",
              short: "Ô nhận cầu đôi",
              title: "Ô nhận giao cầu đôi đối diện",
              tech: "Trả giao cầu tạt nhanh · Đẩy góc",
              desc: "Đứng sát vạch giao cầu ngắn để chủ động chụp hoặc đẩy cầu nhanh về hai hành lang biên."
            }
          ],
          positions: [
            { id: "p1", x: 5.25, y: 3.05, badge: "TR", title: "Vị trí tấn công trước lưới", tech: "Đội hình Trước – Sau (tấn công)", desc: "Bao quát vùng lưới, giữ vợt cao ngang vai để kết thúc những pha cầu yếu của đối phương." },
            { id: "p2", x: 2.15, y: 3.05, badge: "SA", title: "Vị trí tấn công cuối sân", tech: "Đập cầu liên tục tạo cơ hội cho đồng đội", desc: "Phối hợp với đồng đội đứng trước, di chuyển ngang cuối sân đập cầu hoặc bỏ nhỏ." },
            { id: "p3", x: 4.15, y: 4.55, badge: "GC", title: "Vị trí phát cầu đôi", tech: "Phát cầu ngắn sát lưới", desc: "Đứng sát vạch chữ T, phát cầu thấp qua mép lưới để đối thủ không thể đập trả." },
            { id: "p4", x: 3.1, y: 1.55, badge: "PT", title: "Vị trí phòng thủ Song song", tech: "Đội hình Trái – Phải (phòng thủ)", desc: "Khi bị tấn công, 2 người đứng ngang nhau mỗi người thủ 1 nửa sân rộng 3,05 m." }
          ],
          paths: [
            { id: "r1", d: "M 2.45 3.05 Q 3.6 2.1 4.9 2.75", color: "#fb923c", dashed: false, lx: 3.6, ly: 2.2, title: "Xoay vòng đội hình công – thủ", tech: "Chuyển từ Trước–Sau sang Song song", desc: "Khi phải phông cầu cao, người trước lùi chéo về 1 bên để tạo thế phòng thủ song song cùng đồng đội." },
            { id: "r2", d: "M 4.4 4.35 Q 7.1 2.9 9.2 2.2", color: "#fde047", dashed: true, lx: 7.0, ly: 2.6, title: "Quỹ đạo phát cầu ngắn đánh đôi", tech: "Cầu đi sát mép lưới rơi vào góc chữ T", desc: "Phát cầu ngắn sát lưới vào ô chéo đối diện, buộc đối thủ phải hất cầu bổng lên." }
          ]
        },
        singles: {
          label: "👤 Đánh đơn (1v1)",
          title: "Sân cầu lông đánh đơn (1v1 – BWF)",
          size: "13,40 × 5,18 m · Không dùng 2 hành lang biên dọc (mỗi bên 0,46 m) · Giao cầu sâu tới biên cuối",
          width: 13.4,
          height: 6.1,
          marginX: 0.75,
          marginY: 0.55,
          color: "#1e6b52",
          strokeW: 0.055,
          pinR: 0.34,
          pathW: 0.11,
          labelSize: 0.28,
          marks:
            '<rect x="0" y="0" width="13.4" height="0.46" fill="rgba(15,23,42,0.45)" stroke="none"/>' +
            '<rect x="0" y="5.64" width="13.4" height="0.46" fill="rgba(15,23,42,0.45)" stroke="none"/>' +
            [0.46, 5.64].map(y => line(0, y, 13.4, y, 'stroke="#fef08a" stroke-width="0.08"')).join("") +
            [0.76, 12.64].map(x => line(x, 0, x, 6.1, 'stroke-opacity="0.35"')).join("") +
            [4.72, 8.68].map(x => line(x, 0.46, x, 5.64)).join("") +
            line(0, 3.05, 4.72, 3.05) +
            line(8.68, 3.05, 13.4, 3.05) +
            line(6.7, -0.18, 6.7, 6.28, 'stroke="#fef08a" stroke-width="0.11" stroke-dasharray="0.22 0.14"'),
          zones: [
            {
              id: "z1", x: 4.72, y: 0.46, w: 1.98, h: 5.18, fill: "rgba(56, 189, 248, 0.25)", stroke: "#7dd3fc",
              short: "Vùng lưới (Đơn)",
              title: "Khu vực lưới đánh đơn (1,98 × 5,18 m)",
              tech: "Bỏ nhỏ · Đẩy cầu · Chụp lưới",
              desc: "Chỉ tính trong 2 đường biên dọc trong (rộng 5,18 m). Bước chùng chân trước (lunge) đón cầu sát mép lưới rồi hồi nhanh về tâm."
            },
            {
              id: "z2", x: 0, y: 3.05, w: 4.72, h: 2.59, fill: "rgba(250, 204, 21, 0.22)", stroke: "#fde047",
              short: "Ô giao cầu đơn",
              title: "Ô giao cầu đơn (dài 4,72 m × rộng 2,59 m)",
              tech: "Phát cầu cao sâu thuận tay",
              desc: "Ô giao cầu đơn hẹp hơn nhưng dài tới tận biên cuối 13,40 m. Đứng cách vạch ngắn ~1 m để dễ lùi phòng thủ."
            },
            {
              id: "z3", x: 0, y: 0.46, w: 2.35, h: 5.18, fill: "rgba(249, 115, 22, 0.24)", stroke: "#fdba74",
              short: "Cuối sân (Đơn)",
              title: "Khu vực tấn công cuối sân (5,18 m)",
              tech: "Đập cầu (Smash) · Phông cầu sâu",
              desc: "Xoay hông, bật nhảy tiếp xúc cầu ở điểm cao nhất phía trước trán rồi lập tức hồi về vị trí trung tâm."
            },
            {
              id: "z4", x: 10.6, y: 0.46, w: 2.8, h: 2.59, fill: "rgba(74, 222, 128, 0.24)", stroke: "#86efac",
              short: "Vùng đích cuối",
              title: "Vùng đích cuối ô nhận cầu đơn",
              tech: "Điểm rơi phát cầu cao sâu",
              desc: "Cầu rơi sâu sát biên cuối trong phạm vi 5,18 m buộc đối thủ phải lùi sâu."
            }
          ],
          positions: [
            { id: "p1", x: 3.35, y: 3.05, badge: "TT", title: "Vị trí trung tâm (Base)", tech: "Tư thế sẵn sàng & bước tách (Split step)", desc: "Luôn hồi về tâm sân sau mỗi cú đánh để giữ khoảng cách đều tới 4 góc sân đơn." },
            { id: "p2", x: 3.85, y: 4.35, badge: "GC", title: "Vị trí đứng phát cầu đơn", tech: "Phát cầu cao sâu thuận tay", desc: "Chân trái đặt trước, vung tay vẩy cổ tay đưa cầu bay cao sâu sát biên cuối ô chéo." },
            { id: "p3", x: 1.35, y: 1.75, badge: "ĐC", title: "Vị trí đập cầu (Smash)", tech: "Bật nhảy đập cầu điểm cao nhất", desc: "Bật nhảy duỗi thẳng tay và gập cổ tay mạnh ép cầu cắm xuống biên trong." },
            { id: "p4", x: 5.65, y: 1.55, badge: "L", title: "Vị trí bắt cầu trên lưới", tech: "Bước chùng (Lunge) bỏ nhỏ sát lưới", desc: "Bước chân thuận dài lên trước, cổ tay thả lỏng điều cầu sát mép lưới." }
          ],
          paths: [
            { id: "r1", d: "M 3.35 3.05 Q 4.5 2.0 5.32 1.66", color: "#38bdf8", dashed: false, lx: 4.45, ly: 2.15, title: "Luồng di chuyển lên lưới & hồi về", tech: "Bước đệm + bước chùng → lùi về Base", desc: "Từ trung tâm (TT) lên lưới (L) đón cầu nhỏ rồi đạp chân lùi nhanh về TT." },
            { id: "r2", d: "M 3.35 3.05 Q 2.35 2.65 1.65 1.98", color: "#fb923c", dashed: false, lx: 2.45, ly: 2.45, title: "Luồng lùi chéo cuối sân đập cầu", tech: "Bước đuổi chéo + xoay hông bật nhảy", desc: "Lùi bằng bước đuổi chéo về góc cuối sân (ĐC) đánh cầu trên đầu." },
            { id: "r3", d: "M 4.15 4.2 Q 8.1 1.15 12.1 1.72", color: "#fde047", dashed: true, lx: 8.1, ly: 1.85, title: "Quỹ đạo phát cầu cao sâu đánh đơn", tech: "Đường cầu vòng cung sâu sát biên cuối", desc: "Phát cầu bay cao qua lưới rơi sâu sát biên cuối trong ô chéo đối diện." }
          ]
        }
      }
    },

    sp2: {
      defaultVariant: "half3v3",
      variants: {
        half3v3: {
          label: "🏀 Nửa sân (3v3)",
          title: "Nửa sân bóng rổ 3v3 tiêu chuẩn FIBA",
          size: "14 × 15 m (1 bảng rổ) · Cung 3 điểm R = 6,75 m · Vạch ném phạt 5,80 m",
          width: 14,
          height: 15,
          marginX: 0.9,
          marginY: 0.8,
          color: "#9a6030",
          strokeW: 0.08,
          pinR: 0.56,
          pathW: 0.18,
          labelSize: 0.44,
          marks:
            '<path d="M0 .9 H2.99 A6.75 6.75 0 0 1 2.99 14.1 H0"/>' +
            '<rect x="0" y="5.05" width="5.8" height="4.9"/>' +
            '<path d="M5.8 5.7 A1.8 1.8 0 0 1 5.8 9.3 M14 5.7 A1.8 1.8 0 0 0 14 9.3"/>' +
            '<path d="M1.575 6.25 A1.25 1.25 0 0 1 1.575 8.75" stroke-dasharray="0.24 0.18"/>' +
            '<circle cx="1.575" cy="7.5" r=".26" stroke="#fde047" stroke-width=".1"/>' +
            line(1.2, 6.6, 1.2, 8.4, 'stroke-width=".12"'),
          zones: [
            { id: "z1", x: 0, y: 5.05, w: 5.8, h: 4.9, fill: "rgba(239, 68, 68, 0.24)", stroke: "#fca5a5", short: "Khu 3 giây", title: "Khu vực hình thang / Dưới rổ (Paint)", tech: "Lên rổ 2 bước (Layup) · Tranh bật bảng", desc: "Khu vực giới hạn 3 giây tấn công. Đột phá kết thúc bằng bước 2 nhịp lên rổ hoặc tranh Rebound." },
            { id: "z2", x: 5.8, y: 3.1, w: 2.35, h: 8.8, fill: "rgba(250, 204, 21, 0.2)", stroke: "#fde047", short: "Trung bình", title: "Khu vực ném trung bình (Mid-range)", tech: "Ném rổ bật nhảy (Jump shot)", desc: "Khuỵu gối, bật nhảy thẳng đứng và thả bóng ở điểm cao nhất bằng cử động gập cổ tay." },
            { id: "z3", x: 9.2, y: 1.5, w: 4.2, h: 12.0, fill: "rgba(56, 189, 248, 0.18)", stroke: "#7dd3fc", short: "Vòng ngoài 2đ/3đ", title: "Vòng ngoài cung 6,75 m", tech: "Rê bóng đổi tay (Crossover) · Clear bóng 3v3", desc: "Trong 3v3, sau khi đoạt bóng phải đưa bóng ra ngoài cung này trước khi tấn công trở lại." }
          ],
          positions: [
            { id: "p1", x: 11.0, y: 7.5, badge: "1", title: "Vị trí đỉnh cung (Ball Handler)", tech: "Rê bóng thấp & điều phối 3v3", desc: "Trọng tâm thấp, dẫn bóng điều tiết nhịp và mở đường đột phá hoặc chuyền cánh." },
            { id: "p2", x: 8.6, y: 2.4, badge: "2", title: "Vị trí cánh trái (Wing)", tech: "Đón bóng Triple-Threat & cắt rổ", desc: "Đứng ngoài cung sẵn sàng ném hoặc cắt chéo vào khoảng trống dưới rổ." },
            { id: "p3", x: 8.6, y: 12.6, badge: "3", title: "Vị trí cánh phải / Yểm trợ", tech: "Pick & Roll (Yểm trợ rồi lăn vào rổ)", desc: "Lên yểm trợ cho đồng đội giữ bóng rồi xoay người chạy cắt vào khu 3 giây." },
            { id: "p4", x: 5.8, y: 7.5, badge: "FT", title: "Vạch ném phạt (5,80 m)", tech: "Tư thế ném rổ chuẩn B.E.E.F", desc: "Cân bằng – Mắt nhìn vành rổ – Khuỷu tay thẳng – Vẩy cổ tay theo bóng." }
          ],
          paths: [
            { id: "r1", d: "M 10.4 7.5 Q 8.3 5.0 6.5 5.9 T 2.4 6.95", color: "#38bdf8", dashed: false, lx: 6.7, ly: 5.5, title: "Luồng đột phá Crossover lên rổ", tech: "Đổi tay qua trước thân → bước 2 nhịp lên rổ", desc: "Hạ vai đổi tay vượt người kèm, tăng tốc vào khu 3 giây rồi thực hiện 2 bước lên rổ." },
            { id: "r2", d: "M 8.2 2.8 Q 6.4 3.9 4.5 5.4", color: "#4ade80", dashed: true, lx: 6.2, ly: 3.6, title: "Luồng chạy cắt không bóng (Give & Go)", tech: "Tăng tốc cắt chéo vào dưới rổ", desc: "Đổi hướng bất ngờ cắt chéo vào vùng cận rổ đón đường chuyền bật đất." },
            { id: "r3", d: "M 8.3 12.2 Q 7.4 10.7 6.5 9.7", color: "#fde047", dashed: false, lx: 7.5, ly: 11.2, title: "Luồng dẫn bóng dừng ném Jump shot", tech: "Dừng 2 chân → bật nhảy ném rổ", desc: "Rê 1–2 nhịp vào khu trung bình, dừng trụ vững rồi bật nhảy thẳng lên ném rổ." }
          ]
        },
        full5v5: {
          label: "👥 Toàn sân (5v5)",
          title: "Toàn sân bóng rổ 5v5 tiêu chuẩn FIBA",
          size: "28 × 15 m (2 bảng rổ) · Vòng tròn giữa sân R = 1,8 m · Đội hình 5 người",
          width: 28,
          height: 15,
          marginX: 1.1,
          marginY: 0.9,
          color: "#9a6030",
          strokeW: 0.1,
          pinR: 0.72,
          pathW: 0.24,
          labelSize: 0.56,
          marks:
            line(14, 0, 14, 15) +
            '<circle cx="14" cy="7.5" r="1.8"/>' +
            '<path d="M0 .9 H2.99 A6.75 6.75 0 0 1 2.99 14.1 H0"/>' +
            '<rect x="0" y="5.05" width="5.8" height="4.9"/>' +
            '<path d="M5.8 5.7 A1.8 1.8 0 0 1 5.8 9.3"/>' +
            '<circle cx="1.575" cy="7.5" r=".28" stroke="#fde047" stroke-width=".12"/>' +
            line(1.2, 6.6, 1.2, 8.4, 'stroke-width=".14"') +
            '<path d="M28 .9 H25.01 A6.75 6.75 0 0 0 25.01 14.1 H28"/>' +
            '<rect x="22.2" y="5.05" width="5.8" height="4.9"/>' +
            '<path d="M22.2 5.7 A1.8 1.8 0 0 0 22.2 9.3"/>' +
            '<circle cx="26.425" cy="7.5" r=".28" stroke="#fde047" stroke-width=".12"/>' +
            line(26.8, 6.6, 26.8, 8.4, 'stroke-width=".14"'),
          zones: [
            { id: "z1", x: 0, y: 0, w: 14, h: 15, fill: "rgba(56, 189, 248, 0.14)", stroke: "#7dd3fc", short: "Sân nhà (Phòng thủ)", title: "Nửa sân phòng thủ (14 × 15 m)", tech: "Phòng thủ kèm người / Khu vực · Bắt bóng bật bảng", desc: "Bảo vệ bảng rổ nhà và triển khai chuyền bóng phát động phản công trong 8 giây qua giữa sân." },
            { id: "z2", x: 14, y: 0, w: 14, h: 15, fill: "rgba(250, 204, 21, 0.14)", stroke: "#fde047", short: "Sân đối phương (Tấn công)", title: "Nửa sân tấn công (14 × 15 m)", tech: "Triển khai bài tấn công 5v5 trong 24 giây", desc: "Giãn đội hình 5 vị trí (PG–SG–SF–PF–C) để tạo khoảng trống đột phá hoặc ném 3 điểm." }
          ],
          positions: [
            { id: "p1", x: 17.2, y: 7.5, badge: "PG", title: "Hậu vệ dẫn bóng (Point Guard)", tech: "Đưa bóng qua nửa sân trong 8 giây", desc: "Tổ chức lối chơi và phát động tấn công ở đỉnh cung." },
            { id: "p2", x: 20.5, y: 2.3, badge: "SG", title: "Hậu vệ ghi điểm (Shooting Guard)", tech: "Chạy chỗ ném 3 điểm & đột phá biên", desc: "Tạo áp lực ném xa ở cánh trái." },
            { id: "p3", x: 20.5, y: 12.7, badge: "SF", title: "Tiền phong phụ (Small Forward)", tech: "Cắt rổ & phản công nhanh", desc: "Chạy bám biên tốc độ cao trong các pha phản công." },
            { id: "p4", x: 22.8, y: 4.5, badge: "PF", title: "Tiền phong chính (Power Forward)", tech: "Yểm trợ & ném trung bình", desc: "Hỗ trợ tranh bóng bật bảng và yểm trợ đồng đội." },
            { id: "p5", x: 24.5, y: 9.5, badge: "C", title: "Trung phong (Center)", tech: "Kiểm soát khu 3 giây", desc: "Đứng gần rổ đối phương tranh Rebound và dứt điểm cận rổ." }
          ],
          paths: [
            { id: "r1", d: "M 5.5 7.5 Q 11.5 7.5 16.3 7.5", color: "#38bdf8", dashed: false, lx: 11.0, ly: 6.2, title: "Luồng chuyển trạng thái phản công nhanh", tech: "Bắt Rebound → chuyền nhanh cho PG qua giữa sân", desc: "Sau khi bắt bóng bật bảng ở sân nhà, đẩy bóng tốc độ cao qua vạch giữa sân." },
            { id: "r2", d: "M 18.0 7.5 Q 21.8 4.8 25.4 7.1", color: "#4ade80", dashed: true, lx: 22.0, ly: 5.5, title: "Luồng đột phá kết thúc cận rổ", tech: "Phối hợp chuyền – cắt vào khu 3 giây", desc: "Tấn công nhanh về rổ đối phương trước khi hàng thủ kịp lui về." }
          ]
        }
      }
    },

    sp3: {
      defaultVariant: "indoor6v6",
      variants: {
        indoor6v6: {
          label: "🏐 Trong nhà (6v6)",
          title: "Sân bóng chuyền trong nhà 6v6 (FIVB)",
          size: "18 × 9 m · Mỗi nửa sân 9 × 9 m · Đường tấn công cách lưới 3 m",
          width: 18,
          height: 9,
          marginX: 1.55,
          marginY: 0.75,
          color: "#b45c36",
          strokeW: 0.075,
          pinR: 0.44,
          pathW: 0.14,
          labelSize: 0.36,
          marks:
            [6, 12].map(x => line(x, 0, x, 9)).join("") +
            line(9, -0.25, 9, 9.25, 'stroke="#fef08a" stroke-width="0.14" stroke-dasharray="0.28 0.16"') +
            line(0, 3, 9, 3, 'stroke-opacity="0.32" stroke-dasharray="0.25 0.25"') +
            line(0, 6, 9, 6, 'stroke-opacity="0.32" stroke-dasharray="0.25 0.25"'),
          zones: [
            { id: "z1", x: 6, y: 0, w: 3, h: 9, fill: "rgba(250, 204, 21, 0.22)", stroke: "#fde047", short: "Hàng trước (3m)", title: "Khu vực hàng trước (Tấn công – 3 m)", tech: "Chuyền nhị (Set) · Đập bóng (Spike) · Chắn bóng", desc: "Tính từ đường tấn công 3 m đến lưới. Gồm vị trí 4 – 3 – 2 phụ trách tấn công và chắn bóng." },
            { id: "z2", x: 0, y: 0, w: 6, h: 9, fill: "rgba(56, 189, 248, 0.2)", stroke: "#7dd3fc", short: "Hàng sau (6m)", title: "Khu vực hàng sau (Phòng thủ – 6 m)", tech: "Đỡ bước 1 (Đệm bóng) · Bọc lót cứu bóng", desc: "Gồm vị trí 5 – 6 – 1. Hạ thấp trọng tâm, duỗi thẳng cẳng tay đệm bóng êm lên cho chuyền hai." },
            { id: "z3", x: -1.3, y: 0, w: 1.3, h: 9, fill: "rgba(74, 222, 128, 0.22)", stroke: "#86efac", short: "Phát bóng", title: "Khu vực phát bóng sau biên cuối", tech: "Phát bóng thấp tay / Cao tay qua lưới", desc: "Đứng sau đường biên cuối sân, không dẫm vạch khi đánh bóng." }
          ],
          positions: [
            { id: "p1", x: 2.2, y: 7.4, badge: "1", title: "Vị trí 1 – Hàng sau phải (Phát bóng)", tech: "Phát bóng & phòng thủ góc sau phải", desc: "Phát bóng sau biên cuối rồi di chuyển vào sân giữ phòng thủ." },
            { id: "p2", x: 7.5, y: 7.4, badge: "2", title: "Vị trí 2 – Đối chuyền (Trước phải)", tech: "Đập biên phải & chắn bóng đôi", desc: "Chắn bóng cùng vị trí 3 và chạy đà đập biên phải." },
            { id: "p3", x: 7.6, y: 4.5, badge: "3", title: "Vị trí 3 – Chuyền hai (Trước giữa)", tech: "Chuyền bóng nhị bằng 10 đầu ngón tay", desc: "Đón bóng bước 1, đẩy bóng bổng ổn định cho chủ công đập." },
            { id: "p4", x: 7.6, y: 1.6, badge: "4", title: "Vị trí 4 – Chủ công (Trước trái)", tech: "Chạy đà 3 bước đập bóng (Spike)", desc: "Lùi ra sát vạch 3 m quan sát đường chuyền để vào đà đập bóng." },
            { id: "p5", x: 2.4, y: 1.7, badge: "5", title: "Vị trí 5 – Hàng sau trái", tech: "Đệm bóng bước 1 (Forearm pass)", desc: "Đón bóng bằng mặt trong hai cẳng tay hướng về chuyền hai." },
            { id: "p6", x: 2.0, y: 4.5, badge: "6", title: "Vị trí 6 – Hàng sau giữa", tech: "Bọc lót trung tâm & phòng thủ bóng bỏ nhỏ", desc: "Bao quát giữa sân sau và lên bọc lót khi đồng đội đập bóng." }
          ],
          paths: [
            { id: "r1", d: "M 2.85 1.95 Q 5.2 2.8 7.12 4.25", color: "#38bdf8", dashed: true, lx: 5.1, ly: 2.65, title: "Luồng 1 – Đệm bóng bước 1 lên Chuyền hai", tech: "Đệm bóng bổng ổn định về vị trí 3", desc: "Từ vị trí 5 đệm bóng cao vừa phải đưa về khu vực vị trí 3." },
            { id: "r2", d: "M 7.65 4.05 Q 8.35 2.9 7.88 2.05", color: "#fde047", dashed: true, lx: 8.45, ly: 3.05, title: "Luồng 2 – Chuyền nhị (Set) ra biên 4", tech: "10 đầu ngón tay đẩy bóng cách lưới ~0,5 m", desc: "Chuyền hai đẩy đường bóng bổng ổn định ra biên trái." },
            { id: "r3", d: "M 4.9 1.25 Q 6.1 1.35 7.12 1.56", color: "#fb923c", dashed: false, lx: 5.9, ly: 0.95, title: "Luồng 3 – Chạy đà 3 bước đập bóng", tech: "Trái – Phải – Trái → bật nhảy gập cổ tay", desc: "Chủ công chạy đà 3 bước bật nhảy đập bóng qua lưới." }
          ]
        },
        mini4v4: {
          label: "👥 Sân thu gọn (2v2 / 4v4)",
          title: "Sân bóng chuyền thu gọn 2v2 / 4v4 (Bãi biển / Bóng chuyền hơi)",
          size: "16 × 8 m · Mỗi nửa sân 8 × 8 m · Không có vạch 3 m (mọi vị trí đều có thể tấn công)",
          width: 16,
          height: 8,
          marginX: 1.4,
          marginY: 0.7,
          color: "#c2864b",
          strokeW: 0.075,
          pinR: 0.44,
          pathW: 0.14,
          labelSize: 0.35,
          marks:
            line(8, -0.25, 8, 8.25, 'stroke="#fef08a" stroke-width="0.14" stroke-dasharray="0.28 0.16"') +
            line(0, 4, 8, 4, 'stroke-opacity="0.3" stroke-dasharray="0.24 0.24"'),
          zones: [
            { id: "z1", x: 0, y: 0, w: 8, h: 4, fill: "rgba(56, 189, 248, 0.2)", stroke: "#7dd3fc", short: "Nửa trái (8×4m)", title: "Khu vực phụ trách bên trái (8 × 4 m)", tech: "Đỡ bước 1 & tấn công biên trái", desc: "Trên sân thu gọn 16 × 8 m không có vạch 3 m, mỗi vận động viên phụ trách dọc 1 nửa sân từ lưới đến biên cuối." },
            { id: "z2", x: 0, y: 4, w: 8, h: 4, fill: "rgba(250, 204, 21, 0.2)", stroke: "#fde047", short: "Nửa phải (8×4m)", title: "Khu vực phụ trách bên phải (8 × 4 m)", tech: "Chuyền hai linh hoạt & bọc lót", desc: "Phối hợp nhịp nhàng với đồng đội: người không đỡ bước 1 sẽ lên làm chuyền hai." }
          ],
          positions: [
            { id: "p1", x: 3.0, y: 2.1, badge: "T", title: "Người chơi cánh trái", tech: "Đỡ bóng – Chuyền – Đập linh hoạt", desc: "Bao quát toàn bộ hành lang trái, di chuyển nhanh lên lưới khi đồng đội chuyền bóng." },
            { id: "p2", x: 3.0, y: 5.9, badge: "P", title: "Người chơi cánh phải", tech: "Đỡ bóng – Chuyền – Bọc lót", desc: "Chia sẻ khoảng trống giữa sân và sẵn sàng chuyền bước 2 cho đồng đội." },
            { id: "p3", x: 6.4, y: 4.0, badge: "L", title: "Vị trí lên lưới / Chắn bóng", tech: "Chắn bóng đơn & bỏ nhỏ qua chắn", desc: "Áp sát lưới tạo chắn hoặc xử lý bóng bỏ nhỏ sang phần sân trống." }
          ],
          paths: [
            { id: "r1", d: "M 3.4 2.4 Q 5.0 3.0 6.0 3.7", color: "#38bdf8", dashed: true, lx: 4.8, ly: 2.7, title: "Bước 1 đệm bóng về giữa lưới", tech: "Đệm bóng cao cho đồng đội xử lý bước 2", desc: "Đưa bóng vào khu vực trung tâm gần lưới để đồng đội dễ dàng chuyền ngược lại." },
            { id: "r2", d: "M 3.3 5.5 Q 5.1 4.9 6.1 4.3", color: "#fb923c", dashed: false, lx: 4.9, ly: 5.4, title: "Di chuyển lên lưới chuyền / tấn công", tech: "Tiếp cận nhanh vùng lưới", desc: "Chủ động áp sát lưới ngay khi thấy đồng đội đón bước 1." }
          ]
        }
      }
    },

    sp4: {
      defaultVariant: "sprint100",
      variants: {
        sprint100: {
          label: "🏃 Chạy 100 m (8 làn)",
          title: "Đường chạy thẳng điền kinh 100 m",
          size: "100 m (8 làn × 1,22 m) · Chia 4 giai đoạn kỹ thuật chạy nước rút",
          width: 110,
          height: 12.2,
          marginX: 3.5,
          marginY: 1.4,
          color: "#a64535",
          strokeW: 0.14,
          pinR: 1.55,
          pathW: 0.42,
          labelSize: 1.15,
          marks:
            Array.from({ length: 7 }, (_, i) => line(0, (i + 1) * 1.525, 110, (i + 1) * 1.525, 'stroke-opacity="0.72"')).join("") +
            line(3, 0, 3, 12.2, 'stroke-width="0.28"') +
            line(33, 0, 33, 12.2, 'stroke-dasharray="0.7 0.5" stroke-opacity="0.85"') +
            line(73, 0, 73, 12.2, 'stroke-dasharray="0.7 0.5" stroke-opacity="0.85"') +
            line(103, 0, 103, 12.2, 'stroke="#fef08a" stroke-width="0.34"'),
          zones: [
            { id: "z1", x: 3, y: 0, w: 30, h: 12.2, fill: "rgba(56, 189, 248, 0.22)", stroke: "#7dd3fc", short: "Tăng tốc (0–30m)", title: "Khu vực xuất phát & tăng tốc (0–30 m)", tech: "Xuất phát thấp · Đạp sau bùng nổ · Thân nghiêng", desc: "Giữ thân nghiêng về trước trong 10–12 bước đầu, tăng dần độ dài và tần số bước chạy." },
            { id: "z2", x: 33, y: 0, w: 40, h: 12.2, fill: "rgba(250, 204, 21, 0.2)", stroke: "#fde047", short: "Tốc độ tối đa (30–70m)", title: "Khu vực chạy giữa quãng (30–70 m)", tech: "Thân thẳng · Đưa gối cao · Tiếp đất nửa trước bàn chân", desc: "Dựng thẳng thân người, nâng đùi cao và giữ khuỷu tay vuông góc 90°." },
            { id: "z3", x: 73, y: 0, w: 30, h: 12.2, fill: "rgba(249, 115, 22, 0.22)", stroke: "#fdba74", short: "Về đích (70–100m)", title: "Khu vực nước rút về đích (70–100 m)", tech: "Thả lỏng vai hàm · Giữ guồng chân · Rướn ngực", desc: "Duy trì tần số bước nhanh và chủ động rướn ngực qua vạch đích ở mét thứ 100." },
            { id: "z4", x: 103, y: 0, w: 7, h: 12.2, fill: "rgba(74, 222, 128, 0.24)", stroke: "#86efac", short: "Giảm tốc", title: "Khu vực giảm tốc sau đích", tech: "Chạy chậm dần trong làn, thả lỏng an toàn", desc: "Chạy vượt qua vạch đích rồi giảm tốc dần trong làn của mình." }
          ],
          positions: [
            { id: "p1", x: 3, y: 5.34, badge: "XP", title: "Vạch xuất phát (0 m)", tech: "Vào chỗ → Sẵn sàng → Chạy", desc: "Chống tay sát sau vạch, nâng hông cao hơn vai nhẹ khi nghe 'Sẵn sàng'." },
            { id: "p2", x: 33, y: 5.34, badge: "30", title: "Mốc 30 m – Dựng thẳng thân", tech: "Chuyển sang pha chạy giữa quãng", desc: "Thân người dựng thẳng tự nhiên để đạt vận tốc cực đại." },
            { id: "p3", x: 63, y: 5.34, badge: "60", title: "Mốc 60 m – Đỉnh tốc độ", tech: "Đạp sau hết biên độ & vung tay đều", desc: "Tiếp đất bằng nửa trước bàn chân ngay dưới trọng tâm." },
            { id: "p4", x: 103, y: 5.34, badge: "Đ", title: "Vạch đích (100 m)", tech: "Đánh ngực (Chest dip)", desc: "Đánh hai tay ra sau và gập thân trên rướn ngực qua mặt phẳng đích." }
          ],
          paths: [
            { id: "r1", d: "M 5.2 5.34 L 30.6 5.34", color: "#38bdf8", dashed: false, lx: 18, ly: 8.6, title: "Luồng chạy 1 – Pha tăng tốc (0–30 m)", tech: "Bước ngắn tăng dần độ dài", desc: "Giữ hướng chạy thẳng trong làn, tăng tốc đều đến mốc 30 m." },
            { id: "r2", d: "M 35.4 5.34 L 70.6 5.34", color: "#fde047", dashed: false, lx: 53, ly: 8.6, title: "Luồng chạy 2 – Pha tốc độ tối đa (30–70 m)", tech: "Sải bước dài & nhịp đánh tay đều", desc: "Chạy đúng tâm làn 1,22 m, không ngoái nhìn sang hai bên." },
            { id: "r3", d: "M 75.4 5.34 L 108.2 5.34", color: "#fb923c", dashed: true, lx: 91, ly: 8.6, title: "Luồng chạy 3 – Nước rút về đích", tech: "Rướn ngực qua đích 100 m → giảm tốc", desc: "Duy trì tốc độ vượt hẳn qua vạch đích rồi giảm dần guồng chân." }
          ]
        },
        longjump: {
          label: "🦘 Sân Nhảy xa (Đà + Hố cát)",
          title: "Khu vực nhảy xa tiêu chuẩn",
          size: "Đường chạy đà 40 × 1,22 m · Ván giậm nhảy 0,20 m · Hố cát 9 × 2,75 m",
          width: 52,
          height: 8,
          marginX: 2.0,
          marginY: 1.0,
          color: "#a64535",
          strokeW: 0.1,
          pinR: 0.85,
          pathW: 0.28,
          labelSize: 0.72,
          marks:
            '<rect x="0" y="2.8" width="40" height="2.4" fill="#b44f3d" stroke="#ffffff" stroke-width="0.1"/>' +
            '<rect x="40" y="2.8" width="0.55" height="2.4" fill="#ffffff" stroke="none"/>' +
            '<rect x="42.2" y="1.6" width="9.5" height="4.8" fill="#d4b483" stroke="#ffffff" stroke-width="0.12"/>',
          zones: [
            { id: "z1", x: 0, y: 2.8, w: 30, h: 2.4, fill: "rgba(56, 189, 248, 0.22)", stroke: "#7dd3fc", short: "Chạy đà (0–30m)", title: "Đoạn chạy đà tăng tốc", tech: "Tăng tốc đều, giữ nhịp bước ổn định", desc: "Chạy thẳng trên đường đà rộng 1,22 m, đạt tốc độ tối ưu trước khi vào 4 bước cuối." },
            { id: "z2", x: 30, y: 2.8, w: 10.5, h: 2.4, fill: "rgba(250, 204, 21, 0.24)", stroke: "#fde047", short: "Chuẩn bị giậm", title: "Khu vực chuẩn bị & ván giậm nhảy", tech: "Hạ nhẹ trọng tâm bước áp chót → đạp mạnh ván", desc: "Đặt chân giậm sát mép ván trắng (không dẫm phạm quy), duỗi thẳng chân bật mạnh lên cao và ra trước." },
            { id: "z3", x: 42.2, y: 1.6, w: 9.5, h: 4.8, fill: "rgba(74, 222, 128, 0.2)", stroke: "#86efac", short: "Hố cát (9×2,75m)", title: "Hố cát tiếp đất (9 × 2,75 m)", tech: "Đưa 2 chân ra trước → khuỵu gối ngã về trước", desc: "Tiếp cát bằng gót chân, lập tức khuỵu gối đổ người về trước để không chống tay phía sau làm giảm thành tích." }
          ],
          positions: [
            { id: "p1", x: 2.0, y: 4.0, badge: "ĐÀ", title: "Mốc xuất phát chạy đà", tech: "Đo cự ly đà chuẩn (12–16 bước)", desc: "Đứng tư thế xuất phát cao, tập trung tinh thần trước khi tăng tốc." },
            { id: "p2", x: 40.25, y: 4.0, badge: "VN", title: "Ván giậm nhảy", tech: "Giậm nhảy góc ~20–22°", desc: "Chân giậm duỗi thẳng hết khớp, chân lăng đánh đùi cao về trước." },
            { id: "p3", x: 47.0, y: 4.0, badge: "C", title: "Điểm tiếp cát", tech: "Thu gối, vươn tay về trước", desc: "Gót chân chạm cát trước, thân người đổ tiếp về phía trước hố cát." }
          ],
          paths: [
            { id: "r1", d: "M 3.2 4.0 L 39.0 4.0", color: "#38bdf8", dashed: false, lx: 20, ly: 2.0, title: "Luồng chạy đà tốc độ cao", tech: "Tăng tốc mượt tới ván giậm", desc: "Giữ mắt nhìn thẳng về phía hố cát, không cúi nhìn ván sớm làm giảm tốc độ." },
            { id: "r2", d: "M 40.8 4.0 Q 43.8 1.5 46.2 3.8", color: "#fde047", dashed: true, lx: 44, ly: 1.3, title: "Quỹ đạo bay trên không & tiếp cát", tech: "Tư thế bước bộ / ưỡn thân → tiếp cát", desc: "Giữ thăng bằng trên không rồi vươn 2 chân ra xa nhất có thể trước khi chạm cát." }
          ]
        }
      }
    }
  };

  function resolveCourt(sportId, variantKey) {
    const entry = COURTS[sportId];
    if (!entry) return null;
    if (entry.variants) {
      const keys = Object.keys(entry.variants);
      const key = variantKey && entry.variants[variantKey] ? variantKey : (entry.defaultVariant || keys[0]);
      return {
        variantKey: key,
        variants: entry.variants,
        court: entry.variants[key]
      };
    }
    return { variantKey: "", variants: null, court: entry };
  }

  let uidCounter = 0;

  function esc(str) {
    return window.SC && window.SC.esc
      ? window.SC.esc(str)
      : String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function clientToSvg(svg, clientX, clientY) {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const p = pt.matrixTransform(ctm.inverse());
    return { x: Number(p.x.toFixed(2)), y: Number(p.y.toFixed(2)) };
  }

  function hexToFill(hex, alpha) {
    const clean = (hex || "#38bdf8").replace("#", "");
    const n = parseInt(clean.length === 3 ? clean.split("").map(ch => ch + ch).join("") : clean, 16);
    if (isNaN(n)) return `rgba(56, 189, 248, ${alpha})`;
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  function showCourt(container, sportId, options) {
    const opts = options || {};
    const custom = opts.courtData && typeof opts.courtData === "object" ? opts.courtData : null;
    const requestedVariant = opts.variant || (custom && custom.variant) || "";
    const resolved = resolveCourt(sportId, requestedVariant);
    if (!resolved) {
      container.innerHTML = '<p class="muted">Chưa có sơ đồ cho môn này.</p>';
      return;
    }
    const c = resolved.court;
    const activeVariant = resolved.variantKey;
    const useCustomData = Boolean(custom && (!custom.variant || custom.variant === activeVariant));
    const positions = useCustomData ? (custom.positions || []) : c.positions;
    const paths = useCustomData ? (custom.paths || []) : c.paths;
    const zones = useCustomData ? (custom.zones || []) : c.zones;
    const variantSwitcherHtml = resolved.variants && Object.keys(resolved.variants).length > 1
      ? `<div class="flex mt-1" style="gap:6px;flex-wrap:wrap" role="group" aria-label="Chọn kiểu sân">
          ${Object.entries(resolved.variants).map(([k, v]) =>
            `<button type="button" class="btn ${k === activeVariant ? "primary" : "ghost"} small" data-court-variant="${esc(k)}">${esc(v.label)}</button>`
          ).join("")}
        </div>`
      : "";

    const uid = "sc-court-" + (++uidCounter);
    const items = [
      ...positions.map(p => Object.assign({ type: "position" }, p)),
      ...paths.map(r => Object.assign({ type: "path" }, r)),
      ...zones.map(z => Object.assign({ type: "zone" }, z))
    ];
    const byId = Object.fromEntries(items.map(it => [it.id, it]));

    const vbX = -c.marginX;
    const vbY = -c.marginY;
    const vbW = c.width + 2 * c.marginX;
    const vbH = c.height + 2 * c.marginY;

    const zonesSvg = zones.map(z => `
      <g class="court-item court-zone" data-id="${esc(z.id)}" data-layer="zone" role="button" tabindex="0" aria-label="Khu vực: ${esc(z.title)}">
        <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="${c.strokeW * 2}"
          fill="${esc(z.fill || hexToFill(z.stroke || "#38bdf8", 0.24))}" stroke="${esc(z.stroke || "#38bdf8")}" stroke-width="${c.strokeW * 0.9}" stroke-dasharray="${c.strokeW * 3} ${c.strokeW * 2}"/>
        <text x="${z.x + z.w / 2}" y="${z.y + z.h - c.labelSize * 0.65}" text-anchor="middle"
          font-size="${c.labelSize}" fill="#ffffff" class="court-zone-label">${esc(z.short || z.title)}</text>
      </g>`).join("");

    const pathsSvg = paths.map((r, idx) => `
      <g class="court-item court-path" data-id="${esc(r.id)}" data-layer="path" role="button" tabindex="0" aria-label="Đường chạy: ${esc(r.title)}">
        <path d="${esc(r.d)}" fill="none" stroke="transparent" stroke-width="${c.pathW * 4.2}"/>
        <path d="${esc(r.d)}" fill="none" stroke="${esc(r.color || "#fde047")}" stroke-width="${c.pathW}" stroke-linecap="round"
          class="court-path-line${r.dashed ? " dashed" : ""}" marker-end="url(#${uid}-arrow-${idx})"/>
      </g>`).join("");

    const defsSvg = `<defs>${paths.map((r, idx) => `
      <marker id="${uid}-arrow-${idx}" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse">
        <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="${esc(r.color || "#fde047")}"/>
      </marker>`).join("")}</defs>`;

    const pinsSvg = positions.map(p => `
      <g class="court-item court-pin" data-id="${esc(p.id)}" data-layer="position" role="button" tabindex="0" aria-label="Vị trí đứng: ${esc(p.title)}">
        <circle cx="${p.x}" cy="${p.y}" r="${c.pinR * 1.55}" fill="transparent"/>
        <circle class="pin-halo" cx="${p.x}" cy="${p.y}" r="${c.pinR * 1.25}" fill="rgba(255,255,255,0.22)"/>
        <circle class="pin-core" cx="${p.x}" cy="${p.y}" r="${c.pinR}" fill="#0f2942" stroke="#ffffff" stroke-width="${c.pinR * 0.16}"/>
        <text x="${p.x}" y="${p.y}" dy=".35em" text-anchor="middle" font-size="${c.pinR * 0.92}" font-weight="700" fill="#ffffff">${esc(p.badge || "•")}</text>
      </g>`).join("");

    container.innerHTML = `
      <div class="court-head">
        <div>
          <h3>${esc(c.title)} ${useCustomData ? '<span class="badge green" style="font-size:.72rem;vertical-align:middle">✨ Sơ đồ giáo viên thiết kế</span>' : ""}</h3>
          <p class="hint">${esc(c.size)}</p>
          ${variantSwitcherHtml}
        </div>
        <div class="court-layers" role="group" aria-label="Bật tắt lớp sơ đồ">
          <label class="court-toggle"><input type="checkbox" data-toggle="zone" checked><span>🟦 Khu kỹ thuật (${zones.length})</span></label>
          <label class="court-toggle"><input type="checkbox" data-toggle="position" checked><span>📍 Vị trí đứng (${positions.length})</span></label>
          <label class="court-toggle"><input type="checkbox" data-toggle="path" checked><span>🏃 Đường chạy (${paths.length})</span></label>
        </div>
      </div>
      <div class="court-stage">
        <svg role="group" aria-label="${esc(c.title)}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}">
          ${defsSvg}
          <rect x="0" y="0" width="${c.width}" height="${c.height}" fill="${c.color}" stroke="#ffffff" stroke-width="${c.strokeW}"/>
          <g class="layer-zone">${zonesSvg}</g>
          <g fill="none" stroke="#ffffff" stroke-width="${c.strokeW}" pointer-events="none">${c.marks}</g>
          <g class="layer-path">${pathsSvg}</g>
          <g class="layer-position">${pinsSvg}</g>
        </svg>
        <div class="court-tooltip hidden" role="tooltip"></div>
      </div>
      ${items.length ? `
      <div class="court-keys">
        ${items.map(it => `<button type="button" class="btn ghost small" data-id="${esc(it.id)}">${TYPE_META[it.type].icon} ${it.badge ? esc(it.badge) + " – " : ""}${esc(it.short || it.title)}</button>`).join("")}
      </div>
      <div class="court-detail" aria-live="polite">
        <div class="court-detail-main">
          <span class="badge blue" data-detail-type></span>
          <strong data-detail-title></strong>
          <span class="court-detail-tech" data-detail-tech></span>
        </div>
        <p class="court-note" data-detail-desc></p>
        ${typeof opts.onInsertNote === "function" ? '<button type="button" class="btn ghost small mt-1" data-insert-note>➕ Chèn chú thích điểm này vào ghi chú giáo án</button>' : ""}
      </div>` : '<p class="hint mt-1">Sơ đồ sân này chưa có điểm chú thích nào.</p>'}`;

    container.querySelectorAll("[data-court-variant]").forEach(btn => {
      btn.addEventListener("click", () => {
        showCourt(container, sportId, Object.assign({}, opts, { variant: btn.dataset.courtVariant }));
      });
    });

    if (!items.length) return;

    const stage = container.querySelector(".court-stage");
    const tooltip = container.querySelector(".court-tooltip");
    const svgItems = container.querySelectorAll("svg [data-id]");
    const keyBtns = container.querySelectorAll(".court-keys [data-id]");
    let activeId = items[0].id;

    function positionTooltip(anchorEl) {
      if (!anchorEl || !stage) return;
      const stageRect = stage.getBoundingClientRect();
      const elRect = anchorEl.getBoundingClientRect();
      const tipW = Math.min(280, stageRect.width - 16);
      let left = elRect.left - stageRect.left + elRect.width / 2 - tipW / 2;
      left = Math.max(8, Math.min(left, stageRect.width - tipW - 8));
      const aboveTop = elRect.top - stageRect.top - 10;
      tooltip.style.left = left + "px";
      tooltip.style.top = "8px";
      const tipH = tooltip.offsetHeight || 110;
      if (aboveTop >= tipH + 8) {
        tooltip.style.top = (aboveTop - tipH) + "px";
      } else {
        tooltip.style.top = Math.min(elRect.bottom - stageRect.top + 10, Math.max(8, stageRect.height - tipH - 8)) + "px";
      }
    }

    function renderTooltip(item, anchorEl) {
      const meta = TYPE_META[item.type];
      tooltip.innerHTML = `
        <div class="ct-head"><span class="ct-tag ${item.type}">${meta.icon} ${meta.label}</span></div>
        <div class="ct-title">${esc(item.title)}</div>
        <div class="ct-tech">⚡ ${esc(item.tech || "")}</div>
        <div class="ct-desc">${esc(item.desc || "")}</div>`;
      tooltip.classList.remove("hidden");
      if (anchorEl) positionTooltip(anchorEl);
    }

    function hideTooltip() {
      tooltip.classList.add("hidden");
    }

    function select(id, showTipEl) {
      const item = byId[id];
      if (!item) return;
      activeId = id;
      const meta = TYPE_META[item.type];
      svgItems.forEach(el => {
        const on = el.dataset.id === id;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-pressed", String(on));
      });
      keyBtns.forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.id === id)));
      container.querySelector("[data-detail-type]").textContent = `${meta.icon} ${meta.label}`;
      container.querySelector("[data-detail-title]").textContent = item.title;
      container.querySelector("[data-detail-tech]").textContent = item.tech ? "⚡ " + item.tech : "";
      container.querySelector("[data-detail-desc]").textContent = item.desc || "";
      if (showTipEl) renderTooltip(item, showTipEl);
    }

    svgItems.forEach(el => {
      const id = el.dataset.id;
      el.addEventListener("mouseenter", () => select(id, el));
      el.addEventListener("focus", () => select(id, el));
      el.addEventListener("click", () => select(id, el));
      el.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select(id, el);
        }
      });
    });

    stage.addEventListener("mouseleave", hideTooltip);

    keyBtns.forEach(btn => {
      const id = btn.dataset.id;
      const svgTarget = container.querySelector(`svg [data-id="${id}"]`);
      btn.addEventListener("click", () => select(id, svgTarget));
      btn.addEventListener("mouseenter", () => select(id, svgTarget));
      btn.addEventListener("mouseleave", hideTooltip);
    });

    container.querySelectorAll("[data-toggle]").forEach(cb => {
      cb.addEventListener("change", () => {
        const layer = container.querySelector(`.layer-${cb.dataset.toggle}`);
        if (layer) layer.style.display = cb.checked ? "" : "none";
        hideTooltip();
      });
    });

    const insertBtn = container.querySelector("[data-insert-note]");
    if (insertBtn && typeof opts.onInsertNote === "function") {
      insertBtn.addEventListener("click", () => {
        const item = byId[activeId];
        if (!item) return;
        const meta = TYPE_META[item.type];
        opts.onInsertNote(`[${meta.label}] ${item.title}${item.tech ? " (" + item.tech + ")" : ""}: ${item.desc || ""}`);
      });
    }

    select(items[0].id);
  }

  /* ============================================================
     Trình thiết kế sơ đồ sân tập trực quan cho giáo viên
     Cho phép đặt vị trí đứng, vẽ đường chạy, vẽ khu kỹ thuật và
     soạn tooltip động tác để lưu vào giáo án cho học sinh xem.
     ============================================================ */
  function createCourtEditor(container, sportId, initialCourtData, options) {
    const opts = options || {};
    const hasInitial = initialCourtData && typeof initialCourtData === "object";
    let resolved = resolveCourt(sportId, hasInitial ? initialCourtData.variant : "");
    if (!resolved) {
      container.innerHTML = '<p class="muted">Hãy chọn môn thể thao để thiết kế sơ đồ sân tập.</p>';
      return { getData: () => null };
    }
    let c = resolved.court;
    let activeVariant = resolved.variantKey;
    const uid = "sc-ced-" + (++uidCounter);
    let state = hasInitial
      ? {
          variant: activeVariant,
          positions: clone(initialCourtData.positions || []),
          paths: clone(initialCourtData.paths || []),
          zones: clone(initialCourtData.zones || [])
        }
      : {
          variant: activeVariant,
          positions: clone(c.positions),
          paths: clone(c.paths),
          zones: clone(c.zones)
        };
    let dirty = Boolean(hasInitial);
    let mode = "select"; // select | position | path | zone
    let pendingStart = null;
    let selectedId = (state.positions[0] || state.paths[0] || state.zones[0] || {}).id || null;

    let vbX = -c.marginX;
    let vbY = -c.marginY;
    let vbW = c.width + 2 * c.marginX;
    let vbH = c.height + 2 * c.marginY;

    function syncCourtGeometry() {
      vbX = -c.marginX;
      vbY = -c.marginY;
      vbW = c.width + 2 * c.marginX;
      vbH = c.height + 2 * c.marginY;
    }

    const COLORS = ["#fde047", "#38bdf8", "#4ade80", "#fb923c", "#f43f5e", "#ffffff"];

    function allItems() {
      return [
        ...state.positions.map(p => ({ ...p, type: "position" })),
        ...state.paths.map(r => ({ ...r, type: "path" })),
        ...state.zones.map(z => ({ ...z, type: "zone" }))
      ];
    }

    function findItem(id) {
      let item = state.positions.find(x => x.id === id);
      if (item) return { type: "position", ref: item };
      item = state.paths.find(x => x.id === id);
      if (item) return { type: "path", ref: item };
      item = state.zones.find(x => x.id === id);
      if (item) return { type: "zone", ref: item };
      return null;
    }

    function genId(prefix) {
      return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    }

    function modeHelpText() {
      if (mode === "position") return "📍 Nhấp vào bất kỳ điểm nào trên sân để đặt vị trí đứng mới.";
      if (mode === "path") return pendingStart ? "🏃 Đã chọn điểm xuất phát — nhấp điểm đích để hoàn tất mũi tên đường chạy." : "🏃 Nhấp điểm đầu trên sân, sau đó nhấp điểm cuối để vẽ đường chạy.";
      if (mode === "zone") return pendingStart ? "🟦 Đã chọn góc thứ nhất — nhấp góc đối diện để tạo khu vực kỹ thuật." : "🟦 Nhấp góc đầu tiên, sau đó nhấp góc đối diện để vẽ khu vực kỹ thuật.";
      return "👆 Nhấp vào mục trên sân để chỉnh sửa tooltip động tác, hoặc chọn công cụ vẽ phía trên.";
    }

    function render() {
      const items = allItems();
      const sel = selectedId ? findItem(selectedId) : null;

      const zonesSvg = state.zones.map(z => `
        <g class="court-item court-zone${selectedId === z.id ? " is-active" : ""}" data-id="${esc(z.id)}" role="button" tabindex="0">
          <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="${c.strokeW * 2}"
            fill="${esc(z.fill || hexToFill(z.stroke || "#38bdf8", 0.24))}" stroke="${esc(z.stroke || "#38bdf8")}" stroke-width="${c.strokeW * 0.95}" stroke-dasharray="${c.strokeW * 3} ${c.strokeW * 2}"/>
          <text x="${z.x + z.w / 2}" y="${z.y + z.h - c.labelSize * 0.65}" text-anchor="middle"
            font-size="${c.labelSize}" fill="#ffffff" class="court-zone-label">${esc(z.short || z.title)}</text>
        </g>`).join("");

      const defsSvg = `<defs>${state.paths.map((r, idx) => `
        <marker id="${uid}-arrow-${idx}" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse">
          <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="${esc(r.color || "#fde047")}"/>
        </marker>`).join("")}</defs>`;

      const pathsSvg = state.paths.map((r, idx) => `
        <g class="court-item court-path${selectedId === r.id ? " is-active" : ""}" data-id="${esc(r.id)}" role="button" tabindex="0">
          <path d="${esc(r.d)}" fill="none" stroke="transparent" stroke-width="${c.pathW * 4.5}"/>
          <path d="${esc(r.d)}" fill="none" stroke="${esc(r.color || "#fde047")}" stroke-width="${c.pathW}" stroke-linecap="round"
            class="court-path-line${r.dashed ? " dashed" : ""}" marker-end="url(#${uid}-arrow-${idx})"/>
        </g>`).join("");

      const pinsSvg = state.positions.map(p => `
        <g class="court-item court-pin${selectedId === p.id ? " is-active" : ""}" data-id="${esc(p.id)}" role="button" tabindex="0">
          <circle cx="${p.x}" cy="${p.y}" r="${c.pinR * 1.55}" fill="transparent"/>
          <circle class="pin-halo" cx="${p.x}" cy="${p.y}" r="${c.pinR * 1.25}" fill="rgba(255,255,255,0.22)"/>
          <circle class="pin-core" cx="${p.x}" cy="${p.y}" r="${c.pinR}" fill="#0f2942" stroke="#ffffff" stroke-width="${c.pinR * 0.16}"/>
          <text x="${p.x}" y="${p.y}" dy=".35em" text-anchor="middle" font-size="${c.pinR * 0.92}" font-weight="700" fill="#ffffff">${esc(p.badge || "•")}</text>
        </g>`).join("");

      const pendingSvg = pendingStart
        ? `<circle cx="${pendingStart.x}" cy="${pendingStart.y}" r="${c.pinR * 0.72}" fill="#fde047" stroke="#0f172a" stroke-width="${c.pinR * 0.18}" pointer-events="none"/>`
        : "";

      const variantBar = resolved.variants && Object.keys(resolved.variants).length > 1
        ? `<div class="flex mb-1" style="gap:6px;flex-wrap:wrap;align-items:center" role="group" aria-label="Chọn kích thước sân">
            <span class="hint" style="margin:0">Kiểu sân:</span>
            ${Object.entries(resolved.variants).map(([k, v]) =>
              `<button type="button" class="btn ${k === activeVariant ? "primary" : "ghost"} small" data-ced-variant="${esc(k)}">${esc(v.label)}</button>`
            ).join("")}
            <span class="hint" style="margin:0">(${esc(c.size)})</span>
          </div>`
        : "";

      container.innerHTML = `
        ${variantBar}
        <div class="ced-toolbar">
          <div class="ced-modes" role="group" aria-label="Công cụ vẽ sơ đồ sân">
            <button type="button" class="btn ghost small" data-mode="select" aria-pressed="${mode === "select"}">👆 Chọn / Sửa</button>
            <button type="button" class="btn ghost small" data-mode="position" aria-pressed="${mode === "position"}">📍 Đặt vị trí</button>
            <button type="button" class="btn ghost small" data-mode="path" aria-pressed="${mode === "path"}">🏃 Vẽ đường chạy</button>
            <button type="button" class="btn ghost small" data-mode="zone" aria-pressed="${mode === "zone"}">🟦 Vẽ khu vực</button>
          </div>
          <div class="ced-actions">
            <button type="button" class="btn ghost small" data-ced-action="default" title="Nạp lại mẫu chuẩn của môn">📋 Mẫu chuẩn</button>
            <button type="button" class="btn ghost small" data-ced-action="clear" title="Xóa hết để vẽ sân trống">🗑️ Xóa hết</button>
          </div>
        </div>
        <p class="ced-help">${modeHelpText()}</p>

        <div class="court-stage ced-stage mode-${mode}">
          <svg role="img" aria-label="Trình thiết kế ${esc(c.title)}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}">
            ${defsSvg}
            <rect x="0" y="0" width="${c.width}" height="${c.height}" fill="${c.color}" stroke="#ffffff" stroke-width="${c.strokeW}"/>
            <g class="layer-zone">${zonesSvg}</g>
            <g fill="none" stroke="#ffffff" stroke-width="${c.strokeW}" pointer-events="none">${c.marks}</g>
            <g class="layer-path">${pathsSvg}</g>
            <g class="layer-position">${pinsSvg}</g>
            ${pendingSvg}
          </svg>
          <div class="court-tooltip hidden" role="tooltip"></div>
        </div>

        <div class="court-keys ced-chips">
          ${items.length
            ? items.map(it => `<button type="button" class="btn ghost small" data-chip="${esc(it.id)}" aria-pressed="${selectedId === it.id}">${TYPE_META[it.type].icon} ${it.badge ? esc(it.badge) + " – " : ""}${esc(it.short || it.title)}</button>`).join("")
            : '<span class="hint">Sân đang trống. Chọn công cụ 📍 / 🏃 / 🟦 ở trên và nhấp lên sân để thêm.</span>'}
        </div>

        ${sel ? renderInspector(sel) : ""}
      `;

      wireEvents();
    }

    function renderInspector(sel) {
      const it = sel.ref;
      const meta = TYPE_META[sel.type];
      const activeColor = sel.type === "path" ? (it.color || "#fde047") : (it.stroke || "#38bdf8");
      return `
        <div class="ced-inspector">
          <div class="ced-insp-head">
            <span class="badge blue">${meta.icon} Đang chỉnh: ${meta.label}</span>
            <div class="flex" style="gap:6px">
              ${typeof opts.onInsertNote === "function" ? '<button type="button" class="btn ghost small" data-insp="insert">➕ Chèn vào ghi chú</button>' : ""}
              <button type="button" class="btn danger small" data-insp="delete">🗑 Xóa mục này</button>
            </div>
          </div>
          <div class="form-row mt-1">
            <div class="form-group" style="margin-bottom:8px">
              <label>Tiêu đề điểm / khu vực</label>
              <input type="text" data-field="title" value="${esc(it.title || "")}" placeholder="Vd: Vị trí phát cầu">
            </div>
            <div class="form-group" style="margin-bottom:8px">
              <label>Động tác trọng tâm (Tooltip)</label>
              <input type="text" data-field="tech" value="${esc(it.tech || "")}" placeholder="Vd: Bước đuổi & gập cổ tay">
            </div>
          </div>
          <div class="form-group" style="margin-bottom:8px">
            <label>Hướng dẫn chi tiết cho học sinh</label>
            <input type="text" data-field="desc" value="${esc(it.desc || "")}" placeholder="Mô tả tư thế đứng, hướng chạy hoặc lưu ý kỹ thuật...">
          </div>
          <div class="ced-extra">
            ${sel.type === "position" ? `
              <label class="ced-inline-field">Ký hiệu trên ghim:
                <input type="text" data-field="badge" maxlength="4" value="${esc(it.badge || "")}" style="width:72px">
              </label>` : ""}
            ${sel.type === "zone" ? `
              <label class="ced-inline-field">Nhãn ngắn trên sân:
                <input type="text" data-field="short" maxlength="20" value="${esc(it.short || "")}" style="width:150px">
              </label>` : ""}
            ${sel.type === "path" || sel.type === "zone" ? `
              <div class="ced-colors">
                <span>Màu:</span>
                ${COLORS.map(col => `<button type="button" class="ced-swatch${activeColor.toLowerCase() === col ? " is-picked" : ""}" data-color="${col}" style="background:${col}" aria-label="Chọn màu ${col}"></button>`).join("")}
              </div>` : ""}
            ${sel.type === "path" ? `
              <label class="court-toggle"><input type="checkbox" data-field="dashed" ${it.dashed ? "checked" : ""}><span>Nét đứt</span></label>` : ""}
          </div>
        </div>`;
    }

    function wireEvents() {
      const svg = container.querySelector("svg");
      const stage = container.querySelector(".court-stage");
      const tooltip = container.querySelector(".court-tooltip");

      container.querySelectorAll("[data-mode]").forEach(btn => {
        btn.addEventListener("click", () => {
          mode = btn.dataset.mode;
          pendingStart = null;
          render();
        });
      });

      container.querySelectorAll("[data-ced-variant]").forEach(btn => {
        btn.addEventListener("click", () => {
          const nextKey = btn.dataset.cedVariant;
          if (!nextKey || nextKey === activeVariant) return;
          resolved = resolveCourt(sportId, nextKey);
          c = resolved.court;
          activeVariant = resolved.variantKey;
          syncCourtGeometry();
          state = {
            variant: activeVariant,
            positions: clone(c.positions),
            paths: clone(c.paths),
            zones: clone(c.zones)
          };
          dirty = true;
          pendingStart = null;
          mode = "select";
          selectedId = (state.positions[0] || {}).id || null;
          render();
        });
      });

      const defBtn = container.querySelector('[data-ced-action="default"]');
      if (defBtn) defBtn.addEventListener("click", () => {
        state = { variant: activeVariant, positions: clone(c.positions), paths: clone(c.paths), zones: clone(c.zones) };
        dirty = true;
        pendingStart = null;
        mode = "select";
        selectedId = (state.positions[0] || {}).id || null;
        render();
      });

      const clrBtn = container.querySelector('[data-ced-action="clear"]');
      if (clrBtn) clrBtn.addEventListener("click", () => {
        state = { variant: activeVariant, positions: [], paths: [], zones: [] };
        dirty = true;
        pendingStart = null;
        selectedId = null;
        render();
      });

      container.querySelectorAll("[data-chip]").forEach(btn => {
        btn.addEventListener("click", () => {
          selectedId = btn.dataset.chip;
          mode = "select";
          pendingStart = null;
          render();
        });
      });

      // Tooltip khi di chuột ở chế độ Chọn/Sửa
      if (mode === "select") {
        const itemsById = Object.fromEntries(allItems().map(it => [it.id, it]));
        svg.querySelectorAll("[data-id]").forEach(el => {
          el.addEventListener("mouseenter", () => {
            const it = itemsById[el.dataset.id];
            if (!it) return;
            const meta = TYPE_META[it.type];
            tooltip.innerHTML = `
              <div class="ct-head"><span class="ct-tag ${it.type}">${meta.icon} ${meta.label}</span></div>
              <div class="ct-title">${esc(it.title)}</div>
              <div class="ct-tech">⚡ ${esc(it.tech || "")}</div>
              <div class="ct-desc">${esc(it.desc || "")}</div>`;
            tooltip.classList.remove("hidden");
            const sr = stage.getBoundingClientRect();
            const er = el.getBoundingClientRect();
            const tw = Math.min(270, sr.width - 16);
            tooltip.style.left = Math.max(8, Math.min(er.left - sr.left + er.width / 2 - tw / 2, sr.width - tw - 8)) + "px";
            const th = tooltip.offsetHeight || 100;
            const above = er.top - sr.top - 10;
            tooltip.style.top = (above >= th + 8 ? above - th : Math.min(er.bottom - sr.top + 8, Math.max(8, sr.height - th - 8))) + "px";
          });
          el.addEventListener("click", e => {
            e.stopPropagation();
            selectedId = el.dataset.id;
            render();
          });
        });
        stage.addEventListener("mouseleave", () => tooltip.classList.add("hidden"));
      }

      // Click lên sân để vẽ theo mode
      svg.addEventListener("click", e => {
        if (mode === "select") return;
        const pt = clientToSvg(svg, e.clientX, e.clientY);
        const x = Math.max(vbX + 0.1, Math.min(vbX + vbW - 0.1, pt.x));
        const y = Math.max(vbY + 0.1, Math.min(vbY + vbH - 0.1, pt.y));

        if (mode === "position") {
          const idx = state.positions.length + 1;
          const item = {
            id: genId("pos"),
            x, y,
            badge: String(idx),
            title: `Vị trí đứng ${idx}`,
            tech: "Tư thế sẵn sàng",
            desc: "Học sinh đứng đúng vị trí đánh dấu, giữ trọng tâm thấp và quan sát hướng bóng."
          };
          state.positions.push(item);
          selectedId = item.id;
          dirty = true;
          render();
          return;
        }

        if (mode === "path") {
          if (!pendingStart) {
            pendingStart = { x, y };
            render();
          } else {
            const mx = Number(((pendingStart.x + x) / 2).toFixed(2));
            const my = Number(((pendingStart.y + y) / 2 - Math.min(c.width, c.height) * 0.06).toFixed(2));
            const idx = state.paths.length + 1;
            const item = {
              id: genId("path"),
              d: `M ${pendingStart.x} ${pendingStart.y} Q ${mx} ${my} ${x} ${y}`,
              color: "#fde047",
              dashed: false,
              title: `Đường chạy ${idx}`,
              tech: "Di chuyển theo luồng mũi tên",
              desc: "Chạy đúng hướng mũi tên, kiểm soát tốc độ và giữ khoảng cách an toàn."
            };
            state.paths.push(item);
            pendingStart = null;
            selectedId = item.id;
            dirty = true;
            render();
          }
          return;
        }

        if (mode === "zone") {
          if (!pendingStart) {
            pendingStart = { x, y };
            render();
          } else {
            const zx = Number(Math.min(pendingStart.x, x).toFixed(2));
            const zy = Number(Math.min(pendingStart.y, y).toFixed(2));
            const zw = Number(Math.max(Math.abs(x - pendingStart.x), c.width * 0.08).toFixed(2));
            const zh = Number(Math.max(Math.abs(y - pendingStart.y), c.height * 0.12).toFixed(2));
            const idx = state.zones.length + 1;
            const item = {
              id: genId("zone"),
              x: zx, y: zy, w: zw, h: zh,
              fill: hexToFill("#38bdf8", 0.24),
              stroke: "#38bdf8",
              short: `Khu ${idx}`,
              title: `Khu vực kỹ thuật ${idx}`,
              tech: "Bài tập kỹ thuật trong vùng",
              desc: "Thực hiện động tác trọng tâm trong phạm vi khu vực đã khoanh vùng."
            };
            state.zones.push(item);
            pendingStart = null;
            selectedId = item.id;
            dirty = true;
            render();
          }
        }
      });

      // Chỉnh sửa thuộc tính mục đang chọn (cập nhật trực tiếp)
      const sel = selectedId ? findItem(selectedId) : null;
      if (sel) {
        container.querySelectorAll("[data-field]").forEach(inp => {
          const evt = inp.type === "checkbox" ? "change" : "input";
          inp.addEventListener(evt, () => {
            const key = inp.dataset.field;
            sel.ref[key] = inp.type === "checkbox" ? inp.checked : inp.value;
            dirty = true;
            // Cập nhật nhanh nhãn SVG / chip mà không mất focus ô nhập
            if (key === "badge" || key === "short" || key === "title" || key === "dashed") {
              const svgTarget = svg.querySelector(`[data-id="${sel.ref.id}"]`);
              if (svgTarget) {
                if (key === "badge") { const t = svgTarget.querySelector("text"); if (t) t.textContent = sel.ref.badge || "•"; }
                if (key === "short") { const t = svgTarget.querySelector("text"); if (t) t.textContent = sel.ref.short || sel.ref.title; }
                if (key === "dashed") { const p = svgTarget.querySelector(".court-path-line"); if (p) p.classList.toggle("dashed", sel.ref.dashed); }
              }
              const chip = container.querySelector(`[data-chip="${sel.ref.id}"]`);
              if (chip) chip.textContent = `${TYPE_META[sel.type].icon} ${sel.ref.badge ? sel.ref.badge + " – " : ""}${sel.ref.short || sel.ref.title}`;
            }
          });
        });

        container.querySelectorAll("[data-color]").forEach(sw => {
          sw.addEventListener("click", () => {
            const col = sw.dataset.color;
            if (sel.type === "path") sel.ref.color = col;
            if (sel.type === "zone") { sel.ref.stroke = col; sel.ref.fill = hexToFill(col, 0.24); }
            dirty = true;
            render();
          });
        });

        const delBtn = container.querySelector('[data-insp="delete"]');
        if (delBtn) delBtn.addEventListener("click", () => {
          if (sel.type === "position") state.positions = state.positions.filter(x => x.id !== selectedId);
          if (sel.type === "path") state.paths = state.paths.filter(x => x.id !== selectedId);
          if (sel.type === "zone") state.zones = state.zones.filter(x => x.id !== selectedId);
          dirty = true;
          const rest = allItems();
          selectedId = rest.length ? rest[0].id : null;
          render();
        });

        const insBtn = container.querySelector('[data-insp="insert"]');
        if (insBtn && typeof opts.onInsertNote === "function") {
          insBtn.addEventListener("click", () => {
            const meta = TYPE_META[sel.type];
            opts.onInsertNote(`[${meta.label}] ${sel.ref.title}${sel.ref.tech ? " (" + sel.ref.tech + ")" : ""}: ${sel.ref.desc || ""}`);
          });
        }
      }
    }

    render();

    return {
      getData() {
        return dirty ? clone(state) : null;
      }
    };
  }

  window.SC = window.SC || {};
  window.SC.showCourt = showCourt;
  window.SC.createCourtEditor = createCourtEditor;
})();
