/**
 * ==============================================================================
 * BioBuddy - Academic Biotechnology & Science Learning Platform
 * File: js/bio-excel.js
 * 
 * BioExcel: Scientific Spreadsheet & Laboratory Biotechnology Calculators
 * - Interactive Scientific Data Grid with CSV Import/Export & Sorting
 * - Laboratory Formula Evaluator (SUM, AVERAGE, MIN, MAX, STDEV)
 * - Dilution Calculator (C1 * V1 = C2 * V2) with Multi-Unit Conversions
 * - Molarity & Mass Calculator (m = M * V * MW) with Common Buffer Presets
 * - Spectrophotometry / Beer-Lambert Calculator (A = e * c * l)
 * - Replicate Normalization & Blank Correction (Mean, SD, SEM, CV%)
 * - Direct Bridge to Graph Studio and AI Bio Assistant
 * ==============================================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BioBuddyBioExcel = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Common biochemical reagents with molecular weights (g/mol)
  const REAGENT_PRESETS = {
    'tris': { name: 'Tris Base', mw: 121.14, desc: 'Primary buffer for TAE/TBE electrophoresis' },
    'edta': { name: 'EDTA Disodium Dihydrate', mw: 372.24, desc: 'Chelating agent for divalent cations' },
    'nacl': { name: 'Sodium Chloride (NaCl)', mw: 58.44, desc: 'Saline and ionic strength adjustment' },
    'sds': { name: 'Sodium Dodecyl Sulfate (SDS)', mw: 288.38, desc: 'Anionic detergent for SDS-PAGE' },
    'glucose': { name: 'D-Glucose', mw: 180.16, desc: 'Carbon source for microbial media' },
    'glycine': { name: 'Glycine', mw: 75.07, desc: 'Running buffer amino acid for Western Blotting' },
    'urea': { name: 'Urea', mw: 60.06, desc: 'Protein denaturant and PAGE matrix' },
    'hepes': { name: 'HEPES Buffer', mw: 238.30, desc: 'Zwitterionic cell culture buffer' }
  };

  class BioExcelEngine {
    constructor(numCols = 6, numRows = 100) {
      this.columns = Array.from({ length: numCols }, () => '');
      this.rows = [];
      this.initGrid(numCols, numRows);
    }

    initGrid(numCols = 6, numRows = 100) {
      this.rows = [];
      for (let r = 0; r < numRows; r++) {
        const row = [];
        for (let c = 0; c < numCols; c++) {
          row.push('');
        }
        this.rows.push(row);
      }
    }

    setCellValue(rowIdx, colIdx, value) {
      if (this.rows[rowIdx] && colIdx < this.columns.length) {
        this.rows[rowIdx][colIdx] = String(value);
      }
    }

    getCellValue(rowIdx, colIdx) {
      if (this.rows[rowIdx]) {
        return this.rows[rowIdx][colIdx] || '';
      }
      return '';
    }

    /**
     * Dilution Calculator: C1 * V1 = C2 * V2
     * Solves for required stock volume V1 and diluent volume (V2 - V1).
     * Units:
     * - c1, c2: concentration in Molar base units
     * - v2: final volume in Liters base units
     */
    calculateDilution(c1Val, c1Unit, c2Val, c2Unit, v2Val, v2Unit) {
      const concFactors = { 'M': 1, 'mM': 1e-3, 'uM': 1e-6, 'nM': 1e-9, 'pM': 1e-12 };
      const volFactors = { 'L': 1, 'mL': 1e-3, 'uL': 1e-6 };

      const c1M = parseFloat(c1Val) * (concFactors[c1Unit] || 1);
      const c2M = parseFloat(c2Val) * (concFactors[c2Unit] || 1);
      const v2L = parseFloat(v2Val) * (volFactors[v2Unit] || 1);

      if (isNaN(c1M) || isNaN(c2M) || isNaN(v2L) || c1M <= 0 || c2M <= 0 || v2L <= 0) {
        throw new Error('Please enter positive numbers for stock concentration, target concentration, and final volume.');
      }

      if (c2M > c1M) {
        throw new Error('Target concentration (C2) cannot be greater than stock concentration (C1).');
      }

      const v1L = (c2M * v2L) / c1M;
      const diluentL = v2L - v1L;

      // Smart unit formatting
      const formatVol = (liters) => {
        if (liters >= 1) return { val: (liters).toFixed(3), unit: 'L' };
        if (liters >= 1e-3) return { val: (liters * 1e3).toFixed(2), unit: 'mL' };
        return { val: (liters * 1e6).toFixed(2), unit: 'uL' };
      };

      const stockDisp = formatVol(v1L);
      const diluentDisp = formatVol(diluentL);
      const dilutionFactor = (c1M / c2M).toFixed(1);

      return {
        stockVolumeL: v1L,
        stockVolumeFormatted: `${stockDisp.val} ${stockDisp.unit}`,
        diluentVolumeL: diluentL,
        diluentVolumeFormatted: `${diluentDisp.val} ${diluentDisp.unit}`,
        dilutionFactor: `${dilutionFactor}x`,
        recipe: `Pipette ${stockDisp.val} ${stockDisp.unit} of stock solution into ${diluentDisp.val} ${diluentDisp.unit} of diluent/buffer to reach final volume of ${v2Val} ${v2Unit}.`
      };
    }

    /**
     * Molarity & Mass Calculator: mass (g) = M (mol/L) * V (L) * MW (g/mol)
     */
    calculateMolarityMass(molarityVal, molarityUnit, volumeVal, volumeUnit, mw) {
      const concFactors = { 'M': 1, 'mM': 1e-3, 'uM': 1e-6, 'nM': 1e-9 };
      const volFactors = { 'L': 1, 'mL': 1e-3, 'uL': 1e-6 };

      const m = parseFloat(molarityVal) * (concFactors[molarityUnit] || 1);
      const v = parseFloat(volumeVal) * (volFactors[volumeUnit] || 1);
      const weight = parseFloat(mw);

      if (isNaN(m) || isNaN(v) || isNaN(weight) || m <= 0 || v <= 0 || weight <= 0) {
        throw new Error('Please enter valid positive numbers for molarity, volume, and molecular weight.');
      }

      const massGrams = m * v * weight;
      const massMg = massGrams * 1000;

      return {
        massGrams: parseFloat(massGrams.toFixed(4)),
        massMg: parseFloat(massMg.toFixed(2)),
        display: massGrams >= 1.0 ? `${massGrams.toFixed(3)} g` : `${massMg.toFixed(2)} mg`,
        recipe: `Weigh ${massGrams >= 1.0 ? massGrams.toFixed(3) + ' g' : massMg.toFixed(2) + ' mg'} on the analytical balance and dissolve in diluent up to ${volumeVal} ${volumeUnit}.`
      };
    }

    /**
     * Beer-Lambert Law: A = e * c * l  =>  c = A / (e * l)
     */
    calculateBeerLambert(absorbance, extinctionCoeff, pathLengthCm = 1.0) {
      const a = parseFloat(absorbance);
      const e = parseFloat(extinctionCoeff);
      const l = parseFloat(pathLengthCm);

      if (isNaN(a) || isNaN(e) || isNaN(l) || e <= 0 || l <= 0) {
        throw new Error('Please enter valid positive numbers for absorbance, extinction coefficient, and path length.');
      }

      const cMolar = a / (e * l);
      return {
        absorbance: a,
        concentrationMolar: cMolar,
        concentrationUMolar: (cMolar * 1e6).toFixed(3),
        display: cMolar >= 1e-3 ? `${(cMolar * 1e3).toFixed(3)} mM` : `${(cMolar * 1e6).toFixed(2)} uM`
      };
    }

    /**
     * Normalization & Blank Correction for Microplate/Assay Replicates.
     */
    normalizeReplicates(rawValues, blankValue = 0) {
      const vals = rawValues.map(v => typeof v === 'number' ? v : parseFloat(v)).filter(v => !isNaN(v));
      const blank = parseFloat(blankValue) || 0;

      if (vals.length === 0) {
        return { count: 0, correctedValues: [], mean: 0, sd: 0, sem: 0, cvPercent: 0 };
      }

      const corrected = vals.map(v => parseFloat((v - blank).toFixed(4)));
      const sum = corrected.reduce((a, b) => a + b, 0);
      const mean = sum / corrected.length;

      const variance = corrected.reduce((a, v) => a + Math.pow(v - mean, 2), 0) / (corrected.length > 1 ? corrected.length - 1 : 1);
      const sd = Math.sqrt(variance);
      const sem = sd / Math.sqrt(corrected.length);
      const cvPercent = mean !== 0 ? (sd / Math.abs(mean)) * 100 : 0;

      return {
        count: corrected.length,
        blankUsed: blank,
        correctedValues: corrected,
        mean: parseFloat(mean.toFixed(4)),
        sd: parseFloat(sd.toFixed(4)),
        sem: parseFloat(sem.toFixed(4)),
        cvPercent: parseFloat(cvPercent.toFixed(2))
      };
    }

    /**
     * Resolves a cell coordinate string (e.g., "A1", "B3", "C12") to { row, col }.
     */
    parseCellCoord(coordStr) {
      const match = coordStr.trim().toUpperCase().match(/^([A-Z]+)(\d+)$/);
      if (!match) return null;
      const colLetters = match[1];
      const rowNum = parseInt(match[2], 10) - 1; // 1-based to 0-based

      let colIdx = 0;
      for (let i = 0; i < colLetters.length; i++) {
        colIdx = colIdx * 26 + (colLetters.charCodeAt(i) - 64);
      }
      colIdx -= 1; // 1-based to 0-based

      return { row: rowNum, col: colIdx };
    }

    /**
     * Resolves a range like "B1:D1" or "B1:B5" or comma list to an array of numeric values.
     */
    resolveRangeValues(rangeStr) {
      const trimmed = rangeStr.trim();
      const vals = [];

      // Range with colon e.g. "B1:D1" or "A1:A5"
      if (trimmed.includes(':')) {
        const [startStr, endStr] = trimmed.split(':').map(s => s.trim());
        const start = this.parseCellCoord(startStr);
        const end = this.parseCellCoord(endStr);

        if (start && end) {
          const minR = Math.min(start.row, end.row);
          const maxR = Math.max(start.row, end.row);
          const minC = Math.min(start.col, end.col);
          const maxC = Math.max(start.col, end.col);

          for (let r = minR; r <= maxR; r++) {
            for (let c = minC; c <= maxC; c++) {
              const raw = this.getCellValue(r, c);
              const num = parseFloat(raw);
              if (!isNaN(num)) vals.push(num);
            }
          }
          return vals;
        }
      }

      // Comma-separated or single references/numbers
      const parts = trimmed.split(',').map(s => s.trim());
      for (const p of parts) {
        const coord = this.parseCellCoord(p);
        if (coord) {
          const raw = this.getCellValue(coord.row, coord.col);
          const num = parseFloat(raw);
          if (!isNaN(num)) vals.push(num);
        } else {
          const num = parseFloat(p);
          if (!isNaN(num)) vals.push(num);
        }
      }

      return vals;
    }

    /**
     * Evaluates laboratory spreadsheet formulas starting with "=".
     * Supported: SUM, AVERAGE, MEAN, MIN, MAX, STDEV, SD, COUNT, or math (+, -, *, /)
     */
    evaluateFormula(formula) {
      if (!formula || typeof formula !== 'string' || !formula.startsWith('=')) {
        return formula;
      }

      const expr = formula.slice(1).trim();

      // Check standard functions: FUNC(args)
      const funcMatch = expr.match(/^([A-Za-z]+)\((.*)\)$/);
      if (funcMatch) {
        const funcName = funcMatch[1].toUpperCase();
        const argsStr = funcMatch[2];
        const values = this.resolveRangeValues(argsStr);

        if (values.length === 0) return 0;

        switch (funcName) {
          case 'SUM':
            return parseFloat(values.reduce((a, b) => a + b, 0).toFixed(4));

          case 'AVERAGE':
          case 'MEAN': {
            const sum = values.reduce((a, b) => a + b, 0);
            return parseFloat((sum / values.length).toFixed(4));
          }

          case 'MIN':
            return Math.min(...values);

          case 'MAX':
            return Math.max(...values);

          case 'COUNT':
            return values.length;

          case 'STDEV':
          case 'SD': {
            if (values.length < 2) return 0;
            const mean = values.reduce((a, b) => a + b, 0) / values.length;
            const variance = values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (values.length - 1);
            return parseFloat(Math.sqrt(variance).toFixed(4));
          }

          default:
            break;
        }
      }

      // Basic arithmetic evaluation with cell references replaced
      try {
        let sanitized = expr.replace(/[A-Za-z]+\d+/g, (match) => {
          const coord = this.parseCellCoord(match);
          if (coord) {
            const val = parseFloat(this.getCellValue(coord.row, coord.col));
            return isNaN(val) ? 0 : val;
          }
          return match;
        });

        // Only allow safe math tokens: numbers, operators, parens, spaces
        if (/^[0-9+\-*/().\s]+$/.test(sanitized)) {
          // eslint-disable-next-line no-new-func
          const result = Function(`'use strict'; return (${sanitized});`)();
          return typeof result === 'number' && !isNaN(result) ? parseFloat(result.toFixed(4)) : '#ERR';
        }
      } catch (_) {
        return '#ERR';
      }

      return '#ERR';
    }

    /**
     * Exports current spreadsheet data as CSV string.
     * Preserves all user data rows while omitting trailing completely blank rows.
     */
    toCsv() {
      const activeRows = this.rows.filter(r => r.some(c => c && String(c).trim()));
      const rowsToExport = activeRows.length > 0 ? activeRows : this.rows.slice(0, 5);
      let out = this.columns.map((c, idx) => `"${(c || '').trim() || String.fromCharCode(65 + idx)}"`).join(',') + '\n';
      for (const row of rowsToExport) {
        out += row.map(cell => `"${(cell || '').replace(/"/g, '""')}"`).join(',') + '\n';
      }
      return out;
    }

    /**
     * Exports current spreadsheet data in Microsoft Excel HTML table format (.xls).
     * Opens directly in Microsoft Excel with formatted styling.
     */
    toExcelHtml(title = 'BioBuddy Lab Spreadsheet') {
      const activeRows = this.rows.filter(r => r.some(c => c && String(c).trim()));
      const rowsToExport = activeRows.length > 0 ? activeRows : this.rows.slice(0, 5);
      let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>${title}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->
<style>
  th { background-color: #10b981; color: #ffffff; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-weight: bold; border: 1px solid #d1d5db; padding: 6px 12px; }
  td { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; border: 1px solid #e5e7eb; padding: 5px 10px; }
</style>
</head>
<body>
<h3>${title}</h3>
<table border="1" style="border-collapse: collapse;">
<thead>
<tr>${this.columns.map((c, idx) => `<th>${(c || '').trim() || String.fromCharCode(65 + idx)}</th>`).join('')}</tr>
</thead>
<tbody>`;

      for (const row of rowsToExport) {
        html += `<tr>${row.map(cell => `<td>${(cell || '')}</td>`).join('')}</tr>`;
      }

      html += `</tbody></table></body></html>`;
      return html;
    }

    /**
     * Generates a comprehensive, publication-ready Academic Laboratory Report.
     */
    generateReport(meta = {}) {
      const expTitle = meta.title || 'Biotechnology Laboratory Investigation Report';
      const author = meta.author || 'Scholar Researcher';
      const timestamp = new Date().toLocaleString();

      let rpt = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${expTitle} - BioBuddy Lab Report</title>
  <style>
    body { font-family: "Plus Jakarta Sans", -apple-system, sans-serif; line-height: 1.6; color: #1e293b; max-width: 900px; margin: 40px auto; padding: 0 20px; }
    .report-header { border-bottom: 3px solid #10b981; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; }
    .report-title { font-size: 24px; font-weight: 800; color: #0f172a; margin: 0 0 6px 0; }
    .report-meta { font-size: 13px; color: #64748b; }
    .report-badge { background: #ecfdf5; color: #059669; font-weight: 700; font-size: 12px; padding: 4px 10px; border-radius: 9999px; }
    h2 { font-size: 16px; font-weight: 700; color: #0f172a; margin: 24px 0 12px 0; border-left: 4px solid #10b981; padding-left: 10px; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
    th { background: #f8fafc; color: #334155; font-weight: 700; border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
    td { border: 1px solid #e2e8f0; padding: 6px 12px; }
    .calc-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-top: 8px; font-size: 13px; }
    .stat-callout { font-size: 20px; font-weight: 800; color: #10b981; margin: 4px 0; }
    .footer { margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 16px; font-size: 11px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="report-header">
    <div>
      <div class="report-badge">BIOBUDDY ACADEMIC WORKSPACE REPORT</div>
      <h1 class="report-title">${expTitle}</h1>
      <div class="report-meta">Author: <strong>${author}</strong> &bull; Generated: ${timestamp}</div>
    </div>
    <div style="text-align:right;">
      <button onclick="window.print()" style="background:#10b981; color:#fff; border:none; padding:8px 16px; border-radius:6px; font-weight:600; cursor:pointer;">Print / Save PDF</button>
    </div>
  </div>

  <h2>1. Primary Experimental Data Grid</h2>
  <table>
    <thead>
      <tr>${this.columns.map((c, idx) => `<th>${(c || '').trim() || String.fromCharCode(65 + idx)}</th>`).join('')}</tr>
    </thead>
    <tbody>
      ${this.rows.filter(r => r.some(c => c && c.trim())).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
    </tbody>
  </table>`;

      if (meta.dilutionRecipe) {
        rpt += `
  <h2>2. Solution Preparation & Dilution Formulation</h2>
  <div class="calc-box">
    <strong>Dilution Recipe:</strong> ${meta.dilutionRecipe}
  </div>`;
      }

      if (meta.molarityMass) {
        rpt += `
  <h2>3. Biochemical Mass Formulation</h2>
  <div class="calc-box">
    <strong>Weighed Mass:</strong> ${meta.molarityMass}
  </div>`;
      }

      if (meta.spectroscopy) {
        rpt += `
  <h2>4. Spectrophotometry & Concentration (Beer-Lambert Law)</h2>
  <div class="calc-box">
    <strong>Calculated Sample Concentration:</strong> ${meta.spectroscopy}
  </div>`;
      }

      if (meta.normalization) {
        rpt += `
  <h2>5. Experimental Replicate Normalization</h2>
  <div class="calc-box">
    <div class="stat-callout">${meta.normalization.mean || '0.0'} ± ${meta.normalization.sem || '0.0'}</div>
    <div>Standard Deviation (SD): <strong>${meta.normalization.sd || '0.0'}</strong> &bull; Coefficient of Variation (CV%): <strong>${meta.normalization.cvPercent || '0.0'}%</strong></div>
  </div>`;
      }

      rpt += `
  <div class="footer">
    Generated by BioBuddy Biotechnology Learning Platform &bull; Academic Investigation Suite
  </div>
</body>
</html>`;

      return rpt;
    }

    /**
     * Imports CSV string into the spreadsheet.
     */
    loadCsv(csvText) {
      const lines = csvText.trim().split(/\r?\n/);
      if (lines.length === 0) return;

      const clean = (s) => (s || '').replace(/^["']|["']$/g, '').trim();
      const header = lines[0].split(',').map(clean);
      if (header.length > 0) this.columns = header;

      const rows = [];
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const row = line.split(',').map(clean);
        rows.push(row);
      }
      this.rows = rows;
    }
  }

  return {
    BioExcelEngine,
    REAGENT_PRESETS
  };
});
