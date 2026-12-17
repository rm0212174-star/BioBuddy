/**
 * ==============================================================================
 * BioBuddy - Ask BioBuddy AI Scientific Assistant Service
 * File: js/ai-assistant.js
 * 
 * Provides an academic scientific AI tutor specializing across:
 * Biotechnology, Molecular Biology, Genetics, Cell Biology, Biochemistry,
 * Microbiology, Immunology, Bioprocess Engineering, Bioinformatics,
 * Chemistry, Physics, Mathematics, Experimental Design, and Research Methods.
 * 
 * Secure Server-Side Architecture:
 * - Proxies requests through BioBuddy backend (/api/ai/chat).
 * - Never stores secret API keys in browser localStorage or client code.
 * - Dynamic backend discovery (connects seamlessly to localhost:3000).
 * - Multi-turn conversation context for follow-up scientific discussions.
 * - Supports request cancellation (Stop response) and retry actions.
 * - Automatically provides rich educational curriculum answers when server AI is unconfigured.
 * ==============================================================================
 */

(function () {
  'use strict';

  /**
   * Generates or retrieves an isolated client session ID.
   * Ensures guest students on shared networks / campus Wi-Fi are never blocked by each other.
   */
  function getClientSessionId() {
    try {
      if (typeof sessionStorage !== 'undefined') {
        let sid = sessionStorage.getItem('biobuddy_client_session_id');
        if (!sid) {
          sid = 'sid_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
          sessionStorage.setItem('biobuddy_client_session_id', sid);
        }
        return sid;
      }
    } catch (_) {}
    return 'sid_ephemeral_' + Math.random().toString(36).slice(2, 9);
  }

  // Secure Migration: Clean up any old client-side API key if left from previous builds
  try {
    localStorage.removeItem('biobuddy_gemini_api_key');
  } catch (_) {}

  const STORAGE_KEY_MODEL = 'biobuddy_gemini_model';
  const DEFAULT_MODEL = 'gemini-2.5-flash-lite';

  // Migrate deprecated or unverified model preferences
  try {
    const cachedModel = localStorage.getItem(STORAGE_KEY_MODEL);
    if (!cachedModel || cachedModel === 'gemini-2.0-flash' || cachedModel === 'gemini-2.5-flash' || cachedModel === 'gemini-3.6-flash' || cachedModel === 'gemini-3.8-flash') {
      localStorage.setItem(STORAGE_KEY_MODEL, DEFAULT_MODEL);
    }
  } catch (_) {}

  // Curated educational answers for preset scientific inquiries
  const OFFLINE_CURATED_TOPICS = {
    'crispr': {
      title: 'CRISPR-Cas9 Mechanism Step-by-Step',
      content: `### CRISPR-Cas9 Targeted Gene Editing Mechanism

**1. Target Site Recognition & PAM Binding:**
- The Cas9 endonuclease forms a ribonucleoprotein (RNP) complex with a single guide RNA (sgRNA).
- Cas9 scans genomic DNA and specifically recognizes a short **Protospacer Adjacent Motif (PAM)**, typically **5'-NGG-3'** for *Streptococcus pyogenes* Cas9 (SpCas9).
- Recognition of the PAM triggers local duplex melting of the flanking target DNA.

**2. sgRNA:DNA Heteroduplex Annealing:**
- The 20-nucleotide guide spacer sequence of the sgRNA base-pairs with the complementary genomic target strand, forming an R-loop.

**3. Endonucleolytic Double-Strand Cleavage:**
- Cas9 possesses two distinct catalytic endonuclease domains:
  - **HNH domain:** Cleaves the complementary DNA strand (3 nucleotides upstream of the PAM).
  - **RuvC-like domain:** Cleaves the non-complementary DNA strand.
- This results in a clean, blunt **Double-Strand Break (DSB)**.

**4. Endogenous Cellular DNA Repair:**
- **NHEJ (Non-Homologous End Joining):** Error-prone pathway causing insertions/deletions (indels) leading to frameshifts and **gene knockout**.
- **HDR (Homology-Directed Repair):** High-fidelity repair in the presence of an exogenous homologous repair template, enabling **precise gene insertion or base correction**.`
    },
    'qpcr': {
      title: 'Real-Time qPCR & The 2^(-ΔΔCt) Relative Quantification Method',
      content: `### Real-Time qPCR & Relative Quantification ($$2^{-\\Delta\\Delta C_t}$$)

**1. The Cycle Threshold ($C_t$ or $C_q$):**
- The $C_t$ represents the cycle number at which reporter fluorescence exceeds a defined baseline background threshold during the exponential phase of amplification.
- Lower $C_t$ indicates higher initial copy number of target template.

**2. Calculation of $\\Delta C_t$ (Internal Reference Normalization):**
$$\\Delta C_t = C_{t(\\text{target gene})} - C_{t(\\text{reference housekeeping gene, e.g., GAPDH or } 18S)}$$
- This accounts for differences in sample loading, RNA extraction quality, and reverse-transcription efficiency.

**3. Calculation of $\\Delta\\Delta C_t$ (Calibrator / Control Normalization):**
$$\\Delta\\Delta C_t = \\Delta C_{t(\\text{experimental sample})} - \\Delta C_{t(\\text{control/untreated calibrator})}$$

**4. Relative Fold Change in Expression:**
$$\\text{Fold Gene Expression Change} = 2^{-\\Delta\\Delta C_t}$$
- **Key Assumption:** Amplification efficiencies of the target gene and reference gene must be approximately equal and near 100% (slope ≈ -3.32) for the Livak ($2^{-\\Delta\\Delta C_t}$) method.`
    },
    'sequencing': {
      title: 'Sanger Sequencing vs Next-Generation Sequencing (NGS)',
      content: `### Comparison: Sanger Sequencing vs Next-Generation Sequencing (NGS)

| Parameter | Sanger Chain-Termination Sequencing | Next-Generation Sequencing (NGS / SBS) |
| :--- | :--- | :--- |
| **Principle** | Chain termination via 2',3'-dideoxynucleotides (ddNTPs) | Massively parallel cyclic reversible dye terminator sequencing |
| **Throughput** | 1 to 96 capillary reads per run | Millions to billions of reads in parallel (Gigabases to Terabases) |
| **Read Length** | Long reads: 700 – 1000 base pairs | Short reads (Illumina): 50 – 300 bp; Long reads (PacBio/Nanopore): 10kb – 100kb+ |
| **Error Rate** | Very low (gold standard ~99.99%) | ~0.1% per raw read, but overcome by high depth of coverage (e.g. 30x–100x) |
| **Cost Profile** | Economical for single PCR products / plasmids | High capital cost per run, but ultra-low cost per sequenced megabase |
| **Key Use Cases** | Plasmid confirmation, single PCR amplicon validation, cloning checks | Whole genome sequencing (WGS), RNA-seq, metagenomics, liquid biopsies |`
    },
    'lac': {
      title: 'Regulation of the Lac Operon: Negative & Positive Control',
      content: `### Regulatory Control of the *Escherichia coli* *Lac* Operon

The *lac* operon (*lacZ*, *lacY*, *lacA*) is an inducible catabolic operon governed by dual regulatory inputs:

**1. Negative Control (Lactose Availability):**
- **In Absence of Lactose:** The *lacI* repressor constitutively binds the **operator (*lacO*)**, sterically blocking RNA polymerase from transcribing the downstream structural genes. Operon is **OFF**.
- **In Presence of Lactose:** Allolactose (an isomer of lactose produced by basal $\\beta$-galactosidase) acts as an **inducer**. It binds the LacI repressor, inducing a conformational change that causes it to release the operator.

**2. Positive Control (Glucose / Catabolite Repression):**
- **High Glucose:** Adenylyl cyclase is inhibited; cellular cAMP levels are low. The **Catabolite Activator Protein (CAP / CRP)** cannot bind DNA without cAMP. Transcription occurs at basal/low levels.
- **Low / No Glucose:** Adenylyl cyclase is active; cAMP levels surge. cAMP binds CAP, and the cAMP-CAP complex binds the CAP site upstream of the promoter, bending the DNA and recruiting RNA polymerase.

**Summary State Table:**
- *Glucose (+) / Lactose (-)* : Operon **OFF** (Repressed)
- *Glucose (+) / Lactose (+)* : Operon **Low/Basal** (Repressor off, but CAP inactive)
- *Glucose (-) / Lactose (+)* : Operon **MAXIMUM HIGH EXPRESSION** (Repressor off, cAMP-CAP activated!)`
    },
    'buffer': {
      title: 'Molarity & Buffer Preparation Calculation (1M Tris-HCl, pH 8.0)',
      content: `### Buffer Preparation: 1M Tris-HCl Buffer (pH 8.0, 1 Liter)

**1. Molar Mass of Tris Base:**
$$\\text{Formula: } \\text{C}_4\\text{H}_{11}\\text{NO}_3 \\quad | \\quad \\text{Molecular Weight (MW)} = 121.14\\text{ g/mol}$$

**2. Mass Calculation Formula:**
$$\\text{Mass (g)} = \\text{Molarity (mol/L)} \\times \\text{Volume (L)} \\times \\text{Molecular Weight (g/mol)}$$
$$\\text{Mass} = 1.0\\text{ mol/L} \\times 1.0\\text{ L} \\times 121.14\\text{ g/mol} = 121.14\\text{ grams}$$

**3. Standard Laboratory Protocol:**
1. Weigh **121.14 g** of biotechnology-grade Tris base using an analytical balance.
2. Dissolve in approximately **800 mL** of deionized/Milli-Q water in a glass beaker on a magnetic stirrer.
3. Carefully calibrate a pH meter with standard pH 7.0 and 10.0 calibration buffers.
4. Slowly adjust the solution to **pH 8.0** by adding concentrated Hydrochloric Acid (**~42–45 mL of 12M HCl**) dropwise while stirring. *(Caution: Reaction is exothermic; allow temperature to equilibrate to 25°C before final pH adjustment).*
5. Transfer quantitatively to a 1-liter volumetric flask and bring to the final 1.0 L mark with deionized water.
6. Autoclave at 121°C (15 psi) for 20 minutes for sterile storage.`
    },
    'nacl': {
      title: 'Molarity Calculation of Sodium Chloride (NaCl) Solution',
      content: `### Calculation: Molarity of Sodium Chloride (NaCl) Solution

Here is the step-by-step scientific calculation for preparing a sodium chloride solution containing $58.44\\text{ g}$ of $\\text{NaCl}$ in a final solution volume of $2.0\\text{ L}$:

#### Step 1: Calculate molar mass

- **Na:** approximately $22.99\\text{ g/mol}$
- **Cl:** approximately $35.45\\text{ g/mol}$
- **NaCl:** approximately $58.44\\text{ g/mol}$

#### Step 2: Convert mass to moles

$$\\text{Moles} = \\frac{\\text{mass}}{\\text{molar mass}} = \\frac{58.44\\text{ g}}{58.44\\text{ g/mol}} = 1.00\\text{ mol}$$

#### Step 3: Calculate molarity

$$\\text{Molarity} = \\frac{\\text{moles}}{\\text{solution volume}} = \\frac{1.00\\text{ mol}}{2.0\\text{ L}} = 0.50\\text{ mol/L}$$

Final answer: **0.50 M NaCl**

*Note on Laboratory Practice:* The volume of $2.0\\text{ L}$ represents the volume of the entire final solution (brought to volume in a volumetric flask), not merely the amount of water added, because solute dissolution contributes to the final total solution volume.`
    }
  };

  class BioBuddyAIAssistant {
    constructor() {
      this.model = localStorage.getItem(STORAGE_KEY_MODEL) || DEFAULT_MODEL;
      this.history = [];
      this.apiBaseUrl = '';
      this.activeAbortController = null;
      this.lastPrompt = '';
      this.isRequestInProgress = false;
      this.dailyQuotaExhausted = false;
      this.serverStatus = {
        checked: true,
        configured: true,
        online: true,
        dailyQuotaExhausted: false,
        model: this.model,
        rateLimit: { maxPerMinute: 15, windowSeconds: 60 },
        message: 'BioBuddy AI Tutor operational'
      };
      this.allowance = {
        checked: false,
        remaining: 10,
        total: 10,
        used: 0,
        allowed: true,
        message: '10 of 10 questions remaining today'
      };

      // Defer background server discovery until idle to prioritize instant homepage rendering
      if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(() => {
          this.checkServerStatus().catch(() => {});
          this.checkAllowance().catch(() => {});
        });
      } else {
        setTimeout(() => {
          this.checkServerStatus().catch(() => {});
          this.checkAllowance().catch(() => {});
        }, 3000);
      }
    }

    /**
     * Checks the user's daily 10-question AI allowance from /api/ai/allowance.
     * Features in-flight promise sharing and 30-second TTL memoization.
     */
    async checkAllowance() {
      const now = Date.now();
      if (this._lastAllowanceCheck && (now - this._lastAllowanceCheck < 30000) && this.allowance && this.allowance.checked) {
        return this.allowance;
      }
      if (this._inFlightAllowance) {
        return this._inFlightAllowance;
      }

      this._inFlightAllowance = (async () => {
        try {
          await this.resolveApiBaseUrl();
          const headers = { 'Accept': 'application/json' };
          if (typeof window !== 'undefined' && window.BioBuddyAuth) {
            const session = typeof window.BioBuddyAuth.getSession === 'function' ? window.BioBuddyAuth.getSession() : null;
            if (session && session.access_token) {
              headers['Authorization'] = `Bearer ${session.access_token}`;
            }
            const user = typeof window.BioBuddyAuth.getUser === 'function' ? window.BioBuddyAuth.getUser() : null;
            if (user && user.id) {
              headers['x-biobuddy-user-id'] = user.id;
            }
          }

          const res = await fetch(`${this.apiBaseUrl}/api/ai/allowance`, {
            method: 'GET',
            headers
          });

          if (res.ok) {
            const data = await res.json();
            this.allowance = {
              checked: true,
              remaining: typeof data.remaining === 'number' ? data.remaining : 10,
              total: typeof data.total === 'number' ? data.total : 10,
              used: typeof data.used === 'number' ? data.used : 0,
              allowed: data.allowed !== false,
              message: data.message || `${data.remaining || 10} of 10 questions remaining today`,
              date: data.date,
              timeZone: data.timeZone
            };
            this._lastAllowanceCheck = Date.now();

            if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
              window.dispatchEvent(new CustomEvent('biobuddy:aiAllowanceChanged', {
                detail: { ...this.allowance }
              }));
            }
            return this.allowance;
          }
        } catch (_) {}
        return this.allowance;
      })().finally(() => {
        this._inFlightAllowance = null;
      });

      return this._inFlightAllowance;
    }

    getAllowance() {
      return { ...this.allowance };
    }

    /**
     * Resolves the working backend API URL.
     * In browser HTTP/HTTPS environments, immediately returns empty string (same-origin)
     * without making redundant /api/health probes.
     */
    async resolveApiBaseUrl() {
      if (typeof this.apiBaseUrl === 'string' && this.apiBaseUrl !== '') {
        return this.apiBaseUrl;
      }
      if (typeof window !== 'undefined' && window.location) {
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
          this.apiBaseUrl = '';
          return '';
        }
      }

      const candidates = ['http://localhost:3000', 'http://127.0.0.1:3000'];

      for (const base of candidates) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 2000);

          const res = await fetch(`${base}/api/health`, {
            method: 'GET',
            headers: { 'Accept': 'application/json' },
            signal: controller.signal
          });
          clearTimeout(timeoutId);

          if (res.ok) {
            this.apiBaseUrl = base;
            return base;
          }
        } catch (_) {}
      }

      return this.apiBaseUrl || '';
    }

    /**
     * Checks server status endpoint /api/health and /api/ai/status.
     * Features in-flight promise sharing and 60-second TTL memoization.
     */
    async checkServerStatus() {
      const now = Date.now();
      if (this._lastServerStatusCheck && (now - this._lastServerStatusCheck < 60000) && this.serverStatus && this.serverStatus.checked) {
        return this.serverStatus;
      }
      if (this._inFlightServerStatus) {
        return this._inFlightServerStatus;
      }

      this._inFlightServerStatus = (async () => {
        try {
          await this.resolveApiBaseUrl();

          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 4000);

          const res = await fetch(`${this.apiBaseUrl}/api/health`, {
            method: 'GET',
            headers: { 'Accept': 'application/json' },
            signal: controller.signal
          });
          clearTimeout(timeoutId);

          if (res.ok) {
            const healthData = await res.json();
            const dailyExhausted = Boolean(healthData.dailyQuotaExhausted);
            this.dailyQuotaExhausted = dailyExhausted;
            this.serverStatus = {
              checked: true,
              configured: Boolean(healthData.geminiConfigured),
              modelVerified: Boolean(healthData.modelVerified),
              connectivityStatus: healthData.connectivityStatus || (healthData.geminiConfigured ? 'connected' : 'unconfigured'),
              online: true,
              dailyQuotaExhausted: dailyExhausted,
              model: healthData.model || this.model,
              rateLimit: healthData.rateLimit || { maxPerMinute: 15, windowSeconds: 60 },
              message: dailyExhausted
                ? 'Upstream daily Gemini quota reached (offline curriculum and equipment active)'
                : (healthData.connectivityStatus === 'auth_error'
                    ? 'Server AI key authentication failed'
                    : (healthData.geminiConfigured
                        ? `BioBuddy AI Tutor operational (${healthData.model || this.model})`
                        : 'GEMINI_API_KEY is not configured on server'))
            };
            if (healthData.model) {
              this.model = healthData.model;
            }
            this._lastServerStatusCheck = Date.now();
          } else {
            // If health failed, try /api/ai/status
            const statusRes = await fetch(`${this.apiBaseUrl}/api/ai/status`, {
              method: 'GET',
              headers: { 'Accept': 'application/json' }
            });
            if (statusRes.ok) {
              const data = await statusRes.json();
              this.serverStatus = {
                checked: true,
                configured: Boolean(data.configured),
                online: true,
                model: data.model || this.model,
                rateLimit: data.rateLimit || { maxPerMinute: 15, windowSeconds: 60 },
                message: data.message || ''
              };
              this._lastServerStatusCheck = Date.now();
            } else {
              this.serverStatus = {
                checked: true,
                configured: false,
                online: false,
                model: this.model,
                message: `Server returned HTTP ${res.status}`
              };
            }
          }
        } catch (err) {
          this.serverStatus = {
            checked: true,
            configured: false,
            online: false,
            model: this.model,
            message: 'Backend server is not running on port 3000'
          };
        }

        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
          window.dispatchEvent(new CustomEvent('biobuddy:aiStatusChanged', {
            detail: { ...this.serverStatus }
          }));
        }

        return this.serverStatus;
      })().finally(() => {
        this._inFlightServerStatus = null;
      });

      return this._inFlightServerStatus;
    }

    isConfigured() {
      return Boolean(this.serverStatus.configured);
    }

    isDailyQuotaExhausted() {
      return Boolean(this.dailyQuotaExhausted || this.serverStatus.dailyQuotaExhausted);
    }

    isOnline() {
      return Boolean(this.serverStatus.online);
    }

    getServerStatus() {
      return { ...this.serverStatus };
    }

    getModel() {
      return this.model;
    }

    setModel(modelName) {
      this.model = modelName || DEFAULT_MODEL;
      try {
        localStorage.setItem(STORAGE_KEY_MODEL, this.model);
      } catch (_) {}
      window.dispatchEvent(new CustomEvent('biobuddy:aiStatusChanged', {
        detail: { ...this.serverStatus, model: this.model }
      }));
    }

    clearHistory() {
      this.history = [];
      this.stopGeneration();
    }

    newChat() {
      this.clearHistory();
    }

    getHistory() {
      return this.history;
    }

    getLastPrompt() {
      return this.lastPrompt;
    }

    /**
     * Cancels an ongoing generation request if in-flight
     */
    stopGeneration() {
      if (this.activeAbortController) {
        try {
          this.activeAbortController.abort();
        } catch (_) {}
        this.activeAbortController = null;
        this.isRequestInProgress = false;
        return true;
      }
      return false;
    }

    /**
     * Diagnostic test probe to verify server-side AI connection
     */
    async testConnection() {
      try {
        await this.resolveApiBaseUrl();

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 12000);

        const res = await fetch(`${this.apiBaseUrl}/api/ai/test`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!res.ok) {
          return {
            success: false,
            configured: false,
            live: false,
            message: `Server returned HTTP ${res.status}`
          };
        }

        const data = await res.json();
        if (data.configured !== undefined) {
          this.serverStatus.configured = Boolean(data.configured);
          this.serverStatus.online = true;
          window.dispatchEvent(new CustomEvent('biobuddy:aiStatusChanged', { detail: { ...this.serverStatus } }));
        }

        return {
          success: Boolean(data.ok),
          configured: Boolean(data.configured),
          live: Boolean(data.live),
          latencyMs: data.latencyMs,
          message: data.message || data.error || 'Test completed'
        };
      } catch (err) {
        return {
          success: false,
          configured: false,
          live: false,
          message: `Network error: ${err.message}`
        };
      }
    }

    /**
     * Checks if a question matches one of our rich undergraduate topic benchmarks
     */
    findOfflineTopic(query) {
      const q = query.toLowerCase();
      if (q.includes('crispr') || q.includes('cas9')) return OFFLINE_CURATED_TOPICS['crispr'];
      if (q.includes('qpcr') || q.includes('delta-delta') || q.includes('cycle threshold')) return OFFLINE_CURATED_TOPICS['qpcr'];
      if (q.includes('sanger') || q.includes('ngs') || q.includes('sequencing')) return OFFLINE_CURATED_TOPICS['sequencing'];
      if (q.includes('lac operon') || q.includes('allolactose') || q.includes('catabolite repression')) return OFFLINE_CURATED_TOPICS['lac'];
      if (q.includes('nacl') || q.includes('sodium chloride') || (q.includes('58.44') && (q.includes('molar') || q.includes('mass')))) return OFFLINE_CURATED_TOPICS['nacl'];
      if (q.includes('tris') || q.includes('buffer') || q.includes('molarity')) return OFFLINE_CURATED_TOPICS['buffer'];
      return null;
    }

    /**
     * Sends a scientific message to the AI tutor via server-side endpoint.
     * Enforces submission locking to prevent duplicate queries, handles transient rate
     * limits with provider retry-after delays, and detects daily quota exhaustion.
     * @param {string} prompt - User question.
     * @returns {Promise<{text: string, isLive: boolean, isDailyQuota?: boolean, retryable?: boolean, offlineGuide?: boolean, requiresSetup?: boolean}>}
     */
    async ask(prompt, options = {}) {
      const attachments = Array.isArray(options?.attachments) ? options.attachments : [];
      const rawText = typeof prompt === 'string' ? prompt.trim() : '';
      if (!rawText && attachments.length === 0) {
        throw new Error('Please enter a scientific question or attach a file.');
      }
      const trimmed = rawText || 'Please analyze the attached file(s) and explain the scientific details clearly.';

      const onChunk = typeof options?.onChunk === 'function' ? options.onChunk : null;

      // In-flight locking: prevent duplicate parallel submissions with stale-lock auto-recovery
      if (this.isRequestInProgress) {
        const hasTimestamp = typeof this.requestInProgressSince === 'number' && this.requestInProgressSince > 0;
        const elapsed = hasTimestamp ? (Date.now() - this.requestInProgressSince) : 0;
        if (hasTimestamp && elapsed > 30000) {
          console.warn(`[AIAssistant] Stale frontend lock detected (${elapsed}ms). Auto-recovering lock.`);
          this.isRequestInProgress = false;
        } else {
          const busyErr = new Error('A question is already being processed. Please wait for the current response to finish.');
          busyErr.isDuplicate = true;
          throw busyErr;
        }
      }

      this.isRequestInProgress = true;
      this.requestInProgressSince = Date.now();
      this.lastPrompt = trimmed;

      try {
        // Add user prompt to local session history
        this.history.push({
          role: 'user',
          parts: [{ text: trimmed }]
        });

        // Ensure server status is known (only probe if custom external apiBaseUrl is specified)
        if (!this.serverStatus.checked && this.apiBaseUrl !== '') {
          await this.checkServerStatus();
        }

        // Short-circuit if daily quota was already confirmed exhausted
        if (this.isDailyQuotaExhausted()) {
          const curated = attachments.length === 0 ? this.findOfflineTopic(trimmed) : null;
          if (curated) {
            const responseText = `${curated.content}\n\n---\n*💡 **Curated Biotechnology Library:** This answer is served from BioBuddy's offline educational repository while daily Gemini API quota is paused.*`;
            this.history.push({ role: 'model', parts: [{ text: responseText }] });
            return {
              text: responseText,
              isLive: false,
              offlineGuide: true
            };
          }

          const quotaText = `### ⏳ Daily Gemini API Quota Reached\n\nThe daily free-tier query quota for Google Gemini has been exhausted for today (Google AI Studio 500 requests/day project limit).\n\n**What you can do now:**\n- 📚 **Explore Curated Topics:** Try benchmark questions (CRISPR-Cas9, qPCR Delta-Delta Ct, Sanger vs NGS, Lac Operon, 1M Tris Buffer).\n- 🔬 **Browse Equipment Library:** Access all 22 laboratory instruments with diagrams, SOPs, safety guidelines, and viva questions.\n- 🔄 **Quota Reset:** Free-tier limits refresh automatically each day (typically midnight UTC). Automated retries are paused to avoid further API errors.`;
          this.history.push({ role: 'model', parts: [{ text: quotaText }] });
          return {
            text: quotaText,
            isLive: false,
            isDailyQuota: true,
            retryable: false
          };
        }

        // 1. Live Server AI Flow (if server backend is reachable and configured)
        if (this.serverStatus.online && this.serverStatus.configured) {
          const controller = new AbortController();
          this.activeAbortController = controller;
          const timeoutMs = attachments.length > 0 ? 55000 : 28000;
          const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

          try {
            const headers = {
              'Content-Type': 'application/json',
              'Accept': onChunk ? 'text/event-stream, application/json' : 'application/json',
              'x-biobuddy-session-id': getClientSessionId()
            };
            let userId = null;
            if (typeof window !== 'undefined' && window.BioBuddyAuth) {
              const session = typeof window.BioBuddyAuth.getSession === 'function' ? window.BioBuddyAuth.getSession() : null;
              if (session && session.access_token) {
                headers['Authorization'] = `Bearer ${session.access_token}`;
              }
              const user = typeof window.BioBuddyAuth.getUser === 'function' ? window.BioBuddyAuth.getUser() : null;
              if (user && user.id) {
                userId = user.id;
                headers['x-biobuddy-user-id'] = user.id;
              }
            }

            // Compact conversation history payload to prevent token bloat & reduce latency
            const safeHistory = this.history.slice(-6).map(m => {
              if (m.role === 'model') {
                const txt = m.parts?.[0]?.text || '';
                return {
                  role: 'model',
                  parts: [{ text: txt.length > 400 ? txt.slice(0, 400) + '... [truncated for context]' : txt }]
                };
              }
              return m;
            });

            const payloadAttachments = attachments.slice(0, 3).map(att => ({
              name: att.name,
              mimeType: att.mimeType,
              ...(att.data ? { data: att.data } : {}),
              ...(att.textContent ? { textContent: att.textContent } : {})
            }));

            const response = await fetch(`${this.apiBaseUrl}/api/ai/chat`, {
              method: 'POST',
              headers,
              body: JSON.stringify({
                prompt: trimmed,
                model: this.model,
                userId: userId,
                sessionId: getClientSessionId(),
                stream: Boolean(onChunk),
                history: safeHistory,
                ...(payloadAttachments.length > 0 ? { attachments: payloadAttachments } : {})
              }),
              signal: controller.signal
            });

            // Handle real-time Server-Sent Events (SSE) streaming if returned by server
            if (response.ok && response.headers.get('content-type')?.includes('text/event-stream') && response.body) {
              const reader = response.body.getReader();
              const decoder = new TextDecoder('utf-8');
              let buffer = '';
              let fullText = '';
              let modelUsed = this.model;
              let finalAllowance = null;

              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop();

                for (const line of lines) {
                  const trimmedLine = line.trim();
                  if (!trimmedLine || !trimmedLine.startsWith('data:')) continue;
                  const dataStr = trimmedLine.slice(5).trim();
                  if (dataStr === '[DONE]') continue;
                  try {
                    const parsedData = JSON.parse(dataStr);
                    if (parsedData.text && !parsedData.done) {
                      fullText += parsedData.text;
                      if (onChunk) onChunk(parsedData.text, fullText);
                    }
                    if (parsedData.done) {
                      if (parsedData.model) modelUsed = parsedData.model;
                      if (parsedData.allowance) finalAllowance = parsedData.allowance;
                      if (parsedData.text && !fullText) fullText = parsedData.text;
                    }
                    if (parsedData.error) {
                      throw new Error(parsedData.error);
                    }
                  } catch (e) {
                    if (e.message && !e.message.includes('JSON')) throw e;
                  }
                }
              }

              clearTimeout(timeoutId);

              if (finalAllowance) {
                this.allowance = {
                  checked: true,
                  remaining: typeof finalAllowance.remaining === 'number' ? finalAllowance.remaining : 10,
                  total: typeof finalAllowance.total === 'number' ? finalAllowance.total : 10,
                  used: typeof finalAllowance.used === 'number' ? finalAllowance.used : 0,
                  allowed: finalAllowance.remaining > 0,
                  message: finalAllowance.message || `${finalAllowance.remaining} of ${finalAllowance.total} questions remaining today`
                };
                if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
                  window.dispatchEvent(new CustomEvent('biobuddy:aiAllowanceChanged', {
                    detail: { ...this.allowance }
                  }));
                }
              }

              this.history.push({
                role: 'model',
                parts: [{ text: fullText }]
              });

              return {
                text: fullText,
                isLive: true,
                model: modelUsed,
                allowance: this.allowance
              };
            }

            clearTimeout(timeoutId);

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
              if (response.status === 409 || data.error === 'REQUEST_IN_PROGRESS') {
                const busyErr = new Error(data.message || 'A question is already being processed. Please wait for the current response to finish.');
                busyErr.isDuplicate = true;
                throw busyErr;
              }
              if (response.status === 429) {
                // Check if user daily 10-question allowance is exhausted
                if (data.error === 'DAILY_ALLOWANCE_EXCEEDED') {
                  this.allowance = {
                    checked: true,
                    remaining: 0,
                    total: 10,
                    used: 10,
                    allowed: false,
                    message: data.message || "You've used all 10 AI questions for today. Your allowance will renew tomorrow."
                  };
                  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
                    window.dispatchEvent(new CustomEvent('biobuddy:aiAllowanceChanged', {
                      detail: { ...this.allowance }
                    }));
                  }
                  const lockText = `### 🔒 Daily AI Question Limit Reached\n\n**You've used all 10 AI questions for today. Your allowance will renew tomorrow.**\n\n*Your 10-question student allowance refreshes automatically every midnight in the Asia/Kolkata (IST) time zone. In the meantime, you can continue studying using BioBuddy's offline curriculum, question banks, and scientific diagram library.*`;
                  this.history.push({ role: 'model', parts: [{ text: lockText }] });
                  return {
                    text: lockText,
                    isLive: false,
                    isDailyAllowanceLocked: true,
                    retryable: false
                  };
                }

                // Check if upstream provider daily quota represents exhaustion
                if (data.error === 'DAILY_QUOTA_EXCEEDED' || data.quotaType === 'daily') {
                  this.dailyQuotaExhausted = true;
                  this.serverStatus.dailyQuotaExhausted = true;
                  window.dispatchEvent(new CustomEvent('biobuddy:aiQuotaExhausted', {
                    detail: { quotaType: 'daily', message: data.message }
                  }));

                  const quotaText = `### ⏳ Daily Gemini API Quota Reached\n\n${data.message || 'The daily free-tier request limit for Google Gemini has been reached.'}\n\n**What you can do now:**\n- 📚 **Study offline curriculum topics:** Try preset benchmark questions above (CRISPR, qPCR, Sanger vs NGS, Lac operon, Buffer prep).\n- 🔬 **Explore Equipment Library:** Browse all 22 instruments, operating procedures, safety guidelines, and labelled diagrams.\n- 🔄 **Quota Reset:** Quotas refresh automatically at midnight UTC. Automated retries are disabled.`;
                  this.history.push({ role: 'model', parts: [{ text: quotaText }] });

                  return {
                    text: quotaText,
                    isLive: false,
                    isDailyQuota: true,
                    retryable: false
                  };
                }

                // Temporary rate limit (RPM burst limit)
                const retryAfter = data.retryAfter || (response.headers?.get ? parseInt(response.headers.get('Retry-After'), 10) : 15) || 15;
                const rateErr = new Error(data.message || `Rate limit reached. Please wait ${retryAfter}s before asking again.`);
                rateErr.isRateLimit = true;
                rateErr.retryAfter = retryAfter;
                rateErr.retryable = true;
                throw rateErr;
              } else if (response.status === 504 || data.error === 'AI_TIMEOUT') {
                const timeoutErr = new Error(data.message || 'The AI model took too long to generate a response. Please try asking a more focused question or try again shortly.');
                timeoutErr.isTimeout = true;
                timeoutErr.retryable = true;
                throw timeoutErr;
              } else if (response.status === 503) {
                if (data.error === 'GEMINI_NOT_CONFIGURED') {
                  this.serverStatus.configured = false;
                  this.serverStatus.connectivityStatus = 'unconfigured';
                  window.dispatchEvent(new CustomEvent('biobuddy:aiStatusChanged', { detail: { ...this.serverStatus } }));
                  const cfgErr = new Error(data.message || 'Server-side GEMINI_API_KEY is not configured.');
                  cfgErr.isConfigError = true;
                  throw cfgErr;
                } else {
                  this.serverStatus.connectivityStatus = 'temporary_high_demand';
                  window.dispatchEvent(new CustomEvent('biobuddy:aiStatusChanged', { detail: { ...this.serverStatus } }));
                  const retryAfter = data.retryAfter || (response.headers?.get ? parseInt(response.headers.get('Retry-After'), 10) : 5) || 5;
                  const demandErr = new Error(data.message || 'The AI model is currently experiencing high demand (503). Please wait a moment and try again.');
                  demandErr.isHighDemand = true;
                  demandErr.retryAfter = retryAfter;
                  demandErr.retryable = true;
                  throw demandErr;
                }
              } else if (response.status === 502 && data.error === 'AI_AUTH_ERROR') {
                this.serverStatus.connectivityStatus = 'auth_error';
                window.dispatchEvent(new CustomEvent('biobuddy:aiStatusChanged', { detail: { ...this.serverStatus } }));
                const authErr = new Error(data.message || 'Server AI key authentication failed. Please verify the server configuration.');
                authErr.isAuthError = true;
                throw authErr;
              } else {
                throw new Error(data.message || `Server error (${response.status})`);
              }
            } else if (data.ok && data.text) {
              // Update allowance if returned by server
              if (data.allowance) {
                this.allowance = {
                  checked: true,
                  remaining: typeof data.allowance.remaining === 'number' ? data.allowance.remaining : 10,
                  total: typeof data.allowance.total === 'number' ? data.allowance.total : 10,
                  used: typeof data.allowance.used === 'number' ? data.allowance.used : 0,
                  allowed: data.allowance.remaining > 0,
                  message: data.allowance.message || `${data.allowance.remaining} of ${data.allowance.total} questions remaining today`
                };
                if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
                  window.dispatchEvent(new CustomEvent('biobuddy:aiAllowanceChanged', {
                    detail: { ...this.allowance }
                  }));
                }
              }

              // Append assistant response to history
              this.history.push({
                role: 'model',
                parts: [{ text: data.text }]
              });

              return {
                text: data.text,
                isLive: true,
                model: data.model || this.model,
                allowance: this.allowance
              };
            }
          } catch (err) {
            clearTimeout(timeoutId);
            this.history.pop(); // Remove pending question on failed attempt

            if (err.name === 'AbortError') {
              const abortErr = new Error('Generation stopped.');
              abortErr.isAborted = true;
              throw abortErr;
            }
            if (this.serverStatus.configured) {
              const fallbackTopic = this.findOfflineTopic(trimmed);
              if (fallbackTopic) {
                const responseText = `${fallbackTopic.content}\n\n---\n*💡 **Curated Biotechnology Library:** This answer is served from BioBuddy's offline educational repository while live server AI is unavailable.*`;
                this.history.push({ role: 'model', parts: [{ text: responseText }] });
                return {
                  text: responseText,
                  isLive: false,
                  offlineGuide: true
                };
              }
              throw err;
            }
          } finally {
            if (this.activeAbortController === controller) {
              this.activeAbortController = null;
            }
          }
        }

        // 2. Curated Biotechnology Library Fallback
        const curated = this.findOfflineTopic(trimmed);
        if (curated) {
          const responseText = `${curated.content}\n\n---\n*💡 **Curated Biotechnology Library:** This answer is served from BioBuddy's offline educational repository. Live generative responses across custom inquiries require the server administrator to configure \`GEMINI_API_KEY\` in \`.env\`.*`;
          this.history.push({
            role: 'model',
            parts: [{ text: responseText }]
          });
          return {
            text: responseText,
            isLive: false,
            offlineGuide: true
          };
        }

        // 3. Honest Setup-Required Message
        this.history.pop();

        const setupRequiredMessage = `### ⚙️ Server-Side AI Configuration Required

Live generative tutoring across arbitrary scientific inquiries requires the server administrator to configure a **Google Gemini API Key** on the hosting environment.

**🔒 Privacy & Security First:**
BioBuddy is built for public student use. Visitors are **never asked** to enter private API keys into browser storage. All generative AI processing is secured through server-side environment variables.

**For Server Administrators:**
1. In the BioBuddy project folder, copy \`.env.example\` to \`.env\` (or set environment variables on your host).
2. Set \`GEMINI_API_KEY=your_key_here\` with a key from [Google AI Studio](https://aistudio.google.com/).
3. Start or restart the server (\`npm start\`).
4. Click **⚙️ Settings** > **Test Server AI** to verify. Complete deployment instructions are in \`AI_SETUP.md\`.

**Try Curated Scientific Inquiries:**
You can preview BioBuddy right now with verified benchmark topics using the quick chips above:
- **🧬 CRISPR-Cas9 Steps**
- **🔬 qPCR Delta-Delta Ct**
- **🧪 Sanger vs NGS**
- **🧫 Lac Operon Switch**
- **⚖️ 1M Tris Buffer Prep**`;

        return {
          text: setupRequiredMessage,
          isLive: false,
          requiresSetup: true
        };
      } finally {
        this.isRequestInProgress = false;
        this.requestInProgressSince = 0;
      }
    }

    /**
     * Helper to render markdown formatting and scientific equations into clean, textbook-grade HTML.
     * Delegates to BioBuddyScientific central rendering engine with built-in sanitization.
     */
    formatMarkdown(md) {
      if (!md) return '';
      const sci = typeof window !== 'undefined' ? window.BioBuddyScientific : (typeof BioBuddyScientific !== 'undefined' ? BioBuddyScientific : null);
      if (sci && typeof sci.formatMarkdown === 'function') {
        return sci.formatMarkdown(md);
      }
      if (sci && typeof sci.formatText === 'function') {
        return sci.formatText(md, { escapeHtml: true });
      }
      return String(md)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }
  }

  // Export singleton to global window
  window.BioBuddyAIAssistant = new BioBuddyAIAssistant();
})();
