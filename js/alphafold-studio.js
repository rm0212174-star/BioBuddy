/**
 * ==============================================================================
 * BioBuddy - AlphaFold Studio (Protein Structure Analysis)
 * File: js/alphafold-studio.js
 *
 * Connects to BioBuddy's authenticated AlphaFold DB / UniProt endpoints:
 * - GET /api/alphafold/search?q=...
 * - GET /api/alphafold/entry/:accession
 * - GET /api/alphafold/file?url=...
 *
 * Renders interactive 3D protein structures via 3Dmol.js coloured by real
 * per-residue pLDDT confidence scores, plus genuine pLDDT & PAE canvases.
 * ==============================================================================
 */

(function (root) {
  'use strict';

  const PLDDT_COLORS = {
    veryHigh: '#0053d6', // > 90
    confident: '#65cbf3', // 70 - 90
    low: '#ffdb13', // 50 - 70
    veryLow: '#ff7d45' // < 50
  };

  function getPlddtColor(score) {
    if (score >= 90) return PLDDT_COLORS.veryHigh;
    if (score >= 70) return PLDDT_COLORS.confident;
    if (score >= 50) return PLDDT_COLORS.low;
    return PLDDT_COLORS.veryLow;
  }

  function getPlddtLabel(score) {
    if (score >= 90) return 'Very high (pLDDT ≥ 90)';
    if (score >= 70) return 'Confident (70 ≤ pLDDT < 90)';
    if (score >= 50) return 'Low (50 ≤ pLDDT < 70)';
    return 'Very low (pLDDT < 50)';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  class AlphaFoldStudioController {
    constructor() {
      this.viewer = null;
      this.currentModel = null;
      this.currentPdbText = '';
      this.currentPlddt = null; // { residueNumber: [], confidenceScore: [], confidenceCategory: [] }
      this.currentPae = null; // { predicted_aligned_error: [][], max_predicted_aligned_error }
      this.reprMode = 'cartoon';
      this.showSurface = false;
      this.isSpinning = false;
      this.selectedResidue = null;
      this.initialized = false;
    }

    getAuthHeaders() {
      const headers = {};
      if (root.BioBuddyAuth && typeof root.BioBuddyAuth.getToken === 'function') {
        const token = root.BioBuddyAuth.getToken();
        if (token) headers['Authorization'] = `Bearer ${token}`;
      }
      return headers;
    }

    async fetchAuthJson(url) {
      const res = await fetch(url, { headers: this.getAuthHeaders() });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.message || `Request failed (${res.status})`);
      }
      return data;
    }

    async fetchAuthText(url) {
      const res = await fetch(url, { headers: this.getAuthHeaders() });
      if (!res.ok) {
        throw new Error(`Failed loading file (${res.status})`);
      }
      return res.text();
    }

    async fetchAuthJsonDirect(url) {
      const res = await fetch(url, { headers: this.getAuthHeaders() });
      if (!res.ok) {
        throw new Error(`Failed loading confidence data (${res.status})`);
      }
      return res.json();
    }

    init() {
      if (this.initialized) return;
      this.initialized = true;

      const searchForm = document.getElementById('afSearchForm');
      const searchInput = document.getElementById('afSearchInput');
      const btnReprCartoon = document.getElementById('afReprCartoonBtn');
      const btnReprStick = document.getElementById('afReprStickBtn');
      const btnSurface = document.getElementById('afSurfaceToggleBtn');
      const btnSpin = document.getElementById('afSpinToggleBtn');
      const btnResetView = document.getElementById('afResetViewBtn');
      const resGoBtn = document.getElementById('afResidueGoBtn');
      const resInput = document.getElementById('afResidueInput');

      if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const q = (searchInput ? searchInput.value : '').trim();
          if (q) this.runSearch(q);
        });
      }

      document.querySelectorAll('.af-example-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const acc = chip.getAttribute('data-af-acc');
          if (searchInput && acc) searchInput.value = acc;
          if (acc) this.loadEntry(acc);
        });
      });

      if (btnReprCartoon) {
        btnReprCartoon.addEventListener('click', () => {
          this.reprMode = 'cartoon';
          this.applyViewerStyle();
        });
      }
      if (btnReprStick) {
        btnReprStick.addEventListener('click', () => {
          this.reprMode = 'stick';
          this.applyViewerStyle();
        });
      }
      if (btnSurface) {
        btnSurface.addEventListener('click', () => {
          this.showSurface = !this.showSurface;
          btnSurface.classList.toggle('active', this.showSurface);
          this.applyViewerStyle();
        });
      }
      if (btnSpin) {
        btnSpin.addEventListener('click', () => {
          this.isSpinning = !this.isSpinning;
          btnSpin.classList.toggle('active', this.isSpinning);
          if (this.viewer) this.viewer.spin(this.isSpinning ? 'y' : false);
        });
      }
      if (btnResetView) {
        btnResetView.addEventListener('click', () => {
          this.selectedResidue = null;
          this.applyViewerStyle();
          if (this.viewer) this.viewer.zoomTo();
        });
      }
      if (resGoBtn && resInput) {
        resGoBtn.addEventListener('click', () => {
          const n = parseInt(resInput.value, 10);
          if (n > 0) this.highlightResidue(n);
        });
      }
    }

    setStatus(msg, type = 'info') {
      const box = document.getElementById('afStatusBanner');
      if (!box) return;
      if (!msg) {
        box.style.display = 'none';
        box.textContent = '';
        return;
      }
      box.style.display = 'flex';
      box.className = `af-status-banner af-status-${type}`;
      box.textContent = msg;
    }

    /**
     * Handles incoming protein sequences transferred from Sequence Lab.
     */
    receiveFromSequenceLab(rawInput) {
      this.init();
      const raw = String(rawInput || '').trim();
      const searchInput = document.getElementById('afSearchInput');

      if (!raw) {
        this.setStatus('Paste a UniProt accession, protein name, or amino acid sequence to begin.', 'info');
        return;
      }

      const body = raw.replace(/^>.*$/gm, '').replace(/\s+/g, '').toUpperCase();
      if (body.length >= 20 && /^[ATGCNU]+$/.test(body)) {
        this.setStatus('DNA/RNA sequence detected. AlphaFold models protein amino acid sequences — translate your DNA in Sequence Lab first.', 'error');
        return;
      }

      // Extract UniProt accession or protein/gene hint from FASTA header if present
      const headerMatch = raw.match(/^>([^\r\n]+)/);
      if (headerMatch) {
        const hdr = headerMatch[1].trim();
        const pipeAcc = hdr.match(/\|([OPQ][0-9][A-Z0-9]{3}[0-9]|[A-NR-Z][0-9](?:[A-Z][A-Z0-9]{2}[0-9]){1,2})\|/i);
        if (pipeAcc) {
          if (searchInput) searchInput.value = pipeAcc[1];
          this.loadEntry(pipeAcc[1]);
          return;
        }
        const cleanedHint = hdr.replace(/\(.*?\)/g, '').replace(/[_|]/g, ' ').trim();
        if (cleanedHint) {
          if (searchInput) searchInput.value = cleanedHint;
          this.runSearch(cleanedHint);
          return;
        }
      }

      if (searchInput) searchInput.value = body.slice(0, 40);
      this.runAminoAcidHomologSearch(body);
    }

    async runAminoAcidHomologSearch(aaSeq) {
      this.setStatus('Searching NCBI SwissProt via BLASTp to match your amino acid sequence to UniProt / AlphaFold...', 'loading');
      try {
        const token = root.BioBuddyAuth && root.BioBuddyAuth.getToken ? root.BioBuddyAuth.getToken() : null;
        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const putRes = await fetch('/api/blast/submit', {
          method: 'POST',
          headers,
          body: JSON.stringify({ sequence: aaSeq, program: 'blastp', database: 'swissprot', hitlistSize: 5 })
        });
        const putData = await putRes.json();
        if (!putRes.ok || !putData.rid) {
          throw new Error(putData.error || 'Could not submit protein sequence for UniProt homology lookup.');
        }

        const rid = putData.rid;
        let ready = false;
        for (let i = 0; i < 30; i++) {
          await new Promise(r => setTimeout(r, 3500));
          this.setStatus(`Matching protein sequence against SwissProt (RID: ${rid}, check ${i + 1}/30)...`, 'loading');
          const stRes = await fetch(`/api/blast/status?rid=${encodeURIComponent(rid)}`, { headers: this.getAuthHeaders() });
          const stData = await stRes.json();
          if (stData.status === 'READY') { ready = true; break; }
          if (stData.status === 'FAILED') throw new Error('Sequence homology lookup failed on NCBI servers.');
        }
        if (!ready) throw new Error('Sequence homology lookup timed out. Try searching by protein name or UniProt accession.');

        const resRes = await fetch(`/api/blast/results?rid=${encodeURIComponent(rid)}&program=blastp`, { headers: this.getAuthHeaders() });
        const resData = await resRes.json();
        const hits = Array.isArray(resData.hits) ? resData.hits : [];
        if (hits.length === 0) {
          this.setStatus('No matching SwissProt UniProt entry found for this sequence. Try searching by protein name or submitting a new prediction on AlphaFold Server.', 'warning');
          return;
        }
        const firstAcc = String(hits[0].accession || '').split('.')[0];
        this.setStatus(`Matched UniProt ${firstAcc} (${hits[0].title}). Loading AlphaFold DB model...`, 'info');
        await this.loadEntry(firstAcc);
      } catch (err) {
        this.setStatus(err.message, 'error');
      }
    }

    async runSearch(query) {
      const resultsWrap = document.getElementById('afSearchResultsWrap');
      const resultsList = document.getElementById('afSearchResultsList');

      // Detect raw amino acid sequence (>= 20 AA letters, no spaces, not a DNA sequence)
      const cleanRaw = query.replace(/^>.*$/gm, '').replace(/\s+/g, '').toUpperCase();
      if (cleanRaw.length >= 25 && /^[ACDEFGHIKLMNPQRSTVWY]+$/.test(cleanRaw) && !/^[ATGCNU]+$/.test(cleanRaw)) {
        return this.runAminoAcidHomologSearch(cleanRaw);
      }

      this.setStatus(`Searching UniProtKB & AlphaFold Protein Structure Database for "${query}"...`, 'loading');
      if (resultsWrap) resultsWrap.style.display = 'none';

      try {
        const data = await this.fetchAuthJson(`/api/alphafold/search?q=${encodeURIComponent(query)}`);
        const items = data.results || [];

        if (items.length === 0) {
          this.setStatus(data.message || `No matching AlphaFold entries found for "${query}".`, 'warning');
          return;
        }

        // If direct accession match or single available hit, load it right away
        if (data.matchType === 'accession' && items[0].hasAlphaFoldModel) {
          this.setStatus('');
          await this.loadEntry(items[0].accession);
          return;
        }

        this.setStatus(`Found ${items.length} UniProt protein match(es). Select an entry with an available AlphaFold structure below:`, 'info');
        if (resultsWrap && resultsList) {
          resultsWrap.style.display = 'block';
          resultsList.innerHTML = items.map(item => `
            <div class="af-result-card ${item.hasAlphaFoldModel ? 'has-model' : 'no-model'}">
              <div class="af-result-main">
                <div class="af-result-badges">
                  <span class="af-acc-badge">${escapeHtml(item.accession)}</span>
                  ${item.gene ? `<span class="af-gene-badge">${escapeHtml(item.gene)}</span>` : ''}
                  ${item.hasAlphaFoldModel
                    ? `<span class="af-avail-badge available">AlphaFold v${item.latestVersion || 6} · Mean pLDDT ${item.globalPlddt !== null ? item.globalPlddt.toFixed(1) : 'N/A'}</span>`
                    : `<span class="af-avail-badge missing">No AlphaFold DB Model</span>`
                  }
                </div>
                <div class="af-result-title">${escapeHtml(item.proteinName)}</div>
                <div class="af-result-meta">${escapeHtml(item.organism || 'Unknown organism')} · ${item.length || '?'} aa${item.reviewed ? ' · Swiss-Prot Reviewed' : ''}</div>
              </div>
              <button type="button" class="btn btn-sm ${item.hasAlphaFoldModel ? 'btn-primary' : 'btn-outline'} af-load-entry-btn" data-acc="${escapeHtml(item.accession)}" ${item.hasAlphaFoldModel ? '' : 'disabled'}>
                ${item.hasAlphaFoldModel ? 'Open 3D Structure →' : 'Unavailable'}
              </button>
            </div>
          `).join('');

          resultsList.querySelectorAll('.af-load-entry-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              const acc = btn.getAttribute('data-acc');
              if (acc) this.loadEntry(acc);
            });
          });
        }
      } catch (err) {
        this.setStatus(err.message, 'error');
      }
    }

    async loadEntry(accession) {
      const workspace = document.getElementById('afWorkspace');
      this.setStatus(`Loading official AlphaFold DB entry for ${accession}...`, 'loading');

      try {
        const entryRes = await this.fetchAuthJson(`/api/alphafold/entry/${encodeURIComponent(accession)}`);
        const model = entryRes.primary;
        this.currentModel = model;
        this.selectedResidue = null;
        if (workspace) workspace.style.display = 'block';

        this.renderMetadata(model);
        this.renderDownloads(model);
        this.renderSequenceStrip(model.sequence);

        // Fetch actual PDB structure, pLDDT JSON, and PAE JSON in parallel
        const [pdbText, plddtJson, paeJson] = await Promise.all([
          model.pdbUrl ? this.fetchAuthText(`/api/alphafold/file?url=${encodeURIComponent(model.pdbUrl)}`) : Promise.resolve(''),
          model.plddtDocUrl ? this.fetchAuthJsonDirect(`/api/alphafold/file?url=${encodeURIComponent(model.plddtDocUrl)}`).catch(() => null) : Promise.resolve(null),
          model.paeDocUrl ? this.fetchAuthJsonDirect(`/api/alphafold/file?url=${encodeURIComponent(model.paeDocUrl)}`).catch(() => null) : Promise.resolve(null)
        ]);

        this.currentPdbText = pdbText;
        this.currentPlddt = plddtJson;
        this.currentPae = Array.isArray(paeJson) ? paeJson[0] : paeJson;

        this.render3DViewer(pdbText);
        this.renderPlddtAnalysis(model, this.currentPlddt);
        this.renderPaeHeatmap(model, this.currentPae);

        this.setStatus('');
      } catch (err) {
        this.setStatus(err.message, 'error');
      }
    }

    renderMetadata(m) {
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      setTxt('afMetaTitle', m.proteinName || m.uniprotAccession);
      setTxt('afMetaEntryId', `${m.entryId || ''} (v${m.latestVersion || '?'})`);
      setTxt('afMetaAccession', m.uniprotAccession || '—');
      setTxt('afMetaGene', m.gene || '—');
      setTxt('afMetaOrganism', m.organism || '—');
      setTxt('afMetaLength', m.sequenceLength ? `${m.sequenceLength} amino acids` : '—');
      setTxt('afMetaGlobalPlddt', m.globalPlddt !== null ? `${m.globalPlddt.toFixed(2)} / 100` : 'N/A');
      setTxt('afMetaDate', m.modelCreatedDate ? new Date(m.modelCreatedDate).toLocaleDateString() : '—');
      setTxt('afMetaAttribution', m.attribution);

      const afLink = document.getElementById('afOfficialEntryLink');
      if (afLink) afLink.href = m.officialUrl || 'https://alphafold.ebi.ac.uk/';
      const uniLink = document.getElementById('afUniprotEntryLink');
      if (uniLink && m.uniprotUrl) uniLink.href = m.uniprotUrl;
    }

    renderDownloads(m) {
      const wrap = document.getElementById('afDownloadControls');
      if (!wrap) return;
      const items = [
        { label: 'PDB (.pdb)', url: m.pdbUrl },
        { label: 'mmCIF (.cif)', url: m.cifUrl },
        { label: 'BinaryCIF (.bcif)', url: m.bcifUrl },
        { label: 'PAE Matrix (.json)', url: m.paeDocUrl },
        { label: 'pLDDT Scores (.json)', url: m.plddtDocUrl }
      ].filter(x => Boolean(x.url));

      wrap.innerHTML = items.map(item => `
        <button type="button" class="btn btn-outline btn-sm af-dl-btn" data-url="${escapeHtml(item.url)}">
          <i data-lucide="download" class="btn-icon"></i> ${escapeHtml(item.label)}
        </button>
      `).join('');

      wrap.querySelectorAll('.af-dl-btn').forEach(btn => {
        btn.addEventListener('click', () => this.downloadFile(btn.getAttribute('data-url')));
      });
      if (root.lucide && root.lucide.createIcons) root.lucide.createIcons({ root: wrap });
    }

    async downloadFile(sourceUrl) {
      if (!sourceUrl) return;
      try {
        const res = await fetch(`/api/alphafold/file?url=${encodeURIComponent(sourceUrl)}&download=1`, {
          headers: this.getAuthHeaders()
        });
        if (!res.ok) throw new Error(`Download failed (${res.status})`);
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = sourceUrl.split('/').pop().split('?')[0] || 'alphafold_model';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(blobUrl);
      } catch (err) {
        this.setStatus(err.message, 'error');
      }
    }

    renderSequenceStrip(sequence) {
      const strip = document.getElementById('afSequenceStrip');
      if (!strip) return;
      if (!sequence) {
        strip.textContent = 'Sequence unavailable.';
        return;
      }
      strip.innerHTML = sequence.split('').map((aa, idx) => {
        const resNo = idx + 1;
        return `<span class="af-aa-res" data-res="${resNo}" title="${aa}${resNo}">${aa}</span>`;
      }).join('');

      strip.querySelectorAll('.af-aa-res').forEach(el => {
        el.addEventListener('click', () => {
          const resNo = parseInt(el.getAttribute('data-res'), 10);
          this.highlightResidue(resNo);
        });
      });
    }

    render3DViewer(pdbText) {
      const container = document.getElementById('af3dViewport');
      if (!container) return;
      if (!pdbText || typeof root.$3Dmol === 'undefined') {
        container.innerHTML = '<div class="af-viewer-fallback">3Dmol.js molecular viewer unavailable or structure PDB missing.</div>';
        return;
      }

      container.innerHTML = '';
      const isDark = ['dark', 'night'].includes(document.documentElement.getAttribute('data-theme'));
      const bg = isDark ? '#0b1220' : '#f8fafc';

      this.viewer = root.$3Dmol.createViewer(container, { backgroundColor: bg });
      this.viewer.addModel(pdbText, 'pdb');
      this.applyViewerStyle();
      this.viewer.setClickable({}, true, (atom) => {
        if (atom && atom.resi) {
          this.highlightResidue(atom.resi, atom);
        }
      });
      this.viewer.zoomTo();
      this.viewer.render();
    }

    applyViewerStyle() {
      if (!this.viewer) return;
      this.viewer.removeAllSurfaces();
      this.viewer.removeAllLabels();

      const colorFunc = (atom) => getPlddtColor(typeof atom.b === 'number' ? atom.b : 75);
      const baseStyle = this.reprMode === 'stick'
        ? { stick: { colorfunc: colorFunc, radius: 0.22 } }
        : { cartoon: { colorfunc: colorFunc } };

      this.viewer.setStyle({}, baseStyle);

      if (this.showSurface) {
        this.viewer.addSurface(root.$3Dmol.SurfaceType.VDW, {
          opacity: 0.55,
          colorfunc: colorFunc
        });
      }

      if (this.selectedResidue) {
        this.viewer.addStyle(
          { resi: this.selectedResidue },
          { stick: { colorscheme: 'magentaCarbon', radius: 0.32 } }
        );
      }

      this.viewer.render();
    }

    highlightResidue(resNo, atomObj = null) {
      this.selectedResidue = resNo;
      const resInput = document.getElementById('afResidueInput');
      if (resInput) resInput.value = String(resNo);

      document.querySelectorAll('#afSequenceStrip .af-aa-res.selected').forEach(el => el.classList.remove('selected'));
      const seqEl = document.querySelector(`#afSequenceStrip .af-aa-res[data-res="${resNo}"]`);
      if (seqEl) {
        seqEl.classList.add('selected');
        seqEl.scrollIntoView({ block: 'nearest', inline: 'center' });
      }

      let score = atomObj && typeof atomObj.b === 'number' ? atomObj.b : null;
      if (score === null && this.currentPlddt && Array.isArray(this.currentPlddt.confidenceScore)) {
        score = this.currentPlddt.confidenceScore[resNo - 1] ?? null;
      }
      const aaChar = (this.currentModel && this.currentModel.sequence) ? this.currentModel.sequence[resNo - 1] : '';
      const infoEl = document.getElementById('afResidueInspectorText');
      if (infoEl) {
        infoEl.textContent = `Selected: ${aaChar || 'Residue'} ${resNo}${score !== null ? ` · pLDDT ${score.toFixed(1)} (${getPlddtLabel(score)})` : ''}`;
      }

      this.applyViewerStyle();
      if (this.viewer) {
        this.viewer.zoomTo({ resi: resNo }, 450);
      }
    }

    renderPlddtAnalysis(model, plddtJson) {
      const summaryEl = document.getElementById('afPlddtSummary');
      const lowRegEl = document.getElementById('afLowConfidenceRegions');
      const canvas = document.getElementById('afPlddtCanvas');

      const pct = (v) => (typeof v === 'number' ? `${(v * 100).toFixed(1)}%` : '—');
      if (summaryEl) {
        summaryEl.innerHTML = `
          <span class="af-conf-chip" style="border-color:${PLDDT_COLORS.veryHigh}">Very High (&gt;90): <strong>${pct(model.fractionPlddtVeryHigh)}</strong></span>
          <span class="af-conf-chip" style="border-color:${PLDDT_COLORS.confident}">Confident (70–90): <strong>${pct(model.fractionPlddtConfident)}</strong></span>
          <span class="af-conf-chip" style="border-color:${PLDDT_COLORS.low}">Low (50–70): <strong>${pct(model.fractionPlddtLow)}</strong></span>
          <span class="af-conf-chip" style="border-color:${PLDDT_COLORS.veryLow}">Very Low (&lt;50): <strong>${pct(model.fractionPlddtVeryLow)}</strong></span>
        `;
      }

      if (!plddtJson || !Array.isArray(plddtJson.confidenceScore) || plddtJson.confidenceScore.length === 0) {
        if (lowRegEl) lowRegEl.textContent = 'Per-residue pLDDT JSON unavailable for this entry.';
        return;
      }

      const scores = plddtJson.confidenceScore;
      // Compute contiguous low-confidence segments (pLDDT < 70)
      const regions = [];
      let start = null;
      for (let i = 0; i < scores.length; i++) {
        if (scores[i] < 70) {
          if (start === null) start = i + 1;
        } else if (start !== null) {
          if (i - start + 1 >= 3) regions.push(`${start}–${i}`);
          start = null;
        }
      }
      if (start !== null && scores.length - start + 1 >= 3) regions.push(`${start}–${scores.length}`);

      if (lowRegEl) {
        lowRegEl.innerHTML = regions.length > 0
          ? `<strong>Low-Confidence / Potentially Disordered Regions (pLDDT &lt; 70):</strong> Residues ${regions.slice(0, 10).join(', ')}${regions.length > 10 ? ` (+${regions.length - 10} more)` : ''}`
          : '<strong>Low-Confidence Regions:</strong> None — high confidence across nearly the entire polypeptide.';
      }

      if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        const w = canvas.width = canvas.clientWidth || 560;
        const h = canvas.height = 170;
        ctx.clearRect(0, 0, w, h);

        const padL = 34; const padR = 10; const padT = 10; const padB = 22;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;

        // Threshold lines (90, 70, 50)
        ctx.strokeStyle = 'rgba(148,163,184,0.35)';
        ctx.lineWidth = 1;
        [50, 70, 90].forEach(val => {
          const y = padT + plotH * (1 - val / 100);
          ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
          ctx.fillStyle = '#94a3b8';
          ctx.font = '10px sans-serif';
          ctx.fillText(String(val), 6, y + 3);
        });

        // Draw per-residue vertical bars coloured by real pLDDT score
        const barW = Math.max(1, plotW / scores.length);
        for (let i = 0; i < scores.length; i++) {
          const s = scores[i];
          const x = padL + (i / scores.length) * plotW;
          const barH = (s / 100) * plotH;
          ctx.fillStyle = getPlddtColor(s);
          ctx.fillRect(x, padT + plotH - barH, Math.ceil(barW), barH);
        }

        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px sans-serif';
        ctx.fillText('Residue 1', padL, h - 6);
        ctx.fillText(`Residue ${scores.length}`, w - 68, h - 6);
      }
    }

    renderPaeHeatmap(model, paeJson) {
      const canvas = document.getElementById('afPaeCanvas');
      const noteEl = document.getElementById('afPaeNote');
      if (!canvas || !canvas.getContext) return;

      const matrix = paeJson && Array.isArray(paeJson.predicted_aligned_error)
        ? paeJson.predicted_aligned_error
        : null;

      if (!matrix || matrix.length === 0) {
        if (noteEl) noteEl.textContent = 'Predicted Aligned Error (PAE) matrix is not available for this entry.';
        return;
      }

      const maxErr = paeJson.max_predicted_aligned_error || 31.75;
      const n = matrix.length;
      const size = 240;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const imgData = ctx.createImageData(size, size);

      for (let py = 0; py < size; py++) {
        const r = Math.min(n - 1, Math.floor((py / size) * n));
        const row = matrix[r];
        for (let px = 0; px < size; px++) {
          const c = Math.min(n - 1, Math.floor((px / size) * n));
          const err = row[c] || 0;
          const t = Math.min(1, Math.max(0, err / maxErr)); // 0 = dark green (confident), 1 = white (uncertain)
          const idx = (py * size + px) * 4;
          imgData.data[idx] = Math.round(13 + t * 242);
          imgData.data[idx + 1] = Math.round(110 + t * 145);
          imgData.data[idx + 2] = Math.round(70 + t * 185);
          imgData.data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);
      if (noteEl) {
        noteEl.textContent = `Matrix: ${n} × ${n} residues (Max error: ${maxErr.toFixed(1)} Å). Dark green = low expected error between residue pairs (well-defined relative domain orientation).`;
      }
    }
  }

  root.BioBuddyAlphaFold = new AlphaFoldStudioController();
})(typeof window !== 'undefined' ? window : globalThis);
