/**
 * Detailed browser performance measurement using Chrome/Edge CDP
 */
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const WebSocket = require('ws');

function findBrowserBinary() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (fs.existsSync(edgePath)) return edgePath;
  if (fs.existsSync(chromePath)) return chromePath;
  throw new Error('No browser executable found.');
}

async function runBrowserPerf(isMobile = true) {
  const browserBin = findBrowserBinary();
  const cdpPort = 9535;
  const tmpProfile = path.join(__dirname, '../.tmp_perf_browser_' + (isMobile ? 'mobile' : 'desktop'));
  try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch (_) {}

  const browserProcess = spawn(browserBin, [
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${tmpProfile}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    isMobile ? '--window-size=390,844' : '--window-size=1440,900'
  ], { stdio: 'ignore' });

  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
    const pages = await listRes.json();
    const wsUrl = pages[0].webSocketDebuggerUrl;
    const ws = new WebSocket(wsUrl);

    await new Promise((res, rej) => {
      ws.on('open', res);
      ws.on('error', rej);
    });

    let msgId = 1;
    function send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const handler = (data) => {
          try {
            const parsed = JSON.parse(data);
            if (parsed.id === id) {
              ws.off('message', handler);
              if (parsed.error) reject(new Error(parsed.error.message));
              else resolve(parsed.result);
            }
          } catch (_) {}
        };
        ws.on('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    const networkRequests = [];
    ws.on('message', (data) => {
      try {
        const parsed = JSON.parse(data);
        if (parsed.method === 'Network.requestWillBeSent') {
          networkRequests.push({
            url: parsed.params.request.url,
            method: parsed.params.request.method,
            startTime: parsed.params.timestamp,
            type: parsed.params.type
          });
        }
      } catch (_) {}
    });

    await send('Network.enable');
    await send('Page.enable');
    await send('Performance.enable');

    if (isMobile) {
      await send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 3,
        mobile: true
      });
      await send('Emulation.setUserAgentOverride', {
        userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
      });
    }

    const navStart = performance.now();
    await send('Page.navigate', { url: 'https://biobuddy-2wq3.onrender.com/' });

    // Wait for loadEventFired or timeout
    await new Promise(r => setTimeout(r, 6000));

    // Measure timing metrics from within the page
    const perfTiming = await send('Runtime.evaluate', {
      expression: `(function() {
        const nav = performance.getEntriesByType('navigation')[0] || {};
        const paint = performance.getEntriesByType('paint');
        const fcp = paint.find(p => p.name === 'first-contentful-paint');
        const dashboard = document.getElementById('view-dashboard');
        const isDashboardVisible = dashboard && dashboard.style.display !== 'none';
        const openingScreen = document.getElementById('appOpeningScreen');

        return {
          responseEnd: nav.responseEnd || 0,
          domInteractive: nav.domInteractive || 0,
          domContentLoaded: nav.domContentLoadedEventEnd || 0,
          loadEvent: nav.loadEventEnd || 0,
          fcp: fcp ? fcp.startTime : 0,
          isDashboardVisible,
          hasOpeningScreen: Boolean(openingScreen),
          totalResources: performance.getEntriesByType('resource').length,
          resourceBreakdown: performance.getEntriesByType('resource').map(r => ({
            name: r.name.split('/').pop().split('?')[0],
            duration: Math.round(r.duration),
            size: r.transferSize || 0
          }))
        };
      })()`,
      returnByValue: true
    });

    const elapsed = Math.round(performance.now() - navStart);
    ws.close();

    return {
      mode: isMobile ? 'Mobile (390px Pixel 7)' : 'Desktop (1440px)',
      elapsedMs: elapsed,
      totalNetworkRequests: networkRequests.length,
      metrics: perfTiming.result ? perfTiming.result.value : (perfTiming.value || {})
    };
  } finally {
    browserProcess.kill('SIGKILL');
  }
}

async function run() {
  console.log('Testing Desktop performance...');
  const desktop = await runBrowserPerf(false);
  console.log('\n--- DESKTOP RESULTS ---');
  console.log(`DOMContentLoaded: ${Math.round(desktop.metrics.domContentLoaded)}ms`);
  console.log(`FCP: ${Math.round(desktop.metrics.fcp)}ms`);
  console.log(`Total Resources: ${desktop.metrics.totalResources}`);
  console.log(`Dashboard Visible: ${desktop.metrics.isDashboardVisible}`);

  console.log('\nTesting Mobile performance...');
  const mobile = await runBrowserPerf(true);
  console.log('\n--- MOBILE RESULTS ---');
  console.log(`DOMContentLoaded: ${Math.round(mobile.metrics.domContentLoaded)}ms`);
  console.log(`FCP: ${Math.round(mobile.metrics.fcp)}ms`);
  console.log(`Total Resources: ${mobile.metrics.totalResources}`);
  console.log(`Dashboard Visible: ${mobile.metrics.isDashboardVisible}`);

  // Sort resources by size and duration
  const sortedResources = (mobile.metrics.resourceBreakdown || []).sort((a, b) => b.duration - a.duration);
  console.log('\nTop 15 Slowest Resources on Mobile:');
  sortedResources.slice(0, 15).forEach(r => {
    console.log(`  - ${r.name.padEnd(30)}: ${r.duration}ms (${Math.round(r.size / 1024)} KB)`);
  });
}

run().catch(console.error);
