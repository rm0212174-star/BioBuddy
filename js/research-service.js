/**
 * ==============================================================================
 * BioBuddy - Universal Academic Research Finder Service
 * File: js/research-service.js
 * 
 * Legitimate, verified scholarly literature search engine connecting to:
 * 1. Europe PMC REST API (EBI / European Bioinformatics Institute)
 * 2. Crossref REST API (Official Digital Object Identifier Authority)
 * 3. Direct DOI Resolver (https://doi.org/)
 * 
 * Features:
 * - Search by: Topic, Title, Author, Keyword, and Direct DOI.
 * - Source selection: Both Sources, Europe PMC, or Crossref.
 * - Real paper titles, verified authors, journals, publication years, and abstracts.
 * - Verified DOI, publisher, PubMed, and Europe PMC repository links.
 * - Open-access identification & preprint flags.
 * - Citation generation in APA and BibTeX formats.
 * - Multi-page pagination support.
 * - ZERO fabricated citations, papers, or fake DOIs.
 * - ZERO Gemini API calls required for literature search.
 * ==============================================================================
 */

(function () {
  'use strict';

  class BioBuddyResearchService {
    constructor() {
      this.epmcBase = 'https://www.ebi.ac.uk/europepmc/webservices/rest/search';
      this.crossrefBase = 'https://api.crossref.org/works';
      this.doiBase = 'https://doi.org/';
      this.timeoutMs = 8000;
    }

    /**
     * Detects if a query string is a DOI (e.g. 10.1038/nature12373 or https://doi.org/10.1038/...)
     * @param {string} str 
     * @returns {string|null} Clean DOI string or null
     */
    extractDoi(str) {
      if (!str) return null;
      const trimmed = str.trim();
      const match = trimmed.match(/(?:https?:\/\/doi\.org\/)?(10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+)/i);
      return match ? match[1] : null;
    }

    /**
     * Clean HTML and JATS XML tags from text strings
     * @param {string} text 
     * @returns {string}
     */
    cleanText(text) {
      if (!text) return '';
      return text
        .replace(/<jats:[^>]+>/gi, '')
        .replace(/<\/jats:[^>]+>/gi, '')
        .replace(/<\/?[^>]+(>|$)/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim();
    }

    /**
     * Builds legitimate, verified external academic search links with proper URL encoding.
     * @param {string} query
     */
    buildExternalLinks(query) {
      const q = (query || '').trim();
      const encoded = encodeURIComponent(q);
      const doi = this.extractDoi(q);

      return {
        pubmed: doi
          ? `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(doi)}`
          : `https://pubmed.ncbi.nlm.nih.gov/?term=${encoded}`,
        scholar: `https://scholar.google.com/scholar?q=${encoded}`,
        europepmc: `https://europepmc.org/search?query=${encoded}`,
        crossref: `https://search.crossref.org/?q=${encoded}`,
        doiUrl: doi ? `https://doi.org/${encodeURIComponent(doi)}` : null
      };
    }

    /**
     * Generates standard APA formatted citation string for a paper object.
     * @param {object} p Paper object
     * @returns {string}
     */
    formatAPA(p) {
      const authors = p.authors || 'Unknown Authors';
      const year = p.year || 'n.d.';
      const title = p.title || 'Untitled';
      const journal = p.journal ? `${p.journal}.` : '';
      const doi = p.doi ? ` https://doi.org/${p.doi}` : '';
      return `${authors} (${year}). ${title}. ${journal}${doi}`.trim();
    }

    /**
     * Generates BibTeX citation string for a paper object.
     * @param {object} p Paper object
     * @returns {string}
     */
    formatBibTeX(p) {
      const key = (p.authors ? p.authors.split(' ')[0].replace(/\W/g, '') : 'author') + (p.year || '2024');
      const safeTitle = (p.title || '').replace(/[{}]/g, '');
      const safeJournal = (p.journal || '').replace(/[{}]/g, '');
      const safeAuthors = (p.authors || '').replace(/[{}]/g, '');
      return `@article{${key},\n  author = {${safeAuthors}},\n  title = {${safeTitle}},\n  journal = {${safeJournal}},\n  year = {${p.year || ''}},\n  doi = {${p.doi || ''}}\n}`;
    }

    /**
     * Direct DOI resolution via Crossref REST API
     * @param {string} doi 
     * @returns {Promise<object|null>}
     */
    async lookupDoi(doi) {
      const cleanDoi = this.extractDoi(doi) || doi.trim();
      if (!cleanDoi) return null;

      const url = `${this.crossrefBase}/${encodeURIComponent(cleanDoi)}`;
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs);
        const res = await fetch(url, {
          signal: controller.signal,
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'BioBuddyAcademicSuite/2.2 (mailto:support@biobuddy.edu)'
          }
        });
        clearTimeout(timeoutId);

        if (!res.ok) {
          if (res.status === 404) return null;
          throw new Error(`Crossref DOI lookup error: HTTP ${res.status}`);
        }

        const data = await res.json();
        const item = data.message;
        if (!item) return null;

        return this.normalizeCrossrefItem(item);
      } catch (err) {
        console.warn('[Research] Direct DOI lookup error:', err.message);
        return null;
      }
    }

    /**
     * Normalizes a Europe PMC API item into uniform paper schema
     */
    normalizeEuropePmcItem(item) {
      const isPreprint = item.source === 'PPR' || (item.pubType && item.pubType.includes('Preprint'));
      const doi = item.doi || null;
      const doiUrl = doi ? `https://doi.org/${encodeURIComponent(doi)}` : null;
      const pmcUrl = item.pmcid ? `https://europepmc.org/articles/${item.pmcid}` : null;
      const pubmedUrl = item.pmid ? `https://pubmed.ncbi.nlm.nih.gov/${item.pmid}/` : null;

      return {
        id: `epmc_${item.id || item.pmid || item.doi || Math.random().toString(36).substring(2)}`,
        title: this.cleanText(item.title) || 'Untitled Publication',
        authors: item.authorString || 'Authors not indexed',
        journal: item.journalTitle || (isPreprint ? 'Preprint Repository' : 'Academic Journal'),
        year: item.pubYear ? String(item.pubYear) : 'Recent',
        doi,
        doiUrl,
        publisherUrl: doiUrl || pmcUrl || pubmedUrl,
        pmcUrl,
        pubmedUrl,
        abstract: item.abstractText
          ? this.cleanText(item.abstractText)
          : 'Abstract not available in public summary. Inspect full text via external repository link.',
        isOpenAccess: item.isOpenAccess === 'Y',
        isPreprint,
        source: 'Europe PMC / PubMed Central',
        citationCount: typeof item.citedByCount === 'number' ? item.citedByCount : null
      };
    }

    /**
     * Normalizes a Crossref API item into uniform paper schema
     */
    normalizeCrossrefItem(item) {
      const title = Array.isArray(item.title) && item.title.length > 0
        ? item.title[0]
        : (typeof item.title === 'string' ? item.title : 'Untitled Publication');

      let authorsStr = 'Authors not indexed';
      if (Array.isArray(item.author) && item.author.length > 0) {
        authorsStr = item.author.map((a) => {
          if (a.name) return a.name;
          if (a.family && a.given) return `${a.family} ${a.given.charAt(0)}.`;
          return a.family || a.given || 'Unknown';
        }).join(', ');
      }

      let journalStr = 'Academic Journal';
      if (Array.isArray(item['container-title']) && item['container-title'].length > 0) {
        journalStr = item['container-title'][0];
      } else if (item.publisher) {
        journalStr = item.publisher;
      }

      let yearStr = 'Recent';
      if (item.issued && Array.isArray(item.issued['date-parts']) && item.issued['date-parts'][0]) {
        yearStr = String(item.issued['date-parts'][0][0] || 'Recent');
      } else if (item.created && Array.isArray(item.created['date-parts']) && item.created['date-parts'][0]) {
        yearStr = String(item.created['date-parts'][0][0] || 'Recent');
      }

      const doi = item.DOI || null;
      const doiUrl = doi ? `https://doi.org/${encodeURIComponent(doi)}` : null;
      const publisherUrl = item.URL || doiUrl;

      // Check open access license in Crossref
      const isOpenAccess = Array.isArray(item.license) && item.license.length > 0;
      const isPreprint = item.type === 'posted-content' || item.subtype === 'preprint';

      let abstractStr = 'Abstract not available in Crossref metadata index. Inspect full text via DOI link.';
      if (item.abstract) {
        abstractStr = this.cleanText(item.abstract);
      }

      return {
        id: `cr_${item.DOI ? item.DOI.replace(/[^a-zA-Z0-9]/g, '_') : Math.random().toString(36).substring(2)}`,
        title: this.cleanText(title),
        authors: authorsStr,
        journal: journalStr,
        year: yearStr,
        doi,
        doiUrl,
        publisherUrl,
        pmcUrl: null,
        pubmedUrl: null,
        abstract: abstractStr,
        isOpenAccess,
        isPreprint,
        source: 'Crossref',
        citationCount: typeof item['is-referenced-by-count'] === 'number' ? item['is-referenced-by-count'] : null
      };
    }

    /**
     * Search Europe PMC REST API
     */
    async searchEuropePmc(query, filters = {}) {
      const page = parseInt(filters.page, 10) || 1;
      const pageSize = parseInt(filters.pageSize, 10) || 10;
      const mode = filters.mode || 'all';

      let apiQuery = '';
      if (mode === 'title') {
        apiQuery = `TITLE:"${query}"`;
      } else if (mode === 'author') {
        apiQuery = `AUTH:"${query}"`;
      } else if (mode === 'doi') {
        const cleanDoi = this.extractDoi(query) || query;
        apiQuery = `DOI:"${cleanDoi}"`;
      } else if (mode === 'keyword') {
        apiQuery = `KW:"${query}"`;
      } else {
        apiQuery = query;
      }

      if (filters.openAccess) {
        apiQuery += ' AND OPEN_ACCESS:y';
      }
      if (filters.type === 'review') {
        apiQuery += ' AND SRC:MED AND PUB_TYPE:"Review"';
      } else if (filters.type === 'preprint') {
        apiQuery += ' AND SRC:PPR';
      }
      if (filters.year && filters.year !== 'all') {
        apiQuery += ` AND PUB_YEAR:${filters.year}`;
      }

      const url = `${this.epmcBase}?query=${encodeURIComponent(apiQuery)}&format=json&pageSize=${pageSize}&page=${page}&resultType=core`;

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error(`Europe PMC HTTP status: ${res.status}`);
        const data = await res.json();
        const resultList = data.resultList?.result || [];
        const totalFound = data.hitCount || 0;
        const papers = resultList.map((item) => this.normalizeEuropePmcItem(item));
        return { papers, totalFound, source: 'Europe PMC' };
      } catch (err) {
        clearTimeout(timeoutId);
        throw err;
      }
    }

    /**
     * Search Crossref REST API
     */
    async searchCrossref(query, filters = {}) {
      const page = parseInt(filters.page, 10) || 1;
      const pageSize = parseInt(filters.pageSize, 10) || 10;
      const offset = (page - 1) * pageSize;
      const mode = filters.mode || 'all';

      // Check if it's a direct DOI search
      const detectedDoi = this.extractDoi(query);
      if (mode === 'doi' || (detectedDoi && mode === 'all')) {
        const singlePaper = await this.lookupDoi(detectedDoi || query);
        if (singlePaper) {
          return { papers: [singlePaper], totalFound: 1, source: 'Crossref' };
        }
      }

      let params = new URLSearchParams();
      params.set('rows', String(pageSize));
      params.set('offset', String(offset));

      if (mode === 'title') {
        params.set('query.title', query);
      } else if (mode === 'author') {
        params.set('query.author', query);
      } else {
        params.set('query', query);
      }

      let filterParts = [];
      if (filters.year && filters.year !== 'all') {
        filterParts.push(`from-pub-date:${filters.year}-01-01,until-pub-date:${filters.year}-12-31`);
      }
      if (filters.type === 'review') {
        // Crossref classifies reviews as journal-article
        filterParts.push('type:journal-article');
      } else if (filters.type === 'preprint') {
        filterParts.push('type:posted-content');
      }
      if (filterParts.length > 0) {
        params.set('filter', filterParts.join(','));
      }

      const url = `${this.crossrefBase}?${params.toString()}`;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: {
            'Accept': 'application/json',
            'User-Agent': 'BioBuddyAcademicSuite/2.2 (mailto:support@biobuddy.edu)'
          }
        });
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error(`Crossref HTTP status: ${res.status}`);
        const data = await res.json();
        const items = data.message?.items || [];
        const totalFound = data.message?.['total-results'] || 0;
        const papers = items.map((item) => this.normalizeCrossrefItem(item));
        return { papers, totalFound, source: 'Crossref' };
      } catch (err) {
        clearTimeout(timeoutId);
        throw err;
      }
    }

    /**
     * Master unified search method.
     * Searches Europe PMC, Crossref, or both simultaneously and unifies results.
     * @param {string} query Search query string
     * @param {object} filters Search parameters:
     *   - source: 'both' (default) | 'europepmc' | 'crossref'
     *   - mode: 'all' (default) | 'title' | 'author' | 'doi' | 'keyword'
     *   - year: 'all' | '2026' | '2025' | '2024' | '2023' | ...
     *   - type: 'all' | 'article' | 'review' | 'preprint'
     *   - openAccess: boolean
     *   - page: number (1-based, default 1)
     *   - pageSize: number (default 10)
     */
    async search(query, filters = {}) {
      const q = (query || '').trim();
      const externalLinks = this.buildExternalLinks(q);
      const page = parseInt(filters.page, 10) || 1;
      const pageSize = parseInt(filters.pageSize, 10) || 10;
      const targetSource = filters.source || 'both';

      if (!q) {
        return {
          papers: [],
          externalLinks,
          totalFound: 0,
          page: 1,
          pageSize,
          totalPages: 0,
          source: 'none',
          query: ''
        };
      }

      // Check if query is a direct DOI:
      const directDoi = this.extractDoi(q);
      if (directDoi) {
        try {
          const directPaper = await this.lookupDoi(directDoi);
          if (directPaper) {
            return {
              papers: [directPaper],
              externalLinks,
              totalFound: 1,
              page: 1,
              pageSize,
              totalPages: 1,
              source: 'DOI Resolver / Crossref',
              query: q
            };
          }
        } catch (e) {
          // Continue to standard search fallback
        }
      }

      let papers = [];
      let totalFound = 0;
      let activeSources = [];
      let warningMessage = null;

      // Source routing
      if (targetSource === 'europepmc') {
        try {
          const res = await this.searchEuropePmc(q, filters);
          papers = res.papers;
          totalFound = res.totalFound;
          activeSources.push('Europe PMC');
        } catch (err) {
          warningMessage = `Europe PMC is temporarily unavailable: ${err.message}.`;
        }
      } else if (targetSource === 'crossref') {
        try {
          const res = await this.searchCrossref(q, filters);
          papers = res.papers;
          totalFound = res.totalFound;
          activeSources.push('Crossref');
        } catch (err) {
          warningMessage = `Crossref is temporarily unavailable: ${err.message}.`;
        }
      } else {
        // Both sources: parallel query
        const epmcSize = Math.ceil(pageSize / 2);
        const crSize = Math.floor(pageSize / 2);

        const epmcPromise = this.searchEuropePmc(q, { ...filters, pageSize: epmcSize })
          .catch((err) => {
            console.warn('[Research] Europe PMC query notice:', err.message);
            return null;
          });

        const crPromise = this.searchCrossref(q, { ...filters, pageSize: crSize })
          .catch((err) => {
            console.warn('[Research] Crossref query notice:', err.message);
            return null;
          });

        const [epmcResult, crResult] = await Promise.all([epmcPromise, crPromise]);

        if (epmcResult) {
          papers = papers.concat(epmcResult.papers);
          totalFound += epmcResult.totalFound;
          activeSources.push('Europe PMC');
        }
        if (crResult) {
          papers = papers.concat(crResult.papers);
          totalFound += crResult.totalFound;
          activeSources.push('Crossref');
        }

        if (!epmcResult && !crResult) {
          warningMessage = 'Both academic repositories timed out. You can immediately access verified search results via the direct PubMed, Europe PMC, and Google Scholar links below.';
        }
      }

      // Deduplicate papers by DOI or normalized Title
      const seenDois = new Set();
      const seenTitles = new Set();
      const uniquePapers = [];

      for (const p of papers) {
        const normTitle = (p.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        if (p.doi && seenDois.has(p.doi.toLowerCase())) {
          continue;
        }
        if (normTitle && seenTitles.has(normTitle)) {
          continue;
        }
        if (p.doi) seenDois.add(p.doi.toLowerCase());
        if (normTitle) seenTitles.add(normTitle);
        uniquePapers.push(p);
      }

      const totalPages = Math.max(1, Math.ceil(totalFound / pageSize));

      return {
        papers: uniquePapers,
        externalLinks,
        totalFound,
        page,
        pageSize,
        totalPages,
        source: activeSources.join(' + ') || 'Scholarly Repository Hub',
        warningMessage,
        query: q
      };
    }
  }

  // Export for browser and node testing environments
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BioBuddyResearchService;
  }
  if (typeof window !== 'undefined') {
    window.BioBuddyResearchService = new BioBuddyResearchService();
  }
})();
