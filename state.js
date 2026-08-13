/* DRIVEWISE Central Reactive Application State & Storage */

const INITIAL_STATE = {
  currentUser: {
    name: "Alex Rivera",
    department: "Computer Science & Eng (CSE)",
    campusId: "apex-tech",
    avatar: "AR",
    score: 94,
    points: 1850,
    streakDays: 14,
    totalSafeTrips: 42,
    safeTripStreakThisWeek: 8
  },
  
  // Campus Tenants for Scalability
  campuses: [
    {
      id: "apex-tech",
      name: "Apex University - Main Campus",
      city: "San Francisco, CA",
      riskZones: ["Main Gate Intersection", "North Library Curve", "East Parking Outlet"],
      safeTripPercentage: 91,
      activeStudents: 340
    },
    {
      id: "metro-state",
      name: "Metro State Engineering College",
      city: "Austin, TX",
      riskZones: ["South Quad Crossing", "Engineering Block Avenue"],
      safeTripPercentage: 87,
      activeStudents: 280
    },
    {
      id: "national-poly",
      name: "National Polytechnic Institute",
      city: "Chicago, IL",
      riskZones: ["Sports Complex Corridor", "West Gate Ring Road"],
      safeTripPercentage: 84,
      activeStudents: 410
    }
  ],

  // 6 Core Metrics breakdown for 0-100 Score
  scoreBreakdown: {
    helmetCompliance: 98,
    phoneDistractionFree: 92,
    speedControl: 94,
    smoothBraking: 96,
    seatbeltCompliance: 100,
    safeTripConsistency: 90
  },

  // Positive pattern logs (Pattern over Punishment)
  recentPatterns: [
    { id: 1, text: "Completed 8 safe trips this week 🎉", type: "success", time: "2 hours ago" },
    { id: 2, text: "100% Helmet compliance in last 10 rides 🪖", type: "success", time: "Yesterday" },
    { id: 3, text: "Zero phone distraction during peak commute 📱✨", type: "success", time: "2 days ago" },
    { id: 4, text: "Maintained safe speed in Campus High-Risk Zone 🚦", type: "success", time: "3 days ago" }
  ],

  // Gamification Point Earn Rules
  earnRules: [
    { label: "Helmet detected", points: "+10 PTS" },
    { label: "No phone distraction", points: "+10 PTS" },
    { label: "Safe-speed trip", points: "+10 PTS" },
    { label: "7-day safe streak", points: "+50 PTS" },
    { label: "Safe month consistency", points: "+200 PTS" }
  ],

  // Non-Cash Reward Catalog
  rewardsCatalog: [
    {
      id: "rew-1",
      title: "Free Campus Cafeteria Meal Pass",
      category: "Campus Perk",
      partner: "Student Union Dining",
      cost: 300,
      icon: "fa-utensils",
      desc: "Voucher for 1 free gourmet lunch or smoothie pass at central dining."
    },
    {
      id: "rew-2",
      title: "Priority Campus Parking Spot (1 Week)",
      category: "College Recognition",
      partner: "University Parking Services",
      cost: 500,
      icon: "fa-square-parking",
      desc: "Reserved VIP parking slot right in front of the main academic hall."
    },
    {
      id: "rew-3",
      title: "Inter-College Fest VIP Pass",
      category: "Event Pass",
      partner: "Campus Event Board",
      cost: 400,
      icon: "fa-ticket",
      desc: "Front-row backstage access & VIP entry ticket for the Annual Tech Fest."
    },
    {
      id: "rew-4",
      title: "30% Off Riding Helmet Gear",
      category: "Partner Discount",
      partner: "SafeRider Helmet Store",
      cost: 250,
      icon: "fa-shield-halved",
      desc: "Get 30% discount on ISI/DOT certified safety helmets."
    },
    {
      id: "rew-5",
      title: "Campus Gym & Sports Facility Pass",
      category: "Sports & Activity",
      partner: "University Sports Center",
      cost: 350,
      icon: "fa-dumbbell",
      desc: "Free 1-month unlimited access pass to campus gym and swimming pool."
    },
    {
      id: "rew-6",
      title: "Dean's Safe Driver Certificate",
      category: "College Recognition",
      partner: "Office of Student Affairs",
      cost: 600,
      icon: "fa-award",
      desc: "Official institutional certificate signed by the Dean for leadership in safety."
    }
  ],

  // User's Redeemed Rewards History
  redeemedRewards: [],

  // Departmental Competition (% of safe trips)
  departments: [
    { name: "CSE (Computer Science)", safeTripPct: 91, totalTrips: 1420, rank: 1 },
    { name: "ECE (Electronics)", safeTripPct: 87, totalTrips: 1180, rank: 2 },
    { name: "Mechanical Eng.", safeTripPct: 83, totalTrips: 960, rank: 3 },
    { name: "Civil Engineering", safeTripPct: 81, totalTrips: 840, rank: 4 },
    { name: "Biotech & Chemical", safeTripPct: 79, totalTrips: 710, rank: 5 }
  ],

  // Inter-College Competition Rivalry
  collegeRivalry: [
    { name: "Apex University (Our Campus)", safeTripPct: 91, rank: 1 },
    { name: "Metro State College", safeTripPct: 87, rank: 2 },
    { name: "National Tech Institute", safeTripPct: 84, rank: 3 }
  ],

  // 3-5 Friend Squad Accountability Group
  friendSquad: {
    name: "The Safe Cruisers 🛵",
    weeklyGoal: 50,
    currentSafeTrips: 42,
    members: [
      { name: "Alex (You)", tripsThisWeek: 12, avatar: "AR" },
      { name: "Maya S.", tripsThisWeek: 10, avatar: "MS" },
      { name: "Jordan K.", tripsThisWeek: 11, avatar: "JK" },
      { name: "Liam T.", tripsThisWeek: 9, avatar: "LT" }
    ],
    encouragementLogs: [
      { sender: "Maya S.", text: "High-five Alex! Great safe ride this morning! ✋", time: "10m ago" },
      { sender: "System Nudge", text: "Your group is only 8 safe trips away from its weekly goal. Let's finish strong!", time: "1h ago" }
    ]
  },

  // College Monthly Honor Roll Recognition
  monthlyHonorRoll: {
    safeDriverOfMonth: { name: "Sarah Lin", dept: "CSE", score: 99, avatar: "SL" },
    safestDepartment: { name: "CSE Department", pct: "91% Safe Trips" },
    safestCampus: { name: "Apex University", pct: "89% Overall Safety" },
    mostImprovedDriver: { name: "Marcus Vance", dept: "Mechanical", improvement: "+18 Pts Score" }
  },

  // 12-Week Pilot KPIs Data (Before Pilot vs 12-Week Target vs Live Current)
  pilotKpis: [
    { metric: "Helmet Compliance", before: 60, target: 80, current: 85, unit: "%" },
    { metric: "Phone-Free Trips", before: 52, target: 77, current: 79, unit: "%" },
    { metric: "Safe-Speed Trips", before: 65, target: 80, current: 84, unit: "%" },
    { metric: "7-Day Safety Streak", before: 20, target: 50, current: 58, unit: "%" },
    { metric: "Repeat Unsafe Behaviour", before: 35, target: 15, current: 12, unit: "% (Lower is better)" },
    { metric: "Student Participation", before: 0, target: 60, current: 68, unit: "%" }
  ],

  // 12-Week Pilot Phase Plan Timeline
  pilotPhases: [
    { phase: "Phase 1 — Baseline", weeks: "Weeks 1–2", desc: "Measure existing driving behavior anonymously across 200-500 students without intervention." },
    { phase: "Phase 2 — Launch", weeks: "Weeks 3–4", desc: "Introduce SafeDrive Score, Smart Nudges, Streaks, Peer Squads & Campus Rewards Marketplace." },
    { phase: "Phase 3 — Competition", weeks: "Weeks 5–10", desc: "Run Inter-Departmental challenges (CSE vs Mech vs Civil) with live leaderboards." },
    { phase: "Phase 4 — Evaluation", weeks: "Weeks 11–12", desc: "Compare post-pilot driving telemetry with baseline data to measure actual behavior shift." }
  ]
};

class StateManager {
  constructor() {
    this.state = this.loadState();
  }

  loadState() {
    const saved = localStorage.getItem('drivewise_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error loading state:", e);
      }
    }
    return JSON.parse(JSON.stringify(INITIAL_STATE));
  }

  saveState() {
    localStorage.setItem('drivewise_state', JSON.stringify(this.state));
  }

  resetState() {
    this.state = JSON.parse(JSON.stringify(INITIAL_STATE));
    this.saveState();
  }

  // Update trip completion & recalculate scores
  recordCompletedTrip(tripData) {
    const user = this.state.currentUser;
    user.totalSafeTrips += 1;
    user.safeTripStreakThisWeek += 1;

    // Calculate trip score & points
    let pointsEarned = 0;
    if (tripData.helmet) pointsEarned += 10;
    if (tripData.phoneAway) pointsEarned += 10;
    if (tripData.safeSpeed) pointsEarned += 10;

    user.points += pointsEarned;

    // Update patterns log
    if (tripData.helmet && tripData.phoneAway && tripData.safeSpeed) {
      this.state.recentPatterns.unshift({
        id: Date.now(),
        text: `Completed safe trip #${user.totalSafeTrips}! (+${pointsEarned} PTS) 🎉`,
        type: "success",
        time: "Just now"
      });
    } else {
      this.state.recentPatterns.unshift({
        id: Date.now(),
        text: `Trip completed with minor nudges. Keep focus! (+${pointsEarned} PTS)`,
        type: "warning",
        time: "Just now"
      });
    }

    // Update friend squad progress
    this.state.friendSquad.currentSafeTrips += 1;
    const userMember = this.state.friendSquad.members.find(m => m.name.includes("You"));
    if (userMember) userMember.tripsThisWeek += 1;

    this.saveState();
    return pointsEarned;
  }
}

window.appState = new StateManager();
