/**
 * ==============================================================================
 * BioBuddy - Persistent AI Chat History & Critical UI Audit Test Suite
 * File: test/ai-chat-history.test.js
 * ==============================================================================
 */

const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

console.log('\n🤖 Starting BioBuddy AI Chat History & Critical UI Test Suite...\n');

let passCount = 0;
let failCount = 0;

function it(desc, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${desc}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${desc}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

async function itAsync(desc, fn) {
  try {
    await fn();
    console.log(`  ✅ PASS: ${desc}`);
    passCount++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${desc}`);
    console.error(`     Error: ${err.message}`);
    failCount++;
  }
}

(async function runTests() {
  const rootDir = path.resolve(__dirname, '..');
  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const styleCss = fs.readFileSync(path.join(rootDir, 'css', 'style.css'), 'utf8');
  const schemaSql = fs.readFileSync(path.join(rootDir, 'supabase-schema.sql'), 'utf8');
  const arcadeJs = fs.readFileSync(path.join(rootDir, 'js', 'arcade-engine.js'), 'utf8');
  const appJs = fs.readFileSync(path.join(rootDir, 'js', 'app.js'), 'utf8');

  // Mock DOM & Storage for BioBuddyAiHistory unit testing
  const mockStorage = new Map();
  global.localStorage = {
    getItem(key) { return mockStorage.get(key) || null; },
    setItem(key, val) { mockStorage.set(key, String(val)); },
    removeItem(key) { mockStorage.delete(key); },
    clear() { mockStorage.clear(); }
  };
  global.window = {
    localStorage: global.localStorage,
    BioBuddyAuth: {
      configured: false,
      client: null,
      getUser: () => null
    }
  };

  const BioBuddyAiHistory = require(path.join(rootDir, 'js', 'ai-history.js'));
  const historyManager = new BioBuddyAiHistory();

  console.log('--- 1. Semantic Title Generation & Hygiene ---');

  it('generateTitle: generates clear concise title from long scientific prompt', () => {
    const longPrompt = 'Explain the difference between Taq DNA polymerase and Pfu polymerase in high-fidelity PCR assays';
    const title = historyManager.generateTitle(longPrompt);
    assert.ok(title.length <= 42, `Title length was ${title.length}`);
    assert.ok(title.endsWith('...'), 'Should end with ellipsis when truncated');
    assert.ok(title.toLowerCase().includes('taq'), 'Should preserve primary topic');
  });

  it('generateTitle: preserves short prompts without truncation', () => {
    const shortPrompt = 'What is CRISPR?';
    const title = historyManager.generateTitle(shortPrompt);
    assert.strictEqual(title, 'What is CRISPR?');
  });

  it('generateTitle: strips markdown prefixes and handles leading punctuation', () => {
    const mdPrompt = '### How does the Lac Operon switch work?';
    const title = historyManager.generateTitle(mdPrompt);
    assert.ok(!title.startsWith('#'), 'Should strip leading markdown header syntax');
    assert.ok(title.includes('Lac Operon'));
  });

  console.log('\n--- 2. Dual-Layer Persistence & Conversation Lifecycle (Local/Guest Mode) ---');

  await itAsync('createConversation & loadConversations in Guest Mode', async () => {
    mockStorage.clear();
    const conv = await historyManager.createConversation('How does real-time qPCR calculate delta-delta Ct?');
    assert.ok(conv && conv.id, 'Should create conversation with valid ID');
    assert.ok(conv.title.includes('qPCR'), 'Should set generated title');

    const list = await historyManager.loadConversations();
    assert.strictEqual(list.length, 1);
    assert.strictEqual(list[0].id, conv.id);
  });

  await itAsync('saveMessage & loadMessages in thread', async () => {
    const convId = historyManager.getActiveConversationId();
    assert.ok(convId, 'Active conversation should be set');

    await historyManager.saveMessage(convId, 'user', 'What is Ct?');
    await historyManager.saveMessage(convId, 'assistant', 'Ct is the cycle threshold at which reporter fluorescence exceeds background.');

    const messages = await historyManager.loadMessages(convId);
    assert.strictEqual(messages.length, 2);
    assert.strictEqual(messages[0].role, 'user');
    assert.strictEqual(messages[0].content, 'What is Ct?');
    assert.strictEqual(messages[1].role, 'model'); // normalized to model
    assert.ok(messages[1].content.includes('cycle threshold'));
  });

  await itAsync('deleteConversation removes thread cleanly', async () => {
    const convId = historyManager.getActiveConversationId();
    const deleted = await historyManager.deleteConversation(convId);
    assert.strictEqual(deleted, true);

    const list = await historyManager.loadConversations();
    assert.strictEqual(list.length, 0);

    const msgs = await historyManager.loadMessages(convId);
    assert.strictEqual(msgs.length, 0);
  });

  console.log('\n--- 3. User Isolation & Daily AI Allowance Safety ---');

  await itAsync('User Isolation: conversations for User A cannot leak to User B', async () => {
    mockStorage.clear();
    let currentMockUser = { id: 'user-alpha-111' };
    global.window.BioBuddyAuth.getUser = () => currentMockUser;

    const convA = await historyManager.createConversation('User Alpha inquiry on Western Blotting');
    const listA = await historyManager.loadConversations();
    assert.strictEqual(listA.length, 1);
    assert.strictEqual(listA[0].id, convA.id);

    // Switch to User B
    currentMockUser = { id: 'user-beta-222' };
    const listB = await historyManager.loadConversations();
    assert.strictEqual(listB.length, 0, 'User B must not see User A conversations');

    const convB = await historyManager.createConversation('User Beta inquiry on Flow Cytometry');
    const listBUpdated = await historyManager.loadConversations();
    assert.strictEqual(listBUpdated.length, 1);
    assert.strictEqual(listBUpdated[0].id, convB.id);

    // Switch back to User A
    currentMockUser = { id: 'user-alpha-111' };
    const listARecheck = await historyManager.loadConversations();
    assert.strictEqual(listARecheck.length, 1);
    assert.strictEqual(listARecheck[0].id, convA.id);
  });

  it('Allowance Protection: history management methods do not touch /api/ai/chat', () => {
    // Inspect source code of js/ai-history.js
    const historyJs = fs.readFileSync(path.join(rootDir, 'js', 'ai-history.js'), 'utf8');
    assert.ok(!historyJs.includes('/api/ai/chat'), 'ai-history.js must NEVER call /api/ai/chat');
    assert.ok(!historyJs.includes('/api/ai/allowance'), 'ai-history.js must NEVER call /api/ai/allowance');
  });

  console.log('\n--- 4. Supabase Schema & Row Level Security (RLS) Verification ---');

  it('supabase-schema.sql defines public.ai_chat_conversations with RLS', () => {
    assert.ok(schemaSql.includes('create table if not exists public.ai_chat_conversations'), 'Missing ai_chat_conversations table');
    assert.ok(schemaSql.includes('alter table public.ai_chat_conversations enable row level security'), 'Missing RLS on ai_chat_conversations');
    assert.ok(schemaSql.includes('Users can select own ai conversations'), 'Missing select RLS policy on conversations');
    assert.ok(schemaSql.includes('Users can insert own ai conversations'), 'Missing insert RLS policy on conversations');
    assert.ok(schemaSql.includes('Users can delete own ai conversations'), 'Missing delete RLS policy on conversations');
  });

  it('supabase-schema.sql defines public.ai_chat_messages with RLS and cascade delete', () => {
    assert.ok(schemaSql.includes('create table if not exists public.ai_chat_messages'), 'Missing ai_chat_messages table');
    assert.ok(schemaSql.includes('references public.ai_chat_conversations(id) on delete cascade'), 'Missing cascade delete on messages');
    assert.ok(schemaSql.includes('alter table public.ai_chat_messages enable row level security'), 'Missing RLS on ai_chat_messages');
    assert.ok(schemaSql.includes('Users can select own ai messages'), 'Missing select RLS policy on messages');
  });

  it('supabase-schema.sql grants explicit least-privilege permissions to authenticated scholars', () => {
    assert.ok(schemaSql.includes('grant select, insert, update, delete on public.ai_chat_conversations to authenticated;'), 'Missing conversations grant');
    assert.ok(schemaSql.includes('grant select, insert, update, delete on public.ai_chat_messages to authenticated;'), 'Missing messages grant');
  });

  console.log('\n--- 5. Daily Puzzle Challenge Alignment & Scrambled Letters ---');

  it('js/arcade-engine.js includes responsive classes and single-column mobile wrapper', () => {
    assert.ok(arcadeJs.includes('class="daily-challenges-wrapper"'), 'Missing daily-challenges-wrapper class');
    assert.ok(arcadeJs.includes('class="daily-challenge-card"'), 'Missing daily-challenge-card class');
    assert.ok(arcadeJs.includes('class="daily-scrambled-letters"'), 'Missing daily-scrambled-letters class');
  });

  it('js/arcade-engine.js implements deterministic anagram scramble that persists across re-renders', () => {
    assert.ok(arcadeJs.includes('scrambledLetters'), 'Missing scrambledLetters in session');
    assert.ok(arcadeJs.includes('origWord'), 'Missing deterministic scramble implementation');
  });

  it('css/style.css defines desktop multi-column and mobile single-column rules for Daily Challenge', () => {
    assert.ok(styleCss.includes('.daily-challenges-wrapper {'), 'Missing desktop .daily-challenges-wrapper');
    assert.ok(styleCss.includes('grid-template-columns: repeat(2, 1fr)'), 'Desktop must have 2 columns');
    // Mobile query
    const normalizedCss = styleCss.replace(/\r\n/g, '\n');
    assert.ok(normalizedCss.includes('.daily-challenges-wrapper {\n    display: flex !important;\n    flex-direction: column !important;'), 'Mobile must have flex-direction: column !important');
    assert.ok(styleCss.includes('.daily-scrambled-letters {'), 'Missing .daily-scrambled-letters CSS');
  });

  console.log('\n--- 6. Graph Studio Mobile Header & Back Button Alignment ---');

  it('index.html contains dedicated .view-header-back-row in Graph Studio', () => {
    assert.ok(indexHtml.includes('class="view-header-back-bar gs-header-bar"'), 'Missing gs-header-bar');
    assert.ok(indexHtml.includes('<div class="view-header-back-row">'), 'Missing view-header-back-row');
    assert.ok(indexHtml.includes('data-back-to="dashboard"'), 'Missing data-back-to="dashboard"');
  });

  it('css/style.css places back button in its own row and separates actions below heading on mobile', () => {
    assert.ok(styleCss.includes('#view-graph-studio .view-header-back-row'), 'Missing mobile scoped view-header-back-row');
    assert.ok(styleCss.includes('#view-graph-studio .view-header-actions'), 'Missing mobile scoped view-header-actions');
    assert.ok(styleCss.includes('#view-graph-studio #gsPresetSelect'), 'Missing mobile scoped gsPresetSelect');
  });

  console.log('\n--- 7. Full-Screen AI Tutor (ChatGPT-style) & History Drawer UI ---');

  it('index.html includes History button and AI History Drawer markup', () => {
    assert.ok(indexHtml.includes('id="btnOpenAiHistory"'), 'Missing btnOpenAiHistory in header');
    assert.ok(indexHtml.includes('id="aiHistoryDrawer"'), 'Missing aiHistoryDrawer');
    assert.ok(indexHtml.includes('id="aiHistoryList"'), 'Missing aiHistoryList container');
    assert.ok(indexHtml.includes('id="btnDrawerNewChat"'), 'Missing btnDrawerNewChat');
    assert.ok(indexHtml.includes('id="btnClearAllAiHistory"'), 'Missing btnClearAllAiHistory');
    assert.ok(indexHtml.includes('<script src="js/ai-history.js'), 'Missing script tag for ai-history.js in index.html');
  });

  it('css/style.css defines body.ai-tutor-active full-screen mobile experience', () => {
    assert.ok(styleCss.includes('body.ai-tutor-active .app-header-topbar'), 'Missing header hide on mobile');
    assert.ok(styleCss.includes('body.ai-tutor-active .app-footer'), 'Missing footer hide on mobile');
    assert.ok(styleCss.includes('body.ai-tutor-active .mobile-bottom-nav'), 'Missing bottom dock hide on mobile');
    assert.ok(styleCss.includes('#view-ask-ai:not([style*="display: none"])'), 'Missing fixed 100dvh for ask-ai');
    assert.ok(styleCss.includes('.ai-history-drawer {'), 'Missing .ai-history-drawer');
    assert.ok(styleCss.includes('.ai-history-panel {'), 'Missing .ai-history-panel');
  });

  it('js/app.js handles ai-tutor-active toggle, history drawer events, and message saving', () => {
    assert.ok(appJs.includes("document.body.classList.toggle('ai-tutor-active', viewName === 'askAi')"), 'Missing ai-tutor-active toggle in switchView');
    assert.ok(appJs.includes('openAiHistoryDrawer'), 'Missing openAiHistoryDrawer in app.js');
    assert.ok(appJs.includes('loadAndResumeConversation'), 'Missing loadAndResumeConversation in app.js');
    assert.ok(appJs.includes('window.BioBuddyAiHistory.saveMessage'), 'Missing saveMessage call in submitAiQuestion');
  });

  console.log(`\n======================================================`);
  console.log(`AI Chat History & Critical UI Tests Finished: ${passCount} Passed, ${failCount} Failed.`);
  console.log(`======================================================\n`);

  if (failCount > 0) {
    process.exit(1);
  }
})();
