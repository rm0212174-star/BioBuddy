/**
 * BioBuddy - Poll and Verify Render Production Deployment of Exam Answer Input Commit 93fe68d
 * File: test/poll-answer-input-deploy.js
 */

const targetCommit = '93fe68d';
const liveUrl = 'https://biobuddy-2wq3.onrender.com';

async function checkDeployment() {
  const t = Date.now();
  try {
    const [cssRes, jsRes, qotdRes, healthRes] = await Promise.all([
      fetch(`${liveUrl}/css/style.css?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/js/exam-prep.js?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/api/exams/qotd?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(`${liveUrl}/api/health?_t=${t}`, { headers: { 'Cache-Control': 'no-cache' } })
    ]);

    if (!cssRes.ok || !jsRes.ok || !qotdRes.ok || !healthRes.ok) {
      console.log(`[HTTP Status] CSS: ${cssRes.status}, JS: ${jsRes.status}, QOTD: ${qotdRes.status}, Health: ${healthRes.status}`);
      return false;
    }

    const css = await cssRes.text();
    const js = await jsRes.text();
    const qotd = await qotdRes.json();
    const health = await healthRes.json();

    const hasNatCss = css.includes('.nat-field-label') && css.includes('.qotd-nat-box');
    const hasNatJs = js.includes('qotdNatInput') && js.includes('updatePaletteButton');
    const hasQotdTolerance = qotd.ok && qotd.question && (
      qotd.question.type !== 'NAT' || (Array.isArray(qotd.question.toleranceRange) && qotd.question.toleranceRange.length === 2)
    );

    console.log(`[Features] hasNatCss: ${hasNatCss}, hasNatJs: ${hasNatJs}, hasQotdTolerance: ${hasQotdTolerance}, health: ${health.status}`);

    return hasNatCss && hasNatJs && hasQotdTolerance;
  } catch (err) {
    console.log('Fetch error:', err.message);
    return false;
  }
}

async function loop() {
  console.log(`Polling Render production for deployment of commit ${targetCommit}...`);
  const maxAttempts = 45; // 45 * 10s = ~7.5 minutes
  for (let i = 1; i <= maxAttempts; i++) {
    console.log(`[Attempt ${i}/${maxAttempts}] Checking ${liveUrl} ...`);
    const deployed = await checkDeployment();
    if (deployed) {
      console.log('\n======================================================');
      console.log(`🎉 Render live deployment verified for commit ${targetCommit}!`);
      console.log('======================================================\n');
      process.exit(0);
    }
    await new Promise(r => setTimeout(r, 10000));
  }
  console.error(`Timed out waiting for Render deployment of commit ${targetCommit}`);
  process.exit(1);
}

loop();
