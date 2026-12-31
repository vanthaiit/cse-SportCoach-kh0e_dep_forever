
(function () {
  const charts = new Map();
  const format = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });
  function drawChart(canvas, config) {
    let view = charts.get(canvas);
    if (!view) {
      const legend = document.createElement("div");
      legend.className = "chart-legend";
      const scroll = document.createElement("div");
      scroll.className = "chart-scroll";
      canvas.before(legend, scroll);
      scroll.append(canvas);
      view = { legend, scroll, canvas };
      charts.set(canvas, view);
      new ResizeObserver(() => paint(view)).observe(scroll);
    }
    view.config = config;
    view.legend.replaceChildren();
    for (const series of config.series) {
      const label = document.createElement("span");
      label.style.setProperty("--series-color", series.color);
      label.textContent = series.label;
      view.legend.append(label);
    }
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", config.labels.map((label, i) =>
      label + " — " + config.series.map(s => s.label + ": " + (s.data[i] == null ? "chưa có dữ liệu" : format.format(s.data[i]))).join(", ")
    ).join(". "));
    paint(view);
  }

  function paint({ canvas, config, scroll }) {
    if (!config || !scroll.clientWidth) return;
    const { labels, series, unit } = config;
    const ctx = canvas.getContext("2d");
    const font = '12px "Segoe UI", sans-serif';
    ctx.font = font;
    const bar = config.type === "bar";
    const slotMin = Math.max(44, ...labels.map(label => ctx.measureText(label).width + 12), bar ? series.length * 34 : 0);
    const left = 45, right = 16, top = 35;
    const w = Math.max(scroll.clientWidth, left + right + labels.length * slotMin);
    const h = canvas.clientHeight || 300;
    const bottom = h - 34;
    const ratio = window.devicePixelRatio || 1;
    canvas.style.width = w + "px";
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx.scale(ratio, ratio);
    ctx.font = font;
    const style = getComputedStyle(canvas);
    const color = style.getPropertyValue("--text-2").trim();
    const border = style.getPropertyValue("--border").trim();
    const max = Math.max(1, ...series.flatMap(s => s.data).filter(Number.isFinite));
    const step = Math.pow(10, Math.floor(Math.log10(max)) - 1);
    const limit = config.yMax || Math.ceil(max / step) * step;
    const plotW = w - left - right;
    const fullSlot = plotW / Math.max(1, labels.length);
    // Giữ các nhóm cột gần nhau kể cả khi chỉ có hai hoặc ba nhóm.
    const slot = bar ? Math.min(fullSlot, Math.max(slotMin, 92)) : fullSlot;
    const start = left + (plotW - slot * labels.length) / 2;
    const x = i => start + slot * (i + 0.5);
    const y = v => bottom - (v / limit) * (bottom - top);
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    if (unit) ctx.fillText(unit, 6, 13);
    for (let i = 0; i <= 4; i++) {
      const value = limit * i / 4;
      ctx.strokeStyle = border;
      ctx.beginPath(); ctx.moveTo(left, y(value)); ctx.lineTo(w - right, y(value)); ctx.stroke();
      ctx.textAlign = "right";
      ctx.fillText(format.format(value), left - 6, y(value) + 4);
    }
    ctx.textAlign = "center";
    labels.forEach((label, i) => ctx.fillText(label, x(i), bottom + 20));
    series.forEach((s, index) => {
      const group = slot * 0.84;
      const bw = group / series.length;
      if (!bar) {
        ctx.beginPath();
        ctx.lineWidth = 2.5;
        s.data.forEach((v, i) => {
          if (Number.isFinite(v)) {
            if (!i || !Number.isFinite(s.data[i - 1])) ctx.moveTo(x(i), y(v));
            else ctx.lineTo(x(i), y(v));
          }
        });
        ctx.strokeStyle = s.color; ctx.stroke();
      }
      s.data.forEach((v, i) => {
        const cx = bar ? x(i) - group / 2 + (index + 0.5) * bw : x(i);
        ctx.fillStyle = s.color;
        if (Number.isFinite(v)) {
          if (bar) ctx.fillRect(cx - bw / 2 + 1, y(v), Math.max(1, bw - 2), bottom - y(v));
          else { ctx.beginPath(); ctx.arc(cx, y(v), 4, 0, Math.PI * 2); ctx.fill(); }
        }
        ctx.fillStyle = color;
        ctx.fillText(v == null ? "—" : format.format(v), cx, y(v || 0) - 8);
      });
    });
  }
  new MutationObserver(() => charts.forEach(paint)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.SC = window.SC || {};
  window.SC.drawChart = drawChart;
})();
