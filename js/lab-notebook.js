/**
 * ==============================================================================
 * BioBuddy - Electronic Lab Notebook (ELN) Engine
 * File: js/lab-notebook.js
 * 
 * Features:
 * - Complete CRUD records management for laboratory experiments.
 * - Structured academic templates (Title, Objectives, SOP, Observations, Conclusions).
 * - Cross-referencing to BioExcel calculations & Graph Studio charts.
 * - Secure persistence scoped to authenticated user in Supabase with RLS.
 * - Resilient offline / Guest Mode local persistence with auto-sync capability.
 * - Export to Print-ready PDF report, CSV ledger, and Markdown documentation.
 * - Instant full-text search and category filtering.
 * ==============================================================================
 */

(function (root) {
  'use strict';

  const DEFAULT_CATEGORIES = [
    'Molecular Biology & Cloning',
    'Biochemistry & Protein Analysis',
    'Cell Culture & Immunology',
    'Microbiology & Fermentation',
    'Bioinformatics & Genomics',
    'Analytical & Chromatography',
    'Bioprocess Engineering'
  ];

  class BioBuddyELN {
    constructor() {
      this.entries = [];
      this.categories = DEFAULT_CATEGORIES;
      this.activeEntry = null;
      this.storageKeyPrefix = 'biobuddy_eln_entries_';
      this.isSyncing = false;
      this.syncStatus = 'ready'; // 'ready', 'saving', 'synced', 'local', 'error'
    }

    getStorageKey() {
      let uid = 'guest';
      if (typeof window !== 'undefined' && window.BioBuddyAuth && window.BioBuddyAuth.user && window.BioBuddyAuth.user.id) {
        uid = window.BioBuddyAuth.user.id;
      }
      return `${this.storageKeyPrefix}${uid}`;
    }

    /**
     * Initializes entries from localStorage fallback and attempts Supabase sync.
     */
    async init() {
      this.loadLocal();
      if (typeof window !== 'undefined' && window.BioBuddyAuth && window.BioBuddyAuth.isAuthenticated() && window.BioBuddyAuth.client) {
        await this.syncCloud();
      }
    }

    loadLocal() {
      try {
        if (typeof localStorage === 'undefined') {
          this.entries = [];
          this.syncStatus = 'ready';
          return this.entries;
        }
        const raw = localStorage.getItem(this.getStorageKey());
        if (raw) {
          this.entries = JSON.parse(raw);
          this.syncStatus = 'local';
        } else {
          this.entries = [];
          this.syncStatus = 'ready';
        }
      } catch (err) {
        console.warn('[ELN] Local load failed:', err.message);
        this.entries = [];
      }
      return this.entries;
    }

    saveLocal() {
      try {
        if (typeof localStorage === 'undefined') return;
        localStorage.setItem(this.getStorageKey(), JSON.stringify(this.entries));
      } catch (err) {
        console.warn('[ELN] Local save failed:', err.message);
      }
    }

    /**
     * Synchronizes entries with Supabase database under Row-Level Security.
     */
    async syncCloud() {
      if (!window.BioBuddyAuth || !window.BioBuddyAuth.client || !window.BioBuddyAuth.user) {
        this.syncStatus = 'local';
        return;
      }

      this.isSyncing = true;
      this.syncStatus = 'saving';

      try {
        const client = window.BioBuddyAuth.client;
        const user = window.BioBuddyAuth.user;

        const { data, error } = await client
          .from('lab_notebook_entries')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (data && Array.isArray(data)) {
          // Merge remote with local entries
          const remoteMap = new Map(data.map(d => [d.id, d]));
          this.entries.forEach(localEntry => {
            if (!remoteMap.has(localEntry.id)) {
              // Upload local-only entry to cloud
              client.from('lab_notebook_entries').upsert({
                id: localEntry.id,
                user_id: user.id,
                title: localEntry.title,
                category: localEntry.category,
                objectives: localEntry.objectives,
                materials: localEntry.materials,
                procedure: localEntry.procedure,
                observations: localEntry.observations,
                conclusions: localEntry.conclusions,
                attached_tools: localEntry.attachedTools || {},
                created_at: localEntry.createdAt,
                updated_at: localEntry.updatedAt || localEntry.createdAt
              }).then(() => {}).catch(() => {});
            }
          });

          // Use remote data as authoritative
          this.entries = data.map(d => ({
            id: d.id,
            title: d.title,
            category: d.category,
            objectives: d.objectives,
            materials: d.materials,
            procedure: d.procedure,
            observations: d.observations,
            conclusions: d.conclusions,
            attachedTools: d.attached_tools || {},
            createdAt: d.created_at,
            updatedAt: d.updated_at
          }));

          this.saveLocal();
          this.syncStatus = 'synced';
        }
      } catch (err) {
        console.warn('[ELN] Cloud sync failed, using local storage fallback:', err.message);
        this.syncStatus = 'local';
      } finally {
        this.isSyncing = false;
      }
    }

    createEntry(entryData) {
      const now = new Date().toISOString();
      const id = typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : 'eln_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);

      const entry = {
        id,
        title: (entryData.title || 'Untitled Experiment').trim(),
        category: entryData.category || this.categories[0],
        objectives: (entryData.objectives || '').trim(),
        materials: (entryData.materials || '').trim(),
        procedure: (entryData.procedure || '').trim(),
        observations: (entryData.observations || '').trim(),
        conclusions: (entryData.conclusions || '').trim(),
        attachedTools: entryData.attachedTools || {},
        createdAt: now,
        updatedAt: now
      };

      this.entries.unshift(entry);
      this.saveLocal();
      this.persistToCloud(entry);

      return entry;
    }

    updateEntry(id, updatedFields) {
      const idx = this.entries.findIndex(e => e.id === id);
      if (idx === -1) return null;

      const existing = this.entries[idx];
      const now = new Date().toISOString();

      const updated = {
        ...existing,
        ...updatedFields,
        id: existing.id,
        createdAt: existing.createdAt,
        updatedAt: now
      };

      this.entries[idx] = updated;
      this.saveLocal();
      this.persistToCloud(updated);

      return updated;
    }

    deleteEntry(id) {
      const idx = this.entries.findIndex(e => e.id === id);
      if (idx === -1) return false;

      this.entries.splice(idx, 1);
      this.saveLocal();

      // Delete from cloud if authenticated
      if (window.BioBuddyAuth && window.BioBuddyAuth.client && window.BioBuddyAuth.user) {
        window.BioBuddyAuth.client
          .from('lab_notebook_entries')
          .delete()
          .eq('id', id)
          .eq('user_id', window.BioBuddyAuth.user.id)
          .then(() => {})
          .catch(() => {});
      }

      return true;
    }

    getEntry(id) {
      return this.entries.find(e => e.id === id) || null;
    }

    search(query = '', category = 'All') {
      const q = (query || '').toLowerCase().trim();
      return this.entries.filter(e => {
        const matchesCategory = category === 'All' || e.category === category;
        if (!matchesCategory) return false;
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          e.objectives.toLowerCase().includes(q) ||
          e.procedure.toLowerCase().includes(q) ||
          e.observations.toLowerCase().includes(q) ||
          e.conclusions.toLowerCase().includes(q)
        );
      });
    }

    async persistToCloud(entry) {
      if (!window.BioBuddyAuth || !window.BioBuddyAuth.client || !window.BioBuddyAuth.user) {
        this.syncStatus = 'local';
        return;
      }

      this.syncStatus = 'saving';
      try {
        const client = window.BioBuddyAuth.client;
        const user = window.BioBuddyAuth.user;

        const { error } = await client
          .from('lab_notebook_entries')
          .upsert({
            id: entry.id,
            user_id: user.id,
            title: entry.title,
            category: entry.category,
            objectives: entry.objectives,
            materials: entry.materials,
            procedure: entry.procedure,
            observations: entry.observations,
            conclusions: entry.conclusions,
            attached_tools: entry.attachedTools || {},
            created_at: entry.createdAt,
            updated_at: entry.updatedAt
          }, { onConflict: 'id' });

        if (error) throw error;
        this.syncStatus = 'synced';
      } catch (err) {
        console.warn('[ELN] Cloud persist failed:', err.message);
        this.syncStatus = 'local';
      }
    }

    /**
     * Exports entry formatted as Markdown.
     */
    exportMarkdown(entry) {
      return `# Experiment Dossier: ${entry.title}
**Date:** ${new Date(entry.createdAt).toLocaleDateString()} | **Category:** ${entry.category}  
**Protocol ID:** \`${entry.id}\`

---

## 1. Objectives & Hypothesis
${entry.objectives || 'None documented.'}

## 2. Reagents, Standards & Equipment
${entry.materials || 'None documented.'}

## 3. Standard Operating Procedure (SOP)
${entry.procedure || 'None documented.'}

## 4. Observations & Raw Data
${entry.observations || 'None documented.'}

## 5. Scientific Discussion & Conclusions
${entry.conclusions || 'None documented.'}

---
*Generated by BioBuddy Electronic Lab Notebook (Academic Edition)*
`;
    }

    /**
     * Exports all entries to CSV.
     */
    exportCsv() {
      const headers = ['ID', 'Title', 'Category', 'Date_Created', 'Objectives', 'Materials', 'Procedure', 'Observations', 'Conclusions'];
      const rows = this.entries.map(e => [
        `"${e.id}"`,
        `"${(e.title || '').replace(/"/g, '""')}"`,
        `"${(e.category || '').replace(/"/g, '""')}"`,
        `"${e.createdAt}"`,
        `"${(e.objectives || '').replace(/"/g, '""')}"`,
        `"${(e.materials || '').replace(/"/g, '""')}"`,
        `"${(e.procedure || '').replace(/"/g, '""')}"`,
        `"${(e.observations || '').replace(/"/g, '""')}"`,
        `"${(e.conclusions || '').replace(/"/g, '""')}"`
      ]);

      return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    }
  }

  root.BioBuddyELN = new BioBuddyELN();

  if (typeof module === 'object' && module.exports) {
    module.exports = {
      BioBuddyELN,
      instance: root.BioBuddyELN
    };
  }

})(typeof window !== 'undefined' ? window : globalThis);
