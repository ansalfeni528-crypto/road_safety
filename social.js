/* DRIVEWISE Social & Peer Accountability Engine */

class SocialEngine {
  constructor() {}

  renderLeaderboards() {
    this.renderDepartmentTable();
    this.renderCollegeRivalry();
    this.renderSquadProgress();
  }

  renderDepartmentTable() {
    const tableBody = document.getElementById("deptLeaderboardBody");
    if (!tableBody) return;

    const depts = window.appState.state.departments;
    tableBody.innerHTML = depts.map(d => {
      let rankClass = "rank-other";
      if (d.rank === 1) rankClass = "rank-1";
      if (d.rank === 2) rankClass = "rank-2";
      if (d.rank === 3) rankClass = "rank-3";

      return `
        <tr>
          <td><div class="rank-badge ${rankClass}">${d.rank}</div></td>
          <td>${d.name}</td>
          <td><span class="safe-trip-pct-badge">${d.safeTripPct}% Safe Trips</span></td>
          <td style="color:var(--text-muted); font-size:0.85rem;">${d.totalTrips.toLocaleString()} trips</td>
        </tr>
      `;
    }).join('');
  }

  renderCollegeRivalry() {
    const container = document.getElementById("collegeRivalryContainer");
    if (!container) return;

    const colleges = window.appState.state.collegeRivalry;
    container.innerHTML = colleges.map(c => `
      <div style="background:rgba(30,41,59,0.5); border:1px solid var(--border-color); padding:1rem; border-radius:var(--radius-md); display:flex; align-items:center; justify-content:space-between;">
        <div style="display:flex; align-items:center; gap:0.75rem;">
          <div style="width:36px; height:36px; border-radius:10px; background:rgba(139,92,246,0.2); color:var(--electric-purple); display:flex; align-items:center; justify-content:center; font-weight:800;">
            #${c.rank}
          </div>
          <div>
            <div style="font-weight:700; font-size:0.95rem; color:#fff;">${c.name}</div>
            <div style="font-size:0.78rem; color:var(--text-muted);">Campus Safety Benchmark</div>
          </div>
        </div>
        <div style="font-size:1.1rem; font-weight:800; color:var(--primary-emerald);">${c.safeTripPct}% Safe</div>
      </div>
    `).join('');
  }

  renderSquadProgress() {
    const squad = window.appState.state.friendSquad;
    const goalTitle = document.getElementById("squadGoalTitle");
    const goalProgressText = document.getElementById("squadGoalProgressText");
    const goalProgressBar = document.getElementById("squadGoalProgressBar");
    const membersContainer = document.getElementById("squadMembersList");
    const logsContainer = document.getElementById("squadEncouragementLogs");

    if (goalTitle) goalTitle.textContent = squad.name;
    if (goalProgressText) goalProgressText.textContent = `${squad.currentSafeTrips} / ${squad.weeklyGoal} Safe Trips Completed`;
    
    if (goalProgressBar) {
      const pct = Math.min(100, Math.round((squad.currentSafeTrips / squad.weeklyGoal) * 100));
      goalProgressBar.style.width = `${pct}%`;
    }

    if (membersContainer) {
      membersContainer.innerHTML = squad.members.map(m => `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:0.6rem 0; border-bottom:1px solid rgba(255,255,255,0.05);">
          <div style="display:flex; align-items:center; gap:0.6rem;">
            <div class="avatar-circle">${m.avatar}</div>
            <span style="font-size:0.9rem; font-weight:600;">${m.name}</span>
          </div>
          <span style="font-size:0.85rem; font-weight:700; color:var(--cyber-teal);">${m.tripsThisWeek} Safe Trips</span>
        </div>
      `).join('');
    }

    if (logsContainer) {
      logsContainer.innerHTML = squad.encouragementLogs.map(log => `
        <div style="background:rgba(15,23,42,0.4); border-left:3px solid var(--cyber-teal); padding:0.6rem 0.8rem; border-radius:6px; font-size:0.83rem;">
          <strong style="color:var(--cyber-teal);">${log.sender}:</strong> ${log.text}
          <div style="font-size:0.7rem; color:var(--text-muted); margin-top:0.2rem;">${log.time}</div>
        </div>
      `).join('');
    }
  }

  sendHighFive() {
    const squad = window.appState.state.friendSquad;
    squad.encouragementLogs.unshift({
      sender: "Alex (You)",
      text: "High-five squad! Let's finish our 50 safe trips goal strong! ✋🔥",
      time: "Just now"
    });
    window.appState.saveState();
    window.soundFx.playChime();
    window.showToast("✋ High-Five sent to your squad!");
    this.renderSquadProgress();
  }

  renderNoticeBoard() {
    const honor = window.appState.state.monthlyHonorRoll;
    const driverName = document.getElementById("honorDriverName");
    const driverDept = document.getElementById("honorDriverDept");
    const deptName = document.getElementById("honorDeptName");
    const campusName = document.getElementById("honorCampusName");
    const improvedName = document.getElementById("honorImprovedName");

    if (driverName) driverName.textContent = honor.safeDriverOfMonth.name;
    if (driverDept) driverDept.textContent = `${honor.safeDriverOfMonth.dept} • Score ${honor.safeDriverOfMonth.score}`;
    if (deptName) deptName.textContent = honor.safestDepartment.name;
    if (campusName) campusName.textContent = honor.safestCampus.name;
    if (improvedName) improvedName.textContent = honor.mostImprovedDriver.name;
  }
}

window.social = new SocialEngine();
