/* DRIVEWISE Gamification & Rewards Marketplace Engine */

class GamificationEngine {
  constructor() {}

  renderRewardsGrid() {
    const container = document.getElementById("rewardsGrid");
    if (!container) return;

    const userPoints = window.appState.state.currentUser.points;
    const catalog = window.appState.state.rewardsCatalog;

    container.innerHTML = catalog.map(item => {
      const canAfford = userPoints >= item.cost;
      return `
        <div class="reward-card">
          <div>
            <span class="reward-badge-type">${item.category}</span>
            <div class="reward-title" style="margin-top:0.6rem;">${item.title}</div>
            <div class="reward-partner"><i class="fa-solid fa-store"></i> ${item.partner}</div>
            <p style="font-size:0.83rem; color:var(--text-muted); margin-top:0.6rem;">${item.desc}</p>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:0.8rem;">
            <div class="reward-cost"><i class="fa-solid fa-coins"></i> ${item.cost} PTS</div>
            <button class="btn-redeem" ${canAfford ? '' : 'disabled'} onclick="window.gamification.redeemReward('${item.id}')">
              ${canAfford ? 'Redeem Voucher' : 'Need More Points'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    this.renderRedemptionHistory();
  }

  redeemReward(rewardId) {
    const catalog = window.appState.state.rewardsCatalog;
    const reward = catalog.find(r => r.id === rewardId);
    if (!reward) return;

    const user = window.appState.state.currentUser;
    if (user.points < reward.cost) {
      window.showToast("⚠️ Not enough points to redeem this voucher!");
      return;
    }

    user.points -= reward.cost;

    const claimCode = "DW-" + Math.floor(100000 + Math.random() * 900000);
    const redemptionRecord = {
      id: Date.now(),
      title: reward.title,
      partner: reward.partner,
      code: claimCode,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    window.appState.state.redeemedRewards.unshift(redemptionRecord);
    window.appState.saveState();

    window.soundFx.playCoin();
    window.updateGlobalHeaderStats();
    this.renderRewardsGrid();

    // Show modal QR pass
    this.showQRModal(reward.title, claimCode, reward.partner);
  }

  showQRModal(title, code, partner) {
    const modal = document.getElementById("qrModalOverlay");
    const modalTitle = document.getElementById("qrModalTitle");
    const modalCode = document.getElementById("qrModalCode");
    const modalPartner = document.getElementById("qrModalPartner");

    if (modalTitle) modalTitle.textContent = title;
    if (modalCode) modalCode.textContent = code;
    if (modalPartner) modalPartner.textContent = partner;

    if (modal) modal.classList.add("active");
  }

  renderRedemptionHistory() {
    const container = document.getElementById("redemptionHistoryList");
    if (!container) return;

    const history = window.appState.state.redeemedRewards;
    if (history.length === 0) {
      container.innerHTML = `<div style="color:var(--text-muted); font-size:0.85rem; text-align:center; padding:1rem;">No rewards redeemed yet. Complete safe trips to earn points!</div>`;
      return;
    }

    container.innerHTML = history.map(item => `
      <div style="background:rgba(30,41,59,0.5); border:1px solid var(--border-color); padding:0.75rem 1rem; border-radius:var(--radius-md); display:flex; align-items:center; justify-content:space-between;">
        <div>
          <div style="font-weight:700; font-size:0.9rem; color:#fff;">${item.title}</div>
          <div style="font-size:0.78rem; color:var(--text-muted);">${item.partner} • ${item.date}</div>
        </div>
        <div style="font-family:monospace; font-weight:800; color:var(--cyber-teal); background:rgba(6,182,212,0.15); padding:0.3rem 0.6rem; border-radius:6px; border:1px solid var(--cyber-teal);">
          ${item.code}
        </div>
      </div>
    `).join('');
  }
}

window.gamification = new GamificationEngine();
