/* DRIVEWISE Real-Time Trip Simulator & Telemetry Engine */

class TripSimulator {
  constructor() {
    this.isDriving = false;
    this.speed = 0;
    this.targetSpeed = 0;
    this.helmetDetected = true;
    this.phoneAway = true;
    this.inHazardZone = false;
    this.timer = null;
    this.tripDurationSec = 0;

    this.nudgeQueue = [];
    this.activeNudgeTimeout = null;
  }

  startTrip() {
    if (this.isDriving) return;
    this.isDriving = true;
    this.speed = 0;
    this.targetSpeed = 35; // Safe cruising speed
    this.tripDurationSec = 0;

    // Show pre-trip nudge
    this.triggerSmartNudge(
      "fa-circle-check",
      "Ready to Ride!",
      "Helmet on + phone away = 100% ready for a safe trip.",
      "info"
    );
    window.soundFx.playChime();

    // Telemetry loop
    this.timer = setInterval(() => {
      this.updateTelemetry();
    }, 1000);

    this.renderUI();
    window.showToast("🚦 Safe Trip started! Telemetry monitoring active.");
  }

  stopTrip() {
    if (!this.isDriving) return;
    this.isDriving = false;
    clearInterval(this.timer);
    this.speed = 0;

    const tripData = {
      helmet: this.helmetDetected,
      phoneAway: this.phoneAway,
      safeSpeed: !this.inHazardZone || this.speed <= 40,
      duration: this.tripDurationSec
    };

    // Calculate score & award points
    const pointsEarned = window.appState.recordCompletedTrip(tripData);

    // Trigger post-trip celebration
    window.soundFx.playFanfare();
    this.triggerSmartNudge(
      "fa-fire",
      "Safe Trip Completed! 🎉",
      `Awesome ride! You earned +${pointsEarned} PTS and extended your safe streak!`,
      "info"
    );

    this.renderUI();
    window.updateGlobalHeaderStats();
    window.renderScoreTab();
    window.renderSocialTab();
  }

  updateTelemetry() {
    if (!this.isDriving) return;
    this.tripDurationSec++;

    // Accelerate/Decelerate towards targetSpeed
    if (this.speed < this.targetSpeed) {
      this.speed += Math.floor(Math.random() * 4) + 2;
    } else if (this.speed > this.targetSpeed) {
      this.speed -= Math.floor(Math.random() * 4) + 2;
    }

    // Check speed zone hazard
    if (this.speed > 55 && !this.inHazardZone) {
      this.inHazardZone = true;
      this.triggerSmartNudge(
        "fa-triangle-exclamation",
        "Speeding Alert!",
        "You're entering a high-risk speed zone. Slow down to keep your streak intact.",
        "warning"
      );
      window.soundFx.playWarning();
    } else if (this.speed <= 45 && this.inHazardZone) {
      this.inHazardZone = false;
    }

    this.renderUI();
  }

  toggleHelmet(detected) {
    this.helmetDetected = detected;
    if (this.isDriving && !detected) {
      this.triggerSmartNudge(
        "fa-helmet-safety",
        "Helmet Missing!",
        "Safety first! Buckle up your helmet to maintain your 100% helmet streak.",
        "warning"
      );
      window.soundFx.playWarning();
    }
  }

  togglePhone(pickedUp) {
    this.phoneAway = !pickedUp;
    if (this.isDriving && pickedUp) {
      this.triggerSmartNudge(
        "fa-mobile-screen-button",
        "Phone Distraction Detected!",
        "Your phone can wait. Your destination can't.",
        "warning"
      );
      window.soundFx.playWarning();
    }
  }

  setSpeed(newSpeed) {
    this.targetSpeed = newSpeed;
  }

  triggerSmartNudge(iconClass, title, text, type = "info") {
    const nudgeBox = document.getElementById("smartNudgeOverlay");
    const nudgeIcon = document.getElementById("nudgeIcon");
    const nudgeTitle = document.getElementById("nudgeTitle");
    const nudgeText = document.getElementById("nudgeText");

    if (!nudgeBox) return;

    nudgeIcon.className = `fa-solid ${iconClass}`;
    nudgeTitle.textContent = title;
    nudgeText.textContent = text;

    nudgeBox.className = `smart-nudge-box visible ${type}`;

    if (this.activeNudgeTimeout) clearTimeout(this.activeNudgeTimeout);
    this.activeNudgeTimeout = setTimeout(() => {
      nudgeBox.classList.remove("visible");
    }, 4500);
  }

  renderUI() {
    const speedVal = document.getElementById("liveSpeedVal");
    const statusBadge = document.getElementById("tripStatusBadge");
    const roadAnim = document.getElementById("roadAnimation");
    const btnStart = document.getElementById("btnStartTrip");
    const btnStop = document.getElementById("btnStopTrip");
    const hazardBanner = document.getElementById("hazardZoneBanner");

    if (speedVal) speedVal.textContent = this.speed;

    if (roadAnim) {
      if (this.isDriving) roadAnim.classList.add("driving");
      else roadAnim.classList.remove("driving");
    }

    if (statusBadge) {
      if (this.isDriving) {
        if (this.speed > 55) {
          statusBadge.className = "trip-status-badge status-warning";
          statusBadge.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> SPEEDING HAZARD`;
        } else {
          statusBadge.className = "trip-status-badge status-driving";
          statusBadge.innerHTML = `<i class="fa-solid fa-car-side"></i> SAFE DRIVING ACTIVE`;
        }
      } else {
        statusBadge.className = "trip-status-badge status-idle";
        statusBadge.innerHTML = `<i class="fa-solid fa-pause"></i> VEHICLE STANDSTILL`;
      }
    }

    if (hazardBanner) {
      hazardBanner.style.display = (this.isDriving && this.speed > 55) ? "flex" : "none";
    }

    if (btnStart && btnStop) {
      btnStart.style.display = this.isDriving ? "none" : "flex";
      btnStop.style.display = this.isDriving ? "flex" : "none";
    }
  }
}

window.tripSimulator = new TripSimulator();
