/* DRIVEWISE Analytics, COM-B Model & Pilot Framework Engine */

class AnalyticsEngine {
  constructor() {}

  renderFrameworks() {
    this.renderCombMatrix();
    this.renderPilotTimeline();
    this.drawKpiChart();
  }

  renderCombMatrix() {
    const container = document.getElementById("combMatrixContainer");
    if (!container) return;

    const pillars = [
      {
        title: "🧠 Capability (Psychological & Physical)",
        desc: "Students know what safe driving looks like and build split-second hazard awareness.",
        items: [
          "Pre-trip readiness checklist (Helmet + Phone away)",
          "Real-time audio/visual speed nudges",
          "Distraction impact awareness stats"
        ]
      },
      {
        title: "🌍 Opportunity (Social & Physical)",
        desc: "The campus environment provides reminders, peer support, and positive norms.",
        items: [
          "Campus high-risk speed zone geofences",
          "Departmental rivalry (CSE vs Mech)",
          "3-5 Friend squad accountability goals"
        ]
      },
      {
        title: "🔥 Motivation (Reflective & Automatic)",
        desc: "Non-cash rewards, safety streaks, and recognition drive habit formation.",
        items: [
          "Points for positive driving patterns",
          "SafeDriver of the Month campus honor board",
          "Non-punitive soft streak resets"
        ]
      },
      {
        title: "🚦 Target Behaviour Change",
        desc: "Consistent, voluntary safe driving habits across 18–25-year-olds.",
        items: [
          "+20% Helmet Compliance",
          "+25% Phone-Free Trips",
          "-20% Repeat Unsafe Incidents"
        ]
      }
    ];

    container.innerHTML = pillars.map(p => `
      <div class="comb-pillar-card">
        <div class="comb-pillar-title">${p.title}</div>
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:0.8rem;">${p.desc}</p>
        <ul style="padding-left:1.1rem; font-size:0.82rem; color:var(--text-main); display:flex; flex-direction:column; gap:0.35rem;">
          ${p.items.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }

  renderPilotTimeline() {
    const container = document.getElementById("pilotTimelineContainer");
    if (!container) return;

    const phases = window.appState.state.pilotPhases;
    container.innerHTML = phases.map(p => `
      <div class="timeline-step">
        <div class="timeline-phase-tag">${p.weeks}</div>
        <div style="font-weight:700; font-size:1rem; color:#fff; margin:0.2rem 0;">${p.phase}</div>
        <p style="font-size:0.85rem; color:var(--text-muted);">${p.desc}</p>
      </div>
    `).join('');
  }

  drawKpiChart() {
    const canvas = document.getElementById("kpiChartCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const kpis = window.appState.state.pilotKpis;

    // Clear canvas
    const width = canvas.width = canvas.parentElement.clientWidth || 700;
    const height = canvas.height = 300;
    ctx.clearRect(0, 0, width, height);

    const paddingLeft = 140;
    const paddingRight = 40;
    const paddingTop = 30;
    const paddingBottom = 40;
    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;

    const rowHeight = chartHeight / kpis.length;

    kpis.forEach((kpi, idx) => {
      const y = paddingTop + idx * rowHeight + rowHeight / 2;

      // Draw Metric Label
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 12px Outfit, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(kpi.metric, paddingLeft - 15, y);

      // Draw Bars (Before vs Target vs Current)
      const barHeight = 8;
      const maxVal = 100;

      const beforeWidth = (kpi.before / maxVal) * chartWidth;
      const targetWidth = (kpi.target / maxVal) * chartWidth;
      const currentWidth = (kpi.current / maxVal) * chartWidth;

      // Track background
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.fillRect(paddingLeft, y - barHeight * 1.5, chartWidth, barHeight * 3);

      // Before bar (Gray)
      ctx.fillStyle = "#64748b";
      ctx.fillRect(paddingLeft, y - barHeight * 1.2, beforeWidth, barHeight);

      // Target bar (Cyan outline)
      ctx.fillStyle = "rgba(6, 182, 212, 0.3)";
      ctx.fillRect(paddingLeft, y - barHeight * 0.1, targetWidth, barHeight);

      // Current bar (Emerald glowing)
      ctx.fillStyle = "#10b981";
      ctx.fillRect(paddingLeft, y + barHeight * 0.9, currentWidth, barHeight);

      // Label values
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 11px Outfit, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`${kpi.current}% (Target: ${kpi.target}%)`, paddingLeft + currentWidth + 8, y + barHeight * 0.9 + 4);
    });

    // Draw Legend
    const legendY = height - 15;
    ctx.textAlign = "left";
    
    ctx.fillStyle = "#64748b";
    ctx.fillRect(paddingLeft, legendY, 12, 8);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("Before Pilot", paddingLeft + 18, legendY + 7);

    ctx.fillStyle = "rgba(6, 182, 212, 0.6)";
    ctx.fillRect(paddingLeft + 110, legendY, 12, 8);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("12-Wk Target", paddingLeft + 128, legendY + 7);

    ctx.fillStyle = "#10b981";
    ctx.fillRect(paddingLeft + 230, legendY, 12, 8);
    ctx.fillStyle = "#10b981";
    ctx.fillText("Live Progress", paddingLeft + 248, legendY + 7);
  }
}

window.analytics = new AnalyticsEngine();
