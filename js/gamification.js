/**
 * ==============================================================================
 * BioBuddy - Gamification, Student Profile & Theme Controller
 * File: js/gamification.js
 * Handles: Local student profile, points, streak, badge definitions,
 *          daily challenge, local leaderboard preview, and theme switching.
 * Note: Clearly operates as a local demo/preview without claiming cloud auth.
 * ==============================================================================
 */

(function () {
  'use strict';

  // ----------------------------------------------------------------------------
  // 1. BADGE DEFINITIONS (Bronze, Silver, Gold, Platinum, Crown)
  // ----------------------------------------------------------------------------
  const BADGE_DEFINITIONS = [
    {
      id: 'first_quiz',
      tier: 'Bronze',
      name: 'Curious Nucleotide',
      icon: '🥉',
      description: 'Completed your first scientific quiz challenge.',
      criteria: 'Complete 1 quiz in any subject or game mode.',
      pointsReq: 10
    },
    {
      id: 'streak_3',
      tier: 'Bronze',
      name: 'Primer Annealer',
      icon: '🔥',
      description: 'Maintained a 3-day continuous biotechnology study streak.',
      criteria: 'Log in and complete an educational activity 3 days in a row.',
      pointsReq: 50
    },
    {
      id: 'mcq_master_silver',
      tier: 'Silver',
      name: 'Polymerase Prodigy',
      icon: '🥈',
      description: 'Achieved 80%+ accuracy across at least 5 quizzes.',
      criteria: 'Score >=80% on 5 different quizzes.',
      pointsReq: 150
    },
    {
      id: 'pathway_champ_silver',
      tier: 'Silver',
      name: 'Metabolic Navigator',
      icon: '⚡',
      description: 'Successfully solved all biological pathway ordering challenges.',
      criteria: 'Complete the biological pathway ordering challenge.',
      pointsReq: 200
    },
    {
      id: 'genetics_solver_gold',
      tier: 'Gold',
      name: 'Mendelian Maestro',
      icon: '🥇',
      description: 'Solved 10 genetics probability and inheritance problems.',
      criteria: 'Solve genetics problems with 90%+ accuracy.',
      pointsReq: 350
    },
    {
      id: 'streak_7_gold',
      tier: 'Gold',
      name: 'Centrifuge Cyclone',
      icon: '🌟',
      description: 'Maintained a 7-day biotechnology learning streak.',
      criteria: 'Maintain a 7-day consecutive activity streak.',
      pointsReq: 500
    },
    {
      id: 'research_explorer_platinum',
      tier: 'Platinum',
      name: 'Literature Scholar',
      icon: '💎',
      description: 'Explored 15 research topics in the Universal Research Finder.',
      criteria: 'Search and inspect verified papers in the Research Finder.',
      pointsReq: 750
    },
    {
      id: 'tournament_victor_platinum',
      tier: 'Platinum',
      name: 'Biotech Olympian',
      icon: '🏆',
      description: 'Ranked in the Top 3 of the Weekly Scientific Tournament.',
      criteria: 'Complete a timed quiz tournament with top-tier score.',
      pointsReq: 1000
    },
    {
      id: 'crown_master',
      tier: 'Crown',
      name: 'Master of Biotechnology',
      icon: '👑',
      description: 'Demonstrated mastery across molecular biology, lab tools, and AI.',
      criteria: 'Accumulate 1,500+ lifetime points and earn at least 6 badges.',
      pointsReq: 1500
    }
  ];

  // ----------------------------------------------------------------------------
  // 2. DEFAULT STUDENT PROFILE INITIALIZER
  // ----------------------------------------------------------------------------
  const DEFAULT_PROFILE = {
    displayName: 'Alex Chen',
    username: 'alex_biotech',
    avatar: '👩‍🔬',
    bio: 'Undergraduate Biotechnology scholar exploring molecular genetics, CRISPR engineering, and bioinformatics.',
    course: 'B.Sc. Biotechnology & Bioinformatics',
    institution: 'University School of Life Sciences',
    interests: 'Molecular Biology, CRISPR Therapeutics, Structural Bioinformatics, Fermentation',
    lifetimePoints: 420,
    weeklyPoints: 180,
    streakDays: 4,
    lastActiveDate: new Date().toISOString().split('T')[0],
    quizzesCompleted: 7,
    quizzesCorrect: 28,
    quizzesTotalQuestions: 35,
    dailyChallengeDoneToday: false,
    earnedBadgeIds: ['first_quiz', 'streak_3', 'mcq_master_silver'],
    recentActivity: [
      {
        type: 'quiz',
        title: 'Molecular Biology: Central Dogma Challenge',
        score: '5/5 (100%)',
        pointsEarned: 50,
        timestamp: 'Today at 02:15 PM'
      },
      {
        type: 'research',
        title: 'Universal Research Finder: CRISPR-Cas9 Therapeutics',
        detail: 'Viewed Europe PMC & PubMed queries',
        pointsEarned: 10,
        timestamp: 'Yesterday at 04:30 PM'
      },
      {
        type: 'equipment',
        title: 'Lab Equipment Inspection: Thermal Cycler & qPCR',
        detail: 'Studied working mechanism and PCR ramp rates',
        pointsEarned: 20,
        timestamp: '2 days ago'
      }
    ],
    lastStudiedSubjectId: 'molecular-biology',
    lastStudiedSubjectName: 'Molecular Biology',
    lastStudiedTopicName: 'PCR (Polymerase Chain Reaction)'
  };

  // ----------------------------------------------------------------------------
  // 3. SAMPLE LEADERBOARD PREVIEW PLAYERS (Clearly labeled as Demo Preview)
  // ----------------------------------------------------------------------------
  const MOCK_LEADERBOARD_PLAYERS = [
    {
      rank: 1,
      name: 'Sarah Connor',
      username: 'sarah_gene',
      avatar: '🧬',
      weeklyPoints: 340,
      lifetimePoints: 1820,
      accuracy: '96%',
      challengesCompleted: 18,
      tier: 'Crown 👑',
      badge: '👑 Master of Biotechnology'
    },
    {
      rank: 2,
      name: 'Liam Vance',
      username: 'liam_crispr',
      avatar: '🧪',
      weeklyPoints: 290,
      lifetimePoints: 1540,
      accuracy: '92%',
      challengesCompleted: 15,
      tier: 'Platinum 💎',
      badge: '🏆 Biotech Olympian'
    },
    {
      rank: 3,
      name: 'Maya Patel',
      username: 'maya_bioinfo',
      avatar: '💻',
      weeklyPoints: 240,
      lifetimePoints: 1390,
      accuracy: '89%',
      challengesCompleted: 13,
      tier: 'Gold 🥇',
      badge: '🥇 Mendelian Maestro'
    },
    {
      rank: 4,
      name: 'Kenji Sato',
      username: 'kenji_ferment',
      avatar: '🧫',
      weeklyPoints: 210,
      lifetimePoints: 1120,
      accuracy: '87%',
      challengesCompleted: 11,
      tier: 'Gold 🥇',
      badge: '⚡ Metabolic Navigator'
    },
    {
      rank: 5,
      name: 'Emma Watson-Reid',
      username: 'emma_cloning',
      avatar: '🔬',
      weeklyPoints: 195,
      lifetimePoints: 980,
      accuracy: '85%',
      challengesCompleted: 10,
      tier: 'Silver 🥈',
      badge: '🥈 Polymerase Prodigy'
    },
    {
      rank: 6,
      name: 'David Kim',
      username: 'david_nanobio',
      avatar: '⚛️',
      weeklyPoints: 170,
      lifetimePoints: 890,
      accuracy: '83%',
      challengesCompleted: 9,
      tier: 'Silver 🥈',
      badge: '🥈 Polymerase Prodigy'
    },
    {
      rank: 7,
      name: 'Aisha Al-Mansoor',
      username: 'aisha_pharma',
      avatar: '💊',
      weeklyPoints: 155,
      lifetimePoints: 810,
      accuracy: '84%',
      challengesCompleted: 8,
      tier: 'Silver 🥈',
      badge: '🔥 Primer Annealer'
    },
    {
      rank: 8,
      name: 'Carlos Mendez',
      username: 'carlos_plantbio',
      avatar: '🌿',
      weeklyPoints: 140,
      lifetimePoints: 730,
      accuracy: '81%',
      challengesCompleted: 7,
      tier: 'Bronze 🥉',
      badge: '🔥 Primer Annealer'
    },
    {
      rank: 9,
      name: 'Zoe Tremblay',
      username: 'zoe_virology',
      avatar: '🦠',
      weeklyPoints: 125,
      lifetimePoints: 670,
      accuracy: '80%',
      challengesCompleted: 6,
      tier: 'Bronze 🥉',
      badge: '🥉 Curious Nucleotide'
    },
    {
      rank: 10,
      name: 'Arjun Sharma',
      username: 'arjun_systems',
      avatar: '🕸️',
      weeklyPoints: 110,
      lifetimePoints: 590,
      accuracy: '79%',
      challengesCompleted: 5,
      tier: 'Bronze 🥉',
      badge: '🥉 Curious Nucleotide'
    }
  ];

  // ----------------------------------------------------------------------------
  // 4. DAILY SCIENTIFIC CHALLENGES (Rotating bank of educational questions)
  // ----------------------------------------------------------------------------
  const DAILY_CHALLENGES = [
    {
      id: 'daily_1',
      dateTag: 'Today',
      topic: 'Molecular Biology & Genetics',
      title: 'Taq Polymerase Catalytic Peculiarity',
      question: 'Why does standard Thermus aquaticus (Taq) DNA polymerase leave a single 3\'-adenine (A) nucleotide overhang on PCR products?',
      options: [
        'It possesses intrinsic terminal transferase activity in the absence of a template strand.',
        'It cleaves 5\'-thymine residues on the reverse primer.',
        'It contains a proofreading 3\' to 5\' exonuclease domain that prefers adenine.',
        'It requires ATP rather than dNTPs for synthesis.'
      ],
      correct: 0,
      explanation: 'Taq polymerase possesses a template-independent terminal transferase activity that naturally adds an extra adenosine residue to the 3\' end of double-stranded PCR amplicons, enabling convenient TA cloning into linearized vectors with 3\'-T overhangs.',
      points: 40
    },
    {
      id: 'daily_2',
      dateTag: 'Today',
      topic: 'Genetic Engineering & CRISPR',
      title: 'CRISPR-Cas9 Cleavage Specificity',
      question: 'Which sequence immediately adjacent to the 20-nt guide target is strictly required for SpCas9 endonuclease binding and cleavage?',
      options: [
        'TATA box consensus sequence',
        'Protospacer Adjacent Motif (PAM: 5\'-NGG-3\')',
        'Shine-Dalgarno sequence',
        'Poly-adenylation signal'
      ],
      correct: 1,
      explanation: 'Streptococcus pyogenes Cas9 strictly requires a 5\'-NGG-3\' Protospacer Adjacent Motif (PAM) sequence located immediately 3\' of the target DNA sequence to initiate unwinding and R-loop formation.',
      points: 40
    },
    {
      id: 'daily_3',
      dateTag: 'Today',
      topic: 'Bioprocess Engineering',
      title: 'Volumetric Mass Transfer Rate',
      question: 'Which parameter represents the volumetric oxygen mass transfer coefficient in aerobic bioreactors?',
      options: [
        'kLa (hr^-1 or s^-1)',
        'OUR (mmol/L-hr)',
        'Reynolds Number (Re)',
        'Del Factor (nabla)'
      ],
      correct: 0,
      explanation: 'kLa is the volumetric mass transfer coefficient (combining liquid mass transfer coefficient kL and specific gas-liquid interfacial area a), governing the rate of oxygen dissolution into the liquid broth.',
      points: 40
    }
  ];

  // ----------------------------------------------------------------------------
  // 5. STORAGE & PROFILE HELPER CLASS
  // ----------------------------------------------------------------------------
  class BioBuddyGamification {
    constructor() {
      this.STORAGE_KEY = 'biobuddy_student_profile_v2';
      this.THEME_KEY = 'biobuddy_theme_v2';
      this.profile = this.loadProfile();
      this.initTheme();
    }

    loadProfile() {
      try {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          return Object.assign({}, DEFAULT_PROFILE, parsed);
        }
      } catch (e) {
        console.warn('Could not read profile from localStorage:', e);
      }
      return Object.assign({}, DEFAULT_PROFILE);
    }

    saveProfile() {
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.profile));
      } catch (e) {
        console.warn('Could not save profile to localStorage:', e);
      }
    }

    // --------------------------------------------------------------------------
    // THEME CONTROLLER (Light, Study, Night)
    // --------------------------------------------------------------------------
    initTheme() {
      const saved = localStorage.getItem(this.THEME_KEY) || 'light';
      this.setTheme(saved, false);
    }

    setTheme(themeName, persist = true) {
      const valid = ['light', 'study', 'night'].includes(themeName) ? themeName : 'light';
      document.documentElement.setAttribute('data-theme', valid);
      if (persist) {
        try {
          localStorage.setItem(this.THEME_KEY, valid);
        } catch (e) {}
      }
      // Dispatch custom event for theme change
      window.dispatchEvent(new CustomEvent('biobuddy:themeChanged', { detail: { theme: valid } }));
      return valid;
    }

    getTheme() {
      return document.documentElement.getAttribute('data-theme') || 'light';
    }

    // --------------------------------------------------------------------------
    // POINTS & PROGRESSION
    // --------------------------------------------------------------------------
    addPoints(amount, reason = '') {
      const pts = parseInt(amount, 10) || 0;
      this.profile.lifetimePoints += pts;
      this.profile.weeklyPoints += pts;
      this.checkBadgeUnlocks();
      this.saveProfile();
      window.dispatchEvent(
        new CustomEvent('biobuddy:pointsUpdated', {
          detail: { pointsAdded: pts, newTotal: this.profile.lifetimePoints, reason }
        })
      );
      return this.profile.lifetimePoints;
    }

    recordQuizResult(correctCount, totalQuestions, quizTitle = 'Quiz Challenge') {
      this.profile.quizzesCompleted += 1;
      this.profile.quizzesCorrect += correctCount;
      this.profile.quizzesTotalQuestions += totalQuestions;

      const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
      const pointsEarned = correctCount * 10;
      this.addPoints(pointsEarned, `Completed ${quizTitle}`);

      // Add to recent activity
      this.profile.recentActivity.unshift({
        type: 'quiz',
        title: quizTitle,
        score: `${correctCount}/${totalQuestions} (${accuracy}%)`,
        pointsEarned,
        timestamp: 'Just now'
      });
      if (this.profile.recentActivity.length > 8) {
        this.profile.recentActivity.pop();
      }

      this.checkBadgeUnlocks();
      this.saveProfile();
      return { accuracy, pointsEarned };
    }

    recordActivity(type, title, detail = '', points = 0) {
      if (points > 0) {
        this.addPoints(points, title);
      }
      this.profile.recentActivity.unshift({
        type,
        title,
        detail,
        pointsEarned: points,
        timestamp: 'Just now'
      });
      if (this.profile.recentActivity.length > 8) {
        this.profile.recentActivity.pop();
      }
      this.saveProfile();
    }

    setLastStudied(subjectId, subjectName, topicName = '') {
      this.profile.lastStudiedSubjectId = subjectId;
      this.profile.lastStudiedSubjectName = subjectName;
      this.profile.lastStudiedTopicName = topicName;
      this.saveProfile();
    }

    // --------------------------------------------------------------------------
    // BADGE SYSTEM EVALUATION
    // --------------------------------------------------------------------------
    checkBadgeUnlocks() {
      const unlockedNow = [];
      const currentEarned = new Set(this.profile.earnedBadgeIds || []);

      BADGE_DEFINITIONS.forEach((badge) => {
        if (!currentEarned.has(badge.id)) {
          let meets = false;
          if (badge.id === 'first_quiz' && this.profile.quizzesCompleted >= 1) meets = true;
          if (badge.id === 'streak_3' && this.profile.streakDays >= 3) meets = true;
          if (badge.id === 'streak_7_gold' && this.profile.streakDays >= 7) meets = true;
          if (
            badge.id === 'mcq_master_silver' &&
            this.profile.quizzesCompleted >= 3 &&
            this.getAccuracy() >= 80
          )
            meets = true;
          if (badge.id === 'crown_master' && this.profile.lifetimePoints >= 1500) meets = true;
          if (this.profile.lifetimePoints >= badge.pointsReq) meets = true;

          if (meets) {
            currentEarned.add(badge.id);
            unlockedNow.push(badge);
          }
        }
      });

      this.profile.earnedBadgeIds = Array.from(currentEarned);
      this.saveProfile();

      if (unlockedNow.length > 0) {
        unlockedNow.forEach((badge) => {
          window.dispatchEvent(new CustomEvent('biobuddy:badgeUnlocked', { detail: { badge } }));
        });
      }
      return unlockedNow;
    }

    getAccuracy() {
      if (!this.profile.quizzesTotalQuestions || this.profile.quizzesTotalQuestions === 0) return 85;
      return Math.round((this.profile.quizzesCorrect / this.profile.quizzesTotalQuestions) * 100);
    }

    getBadges() {
      const earnedSet = new Set(this.profile.earnedBadgeIds || []);
      return BADGE_DEFINITIONS.map((badge) => ({
        ...badge,
        earned: earnedSet.has(badge.id)
      }));
    }

    getLeaderboard() {
      // Build a full 10-player list including current user placed dynamically
      const userEntry = {
        rank: 0,
        name: this.profile.displayName + ' (You)',
        username: this.profile.username,
        avatar: this.profile.avatar,
        weeklyPoints: this.profile.weeklyPoints,
        lifetimePoints: this.profile.lifetimePoints,
        accuracy: `${this.getAccuracy()}%`,
        challengesCompleted: this.profile.quizzesCompleted,
        tier: this.profile.lifetimePoints >= 1000 ? 'Platinum 💎' : 'Gold 🥇',
        badge: 'Scholar',
        isCurrentUser: true
      };

      const all = [...MOCK_LEADERBOARD_PLAYERS];
      all.push(userEntry);
      all.sort((a, b) => b.weeklyPoints - a.weeklyPoints);

      // Re-index ranks
      all.forEach((player, index) => {
        player.rank = index + 1;
      });

      return all;
    }

    getCurrentUserRank() {
      const lb = this.getLeaderboard();
      const me = lb.find((p) => p.isCurrentUser);
      return me ? me.rank : 4;
    }

    getDailyChallenge() {
      // Simple rotating challenge based on day of month
      const dayIndex = new Date().getDate() % DAILY_CHALLENGES.length;
      return DAILY_CHALLENGES[dayIndex];
    }

    getStudent() {
      const rank = this.getCurrentUserRank ? this.getCurrentUserRank() : 4;
      const accuracy = this.getAccuracy ? this.getAccuracy() : 85;
      return Object.assign({}, this.profile, {
        rank,
        accuracy,
        lifetimePoints: this.profile.lifetimePoints || 0,
        weeklyPoints: this.profile.weeklyPoints || 0,
        streakDays: this.profile.streakDays || 4,
        avatar: this.profile.avatar || '👩‍🔬'
      });
    }

    awardPoints(amount, reason = '') {
      return this.addPoints(amount, reason);
    }

    awardDailyChallenge(points = 40) {
      this.recordActivity('daily_challenge', 'Completed Daily Scientific Challenge', '', points);
      return points;
    }

    getTopScholars(limit = 10) {
      const lb = this.getLeaderboard();
      return lb.slice(0, limit);
    }

    getRecentActivity() {
      return (this.profile && Array.isArray(this.profile.recentActivity)) ? this.profile.recentActivity : [];
    }
  }

  // Export singleton to global scope
  window.BioBuddyGamification = new BioBuddyGamification();
  window.BIOBUDDY_BADGES = BADGE_DEFINITIONS;
})();
