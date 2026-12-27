(function () {
  const SESSION_KEY = "sportcoach_session";
  const THEME_KEY = "sportcoach_theme";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------- Theme ---------- */
  function applyTheme() {
    const t = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", t);
  }
  function toggleTheme() {
    const cur = localStorage.getItem(THEME_KEY) || "light";
    localStorage.setItem(THEME_KEY, cur === "light" ? "dark" : "light");
    applyTheme();
  }
  applyTheme();

  /* ---------- Toast ---------- */
  function ensureToastContainer() {
    let c = $(".toast-container");
    if (!c) {
      c = document.createElement("div");
      c.className = "toast-container";
      document.body.appendChild(c);
    }
    return c;
  }
  function toast(msg, type) {
    const c = ensureToastContainer();
    const el = document.createElement("div");
    el.className = "toast " + (type || "success");
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; setTimeout(() => el.remove(), 320); }, 2800);
  }

  /* ---------- Session ---------- */
  const session = {
    getUser() {
      try { return JSON.parse(localStorage.getItem(SESSION_KEY)) || null; }
      catch (e) { return null; }
    },
    login(user) {
         const safe = {
  id: user.id,
  name: user.name,
  email: user.email || "",
  role: user.role,
  username: user.username,
  class: user.class,
  grade: user.grade
};
      localStorage.setItem(SESSION_KEY, JSON.stringify(safe));
      return safe;
    },
    logout() { localStorage.removeItem(SESSION_KEY); location.href = "index.html"; },
    requireRole() {
      const roles = Array.prototype.slice.call(arguments);
      const u = session.getUser();
      if (!u) { location.href = "login.html?next=" + encodeURIComponent(location.pathname.split("/").pop()); return null; }
      if (roles.length && roles.indexOf(u.role) < 0) { location.href = "403.html"; return null; }
      return u;
    }
  };

  /* ---------- Trạng thái ---------- */
  function setStatus(container, state, msg) {
    if (!container) return;
    const icon = { loading: "", empty: "📭", error: "⚠️" }[state] || "";
    const text = {
      loading: "Đang tải dữ liệu...",
      empty: msg || "Chưa có dữ liệu nào.",
      error: msg || "Có lỗi xảy ra khi tải dữ liệu. Vui lòng thử lại."
    }[state] || "";
    if (state === "ready") { container.innerHTML = ""; container.classList.remove("hidden"); return; }
    container.classList.remove("hidden");
    container.innerHTML =
      state === "loading"
        ? '<div class="state"><div class="spinner"></div><p>' + text + "</p></div>"
        : '<div class="state ' + state + '"><div class="state-icon">' + icon + "</div><p>" + text + "</p>" +
          (state === "error" ? '<button class="btn ghost small mt-1" onclick="location.reload()">Thử lại</button>' : "") +
          "</div>";
  }

  /* ---------- Shell (topbar + footer) ---------- */
  const NAV = {
    guest: [
      ["index.html", "Trang chủ"],
      ["visitor-sport-overview.html", "Giới thiệu bộ môn"],
      ["benefits.html", "Lợi ích GDTT"],
      ["visitor-clip-preview.html", "Xem thử động tác"],
      ["visitor-sport-feedback.html", "Góp ý"]
    ],
    student: [
      ["student-dashboard.html", "Tổng quan"],
      ["student-registration.html", "Đăng ký môn"],
      ["student-lesson-view.html", "Giáo án & video"],
      ["student-video-tasks.html", "Nhiệm vụ & BXH"]
    ],
    teacher: [
      ["teacher-dashboard.html", "Dashboard"],
      ["teacher-lesson-plan.html", "Giáo án"],
      ["teacher-move-video.html", "Video động tác"],
      ["teacher-video-tasks.html", "Nhiệm vụ video"],
      ["teacher-skill-grading.html", "Chấm điểm"],
      ["teacher-tournament.html", "Giải đấu"]
    ],
    admin: [
      ["admin-dashboard.html", "Dashboard"],
      ["admin-user-management.html", "Người dùng"],
      ["admin-sport-config.html", "Cấu hình môn"]
    ]
  };
  const ROLE_LABEL = { guest: "Khách", student: "Học sinh", teacher: "Giáo viên", admin: "Quản trị viên" };

  const studentMore = [
    ["student-training-log.html", "Nhật ký luyện tập"], ["student-progress.html", "Tiến độ thể lực"],
    ["visitor-sport-overview.html", "Giới thiệu bộ môn"], ["benefits.html", "Lợi ích GDTT"]
  ];

  function passwordControls() {
    document.querySelectorAll('input[type="password"]').forEach(input => {
      const wrap = document.createElement("div");
      wrap.className = "password-field";
      input.before(wrap);
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-controls", input.id);
      function draw() {
        const visible = input.type === "text";
        button.setAttribute("aria-label", visible ? "Ẩn mật khẩu" : "Hiện mật khẩu");
        button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>' +
          (visible ? '<path d="m3 3 18 18"/>' : '') + '</svg>';
      }
      button.onclick = () => { input.type = input.type === "password" ? "text" : "password"; draw(); };
      wrap.append(input, button);
      draw();
    });
  }

  function renderShell(activeFile) {
    const user = session.getUser();
    const role = user ? user.role : "guest";
    const loginPage = activeFile === "login.html";
    function link([href, label]) {
      const current = activeFile === href;
      return `<a class="nav-link${current ? " active" : ""}" ${current ? 'aria-current="page"' : ""} href="${href}">${label}</a>`;
    }
    const nav = document.createElement("header");
    nav.className = "topbar";
    const more = role === "student" ? `<details class="nav-menu"><summary class="nav-link ${studentMore.some(([href]) => href === activeFile) ? "active" : ""}">Khác</summary><div class="nav-panel">${studentMore.map(link).join("")}</div></details>` : "";
    const notiBtn = user && role !== "admin" ? (() => {
      let readSet = new Set();
      try { readSet = new Set(JSON.parse(localStorage.getItem("sportcoach_notifications_read") || "[]")); } catch (e) {}
      let list = [];
      try {
        const db = window.SC && window.SC.api && window.SC.api.exports ? window.SC.api.exports.raw() : null;
        if (db && Array.isArray(db.notifications)) {
          if (role === "teacher") {
            list = db.notifications;
          } else {
            const curYear = user.grade || 10;
            const curReg = (db.registrations || []).find(r => r.studentId === user.id && Number(r.year) === curYear);
            const mySportId = curReg ? curReg.sportId : "";
            const myGradeLabel = "Khối " + curYear;
            list = db.notifications.filter(n => {
              const sportOk = !n.sportId || n.sportId === mySportId;
              const classOk = !n.targetClass || n.targetClass === user.class || n.targetClass === myGradeLabel;
              return sportOk && classOk;
            });
          }
        }
      } catch (e) {}
      const unread = list.filter(n => !readSet.has(n.id)).length;
      const badge = unread > 0 ? `<span class="noti-badge">${unread}</span>` : "";
      return `<a class="icon-btn noti-btn${activeFile === "notifications.html" ? " active" : ""}" href="notifications.html" aria-label="Thông báo${unread ? ` (${unread} chưa đọc)` : ""}" title="Thông báo">🔔${badge}</a>`;
    })() : "";
    const actions = user ? `${notiBtn}<details class="nav-menu account-menu"><summary class="user-chip" aria-label="Tài khoản của ${esc(user.name)}">
      <span class="avatar">${esc(user.name.charAt(0).toUpperCase())}</span><span class="account-name">${esc(user.name)}</span></summary>
      <div class="nav-panel"><small>${ROLE_LABEL[role]}</small>${link(["profile.html", "Hồ sơ cá nhân"])}${link(["guide.html", "Hướng dẫn sử dụng"])}
      <button type="button" id="sc-logout">Đăng xuất</button></div></details>`
      : `<a class="btn ghost small" href="login.html">Đăng nhập</a><a class="btn primary small" href="register.html">Đăng ký</a>`;
    nav.innerHTML = `<div class="topbar-inner">
      ${loginPage ? "" : '<button class="icon-btn menu-toggle" id="sc-menu" aria-label="Mở menu" aria-controls="sc-nav" aria-expanded="false">☰</button>'}
      <a class="brand" href="index.html"><span class="logo">🏅</span> SportCoach</a>
      <nav aria-label="Điều hướng chính" class="nav-links ${loginPage ? "login-links" : ""}" id="sc-nav">${(NAV[role] || NAV.guest).map(link).join("")}${more}</nav>
      <div class="topbar-actions">${actions}<button class="icon-btn" id="sc-theme" aria-label="Đổi giao diện sáng/tối">🌗</button></div></div>`;
    document.body.prepend(nav);
    $("#sc-theme").onclick = toggleTheme;
    if (user) $("#sc-logout").onclick = session.logout;
    const menu = $("#sc-menu");
    if (menu) {
  const drawer = $("#sc-nav", nav);
  const card = document.createElement("div");

  card.className = "sc-menu-profile";

  menu.onclick = () => {
    const open = drawer.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute(
      "aria-label",
      open ? "Đóng menu" : "Mở menu"
    );

    if (!open) return;

    // Lấy thông tin tài khoản đang đăng nhập
    const current = session.getUser();

    // Không hiển thị hồ sơ khi chưa đăng nhập
    if (!current) {
      card.remove();
      return;
    }

    const name = current.name || current.username || "Tài khoản";
    let email = current.email;

    // Lấy email cho các phiên đăng nhập cũ
    if (!email) {
      try {
        const db = JSON.parse(
          localStorage.getItem("sportcoach_db_v2")
        );

        email = db?.users?.find(
          u => u.id === current.id
        )?.email;

      } catch {
        email = "";
      }
    }

    // Tạo giao diện thông tin tài khoản
    card.innerHTML = `
      <span class="sc-menu-avatar" aria-hidden="true">
        ${esc(name.trim().charAt(0).toUpperCase())}
      </span>

      <div class="sc-menu-info">
        <strong>${esc(name)}</strong>
        <small>${esc(email || "Chưa có email")}</small>
      </div>
    `;

    // Đưa thông tin tài khoản lên đầu danh sách menu
    drawer.prepend(card);
  };
}
    document.addEventListener("click", e => nav.querySelectorAll("details[open]").forEach(d => {
      if (!d.contains(e.target)) d.open = false;
    }));
    nav.addEventListener("keydown", e => {
      if (e.key === "Escape") nav.querySelectorAll("details[open]").forEach(d => { d.open = false; d.querySelector("summary").focus(); });
    });
    passwordControls();
  }

  /* ---------- Bảng xếp hạng Top 10 & điểm cộng thi ---------- */
  // Lọt Top 10 được cộng điểm vào điểm thi: Hạng 1 +2.0đ, giảm 0.2đ mỗi bậc đến Hạng 10 +0.2đ
  function calcTop10Bonus(rank) {
    if (!rank || rank < 1 || rank > 10) return 0;
    return Number(((11 - rank) * 0.2).toFixed(1));
  }

  function buildVideoLeaderboard(submissions, users, opts) {
    const options = opts || {};
    const taskId = options.taskId || "";
    const graded = (submissions || []).filter(s =>
      s.status === "graded" && typeof s.score === "number" && (!taskId || s.taskId === taskId)
    );
    const byStudent = {};
    graded.forEach(s => {
      if (!byStudent[s.studentId]) {
        byStudent[s.studentId] = {
          studentId: s.studentId,
          totalScore: 0,
          count: 0,
          earliestSubmit: s.submittedAt || "9999-12-31",
          latestGradedAt: s.gradedAt || "",
          submission: s
        };
      }
      const item = byStudent[s.studentId];
      item.totalScore += Number(s.score) || 0;
      item.count += 1;
      if (s.submittedAt && s.submittedAt < item.earliestSubmit) item.earliestSubmit = s.submittedAt;
      if (s.gradedAt && s.gradedAt > item.latestGradedAt) item.latestGradedAt = s.gradedAt;
      if (!item.submission || Number(s.score) > Number(item.submission.score)) item.submission = s;
    });

    const rows = Object.values(byStudent).map(item => {
      const u = (users || []).find(x => x.id === item.studentId);
      const avgScore = Math.round((item.totalScore / item.count) * 100) / 100;
      return {
        studentId: item.studentId,
        name: u ? u.name : "Học sinh",
        className: (u && u.class) || "—",
        count: item.count,
        avgScore,
        displayScore: Number(avgScore.toFixed(1)),
        earliestSubmit: item.earliestSubmit,
        latestGradedAt: item.latestGradedAt,
        submission: item.submission
      };
    });

    rows.sort((a, b) =>
      b.avgScore - a.avgScore ||
      b.count - a.count ||
      a.earliestSubmit.localeCompare(b.earliestSubmit)
    );

    return rows.map((row, idx) => {
      const rank = idx + 1;
      const bonus = calcTop10Bonus(rank);
      return Object.assign({}, row, {
        rank,
        inTop10: rank <= 10,
        bonus
      });
    });
  }

  /* ---------- Escape HTML (an XSS trong dữ liệu người dùng nhập) ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function assetUrl(path) {
    if (!path) return "";
    if (/^(?:https?:|data:|blob:|\/|\.\.\/)/i.test(path)) return path;
    return location.pathname.includes("/pages/") ? "../" + path.replace(/^\.?\//, "") : path;
  }

  window.SC = window.SC || {};
  Object.assign(window.SC, {
    $, $$, toast, session, renderShell, setStatus, esc, toggleTheme,
    calcTop10Bonus, buildVideoLeaderboard, assetUrl
  });
})();

