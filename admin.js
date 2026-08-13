/* DRIVEWISE Scalability & Multi-Campus Admin Portal */

class ScalabilityAdmin {
  constructor() {}

  renderAdminPortal() {
    this.renderCampusSelectorList();
    this.renderRiskZones();
  }

  renderCampusSelectorList() {
    const container = document.getElementById("adminCampusList");
    if (!container) return;

    const campuses = window.appState.state.campuses;
    const activeCampusId = window.appState.state.currentUser.campusId;

    container.innerHTML = campuses.map(c => `
      <div style="background:rgba(30,41,59,0.5); border:1px solid ${c.id === activeCampusId ? 'var(--primary-emerald)' : 'var(--border-color)'}; padding:1.25rem; border-radius:var(--radius-md); display:flex; align-items:center; justify-content:space-between;">
        <div>
          <div style="display:flex; align-items:center; gap:0.6rem;">
            <span style="font-weight:800; font-size:1.05rem; color:#fff;">${c.name}</span>
            ${c.id === activeCampusId ? '<span style="background:rgba(16,185,129,0.2); color:var(--primary-emerald); border:1px solid var(--primary-emerald); padding:0.2rem 0.5rem; border-radius:12px; font-size:0.7rem; font-weight:800;">ACTIVE TENANT</span>' : ''}
          </div>
          <div style="font-size:0.83rem; color:var(--text-muted); margin-top:0.3rem;">
            <i class="fa-solid fa-location-dot"></i> ${c.city} • <i class="fa-solid fa-users"></i> ${c.activeStudents} Active Students
          </div>
        </div>
        <button class="btn-redeem" ${c.id === activeCampusId ? 'disabled' : ''} onclick="window.adminPortal.switchCampus('${c.id}')">
          ${c.id === activeCampusId ? 'Current Campus' : 'Switch Campus'}
        </button>
      </div>
    `).join('');
  }

  renderRiskZones() {
    const container = document.getElementById("adminRiskZonesList");
    if (!container) return;

    const activeCampusId = window.appState.state.currentUser.campusId;
    const campus = window.appState.state.campuses.find(c => c.id === activeCampusId);

    if (!campus) return;

    container.innerHTML = campus.riskZones.map(zone => `
      <div style="background:rgba(15,23,42,0.4); border-left:3px solid var(--amber-gold); padding:0.75rem 1rem; border-radius:6px; display:flex; align-items:center; justify-content:space-between;">
        <span style="font-size:0.9rem; font-weight:600;"><i class="fa-solid fa-triangle-exclamation" style="color:var(--amber-gold);"></i> ${zone}</span>
        <span style="font-size:0.75rem; color:var(--text-muted);">Max Safe Speed: 40 km/h</span>
      </div>
    `).join('');
  }

  switchCampus(campusId) {
    const campus = window.appState.state.campuses.find(c => c.id === campusId);
    if (!campus) return;

    window.appState.state.currentUser.campusId = campus.id;
    window.appState.saveState();

    window.updateGlobalHeaderStats();
    this.renderAdminPortal();
    window.showToast(`🌍 Switched campus tenant to ${campus.name}`);
  }

  addRiskZone() {
    const input = document.getElementById("newRiskZoneInput");
    if (!input || !input.value.trim()) return;

    const activeCampusId = window.appState.state.currentUser.campusId;
    const campus = window.appState.state.campuses.find(c => c.id === activeCampusId);

    if (campus) {
      campus.riskZones.push(input.value.trim());
      window.appState.saveState();
      input.value = '';
      this.renderRiskZones();
      window.showToast("🚦 New High-Risk Speed Zone added!");
    }
  }
}

window.adminPortal = new ScalabilityAdmin();
