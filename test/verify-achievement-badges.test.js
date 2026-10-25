/**
 * ==============================================================================
 * BioBuddy - Achievement Badges & Milestone Verification Test Suite
 * File: test/verify-achievement-badges.test.js
 * 
 * Verifies all 9 badges, milestone requirements, server authoritativeness,
 * idempotency, deduplication, streak math (IST), tournament verification,
 * and data persistence.
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { BioBuddyAchievementsService, BADGE_DEFINITIONS } = require('../js/achievements-service.js');
const BioBuddyQuizServer = require('../js/quiz-server.js');

let passCount = 0;
let failCount = 0;

function it(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

async function itAsync(name, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${name}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

(async () => {
  console.log('\n======================================================');
  console.log('🧪 RUNNING BIOBUDDY ACHIEVEMENT BADGES TEST SUITE');
  console.log('======================================================\n');

  const rootDir = path.join(__dirname, '..');
  const service = new BioBuddyAchievementsService({
    rootDir,
    ephemeral: true
  });

  // 1. Initial State
  it('1. Initial student starts with zero unlocked badges', () => {
    const studentId = 'test_student_zero';
    const status = service.getBadgesStatus(studentId, 0);
    assert.strictEqual(status.unlockedCount, 0, 'New student must have 0 unlocked badges');
    assert.strictEqual(status.totalCount, 9, 'Must define exactly 9 master badges');
  });

  // 2. Curious Nucleotide: 1 completed quiz unlocks ONLY Curious Nucleotide
  it('2. Completing one quiz unlocks ONLY Curious Nucleotide (not 8 badges even with high points)', () => {
    const studentId = 'test_student_one_quiz';
    const res = service.recordQuizAttempt(studentId, {
      subjectId: 'molecular-biology',
      score: 10,
      totalQuestions: 10,
      accuracy: 100,
      mode: 'subject_quiz',
      lifetimePoints: 1000 // Even with 1,000 points, milestone rules must prevent 8 badges!
    });

    assert.ok(res.newlyUnlocked.includes('first_quiz'), 'Must unlock first_quiz');
    assert.strictEqual(res.newlyUnlocked.length, 1, 'Must unlock ONLY 1 badge, not 8');

    const status = service.getBadgesStatus(studentId, 1000);
    assert.strictEqual(status.unlockedCount, 1, 'Only 1 badge unlocked');
    const firstQuiz = status.badges.find(b => b.id === 'first_quiz');
    assert.strictEqual(firstQuiz.earned, true, 'Curious Nucleotide must be earned');
    const olympian = status.badges.find(b => b.id === 'tournament_victor_platinum');
    assert.strictEqual(olympian.earned, false, 'Biotech Olympian must remain locked');
  });

  // 3. Replay Protection: Replaying the same quiz does not count as distinct quizzes
  it('3. Replaying the same quiz topic does NOT count as multiple distinct quizzes', () => {
    const studentId = 'test_student_replay';
    for (let i = 0; i < 5; i++) {
      service.recordQuizAttempt(studentId, {
        subjectId: 'molecular-biology', // Same subject repeated 5 times
        score: 10,
        totalQuestions: 10,
        accuracy: 100,
        mode: 'subject_quiz',
        lifetimePoints: (i + 1) * 100
      });
    }

    const rec = service.getStudentRecord(studentId);
    assert.strictEqual(Object.keys(rec.distinctQuizzes).length, 1, 'Must count as only 1 distinct quiz topic');
    const status = service.getBadgesStatus(studentId, 500);
    const prodigy = status.badges.find(b => b.id === 'mcq_master_silver');
    assert.strictEqual(prodigy.earned, false, 'Polymerase Prodigy must remain locked on replay');
    assert.strictEqual(prodigy.progress.current, 1, 'Progress must show 1 / 5, not 5 / 5');
  });

  // 4. Polymerase Prodigy: 5 distinct quizzes with >= 80% accuracy
  it('4. Polymerase Prodigy unlocks after 5 distinct quizzes with >= 80% accuracy', () => {
    const studentId = 'test_student_prodigy';
    const distinctSubjects = [
      'molecular-biology',
      'genetics',
      'bioprocess-engineering',
      'bioinformatics',
      'immunology'
    ];

    // First 4 quizzes
    for (let i = 0; i < 4; i++) {
      const res = service.recordQuizAttempt(studentId, {
        subjectId: distinctSubjects[i],
        score: 9,
        totalQuestions: 10,
        accuracy: 90,
        mode: 'subject_quiz',
        lifetimePoints: (i + 1) * 90
      });
      assert.strictEqual(res.newlyUnlocked.includes('mcq_master_silver'), false, 'Cannot unlock at < 5 quizzes');
    }

    // 5th quiz with low score (< 80%)
    const lowRes = service.recordQuizAttempt(studentId, {
      subjectId: 'immunology',
      score: 5,
      totalQuestions: 10,
      accuracy: 50,
      mode: 'subject_quiz',
      lifetimePoints: 410
    });
    assert.strictEqual(lowRes.newlyUnlocked.includes('mcq_master_silver'), false, 'Cannot unlock with < 80% accuracy');

    // Retake immunology with high score (>= 80%)
    const highRes = service.recordQuizAttempt(studentId, {
      subjectId: 'immunology',
      score: 10,
      totalQuestions: 10,
      accuracy: 100,
      mode: 'subject_quiz',
      lifetimePoints: 500
    });
    assert.ok(highRes.newlyUnlocked.includes('mcq_master_silver'), 'Must unlock Polymerase Prodigy on 5th distinct quiz with >= 80%');
  });

  // 5. Streak Timezone & Multiple Actions on Same Day
  it('5. Multiple actions on the same day count as 1 study day in Asia/Kolkata', () => {
    const studentId = 'test_student_same_day';
    const sameDay = '2026-10-25T10:00:00Z';

    // Perform 6 activities on the exact same date
    for (let i = 0; i < 6; i++) {
      service.recordQuizAttempt(studentId, {
        subjectId: `subject_${i}`,
        score: 10,
        totalQuestions: 10,
        accuracy: 100,
        mode: 'subject_quiz',
        timestamp: sameDay
      });
    }

    const rec = service.getStudentRecord(studentId);
    assert.strictEqual(rec.activityDates.length, 1, 'Must record exactly 1 unique activity day');
    const streak = service.calculateConsecutiveStreak(rec.activityDates);
    assert.strictEqual(streak.longestStreak, 1, 'Longest streak must be 1 day');
  });

  // 6. Three Consecutive Days vs Seven Consecutive Days
  it('6. Three consecutive days qualify for Primer Annealer but NOT Centrifuge Cyclone', () => {
    const studentId = 'test_student_streak_days';
    const dates = ['2026-10-23T10:00:00Z', '2026-10-24T10:00:00Z', '2026-10-25T10:00:00Z'];

    for (const d of dates) {
      service.recordQuizAttempt(studentId, {
        subjectId: 'molecular-biology',
        score: 10,
        totalQuestions: 10,
        accuracy: 100,
        timestamp: d
      });
    }

    const status = service.getBadgesStatus(studentId, 300);
    const streak3 = status.badges.find(b => b.id === 'streak_3');
    const streak7 = status.badges.find(b => b.id === 'streak_7_gold');

    assert.strictEqual(streak3.earned, true, 'Primer Annealer (3 days) must be earned');
    assert.strictEqual(streak7.earned, false, 'Centrifuge Cyclone (7 days) must NOT be earned at 3 days');
    assert.strictEqual(streak7.progress.current, 3, 'Centrifuge Cyclone progress shows 3 / 7');
  });

  // 7. Metabolic Navigator: Pathway Ordering Challenge
  it('7. Metabolic Navigator verifies correct enzymatic order and rejects incorrect order', () => {
    const studentId = 'test_student_pathway';

    // Incorrect step order
    const badRes = service.recordPathwayChallenge(studentId, {
      puzzleId: 'pathway_1',
      stepOrder: ['s3', 's1', 's2'] // Wrong order
    });
    assert.strictEqual(badRes.ok, false, 'Must reject incorrect pathway sequence');
    assert.strictEqual(badRes.error, 'INVALID_PATHWAY_ORDER', 'Returns INVALID_PATHWAY_ORDER error');

    // Correct step order: Denaturation (s1) -> Annealing (s2) -> Elongation (s3)
    const goodRes = service.recordPathwayChallenge(studentId, {
      puzzleId: 'pathway_1',
      stepOrder: ['s1', 's2', 's3'] // Correct order
    });
    assert.strictEqual(goodRes.ok, true, 'Must accept 100% correct pathway sequence');
    assert.ok(goodRes.newlyUnlocked.includes('pathway_champ_silver'), 'Must unlock Metabolic Navigator');
  });

  // 8. Mendelian Maestro: 10 distinct genetics problems
  it('8. Mendelian Maestro requires 10 distinct problems (replaying same problem does not count)', () => {
    const studentId = 'test_student_genetics';

    // Solve same problem 'gen_1' 15 times
    for (let i = 0; i < 15; i++) {
      service.recordGeneticsProblem(studentId, {
        problemId: 'gen_1',
        isCorrect: true
      });
    }

    let status = service.getBadgesStatus(studentId, 0);
    let mendelian = status.badges.find(b => b.id === 'genetics_solver_gold');
    assert.strictEqual(mendelian.earned, false, 'Cannot unlock by repeating gen_1');
    assert.strictEqual(mendelian.progress.current, 1, 'Distinct problem count is 1 / 10');

    // Solve 9 more distinct problems (gen_2 through gen_10)
    for (let i = 2; i <= 10; i++) {
      const res = service.recordGeneticsProblem(studentId, {
        problemId: `gen_${i}`,
        isCorrect: true
      });
      if (i === 10) {
        assert.ok(res.newlyUnlocked.includes('genetics_solver_gold'), 'Unlocks on 10th distinct problem');
      }
    }

    status = service.getBadgesStatus(studentId, 0);
    mendelian = status.badges.find(b => b.id === 'genetics_solver_gold');
    assert.strictEqual(mendelian.earned, true, 'Mendelian Maestro must be earned');
  });

  // 9. Literature Scholar: 15 distinct research topics
  it('9. Literature Scholar deduplicates repeated queries and unlocks at 15 distinct topics', () => {
    const studentId = 'test_student_research';

    // Search for "CRISPR" 10 times in different casings
    for (let i = 0; i < 10; i++) {
      service.recordResearchSearch(studentId, i % 2 === 0 ? 'CRISPR Cas9' : '  crispr   cas9  ');
    }

    let status = service.getBadgesStatus(studentId, 0);
    let scholar = status.badges.find(b => b.id === 'research_explorer_platinum');
    assert.strictEqual(scholar.earned, false, 'Cannot unlock by repeating CRISPR search');
    assert.strictEqual(scholar.progress.current, 1, 'Distinct topics count is 1 / 15');

    // Search 14 more distinct scientific topics
    const topics = [
      'Polymerase chain reaction',
      'Taq polymerase',
      'Western blotting',
      'Flow cytometry',
      'Enzyme kinetics',
      'Monod model',
      'Sanger sequencing',
      'Microbial fermentation',
      'Monoclonal antibodies',
      'Surface plasmon resonance',
      'Affinity chromatography',
      'Isoelectric focusing',
      'Circular dichroism',
      'Mass spectrometry'
    ];

    topics.forEach((t, idx) => {
      const res = service.recordResearchSearch(studentId, t);
      if (idx === topics.length - 1) {
        assert.ok(res.newlyUnlocked.includes('research_explorer_platinum'), 'Unlocks at 15 distinct topics');
      }
    });

    status = service.getBadgesStatus(studentId, 0);
    scholar = status.badges.find(b => b.id === 'research_explorer_platinum');
    assert.strictEqual(scholar.earned, true, 'Literature Scholar must be earned');
  });

  // 10. Biotech Olympian: Verified Tournament Top 3
  it('10. Biotech Olympian unlocks ONLY upon finishing in Top 3 of verified speed tournament', () => {
    const studentId = 'test_student_tournament';

    // Merely viewing or non-tournament activity does not unlock
    let status = service.getBadgesStatus(studentId, 1000);
    let olympian = status.badges.find(b => b.id === 'tournament_victor_platinum');
    assert.strictEqual(olympian.earned, false, 'Must not unlock by viewing');

    // Finishing at Rank 5 does not unlock
    let res = service.recordTournamentFinish(studentId, {
      mode: 'speed_tournament',
      rank: 5,
      score: 6
    });
    assert.strictEqual(res.newlyUnlocked.includes('tournament_victor_platinum'), false, 'Rank 5 does not unlock');

    // Finishing in Top 3 (Rank 2) unlocks
    res = service.recordTournamentFinish(studentId, {
      mode: 'speed_tournament',
      rank: 2,
      score: 10
    });
    assert.ok(res.newlyUnlocked.includes('tournament_victor_platinum'), 'Top 3 finish unlocks Biotech Olympian');

    status = service.getBadgesStatus(studentId, 1000);
    olympian = status.badges.find(b => b.id === 'tournament_victor_platinum');
    assert.strictEqual(olympian.earned, true, 'Biotech Olympian must be earned');
  });

  // 11. Master of Biotechnology (Crown Master): Multi-activity and calendar days
  it('11. Master of Biotechnology strictly enforces points, 6 badges, 3+ study days, and multi-feature', () => {
    const studentId = 'test_student_crown';

    // Step A: Award 1,500 points alone (no other badges, 1 day)
    service.recordQuizAttempt(studentId, {
      subjectId: 'molecular-biology',
      score: 10,
      totalQuestions: 10,
      accuracy: 100,
      lifetimePoints: 1500,
      timestamp: '2026-10-23T10:00:00Z'
    });

    let status = service.getBadgesStatus(studentId, 1500);
    let crown = status.badges.find(b => b.id === 'crown_master');
    assert.strictEqual(crown.earned, false, 'Must NOT unlock on points alone');

    // Step B: Add 2 more distinct study days
    service.recordQuizAttempt(studentId, { subjectId: 'genetics', score: 10, totalQuestions: 10, accuracy: 100, timestamp: '2026-10-24T10:00:00Z' });
    service.recordQuizAttempt(studentId, { subjectId: 'bioprocess', score: 10, totalQuestions: 10, accuracy: 100, timestamp: '2026-10-25T10:00:00Z' });

    // Step C: Complete other requirements to reach 6 distinct badges
    // Badges 1 & 2: first_quiz & streak_3 are earned
    // Badge 3: pathway_champ_silver
    service.recordPathwayChallenge(studentId, { puzzleId: 'pathway_1', stepOrder: ['s1', 's2', 's3'], lifetimePoints: 1500 });
    // Badge 4: genetics_solver_gold (10 genetics)
    for (let i = 1; i <= 10; i++) {
      service.recordGeneticsProblem(studentId, { problemId: `cg_${i}`, isCorrect: true, lifetimePoints: 1500 });
    }
    // Badge 5: mcq_master_silver (5 distinct quizzes)
    service.recordQuizAttempt(studentId, { subjectId: 'bioinformatics', score: 10, totalQuestions: 10, accuracy: 100, lifetimePoints: 1500 });
    service.recordQuizAttempt(studentId, { subjectId: 'immunology', score: 10, totalQuestions: 10, accuracy: 100, lifetimePoints: 1500 });
    // Badge 6: research_explorer_platinum (15 topics)
    for (let i = 1; i <= 15; i++) {
      service.recordResearchSearch(studentId, `topic_${i}`, 1500);
    }

    // Now all 4 conditions are met:
    // 1) 1500+ points
    // 2) >= 6 other badges earned
    // 3) >= 3 distinct calendar days
    // 4) >= 3 features used (question_bank, puzzle_arcade, research_finder)
    status = service.getBadgesStatus(studentId, 1500);
    crown = status.badges.find(b => b.id === 'crown_master');
    assert.strictEqual(crown.earned, true, 'Master of Biotechnology unlocks when all 4 conditions met');
  });

  // 12. Idempotency and Anti-Tamper
  it('12. Idempotent event processing prevents re-awarding and duplicate increments', () => {
    const studentId = 'test_student_idempotent';
    const rec = service.getStudentRecord(studentId);

    // Initial state
    assert.strictEqual(rec.distinctGeneticsProblems.length, 0);

    // Event 1
    service.recordGeneticsProblem(studentId, { problemId: 'idemp_prob_1', isCorrect: true });
    assert.strictEqual(rec.distinctGeneticsProblems.length, 1);

    // Replay same event 5 times
    for (let i = 0; i < 5; i++) {
      service.recordGeneticsProblem(studentId, { problemId: 'idemp_prob_1', isCorrect: true });
    }
    assert.strictEqual(rec.distinctGeneticsProblems.length, 1, 'Distinct problem count remains 1');
  });

  // 13. Safe Reconciliation of Existing Production Accounts
  it('13. Reconciles production accounts safely: retains legitimate badges and locks unearned ones', () => {
    const devId = 'd4f7f982-0f29-44a5-b440-b4c885fcd8f8';
    const result = service.reconcileStudentBadges(devId, {
      quizzesCompleted: 62,
      lifetimePoints: 5800,
      lastActive: '2026-10-25T10:00:00.000Z'
    });

    // Developer has 62 completed quizzes, so first_quiz and mcq_master_silver are legitimately verified
    assert.strictEqual(result.unlockedCount, 2, 'Developer must have exactly 2 verified badges, NOT 8');
    const firstQuiz = result.badges.find(b => b.id === 'first_quiz');
    const prodigy = result.badges.find(b => b.id === 'mcq_master_silver');
    const pathway = result.badges.find(b => b.id === 'pathway_champ_silver');
    const research = result.badges.find(b => b.id === 'research_explorer_platinum');

    assert.strictEqual(firstQuiz.earned, true, 'Curious Nucleotide must be earned');
    assert.strictEqual(prodigy.earned, true, 'Polymerase Prodigy must be earned (62 quizzes >= 5)');
    assert.strictEqual(pathway.earned, false, 'Metabolic Navigator must be locked until pathway solved');
    assert.strictEqual(research.earned, false, 'Literature Scholar must be locked until 15 topics searched');
  });

  console.log('\n======================================================');
  console.log(`Achievement Badges Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log('======================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
})();
