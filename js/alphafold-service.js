/**
 * ==============================================================================
 * BioBuddy - Genuine AlphaFold Protein Structure Database Service
 * File: js/alphafold-service.js
 *
 * Connects directly to official documented public APIs:
 * - EMBL-EBI / Google DeepMind AlphaFold DB API: https://alphafold.ebi.ac.uk/api/prediction/{accession}
 * - UniProtKB REST API: https://rest.uniprot.org/uniprotkb/search
 *
 * Attribution & Licensing:
 * Structure predictions and confidence data are provided by the AlphaFold
 * Protein Structure Database (EMBL-EBI & Google DeepMind) under CC-BY-4.0.
 * Pure Node.js (CommonJS, zero external dependencies).
 * ==============================================================================
 */

const https = require('node:https');

const ALPHAFOLD_API_BASE = 'https://alphafold.ebi.ac.uk/api/prediction/';
const ALPHAFOLD_FILES_PREFIX = 'https://alphafold.ebi.ac.uk/files/';
const UNIPROT_SEARCH_BASE = 'https://rest.uniprot.org/uniprotkb/search';

const UNIPROT_ACCESSION_RE = /^(?:[OPQ][0-9][A-Z0-9]{3}[0-9]|[A-NR-Z][0-9](?:[A-Z][A-Z0-9]{2}[0-9]){1,2})$/i;
const AF_ENTRY_ID_RE = /^AF-([A-Z0-9]+)-F\d+$/i;

function fetchHttpsJson(url, timeoutMs = 15000) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'BioBuddy-AlphaFoldStudio/1.0 (https://biobuddy-2wq3.onrender.com)'
        }
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => { body += chunk; });
        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            try {
              resolve({ statusCode: res.statusCode, data: JSON.parse(body) });
            } catch (err) {
              reject(new Error(`Invalid JSON from upstream (${url}): ${err.message}`));
            }
          } else {
            resolve({ statusCode: res.statusCode, data: null, rawBody: body });
          }
        });
      }
    );
    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error('Upstream API request timed out.'));
    });
    req.on('error', reject);
  });
}

function fetchHttpsBuffer(url, timeoutMs = 25000) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers: {
          'User-Agent': 'BioBuddy-AlphaFoldStudio/1.0 (https://biobuddy-2wq3.onrender.com)'
        }
      },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode,
            contentType: res.headers['content-type'] || 'application/octet-stream',
            buffer: Buffer.concat(chunks)
          });
        });
      }
    );
    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error('Upstream file download timed out.'));
    });
    req.on('error', reject);
  });
}

function isPureDnaOrRnaSequence(raw) {
  const cleaned = String(raw || '')
    .replace(/^>.*$/gm, '')
    .replace(/\s+/g, '')
    .toUpperCase();
  return cleaned.length >= 20 && /^[ATGCNU]+$/.test(cleaned);
}

function extractAccessionCandidate(raw) {
  const trimmed = String(raw || '').trim();
  const afMatch = trimmed.match(AF_ENTRY_ID_RE);
  if (afMatch) return afMatch[1].toUpperCase();

  const pipeMatch = trimmed.match(/\|([OPQ][0-9][A-Z0-9]{3}[0-9]|[A-NR-Z][0-9](?:[A-Z][A-Z0-9]{2}[0-9]){1,2})\|/i);
  if (pipeMatch) return pipeMatch[1].toUpperCase();

  if (UNIPROT_ACCESSION_RE.test(trimmed)) return trimmed.toUpperCase();
  return null;
}

function normalizeAlphaFoldRecord(entry) {
  if (!entry || typeof entry !== 'object') return null;
  return {
    entryId: entry.entryId || null,
    uniprotAccession: entry.uniprotAccession || null,
    uniprotId: entry.uniprotId || null,
    gene: entry.gene || null,
    proteinName: entry.uniprotDescription || entry.gene || entry.uniprotId || entry.uniprotAccession,
    organism: entry.organismScientificName || null,
    taxId: entry.taxId || null,
    sequence: entry.sequence || entry.uniprotSequence || '',
    sequenceLength: (entry.sequence || entry.uniprotSequence || '').length || ((entry.uniprotEnd && entry.uniprotStart) ? (entry.uniprotEnd - entry.uniprotStart + 1) : null),
    latestVersion: entry.latestVersion || null,
    modelCreatedDate: entry.modelCreatedDate || null,
    toolUsed: entry.toolUsed || 'AlphaFold',
    providerId: entry.providerId || 'DeepMind / EMBL-EBI',
    globalPlddt: typeof entry.globalMetricValue === 'number' ? entry.globalMetricValue : null,
    fractionPlddtVeryHigh: typeof entry.fractionPlddtVeryHigh === 'number' ? entry.fractionPlddtVeryHigh : null,
    fractionPlddtConfident: typeof entry.fractionPlddtConfident === 'number' ? entry.fractionPlddtConfident : null,
    fractionPlddtLow: typeof entry.fractionPlddtLow === 'number' ? entry.fractionPlddtLow : null,
    fractionPlddtVeryLow: typeof entry.fractionPlddtVeryLow === 'number' ? entry.fractionPlddtVeryLow : null,
    isReviewed: Boolean(entry.isReviewed || entry.isUniProtReviewed),
    isReferenceProteome: Boolean(entry.isReferenceProteome || entry.isUniProtReferenceProteome),
    pdbUrl: entry.pdbUrl || null,
    cifUrl: entry.cifUrl || null,
    bcifUrl: entry.bcifUrl || null,
    paeImageUrl: entry.paeImageUrl || null,
    paeDocUrl: entry.paeDocUrl || null,
    plddtDocUrl: entry.plddtDocUrl || null,
    officialUrl: entry.uniprotAccession ? `https://alphafold.ebi.ac.uk/entry/${encodeURIComponent(entry.uniprotAccession)}` : 'https://alphafold.ebi.ac.uk/',
    uniprotUrl: entry.uniprotAccession ? `https://www.uniprot.org/uniprotkb/${encodeURIComponent(entry.uniprotAccession)}` : null,
    attribution: 'AlphaFold Protein Structure Database (EMBL-EBI & Google DeepMind) · CC-BY-4.0'
  };
}

class BioBuddyAlphaFoldService {
  async getEntry(accession) {
    const cleanAcc = extractAccessionCandidate(accession);
    if (!cleanAcc) {
      return {
        ok: false,
        statusCode: 400,
        error: 'INVALID_ACCESSION',
        message: 'Please provide a valid UniProt accession (e.g. P04637, P01308, P69905).'
      };
    }

    const res = await fetchHttpsJson(`${ALPHAFOLD_API_BASE}${encodeURIComponent(cleanAcc)}`);
    if (!res.data || !Array.isArray(res.data) || res.data.length === 0) {
      return {
        ok: false,
        statusCode: 404,
        error: 'NO_ALPHAFOLD_ENTRY',
        message: `No AlphaFold Protein Structure Database entry was found for UniProt accession "${cleanAcc}".`
      };
    }

    const models = res.data.map(normalizeAlphaFoldRecord).filter(Boolean);
    return {
      ok: true,
      accession: cleanAcc,
      primary: models[0],
      models
    };
  }

  async search(rawQuery) {
    const q = String(rawQuery || '').trim();
    if (!q) {
      return {
        ok: false,
        statusCode: 400,
        error: 'EMPTY_QUERY',
        message: 'Enter a protein name, gene symbol, UniProt accession, or organism.'
      };
    }

    if (isPureDnaOrRnaSequence(q)) {
      return {
        ok: false,
        statusCode: 400,
        error: 'DNA_SEQUENCE_DETECTED',
        message: 'You entered a nucleotide (DNA/RNA) sequence. AlphaFold models protein amino acid sequences — translate your sequence to protein in Sequence Lab first.'
      };
    }

    // 1. Direct UniProt accession or AlphaFold Entry ID lookup
    const directAcc = extractAccessionCandidate(q);
    if (directAcc) {
      const entryRes = await this.getEntry(directAcc);
      if (!entryRes.ok) return entryRes;
      const m = entryRes.primary;
      return {
        ok: true,
        query: q,
        matchType: 'accession',
        results: [{
          accession: m.uniprotAccession,
          uniprotId: m.uniprotId,
          proteinName: m.proteinName,
          gene: m.gene,
          organism: m.organism,
          length: m.sequenceLength,
          hasAlphaFoldModel: true,
          entryId: m.entryId,
          latestVersion: m.latestVersion,
          globalPlddt: m.globalPlddt,
          reviewed: m.isReviewed
        }]
      };
    }

    // 2. Protein name / gene / organism search via official UniProtKB REST API
    const uniUrl = `${UNIPROT_SEARCH_BASE}?query=${encodeURIComponent(q)}&fields=accession,id,protein_name,gene_names,organism_name,length,reviewed&size=10&format=json`;
    const uniRes = await fetchHttpsJson(uniUrl);
    const uniHits = (uniRes.data && Array.isArray(uniRes.data.results)) ? uniRes.data.results : [];

    if (uniHits.length === 0) {
      return {
        ok: true,
        query: q,
        matchType: 'search',
        results: [],
        message: `No UniProt protein records matched "${q}". Try a gene symbol (e.g. TP53, INS), protein name (e.g. lysozyme), or UniProt accession (e.g. P04637).`
      };
    }

    // 3. Verify real AlphaFold DB availability for each UniProt hit in parallel
    const enriched = await Promise.all(uniHits.map(async (item) => {
      const acc = item.primaryAccession;
      const proteinName = item.proteinDescription?.recommendedName?.fullName?.value
        || item.proteinDescription?.submissionNames?.[0]?.fullName?.value
        || item.uniProtkbId
        || acc;
      const gene = item.genes?.[0]?.geneName?.value || null;
      const organism = item.organism?.scientificName || null;
      const length = item.sequence?.length || null;
      const reviewed = String(item.entryType || '').toLowerCase().includes('reviewed');

      let afSummary = null;
      try {
        const afRes = await fetchHttpsJson(`${ALPHAFOLD_API_BASE}${encodeURIComponent(acc)}`, 8000);
        if (Array.isArray(afRes.data) && afRes.data.length > 0) {
          afSummary = afRes.data[0];
        }
      } catch (_) {}

      return {
        accession: acc,
        uniprotId: item.uniProtkbId || null,
        proteinName,
        gene,
        organism,
        length,
        reviewed,
        hasAlphaFoldModel: Boolean(afSummary),
        entryId: afSummary ? afSummary.entryId : null,
        latestVersion: afSummary ? afSummary.latestVersion : null,
        globalPlddt: afSummary && typeof afSummary.globalMetricValue === 'number' ? afSummary.globalMetricValue : null
      };
    }));

    // Sort hits with verified AlphaFold models first, preserving UniProt relevance within each group
    enriched.sort((a, b) => Number(b.hasAlphaFoldModel) - Number(a.hasAlphaFoldModel));

    return {
      ok: true,
      query: q,
      matchType: 'search',
      results: enriched
    };
  }

  async proxyFile(targetUrl) {
    const cleanUrl = String(targetUrl || '').trim();
    if (!cleanUrl.startsWith(ALPHAFOLD_FILES_PREFIX)) {
      return {
        ok: false,
        statusCode: 400,
        error: 'INVALID_FILE_URL',
        message: 'Only official https://alphafold.ebi.ac.uk/files/ URLs are permitted.'
      };
    }

    const fileRes = await fetchHttpsBuffer(cleanUrl);
    if (fileRes.statusCode < 200 || fileRes.statusCode >= 300) {
      return {
        ok: false,
        statusCode: fileRes.statusCode || 502,
        error: 'FILE_FETCH_FAILED',
        message: `AlphaFold file server returned HTTP ${fileRes.statusCode}.`
      };
    }

    return {
      ok: true,
      contentType: fileRes.contentType,
      buffer: fileRes.buffer,
      filename: cleanUrl.split('/').pop().split('?')[0] || 'alphafold_file'
    };
  }
}

module.exports = BioBuddyAlphaFoldService;
