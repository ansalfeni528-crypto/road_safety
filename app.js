/* DRIVEWISE Main Application Orchestrator */

document.addEventListener("DOMContentLoaded", () => {
  initNavigationTabs();
  updateGlobalHeaderStats();
  renderScoreTab();
  renderSocialTab();

  // Resize listener for Canvas chart
  window.addEventListener('resize', () => {
    if (window.analytics) window.analytics.drawKpiChart();
  });
});

function initNavigationTabs() {
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const targetId = tab.getAttribute("data-tab");
      const contents = document.querySelectorAll(".tab-content");
      contents.forEach(c => c.classList.remove("active"));

      const targetContent = document.getElementById(targetId);
      if (targetContent) targetContent.classList.add("active");

      // Trigger tab-specific renders
      if (targetId === "tabRewards" && window.gamification) window.gamification.renderRewardsGrid();
      if (targetId === "tabSocial" && window.social) window.social.renderLeaderboards();
      if (targetId === "tabRecognition" && window.social) window.social.renderNoticeBoard();
      if (targetId === "tabAnalytics" && window.analytics) window.analytics.renderFrameworks();
      if (targetId === "tabAdmin" && window.adminPortal) window.adminPortal.renderAdminPortal();
    });
  });
}

function updateGlobalHeaderStats() {
  const user = window.appState.state.currentUser;
  const campus = window.appState.state.campuses.find(c => c.id === user.campusId);

  const pointsEl = document.getElementById("headerPoints");
  const streakEl = document.getElementById("headerStreak");
  const scoreEl = document.getElementById("headerScore");
  const campusBtnEl = document.getElementById("headerCampusName");

  if (pointsEl) pointsEl.textContent = `${user.points} PTS`;
  if (streakEl) streakEl.textContent = `${user.streakDays} Days`;
  if (scoreEl) scoreEl.textContent = user.score;
  if (campusBtnEl && campus) campusBtnEl.textContent = campus.name;
}

function renderScoreTab() {
  const breakdown = window.appState.state.scoreBreakdown;
  const user = window.appState.state.currentUser;

  const mainScoreNum = document.getElementById("mainScoreNumber");
  const scoreRing = document.getElementById("scoreProgressRing");

  if (mainScoreNum) mainScoreNum.textContent = user.score;
  if (scoreRing) {
    // 440 is full circle stroke-dasharray
    const offset = 440 - (440 * (user.score / 100));
    scoreRing.style.strokeDashoffset = offset;
  }

  // Render metrics bars
  const metricsMap = [
    { id: "metricHelmet", val: breakdown.helmetCompliance },
    { id: "metricPhone", val: breakdown.phoneDistractionFree },
    { id: "metricSpeed", val: breakdown.speedControl },
    { id: "metricBraking", val: breakdown.smoothBraking },
    { id: "metricSeatbelt", val: breakdown.seatbeltCompliance },
    { id: "metricConsistency", val: breakdown.safeTripConsistency }
  ];

  metricsMap.forEach(m => {
    const valEl = document.getElementById(`${m.id}Val`);
    const fillEl = document.getElementById(`${m.id}Fill`);
    if (valEl) valEl.textContent = `${m.val}%`;
    if (fillEl) fillEl.style.width = `${m.val}%`;
  });

  // Render recent patterns feed
  const patternsContainer = document.getElementById("recentPatternsFeed");
  if (patternsContainer) {
    const patterns = window.appState.state.recentPatterns;
    patternsContainer.innerHTML = patterns.map(p => `
      <div class="pattern-feed-item">
        <div class="pattern-icon"><i class="fa-solid fa-sparkles"></i></div>
        <div style="flex:1;">
          <div style="font-weight:600;">${p.text}</div>
          <div style="font-size:0.75rem; color:var(--text-muted);">${p.time}</div>
        </div>
      </div>
    `).join('');
  }
}

function renderSocialTab() {
  if (window.social) window.social.renderLeaderboards();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast-item";
  toast.innerHTML = `<i class="fa-solid fa-bell" style="color:var(--primary-emerald);"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(60px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

window.updateGlobalHeaderStats = updateGlobalHeaderStats;
window.renderScoreTab = renderScoreTab;
window.renderSocialTab = renderSocialTab;
window.closeModal = closeModal;
window.showToast = showToast;
