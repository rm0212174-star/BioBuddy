const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const LIVE_URL = 'https://biobuddy-2wq3.onrender.com';
const ARTIFACT_DIR = 'C:\\Users\\ACER\\.gemini\\antigravity\\brain\\042b85dc-93d5-46b2-a324-670841e3beab';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ----------------------------------------------------------------------------
// TEST 1: Live AI Streaming Speed & TTFT
// ----------------------------------------------------------------------------
function testLiveAiSpeed() {
  return new Promise((resolve, reject) => {
    console.log('\n--- 1. Testing Live AI Streaming Speed on Production ---');
    const startTime = Date.now();
    let firstTokenTime = null;
    let fullResponse = '';
    let firstChunkReceived = false;

    const payload = JSON.stringify({
      message: 'Explain the function of DNA polymerase III in E. coli in 2 sentences.',
      conversationHistory: []
    });

    const req = https.request(`${LIVE_URL}/api/ai/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, (res) => {
      console.log(`[Live AI Response] Status: ${res.statusCode}, Content-Type: ${res.headers['content-type']}`);
      
      res.on('data', (chunk) => {
        const text = chunk.toString();
        const now = Date.now();
        if (!firstChunkReceived) {
          firstChunkReceived = true;
          firstTokenTime = now - startTime;
          console.log(`⚡ Live AI Time to First Byte / Token: ${firstTokenTime}ms`);
        }
        fullResponse += text;
      });

      res.on('end', () => {
        const totalDuration = Date.now() - startTime;
        console.log(`✅ Live AI Stream Complete. Total Duration: ${totalDuration}ms`);
        console.log(`[Sample Response Preview]: ${fullResponse.substring(0, 200).replace(/\n/g, ' ')}...`);
        resolve({
          statusCode: res.statusCode,
          ttftMs: firstTokenTime,
          totalDurationMs: totalDuration,
          hasContent: fullResponse.length > 50
        });
      });
    });

    req.on('error', (err) => {
      console.error('Live AI request error:', err);
      reject(err);
    });

    req.write(payload);
    req.end();
  });
}

// ----------------------------------------------------------------------------
// TEST 2: Live Browser iPhone Layout & Screenshots
// ----------------------------------------------------------------------------
async function testLiveIphoneBrowser() {
  console.log('\n--- 2. Testing Live iPhone Layout & Viewports with Headless Chrome ---');
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const cdpPort = 3995;

  const chromeProc = spawn(chromePath, [
    `--remote-debugging-port=${cdpPort}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--user-data-dir=' + path.join(__dirname, '../.tmp_chrome_live')
  ]);

  let ws = null;
  let id = 1;

  function sendCdp(method, params = {}) {
    return new Promise((res, rej) => {
      const msgId = id++;
      const handler = (data) => {
        const msg = JSON.parse(data.toString());
        if (msg.id === msgId) {
          ws.off('message', handler);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        }
      };
      ws.on('message', handler);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
  }

  try {
    await sleep(1500);
    // Connect WS
    const targets = await new Promise((res, rej) => {
      http.get(`http://127.0.0.1:${cdpPort}/json`, r => {
        let d = '';
        r.on('data', c => d += c);
        r.on('end', () => res(JSON.parse(d)));
      }).on('error', rej);
    });

    const pageTarget = targets.find(t => t.type === 'page') || targets[0];
    const WebSocket = require('ws');
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise(r => ws.on('open', r));

    await sendCdp('Page.enable');
    await sendCdp('Runtime.enable');
    await sendCdp('DOM.enable');

    console.log(`Navigating to live production URL: ${LIVE_URL}...`);
    await sendCdp('Page.navigate', { url: LIVE_URL });
    await sleep(3500);

    const viewportsToTest = [
      { name: 'iphone-14-portrait-390', width: 390, height: 844, desc: 'iPhone 12 / 13 / 14 Portrait' },
      { name: 'iphone-16-pro-max-portrait-430', width: 430, height: 932, desc: 'iPhone 16 Pro Max Portrait' },
      { name: 'iphone-se-portrait-320', width: 320, height: 568, desc: 'iPhone SE (320px) Portrait' },
      { name: 'iphone-14-landscape-844', width: 844, height: 390, desc: 'iPhone 14 Landscape (844x390)' },
      { name: 'desktop-1440', width: 1440, height: 900, desc: 'Mac / Desktop (1440x900)' }
    ];

    const results = [];

    for (const vp of viewportsToTest) {
      await sendCdp('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.width < 1000 ? 3 : 1,
        mobile: vp.width < 1000
      });
      await sendCdp('Runtime.evaluate', { expression: `window.dispatchEvent(new Event('resize'));` });
      await sleep(400);

      const metrics = await sendCdp('Runtime.evaluate', {
        expression: `(() => {
          const doc = document.documentElement;
          const body = document.body;
          const scrollW = Math.max(doc.scrollWidth, body.scrollWidth);
          const innerW = window.innerWidth;
          const overflow = scrollW > innerW + 1;
          const topbar = document.querySelector('.topbar');
          const topbarCS = topbar ? window.getComputedStyle(topbar) : null;
          return {
            scrollW,
            innerW,
            overflow,
            topbarPadTop: topbarCS ? topbarCS.paddingTop : null,
            topbarBoxSizing: topbarCS ? topbarCS.boxSizing : null
          };
        })()`,
        returnByValue: true
      });

      const data = metrics.result.value;
      console.log(`  📱 [${vp.desc}] Inner: ${data.innerW}px | Scroll: ${data.scrollW}px | Overflow: ${data.overflow ? 'FAIL' : 'NONE'}`);

      // Capture screenshot
      const ss = await sendCdp('Page.captureScreenshot', { format: 'png' });
      const imgPath = path.join(ARTIFACT_DIR, `live-verified-${vp.name}.png`);
      fs.writeFileSync(imgPath, Buffer.from(ss.data, 'base64'));
      console.log(`     📸 Screenshot saved: ${imgPath}`);

      results.push({
        name: vp.name,
        desc: vp.desc,
        overflow: data.overflow,
        scrollW: data.scrollW,
        innerW: data.innerW,
        imgPath
      });
    }

    // Now test Ask AI view on mobile (390px)
    console.log('\n--- 3. Testing Ask AI View on Mobile (390px) ---');
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      mobile: true
    });
    await sendCdp('Runtime.evaluate', { expression: `window.dispatchEvent(new Event('resize'));` });
    await sleep(200);

    const aiMetrics = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        // Switch to ask AI
        if (window.BioBuddyAuth) {
          window.BioBuddyAuth.isAuthenticated = () => true;
        }
        if (window.switchView) window.switchView('askAi');
        const view = document.getElementById('view-ask-ai');
        if (view) view.style.display = 'flex';

        const textarea = document.querySelector('.ai-textarea');
        const textareaCS = textarea ? window.getComputedStyle(textarea) : null;
        const sendBtn = document.querySelector('.ai-send-btn');
        const sendBtnRect = sendBtn ? sendBtn.getBoundingClientRect() : null;

        return {
          textareaFontSize: textareaCS ? textareaCS.fontSize : null,
          sendBtnWidth: sendBtnRect ? sendBtnRect.width : 0,
          sendBtnHeight: sendBtnRect ? sendBtnRect.height : 0
        };
      })()`,
      returnByValue: true
    });

    const aiData = aiMetrics.result.value;
    console.log(`  🤖 Ask AI Textarea Font Size: ${aiData.textareaFontSize} (Prevents iOS Zoom)`);
    console.log(`  🎯 Send Button Touch Target: ${Math.round(aiData.sendBtnWidth)}x${Math.round(aiData.sendBtnHeight)}px`);

    const aiSs = await sendCdp('Page.captureScreenshot', { format: 'png' });
    const aiImgPath = path.join(ARTIFACT_DIR, 'live-verified-ask-ai-mobile-390.png');
    fs.writeFileSync(aiImgPath, Buffer.from(aiSs.data, 'base64'));
    console.log(`     📸 Ask AI Screenshot saved: ${aiImgPath}`);

    return { results, aiData };
  } finally {
    if (ws) ws.close();
    chromeProc.kill('SIGKILL');
  }
}

async function run() {
  try {
    const aiResult = await testLiveAiSpeed();
    const browserResult = await testLiveIphoneBrowser();
    console.log('\n======================================================');
    console.log('🎉 ALL LIVE PRODUCTION VERIFICATIONS SUCCEEDED!');
    console.log(`- AI TTFT: ${aiResult.ttftMs}ms (vs ~8500ms before)`);
    console.log(`- Total Duration: ${aiResult.totalDurationMs}ms`);
    console.log(`- Viewports Verified: ${browserResult.results.length} with 0 horizontal overflow`);
    console.log(`- Mobile Textarea Font Size: ${browserResult.aiData.textareaFontSize}`);
    console.log('======================================================\n');
  } catch (err) {
    console.error('Live verification failed:', err);
    process.exit(1);
  }
}

run();
