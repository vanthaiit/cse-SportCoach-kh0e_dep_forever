(function () {
  const DB_KEY = "sportcoach_db_v2";
  const LATENCY = 350; // ms – giả lập mạng để hiển thị trạng thái "Đang tải"

  function raw() {
    try {
      const s = localStorage.getItem(DB_KEY);
      if (s) {
        const db = JSON.parse(s);
        if (db && db.lessonPlans && db.users) {
          let dirty = false;
          if (!Array.isArray(db.videoTasks)) {
            db.videoTasks = JSON.parse(JSON.stringify(SC_SEED.videoTasks || []));
            dirty = true;
          }
          if (!Array.isArray(db.videoSubmissions)) {
            db.videoSubmissions = JSON.parse(JSON.stringify(SC_SEED.videoSubmissions || []));
            // Bổ sung các học sinh mẫu mới nếu DB cũ chưa có để bảng xếp hạng hiển thị đủ tên
            const existingIds = new Set(db.users.map(u => u.id));
            (SC_SEED.users || []).forEach(u => {
              if (!existingIds.has(u.id)) db.users.push(JSON.parse(JSON.stringify(u)));
            });
            dirty = true;
          }
          if (Array.isArray(db.registrations)) {
            const regIds = new Set(db.registrations.map(r => r.id));
            db.registrations.forEach(r => {
              if (!r.classGroup) { r.classGroup = "Khối " + r.year; dirty = true; }
            });
            (SC_SEED.registrations || []).forEach(r => {
              const dup = db.registrations.some(x => x.studentId === r.studentId && (Number(x.year) === Number(r.year) || x.sportId === r.sportId));
              if (!regIds.has(r.id) && !dup) {
                db.registrations.push(JSON.parse(JSON.stringify(r)));
                dirty = true;
              }
            });
          }
          if (!Array.isArray(db.notifications)) {
            db.notifications = JSON.parse(JSON.stringify(SC_SEED.notifications || []));
            dirty = true;
          }
          if (Array.isArray(db.moves)) {
            const moveIds = new Set(db.moves.map(m => m.id));
            (SC_SEED.moves || []).forEach(m => {
              if (!moveIds.has(m.id)) {
                db.moves.push(JSON.parse(JSON.stringify(m)));
                dirty = true;
              }
            });
          }
          if (Array.isArray(db.lessonPlans)) {
            const planIds = new Set(db.lessonPlans.map(p => p.id));
            (SC_SEED.lessonPlans || []).forEach(p => {
              if (!planIds.has(p.id)) {
                db.lessonPlans.push(JSON.parse(JSON.stringify(p)));
                dirty = true;
              }
            });
            // Đồng bộ videoId & tuần chuẩn cho 3 giáo án mẫu cũ nếu chưa được giáo viên chỉnh sửa
            const lp1 = db.lessonPlans.find(p => p.id === "lp1");
            if (lp1 && lp1.videoId === "mv1") { lp1.videoId = "mv9"; dirty = true; }
            const lp3 = db.lessonPlans.find(p => p.id === "lp3");
            if (lp3 && lp3.status === "draft" && !lp3.updatedAt) { lp3.status = "published"; dirty = true; }
            const lp5 = db.lessonPlans.find(p => p.id === "lp5");
            if (lp5 && lp5.week === 5 && !lp5.updatedAt) {
              lp5.week = 1;
              lp5.title = "Tuần 1 – Điền kinh: chạy cự ly ngắn 100m";
              dirty = true;
            }
          }
          if (dirty) save(db);
          return db;
        }
        throw new Error("db cũ / thiếu cấu trúc");
      }
    } catch (e) { /* corrupt db -> reseed */ }
    const db = JSON.parse(JSON.stringify(SC_SEED));
    save(db);
    return db;
  }
  function save(db) { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
  function uid(prefix) {
    return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function delay(ms) { return new Promise(r => setTimeout(r, ms || LATENCY)); }

  const api = {
    list(entity, filterFn) {
      return delay().then(() => {
        const db = raw();
        let rows = db[entity];
        if (!rows) throw new Error("Entity không tồn tại: " + entity);
        rows = JSON.parse(JSON.stringify(rows));
        if (typeof filterFn === "function") rows = rows.filter(filterFn);
        return rows;
      });
    },
    get(entity, id) {
      return api.list(entity, r => r.id === id).then(rows => rows[0] || null);
    },
    registerSubjects(studentId, picks) {
      return delay().then(() => {
        const db = raw();
        const existing = db.registrations.filter(r => r.studentId === studentId);
        const date = new Date().toISOString().slice(0, 10);
        const years = Object.keys(picks || {}).map(Number).filter(y => picks[y]).sort((a, b) => a - b);

        // Kiểm tra mỗi học sinh không được học trùng 1 môn quá 1 lần trong 3 năm học
        const usedSportToYear = {};
        existing.forEach(r => { usedSportToYear[r.sportId] = Number(r.year); });
        for (const year of years) {
          const sportId = picks[year];
          const previous = existing.find(r => Number(r.year) === year);
          if (previous) {
            if (previous.sportId !== sportId) throw new Error("Môn đã lưu cho khối " + year + " không thể đổi.");
            continue;
          }
          if (usedSportToYear[sportId] && usedSportToYear[sportId] !== year) {
            const sp = db.sports.find(s => s.id === sportId);
            const spName = sp ? sp.name : sportId;
            throw new Error(`Môn ${spName} đã được chọn ở khối ${usedSportToYear[sportId]}. Mỗi môn chỉ được học 1 lần trong 3 năm học.`);
          }
          if (!db.sports.some(s => s.id === sportId && s.status === "active"))
            throw new Error("Vui lòng chọn môn đang mở cho khối " + year + ".");
          usedSportToYear[sportId] = year;
        }

        for (const year of years) {
          const sportId = picks[year];
          if (existing.some(r => Number(r.year) === year)) continue;
          const row = {
            id: uid("rg"),
            studentId,
            year,
            sportId,
            classGroup: "Khối " + year,
            status: "confirmed",
            note: "",
            createdAt: date,
            updatedAt: date
          };
          existing.push(row);
          db.registrations.push(row);
        }
        save(db);
        return existing;
      });
    },
    create(entity, data) {
      return delay().then(() => {
        const db = raw();
        if (entity === "users") {
          if (db.users.some(u => u.username.toLowerCase() === data.username.toLowerCase())) throw new Error("Tên đăng nhập đã tồn tại.");
          if (db.users.some(u => u.email && u.email.toLowerCase() === data.email.toLowerCase())) throw new Error("Email đã được sử dụng.");
        }
        const rec = Object.assign({ id: uid(entity.slice(0, 2).toLowerCase()), createdAt: new Date().toISOString().slice(0, 10) }, data);
        if (rec.updatedAt === undefined) rec.updatedAt = rec.createdAt;
        db[entity].push(rec);
        save(db);
        return JSON.parse(JSON.stringify(rec));
      });
    },
    update(entity, id, patch) {
      return delay().then(() => {
        const db = raw();
        const i = db[entity].findIndex(r => r.id === id);
        if (i < 0) throw new Error("Không tìm thấy bản ghi: " + id);
        db[entity][i] = Object.assign({}, db[entity][i], patch, { updatedAt: new Date().toISOString().slice(0, 10) });
        save(db);
        return JSON.parse(JSON.stringify(db[entity][i]));
      });
    },
    remove(entity, id) {
      return delay().then(() => {
        const db = raw();
        const before = db[entity].length;
        db[entity] = db[entity].filter(r => r.id !== id);
        if (db[entity].length === before) throw new Error("Không tìm thấy bản ghi: " + id);
        save(db);
        return true;
      });
    },
    reset() { if (window.SC.session.getUser()?.role === "admin") localStorage.removeItem(DB_KEY); },
    exports: { uid, raw, save }
  };

  window.SC = window.SC || {};
  window.SC.api = api;
})();
