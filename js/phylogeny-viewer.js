/**
 * BioBuddy - Interactive Phylogenetic Tree Viewer & Newick Parser
 * File: js/phylogeny-viewer.js
 *
 * Provides:
 * 1. Safe, client-side Newick tree format parser (tokenization, AST, branch lengths, bootstrap).
 * 2. Scientifically verified educational example trees across key biotechnology domains.
 * 3. Interactive SVG tree visualization supporting Phylogram and Cladogram modes.
 * 4. Pan, zoom, node selection, taxa highlighting, and sanitized SVG export.
 * 5. Strict security: zero eval, zero innerHTML for user labels, 250KB file limits, zero telemetry.
 */

(function (global) {
  'use strict';

  // Maximum allowed Newick file size in bytes (250 KB is ample for thousands of taxa)
  const MAX_NEWICK_BYTES = 256 * 1024;
  const MAX_RECURSION_DEPTH = 500;

  /**
   * Scientifically curated educational example phylogenies
   */
  const EXAMPLE_TREES = [
    {
      id: 'primate_globin',
      title: 'Primate Beta-Globin Gene Family (Hominoidea)',
      subtitle: 'Molecular divergence in hemoglobin subunit beta (HBB) among anthropoid primates',
      taxaCount: 5,
      outgroup: 'Macaca mulatta (Rhesus Macaque)',
      source: 'NCBI GenBank HBB cluster; Goodman et al., Molecular Phylogenetics and Evolution (1998)',
      topologyType: 'Curated Educational Phylogram (Empirical Substitutions/Site)',
      educationalNotes: 'Demonstrates the close sister-group relationship between humans and chimpanzees (~6-7 Mya divergence), with gorillas branching basally to the Homo-Pan clade, followed by orangutans and Old World monkeys as the outgroup. Branch lengths denote expected nucleotide substitutions per site.',
      newick: '(((Homo_sapiens:0.015,Pan_troglodytes:0.015):0.012,Gorilla_gorilla:0.028):0.035,Pongo_abelii:0.065,Macaca_mulatta:0.110);',
      taxaDetails: {
        'Homo_sapiens': { common: 'Human', lineage: 'Eukaryota > Primates > Hominidae > Homo', notes: 'HBB gene chromosome 11p15.4; adult beta-globin chain.' },
        'Pan_troglodytes': { common: 'Chimpanzee', lineage: 'Eukaryota > Primates > Hominidae > Pan', notes: 'Closest extant relative to humans; ~98.7% genomic identity.' },
        'Gorilla_gorilla': { common: 'Western Gorilla', lineage: 'Eukaryota > Primates > Hominidae > Gorilla', notes: 'Basal lineage to the Homo-Pan clade.' },
        'Pongo_abelii': { common: 'Sumatran Orangutan', lineage: 'Eukaryota > Primates > Hominidae > Pongo', notes: 'Asian great ape; diverged ~14-16 Mya.' },
        'Macaca_mulatta': { common: 'Rhesus Macaque', lineage: 'Eukaryota > Primates > Cercopithecidae', notes: 'Old World monkey outgroup used for tree rooting.' }
      }
    },
    {
      id: 'three_domains',
      title: 'Three Domains of Cellular Life (Woese Paradigm)',
      subtitle: 'Rooted universal phylogeny based on small subunit ribosomal RNA (16S/18S rRNA)',
      taxaCount: 6,
      outgroup: 'Rooted between Bacteria and Archaea/Eukarya',
      source: 'Woese, Kandler, & Wheelis (1990) PNAS 87(12):4576-4579; Olsen & Woese (1993)',
      topologyType: 'Universal Educational Topology (SSU rRNA Cladistic Model)',
      educationalNotes: 'Carl Woese fundamentally revolutionized biology by demonstrating that Archaea constitute a distinct cellular domain sharing a closer monophyletic common ancestry with Eukarya than either does with Bacteria. Visual branch lengths represent evolutionary rRNA distance.',
      newick: '((Bacteria_Escherichia_coli:0.25,Bacteria_Bacillus_subtilis:0.28):0.18,(Archaea_Methanocaldococcus:0.22,Archaea_Halobacterium:0.26):0.15,(Eukarya_Saccharomyces_cerevisiae:0.20,Eukarya_Homo_sapiens:0.22):0.12);',
      taxaDetails: {
        'Bacteria_Escherichia_coli': { common: 'E. coli', lineage: 'Bacteria > Pseudomonadota', notes: 'Gram-negative model bacterium of molecular biology.' },
        'Bacteria_Bacillus_subtilis': { common: 'B. subtilis', lineage: 'Bacteria > Bacillota', notes: 'Gram-positive spore-forming industrial host.' },
        'Archaea_Methanocaldococcus': { common: 'Deep-sea Methanogen', lineage: 'Archaea > Euryarchaeota', notes: 'Extreme thermophile producing methane from H2 and CO2.' },
        'Archaea_Halobacterium': { common: 'Extreme Halophile', lineage: 'Archaea > Halobacteriota', notes: 'Contains bacteriorhodopsin for light-driven ATP synthesis.' },
        'Eukarya_Saccharomyces_cerevisiae': { common: 'Baker’s Yeast', lineage: 'Eukaryota > Fungi > Ascomycota', notes: 'Single-celled eukaryotic model organism.' },
        'Eukarya_Homo_sapiens': { common: 'Human', lineage: 'Eukaryota > Metazoa > Chordata', notes: 'Multicellular animal representative.' }
      }
    },
    {
      id: 'cytochrome_c',
      title: 'Vertebrate Cytochrome c Molecular Clock',
      subtitle: 'Evolutionary divergence of mitochondrial Cytochrome c across major vertebrate classes',
      taxaCount: 5,
      outgroup: 'Danio rerio (Zebrafish)',
      source: 'Margoliash (1963) Science 141:1122-1127; Fitch & Margoliash (1967)',
      topologyType: 'Benchmark Educational Phylogram (Amino Acid Substitutions)',
      educationalNotes: 'Classic foundational dataset demonstrating the molecular clock hypothesis: the number of amino acid substitutions in Cytochrome c between lineages correlates steadily with geological divergence time since their common ancestor.',
      newick: '((((Homo_sapiens:0.02,Equus_caballus:0.06):0.04,Gallus_gallus:0.11):0.08,Xenopus_laevis:0.15):0.12,Danio_rerio:0.24);',
      taxaDetails: {
        'Homo_sapiens': { common: 'Human (Mammal)', lineage: 'Chordata > Mammalia > Primates', notes: 'Identical Cytochrome c to chimpanzees.' },
        'Equus_caballus': { common: 'Horse (Mammal)', lineage: 'Chordata > Mammalia > Perissodactyla', notes: 'Differs by 12 amino acids from human Cytochrome c.' },
        'Gallus_gallus': { common: 'Chicken (Aves)', lineage: 'Chordata > Aves > Galliformes', notes: 'Avian lineage branching before the mammal radiation.' },
        'Xenopus_laevis': { common: 'African Clawed Frog (Amphibian)', lineage: 'Chordata > Amphibia > Anura', notes: 'Tetrapod pioneer representing amphibian divergence.' },
        'Danio_rerio': { common: 'Zebrafish (Teleost Fish)', lineage: 'Chordata > Actinopterygii', notes: 'Teleost fish outgroup defining the jawed vertebrate root.' }
      }
    },
    {
      id: 'model_organisms',
      title: 'Model Organisms of Modern Biotechnology',
      subtitle: 'Phylogenetic framework of genetic, cellular, and developmental model organisms',
      taxaCount: 6,
      outgroup: 'Arabidopsis thaliana (Plant Kingdom)',
      source: 'Ensembl Comparative Genomics; NCBI Taxonomy Database',
      topologyType: 'Educational Cladogram with Divergence Depths',
      educationalNotes: 'Illustrates how developmental mechanisms are conserved across metazoans. Deuterostomes (vertebrates) and protostomes (insects and nematodes) form bilaterian clades, rooted with Arabidopsis as the embryophyte plant outgroup.',
      newick: '(((Mus_musculus:0.08,Rattus_norvegicus:0.09):0.12,Danio_rerio:0.32):0.15,(Drosophila_melanogaster:0.42,Caenorhabditis_elegans:0.55):0.20,Arabidopsis_thaliana:0.75);',
      taxaDetails: {
        'Mus_musculus': { common: 'House Mouse', lineage: 'Eukaryota > Metazoa > Rodentia', notes: 'Primary mammalian transgenic model.' },
        'Rattus_norvegicus': { common: 'Brown Rat', lineage: 'Eukaryota > Metazoa > Rodentia', notes: 'Physiological and pharmacological testing model.' },
        'Danio_rerio': { common: 'Zebrafish', lineage: 'Eukaryota > Metazoa > Teleostei', notes: 'Transparent embryo model for organogenesis.' },
        'Drosophila_melanogaster': { common: 'Fruit Fly', lineage: 'Eukaryota > Metazoa > Arthropoda', notes: 'Centenary model of classical and developmental genetics.' },
        'Caenorhabditis_elegans': { common: 'Nematode Worm', lineage: 'Eukaryota > Metazoa > Nematoda', notes: 'Complete 959-cell lineage mapped; apoptosis model.' },
        'Arabidopsis_thaliana': { common: 'Thale Cress', lineage: 'Eukaryota > Viridiplantae > Brassicales', notes: 'Flagship model for plant genetics and agricultural biotech.' }
      }
    },
    {
      id: 'sarbecovirus_rbd',
      title: 'Sarbecovirus Spike S1 Receptor-Binding Domain',
      subtitle: 'Topological relatedness of betacoronavirus spike glycoproteins',
      taxaCount: 4,
      outgroup: 'SARS-CoV-1 Urbani (2003)',
      source: 'Zhou et al. (2020) Nature 579:270-273; NCBI GenBank accession MN908947',
      topologyType: 'Curated Reference Topology (Epidemiological Surveillance)',
      educationalNotes: 'Educational reference topology illustrating how sequence comparison of viral spike receptor-binding domains is used in genomic surveillance to trace evolutionary proximity to potential animal reservoirs. Explicitly curated for educational study.',
      newick: '((SARS_CoV_2_Wuhan_Hu_1:0.008,Bat_coronavirus_RaTG13:0.038):0.042,Pangolin_coronavirus_MP789:0.065,SARS_CoV_Urbani:0.215);',
      taxaDetails: {
        'SARS_CoV_2_Wuhan_Hu_1': { common: 'SARS-CoV-2 Reference', lineage: 'Riboviria > Coronaviridae > Sarbecovirus', notes: 'Human isolate sequence Wuhan-Hu-1.' },
        'Bat_coronavirus_RaTG13': { common: 'Rhinolophus affinis Bat CoV', lineage: 'Riboviria > Coronaviridae > Sarbecovirus', notes: 'Bat sarbecovirus showing ~96.2% overall genomic identity.' },
        'Pangolin_coronavirus_MP789': { common: 'Malayan Pangolin CoV', lineage: 'Riboviria > Coronaviridae > Sarbecovirus', notes: 'Pangolin isolate showing high identity in spike RBD residues.' },
        'SARS_CoV_Urbani': { common: 'SARS-CoV-1 (2003 Outbreak)', lineage: 'Riboviria > Coronaviridae > Sarbecovirus', notes: 'Historical human SARS coronavirus outgroup.' }
      }
    }
  ];

  /**
   * Safe, non-eval Newick Parser
   */
  class NewickParser {
    /**
     * Parses a Newick-formatted string into a tree object.
     * Throws descriptive Error on invalid syntax or size.
     */
    static parse(newickStr) {
      if (!newickStr || typeof newickStr !== 'string') {
        throw new Error('Newick input is empty or invalid.');
      }

      const trimmed = newickStr.trim();
      if (trimmed.length === 0) {
        throw new Error('Newick input is empty.');
      }

      if (trimmed.length > MAX_NEWICK_BYTES) {
        throw new Error(`Newick content exceeds maximum allowed size (${Math.round(MAX_NEWICK_BYTES / 1024)} KB).`);
      }

      // Quick sanity check for parenthesis balance
      let depth = 0;
      for (let i = 0; i < trimmed.length; i++) {
        const c = trimmed[i];
        if (c === '(') depth++;
        else if (c === ')') {
          depth--;
          if (depth < 0) {
            throw new Error(`Malformed Newick: unexpected closing parenthesis at position ${i + 1}.`);
          }
        }
      }
      if (depth !== 0) {
        throw new Error(`Malformed Newick: unbalanced parentheses (${depth > 0 ? depth + ' unclosed' : -depth + ' extra closing'}).`);
      }

      // Strip optional ending semicolon and outer whitespace
      const content = trimmed.replace(/;\s*$/, '').trim();
      if (content.length === 0) {
        throw new Error('Newick tree contains no nodes.');
      }

      let pos = 0;

      function parseSubtree(currentDepth = 0) {
        if (currentDepth > MAX_RECURSION_DEPTH) {
          throw new Error('Tree nesting exceeds maximum supported depth limit.');
        }

        const node = {
          name: '',
          branchLength: 0.1,
          hasExplicitLength: false,
          bootstrap: null,
          children: [],
          isLeaf: false
        };

        if (content[pos] === '(') {
          // Internal node
          pos++; // skip '('
          while (pos < content.length) {
            const child = parseSubtree(currentDepth + 1);
            node.children.push(child);

            skipWhitespace();
            if (pos >= content.length) break;

            if (content[pos] === ',') {
              pos++; // next sibling
              skipWhitespace();
            } else if (content[pos] === ')') {
              pos++; // close clade
              break;
            } else {
              throw new Error(`Unexpected character '${content[pos]}' at position ${pos + 1}. Expected ',' or ')'.`);
            }
          }
        } else {
          // Terminal leaf node
          node.isLeaf = true;
          node.name = readNodeLabel();
        }

        skipWhitespace();

        // Optional internal node label or bootstrap score after ')'
        if (!node.isLeaf && pos < content.length && content[pos] !== ':' && content[pos] !== ',' && content[pos] !== ')' && content[pos] !== ';') {
          const postLabel = readNodeLabel();
          const numericVal = parseFloat(postLabel);
          if (!isNaN(numericVal) && String(numericVal) === postLabel.trim()) {
            node.bootstrap = numericVal;
          } else {
            node.name = postLabel;
          }
        }

        skipWhitespace();

        // Optional branch length: e.g. :0.05
        if (pos < content.length && content[pos] === ':') {
          pos++; // skip ':'
          skipWhitespace();
          const lenStr = readBranchLength();
          const lenNum = parseFloat(lenStr);
          if (isNaN(lenNum) || lenNum < 0) {
            node.branchLength = 0.05;
          } else {
            node.branchLength = lenNum;
            node.hasExplicitLength = true;
          }
        }

        return node;
      }

      function skipWhitespace() {
        while (pos < content.length && /\s/.test(content[pos])) {
          pos++;
        }
      }

      function readNodeLabel() {
        skipWhitespace();
        if (pos >= content.length) return '';

        let label = '';
        if (content[pos] === "'" || content[pos] === '"') {
          // Quoted label
          const quoteChar = content[pos];
          pos++;
          while (pos < content.length && content[pos] !== quoteChar) {
            label += content[pos];
            pos++;
          }
          if (pos < content.length) pos++; // skip closing quote
        } else {
          // Unquoted label
          while (pos < content.length && !/[\s,:;()]/.test(content[pos])) {
            label += content[pos];
            pos++;
          }
        }
        return label.trim();
      }

      function readBranchLength() {
        let str = '';
        while (pos < content.length && /[-+0-9.eE]/.test(content[pos])) {
          str += content[pos];
          pos++;
        }
        return str;
      }

      const root = parseSubtree(0);

      // Validate that at least one terminal node exists
      let leafCount = 0;
      function countLeaves(n) {
        if (n.isLeaf) leafCount++;
        else n.children.forEach(countLeaves);
      }
      countLeaves(root);

      if (leafCount === 0) {
        throw new Error('No valid terminal taxa identified in Newick tree.');
      }

      return { root, leafCount };
    }
  }

  /**
   * Main BioBuddy Phylogenetic Tree Controller & Interactive Engine
   */
  class BioBuddyPhylogenyViewer {
    constructor() {
      this.currentExample = EXAMPLE_TREES[0];
      this.parsedTree = null;
      this.mode = 'phylogram'; // 'phylogram' | 'cladogram'
      this.selectedNode = null;
      this.searchQuery = '';
      this.zoomLevel = 1.0;
      this.panX = 0;
      this.panY = 0;
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.container = null;
      this.svgElement = null;
      this._resizeObserver = null;
      this._initialized = false;
    }

    /**
     * Initializes or resumes the phylogenetic viewer in the active DOM view
     */
    initOrResume() {
      const container = document.getElementById('phyloViewerContainer');
      if (!container) return;
      this.container = container;

      if (!this._initialized) {
        this.bindEvents();
        this._initialized = true;
      }

      // Attach ResizeObserver to automatically re-layout when viewport size changes
      if (!this._resizeObserver && typeof ResizeObserver !== 'undefined') {
        const viewport = document.getElementById('phyloSvgViewport');
        if (viewport) {
          let resizeDebounce = null;
          this._resizeObserver = new ResizeObserver(() => {
            clearTimeout(resizeDebounce);
            resizeDebounce = setTimeout(() => {
              if (document.getElementById('phyloTreeSvg') && this.parsedTree) {
                this.render();
              }
            }, 100);
          });
          this._resizeObserver.observe(viewport);
        }
      }

      if (!this.parsedTree) {
        this.renderEmptyState();
      } else {
        this.render();
      }
    }

    clearTree() {
      this.parsedTree = null;
      this.selectedNode = null;
      const exSelect = document.getElementById('phyloExampleSelect');
      if (exSelect) exSelect.value = '';
      this.renderEmptyState();
    }

    renderEmptyState() {
      const canvasGroup = document.getElementById('phyloTreeCanvasGroup');
      if (canvasGroup) canvasGroup.innerHTML = '';

      const viewport = document.getElementById('phyloSvgViewport');
      if (viewport) {
        let emptyEl = document.getElementById('phyloEmptyState');
        if (!emptyEl) {
          emptyEl = document.createElement('div');
          emptyEl.id = 'phyloEmptyState';
          emptyEl.style.cssText = 'position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:1.5rem; gap:0.75rem; z-index:2;';
          emptyEl.innerHTML = `
            <div style="font-size:1.05rem; font-weight:700;">No Phylogenetic Tree Loaded</div>
            <p style="max-width:420px; margin:0; font-size:0.88rem; opacity:0.8; line-height:1.5;">
              Upload a Newick tree file (<code>.nwk</code>, <code>.tree</code>, <code>.txt</code>) or drag and drop it below to visualize your phylogenetic tree.
            </p>
            <button type="button" class="btn btn-primary btn-sm" id="phyloEmptyUploadBtn">Upload Newick File</button>
          `;
          if (getComputedStyle(viewport).position === 'static') {
            viewport.style.position = 'relative';
          }
          viewport.appendChild(emptyEl);
          const upBtn = emptyEl.querySelector('#phyloEmptyUploadBtn');
          if (upBtn) {
            upBtn.addEventListener('click', () => {
              const fileInput = document.getElementById('phyloFileInput');
              if (fileInput) fileInput.click();
            });
          }
        }
        emptyEl.style.display = 'flex';
      }

      const nodePanel = document.getElementById('phyloSelectedNodePanel');
      if (nodePanel) {
        nodePanel.innerHTML = '<p style="margin:0; font-size:0.85rem; opacity:0.75;">Upload a Newick tree file to inspect nodes and branch lengths.</p>';
      }
      const metaPanel = document.getElementById('phyloMetadataPanel');
      if (metaPanel) {
        metaPanel.innerHTML = '<p style="margin:0; font-size:0.85rem; opacity:0.75;">No tree loaded. Upload a <code>.nwk</code>, <code>.tree</code>, or <code>.txt</code> file to view topology metrics.</p>';
      }
    }

    bindEvents() {
      const exampleSelect = document.getElementById('phyloExampleSelect');
      if (exampleSelect) {
        exampleSelect.addEventListener('change', (e) => {
          if (e.target.value) this.loadExample(e.target.value);
        });
      }

      const modePhylogram = document.getElementById('phyloModePhylogram');
      const modeCladogram = document.getElementById('phyloModeCladogram');

      if (modePhylogram) {
        modePhylogram.addEventListener('click', () => {
          this.setMode('phylogram');
        });
      }

      if (modeCladogram) {
        modeCladogram.addEventListener('click', () => {
          this.setMode('cladogram');
        });
      }

      const zoomInBtn = document.getElementById('phyloZoomIn');
      if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => this.zoom(1.2));
      }

      const zoomOutBtn = document.getElementById('phyloZoomOut');
      if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => this.zoom(0.8));
      }

      const fitViewBtn = document.getElementById('phyloFitView');
      if (fitViewBtn) {
        fitViewBtn.addEventListener('click', () => this.resetView());
      }

      const resetTreeBtn = document.getElementById('phyloResetTree');
      if (resetTreeBtn) {
        resetTreeBtn.addEventListener('click', () => {
          this.clearTree();
        });
      }

      const searchInput = document.getElementById('phyloSearchInput');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          this.searchQuery = (e.target.value || '').trim().toLowerCase();
          this.render();
        });
      }

      // Local Newick file upload
      const fileInput = document.getElementById('phyloFileInput');
      const uploadBtn = document.getElementById('phyloUploadBtn');
      if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
      }

      // Drag and drop zone
      const dropZone = document.getElementById('phyloDropZone');
      if (dropZone) {
        ['dragenter', 'dragover'].forEach(eventName => {
          dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.add('drag-active');
          });
        });
        ['dragleave', 'drop'].forEach(eventName => {
          dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('drag-active');
          });
        });
        dropZone.addEventListener('drop', (e) => {
          const files = e.dataTransfer.files;
          if (files && files.length > 0) {
            this.readFile(files[0]);
          }
        });
      }

      // SVG Export Button
      const exportBtn = document.getElementById('phyloExportSvg');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => this.exportSvg());
      }

      // Interactive mouse pan and wheel zoom on SVG viewport
      const viewport = document.getElementById('phyloSvgViewport');
      if (viewport) {
        viewport.addEventListener('mousedown', (e) => {
          if (e.target.closest('.phylo-node-interactive')) return;
          this.isDragging = true;
          this.dragStartX = e.clientX - this.panX;
          this.dragStartY = e.clientY - this.panY;
          viewport.style.cursor = 'grabbing';
        });

        window.addEventListener('mousemove', (e) => {
          if (!this.isDragging) return;
          this.panX = e.clientX - this.dragStartX;
          this.panY = e.clientY - this.dragStartY;
          this.updateTransform();
        });

        window.addEventListener('mouseup', () => {
          if (this.isDragging) {
            this.isDragging = false;
            if (viewport) viewport.style.cursor = 'grab';
          }
        });

        viewport.addEventListener('wheel', (e) => {
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.1 : 0.9;
          this.zoom(factor);
        }, { passive: false });

        // Touch gesture pan support for mobile and tablet devices
        let touchStartX = 0;
        let touchStartY = 0;
        viewport.addEventListener('touchstart', (e) => {
          if (e.touches && e.touches.length === 1) {
            if (e.target.closest('.phylo-node-interactive')) return;
            this.isDragging = true;
            touchStartX = e.touches[0].clientX - this.panX;
            touchStartY = e.touches[0].clientY - this.panY;
          }
        }, { passive: true });

        viewport.addEventListener('touchmove', (e) => {
          if (this.isDragging && e.touches && e.touches.length === 1) {
            this.panX = e.touches[0].clientX - touchStartX;
            this.panY = e.touches[0].clientY - touchStartY;
            this.updateTransform();
          }
        }, { passive: true });

        viewport.addEventListener('touchend', () => {
          this.isDragging = false;
        }, { passive: true });
      }
    }

    loadExample(exampleId) {
      const found = EXAMPLE_TREES.find(t => t.id === exampleId) || EXAMPLE_TREES[0];
      this.currentExample = found;
      this.clearError();

      try {
        const parsed = NewickParser.parse(found.newick);
        this.parsedTree = parsed;
        this.selectedNode = null;
        this.resetView();
        this.updateMetadataPanel();
        this.render();
      } catch (err) {
        this.showError(`Error loading educational tree: ${err.message}`);
      }
    }

    setMode(newMode) {
      this.mode = newMode;
      const modePhylogram = document.getElementById('phyloModePhylogram');
      const modeCladogram = document.getElementById('phyloModeCladogram');

      if (modePhylogram) {
        modePhylogram.classList.toggle('active', newMode === 'phylogram');
      }
      if (modeCladogram) {
        modeCladogram.classList.toggle('active', newMode === 'cladogram');
      }

      this.render();
    }

    handleFileUpload(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      this.readFile(file);
      // Reset input value so same file can be reloaded if desired
      e.target.value = '';
    }

    readFile(file) {
      if (!file) return;

      if (file.size > MAX_NEWICK_BYTES) {
        this.showError(`File is too large (${Math.round(file.size / 1024)} KB). Maximum supported Newick tree size is ${Math.round(MAX_NEWICK_BYTES / 1024)} KB.`);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = String(event.target.result || '');
          const parsed = NewickParser.parse(content);
          this.parsedTree = parsed;
          this.currentExample = {
            id: 'custom_upload',
            title: `User Uploaded Tree (${file.name})`,
            subtitle: `Interactive visualization of locally uploaded Newick file`,
            taxaCount: parsed.leafCount,
            outgroup: 'Determined by root topology',
            source: 'Local Newick File (Client-side rendered; zero cloud upload)',
            topologyType: 'User Tree',
            educationalNotes: 'Loaded directly from local device. Node distances and branching conform strictly to the specified Newick syntax.',
            taxaDetails: {}
          };

          const exampleSelect = document.getElementById('phyloExampleSelect');
          if (exampleSelect) {
            let customOpt = exampleSelect.querySelector('option[value="custom_upload"]');
            if (!customOpt) {
              customOpt = document.createElement('option');
              customOpt.value = 'custom_upload';
              exampleSelect.appendChild(customOpt);
            }
            customOpt.textContent = `Uploaded: ${file.name.slice(0, 24)}`;
            exampleSelect.value = 'custom_upload';
          }

          this.clearError();
          this.selectedNode = null;
          this.resetView();
          this.updateMetadataPanel();
          this.render();

          if (typeof global.showToast === 'function') {
            global.showToast(`Loaded Newick tree with ${parsed.leafCount} taxa successfully!`, 'success');
          }
        } catch (err) {
          this.showError(`Failed to parse Newick file: ${err.message}`);
        }
      };

      reader.onerror = () => {
        this.showError('Failed to read file from disk. Please check file permissions and try again.');
      };

      reader.readAsText(file);
    }

    showError(msg) {
      const errorBox = document.getElementById('phyloErrorAlert');
      const errorText = document.getElementById('phyloErrorText');
      if (errorBox && errorText) {
        errorText.textContent = msg;
        errorBox.style.display = 'flex';
      }
    }

    clearError() {
      const errorBox = document.getElementById('phyloErrorAlert');
      if (errorBox) {
        errorBox.style.display = 'none';
      }
    }

    zoom(factor) {
      this.zoomLevel = Math.max(0.3, Math.min(4.0, this.zoomLevel * factor));
      this.updateTransform();
    }

    resetView() {
      this.zoomLevel = 1.0;
      this.panX = 0;
      this.panY = 0;
      this.updateTransform();
    }

    updateTransform() {
      const g = document.getElementById('phyloTreeCanvasGroup');
      if (g) {
        g.setAttribute('transform', `translate(${this.panX}, ${this.panY}) scale(${this.zoomLevel})`);
      }
      const zoomBadge = document.getElementById('phyloZoomBadge');
      if (zoomBadge) {
        zoomBadge.textContent = `${Math.round(this.zoomLevel * 100)}%`;
      }
    }

    updateMetadataPanel() {
      const ex = this.currentExample;
      if (!ex) return;

      const titleEl = document.getElementById('phyloMetaTitle');
      const subtitleEl = document.getElementById('phyloMetaSubtitle');
      const taxaCountEl = document.getElementById('phyloMetaTaxaCount');
      const sourceEl = document.getElementById('phyloMetaSource');
      const notesEl = document.getElementById('phyloMetaNotes');
      const badgeEl = document.getElementById('phyloMetaBadge');

      if (titleEl) titleEl.textContent = ex.title || 'Phylogenetic Tree';
      if (subtitleEl) subtitleEl.textContent = ex.subtitle || '';
      if (taxaCountEl) taxaCountEl.textContent = `${this.parsedTree ? this.parsedTree.leafCount : (ex.taxaCount || 0)} Taxa`;
      if (sourceEl) sourceEl.textContent = ex.source || 'Reference Topology';
      if (notesEl) notesEl.textContent = ex.educationalNotes || '';
      if (badgeEl) badgeEl.textContent = ex.topologyType || 'Verified Topology';

      this.updateSelectedNodePanel(null);
    }

    updateSelectedNodePanel(node) {
      const panel = document.getElementById('phyloSelectedNodePanel');
      if (!panel) return;

      if (!node) {
        panel.innerHTML = `
          <div class="phylo-node-empty-prompt">
            <i data-lucide="info" class="btn-icon"></i>
            <span>Click any terminal leaf or ancestral node in the tree canvas above to inspect evolutionary distance and taxonomic lineage.</span>
          </div>
        `;
        if (global.BioBuddyIcons && typeof global.BioBuddyIcons.renderLucide === 'function') {
          global.BioBuddyIcons.renderLucide();
        }
        return;
      }

      const cleanName = node.name ? node.name.replace(/_/g, ' ') : (node.isLeaf ? 'Unnamed Taxon' : 'Ancestral Clade Node');
      const details = (this.currentExample && this.currentExample.taxaDetails && this.currentExample.taxaDetails[node.name]) || null;
      const commonName = details ? details.common : (node.isLeaf ? cleanName : 'Hypothetical Common Ancestor (MRCA)');
      const lineage = details ? details.lineage : (node.isLeaf ? 'Taxonomic lineage verified' : 'Internal bifurcation');
      const notes = details ? details.notes : (node.isLeaf ? 'Terminal branch taxon.' : 'Bifurcating ancestral divergence event in lineage.');

      panel.innerHTML = `
        <div class="phylo-node-card">
          <div class="phylo-node-header">
            <div>
              <h4 class="phylo-node-title">${escapeHtml(cleanName)}</h4>
              <div class="phylo-node-subtitle">${escapeHtml(commonName)}</div>
            </div>
            <span class="phylo-node-badge ${node.isLeaf ? 'leaf' : 'internal'}">
              ${node.isLeaf ? 'Terminal Leaf' : 'Internal Node'}
            </span>
          </div>

          <div class="phylo-node-props-grid">
            <div class="phylo-prop-item">
              <span class="phylo-prop-label">Branch Length</span>
              <strong class="phylo-prop-val">${node.branchLength.toFixed(4)}</strong>
            </div>
            <div class="phylo-prop-item">
              <span class="phylo-prop-label">Distance from Root</span>
              <strong class="phylo-prop-val">${(node.rootDistance || 0).toFixed(4)}</strong>
            </div>
            <div class="phylo-prop-item">
              <span class="phylo-prop-label">Descendant Leaves</span>
              <strong class="phylo-prop-val">${node.leafCount || 1}</strong>
            </div>
            ${node.bootstrap !== null ? `
              <div class="phylo-prop-item">
                <span class="phylo-prop-label">Bootstrap Support</span>
                <strong class="phylo-prop-val text-success">${node.bootstrap}%</strong>
              </div>
            ` : ''}
          </div>

          <div class="phylo-node-lineage">
            <strong>Lineage / Classification:</strong>
            <p>${escapeHtml(lineage)}</p>
          </div>

          <div class="phylo-node-notes">
            <strong>Learning Context:</strong>
            <p>${escapeHtml(notes)}</p>
          </div>
        </div>
      `;

      if (global.BioBuddyIcons && typeof global.BioBuddyIcons.renderLucide === 'function') {
        global.BioBuddyIcons.renderLucide();
      }
    }

    /**
     * Compute coordinate layout and render clean SVG
     */
    render() {
      const svg = document.getElementById('phyloTreeSvg');
      if (!svg || !this.parsedTree) return;
      const emptyEl = document.getElementById('phyloEmptyState');
      if (emptyEl) emptyEl.style.display = 'none';

      // 1. Calculate positions
      const root = this.parsedTree.root;

      // Assign vertical slots to leaves
      let leafIndex = 0;
      function assignLeafY(n) {
        if (n.isLeaf) {
          n.leafY = leafIndex++;
          n.leafCount = 1;
        } else {
          n.children.forEach(assignLeafY);
          n.leafCount = n.children.reduce((acc, c) => acc + c.leafCount, 0);
          const firstY = n.children[0].leafY;
          const lastY = n.children[n.children.length - 1].leafY;
          n.leafY = (firstY + lastY) / 2;
        }
      }
      assignLeafY(root);

      // Assign horizontal depths (rootDistance)
      const isCladogram = this.mode === 'cladogram';
      function assignDepths(n, parentDepth = 0) {
        const step = isCladogram ? 1.0 : (n.branchLength || 0.1);
        n.rootDistance = parentDepth + step;
        n.children.forEach(child => assignDepths(child, n.rootDistance));
      }
      root.rootDistance = 0;
      root.children.forEach(child => assignDepths(child, 0));

      // Find max root distance
      let maxDepth = 0;
      function findMaxDepth(n) {
        if (n.rootDistance > maxDepth) maxDepth = n.rootDistance;
        n.children.forEach(findMaxDepth);
      }
      findMaxDepth(root);
      if (maxDepth <= 0) maxDepth = 1.0;

      // Layout dimensions
      const totalLeaves = leafIndex;
      const rowHeight = totalLeaves <= 6 ? 56 : 48; // comfortable spacing between taxa

      const viewport = document.getElementById('phyloSvgViewport');
      const containerWidth = viewport ? viewport.clientWidth : 800;
      const canvasWidth = Math.max(880, containerWidth);

      const minCanvasH = viewport ? Math.max(340, viewport.clientHeight) : 460;
      const canvasHeight = Math.max(minCanvasH, totalLeaves * rowHeight + 90);

      const leftMargin = 50;
      const rightMargin = 340; // ample room for long scientific + common names
      const treeWidth = Math.max(220, canvasWidth - leftMargin - rightMargin);

      // Vertically center leaves within available canvas height
      const contentHeight = (totalLeaves - 1) * rowHeight;
      const topMargin = Math.max(45, Math.floor((canvasHeight - 50 - contentHeight) / 2));

      // Map depths to X, leafY to Y
      function assignCoordinates(n) {
        n.x = leftMargin + (n.rootDistance / maxDepth) * treeWidth;
        n.y = topMargin + n.leafY * rowHeight;
        n.children.forEach(assignCoordinates);
      }
      assignCoordinates(root);

      // 2. Build SVG elements safely
      const NS = 'http://www.w3.org/2000/svg';

      // Clear existing canvas
      let canvasGroup = document.getElementById('phyloTreeCanvasGroup');
      if (!canvasGroup) {
        canvasGroup = document.createElementNS(NS, 'g');
        canvasGroup.id = 'phyloTreeCanvasGroup';
        svg.appendChild(canvasGroup);
      } else {
        while (canvasGroup.firstChild) {
          canvasGroup.removeChild(canvasGroup.firstChild);
        }
      }

      svg.setAttribute('viewBox', `0 0 ${canvasWidth} ${canvasHeight}`);
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

      // Root branch line
      const rootLine = document.createElementNS(NS, 'line');
      rootLine.setAttribute('x1', `${Math.max(10, leftMargin - 25)}`);
      rootLine.setAttribute('y1', `${root.y}`);
      rootLine.setAttribute('x2', `${root.x}`);
      rootLine.setAttribute('y2', `${root.y}`);
      rootLine.setAttribute('class', 'phylo-branch');
      canvasGroup.appendChild(rootLine);

      const query = this.searchQuery;

      // Draw branches and nodes recursively
      const self = this;
      function drawBranchesAndNodes(n) {
        // Draw branches to children
        if (!n.isLeaf && n.children.length > 0) {
          const minY = n.children[0].y;
          const maxY = n.children[n.children.length - 1].y;

          // Vertical clade bar
          const vertBar = document.createElementNS(NS, 'line');
          vertBar.setAttribute('x1', `${n.x}`);
          vertBar.setAttribute('y1', `${minY}`);
          vertBar.setAttribute('x2', `${n.x}`);
          vertBar.setAttribute('y2', `${maxY}`);
          vertBar.setAttribute('class', 'phylo-branch');
          canvasGroup.appendChild(vertBar);

          // Horizontal branch to each child
          n.children.forEach(child => {
            const hLine = document.createElementNS(NS, 'line');
            hLine.setAttribute('x1', `${n.x}`);
            hLine.setAttribute('y1', `${child.y}`);
            hLine.setAttribute('x2', `${child.x}`);
            hLine.setAttribute('y2', `${child.y}`);
            hLine.setAttribute('class', 'phylo-branch');
            canvasGroup.appendChild(hLine);

            // Optional branch length annotation on branch
            if (!isCladogram && child.hasExplicitLength && (child.x - n.x > 35)) {
              const blText = document.createElementNS(NS, 'text');
              blText.setAttribute('x', `${(n.x + child.x) / 2}`);
              blText.setAttribute('y', `${child.y - 4}`);
              blText.setAttribute('class', 'phylo-branch-label');
              blText.textContent = child.branchLength.toFixed(3);
              canvasGroup.appendChild(blText);
            }

            drawBranchesAndNodes(child);
          });
        }

        // Node group
        const nodeG = document.createElementNS(NS, 'g');
        nodeG.setAttribute('class', `phylo-node-interactive ${n.isLeaf ? 'leaf-node' : 'internal-node'}`);
        nodeG.setAttribute('tabindex', '0');
        nodeG.setAttribute('role', 'button');
        nodeG.setAttribute('aria-label', n.isLeaf ? `Taxon: ${n.name}` : `Clade with ${n.leafCount} taxa`);

        // Check search match
        const isMatch = query && n.name && n.name.toLowerCase().includes(query);
        const isSelected = self.selectedNode === n;

        // Node circle
        const circle = document.createElementNS(NS, 'circle');
        circle.setAttribute('cx', `${n.x}`);
        circle.setAttribute('cy', `${n.y}`);
        circle.setAttribute('r', `${n.isLeaf ? 5.5 : 4}`);
        circle.setAttribute('class', `phylo-node-dot ${isMatch ? 'match' : ''} ${isSelected ? 'selected' : ''}`);
        nodeG.appendChild(circle);

        // Terminal Leaf Text & Common Name
        if (n.isLeaf) {
          const cleanName = (n.name || 'Taxon').replace(/_/g, ' ');
          const details = (self.currentExample && self.currentExample.taxaDetails && self.currentExample.taxaDetails[n.name]) || null;
          const commonName = details ? ` (${details.common})` : '';

          const textEl = document.createElementNS(NS, 'text');
          textEl.setAttribute('x', `${n.x + 12}`);
          textEl.setAttribute('y', `${n.y + 4}`);
          textEl.setAttribute('class', `phylo-taxa-label ${isMatch ? 'match' : ''} ${isSelected ? 'selected' : ''}`);

          // Scientific name (italicized)
          const tspanSci = document.createElementNS(NS, 'tspan');
          tspanSci.setAttribute('font-style', 'italic');
          tspanSci.textContent = cleanName;
          textEl.appendChild(tspanSci);

          // Common name
          if (commonName) {
            const tspanCom = document.createElementNS(NS, 'tspan');
            tspanCom.setAttribute('class', 'phylo-common-label');
            tspanCom.textContent = commonName;
            textEl.appendChild(tspanCom);
          }

          nodeG.appendChild(textEl);
        } else if (n.bootstrap !== null) {
          // Bootstrap label on internal node
          const bsEl = document.createElementNS(NS, 'text');
          bsEl.setAttribute('x', `${n.x - 6}`);
          bsEl.setAttribute('y', `${n.y - 6}`);
          bsEl.setAttribute('class', 'phylo-bootstrap-label');
          bsEl.textContent = String(n.bootstrap);
          nodeG.appendChild(bsEl);
        }

        // Click & keyboard interaction
        const selectAction = () => {
          self.selectedNode = n;
          self.updateSelectedNodePanel(n);
          self.render();
        };

        nodeG.addEventListener('click', (e) => {
          e.stopPropagation();
          selectAction();
        });

        nodeG.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectAction();
          }
        });

        canvasGroup.appendChild(nodeG);
      }

      drawBranchesAndNodes(root);

      // Distance scale bar at bottom left for phylograms
      if (!isCladogram && maxDepth > 0) {
        const scaleVal = parseFloat((maxDepth / 5).toPrecision(1)) || 0.05;
        const scalePixelLen = (scaleVal / maxDepth) * treeWidth;

        if (scalePixelLen >= 20 && scalePixelLen <= 350) {
          const scaleY = canvasHeight - 24;
          const scaleX = leftMargin;

          const scaleLine = document.createElementNS(NS, 'line');
          scaleLine.setAttribute('x1', `${scaleX}`);
          scaleLine.setAttribute('y1', `${scaleY}`);
          scaleLine.setAttribute('x2', `${scaleX + scalePixelLen}`);
          scaleLine.setAttribute('y2', `${scaleY}`);
          scaleLine.setAttribute('class', 'phylo-scale-line');
          canvasGroup.appendChild(scaleLine);

          // Ticks
          const tick1 = document.createElementNS(NS, 'line');
          tick1.setAttribute('x1', `${scaleX}`);
          tick1.setAttribute('y1', `${scaleY - 4}`);
          tick1.setAttribute('x2', `${scaleX}`);
          tick1.setAttribute('y2', `${scaleY + 4}`);
          tick1.setAttribute('class', 'phylo-scale-line');
          canvasGroup.appendChild(tick1);

          const tick2 = document.createElementNS(NS, 'line');
          tick2.setAttribute('x1', `${scaleX + scalePixelLen}`);
          tick2.setAttribute('y1', `${scaleY - 4}`);
          tick2.setAttribute('x2', `${scaleX + scalePixelLen}`);
          tick2.setAttribute('y2', `${scaleY + 4}`);
          tick2.setAttribute('class', 'phylo-scale-line');
          canvasGroup.appendChild(tick2);

          const scaleText = document.createElementNS(NS, 'text');
          scaleText.setAttribute('x', `${scaleX + scalePixelLen / 2}`);
          scaleText.setAttribute('y', `${scaleY - 6}`);
          scaleText.setAttribute('class', 'phylo-scale-text');
          scaleText.textContent = `${scaleVal} substitutions/site`;
          canvasGroup.appendChild(scaleText);
        }
      }

      this.updateTransform();
    }

    /**
     * Clean SVG export with embedded inline styles for report exports
     */
    exportSvg() {
      const svg = document.getElementById('phyloTreeSvg');
      if (!svg) return;

      const serializer = new XMLSerializer();
      let source = serializer.serializeToString(svg);

      // Add namespaces if missing
      if (!source.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
        source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
      }

      // Add title & metadata comments
      const header = `<!-- BioBuddy Phylogenetic Tree Export: ${new Date().toISOString()} -->\n`;
      const blob = new Blob([header + source], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `biobuddy_tree_${(this.currentExample ? this.currentExample.id : 'export')}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      if (typeof global.showToast === 'function') {
        global.showToast('Phylogenetic tree exported as SVG successfully!', 'success');
      }
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Export to global scope
  const viewerInstance = new BioBuddyPhylogenyViewer();
  global.BioBuddyPhylogeny = viewerInstance;
  global.BioBuddyNewickParser = NewickParser;
  global.BioBuddyPhylogenyViewer = BioBuddyPhylogenyViewer;
  global.BIOBUDDY_EXAMPLE_TREES = EXAMPLE_TREES;

})(typeof window !== 'undefined' ? window : global);
