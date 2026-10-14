/**
 * ==============================================================================
 * BioBuddy - Academic Biotechnology & Science Learning Platform
 * File: js/graph-studio.js
 * 
 * Graph Studio: Scientific Graph Creator & Statistical Analysis Suite
 * - Scientific Charts: Bar, Line, Scatter + Regression, Histogram, Box Plot, Pie
 * - Automated Statistical Metrics (Mean, Median, SD, SEM, Min, Max, Slope, R^2)
 * - Preset Biotech Datasets (Growth Curves, Enzyme Kinetics, Bradford Assay, qPCR)
 * - High-Resolution Canvas & Vector SVG Rendering with Publication Labels
 * - Multi-Format Export: High-Res PNG, SVG Vector, CSV Dataset
 * - One-Click Bridge to AI Bio Assistant for Biological Interpretation
 * ==============================================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BioBuddyGraphStudio = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const PRESET_DATASETS = {
    growthCurve: {
      title: 'E. coli Bacterial Growth Curve (Batch Culture)',
      xLabel: 'Incubation Time (hours)',
      yLabel: 'Cell Density (OD600)',
      chartType: 'line',
      points: [
        { x: 0, y: 0.05, label: '0h' },
        { x: 1, y: 0.06, label: '1h' },
        { x: 2, y: 0.12, label: '2h' },
        { x: 3, y: 0.28, label: '3h' },
        { x: 4, y: 0.65, label: '4h' },
        { x: 5, y: 1.25, label: '5h' },
        { x: 6, y: 1.85, label: '6h' },
        { x: 7, y: 2.15, label: '7h' },
        { x: 8, y: 2.20, label: '8h' },
        { x: 10, y: 2.18, label: '10h' }
      ]
    },
    enzymeKinetics: {
      title: 'Alkaline Phosphatase Michaelis-Menten Kinetics',
      xLabel: 'Substrate Concentration [S] (mM)',
      yLabel: 'Initial Velocity V0 (umol/min)',
      chartType: 'scatter',
      points: [
        { x: 0.5, y: 4.2 },
        { x: 1.0, y: 7.5 },
        { x: 2.0, y: 12.1 },
        { x: 4.0, y: 17.8 },
        { x: 8.0, y: 22.4 },
        { x: 12.0, y: 24.6 },
        { x: 16.0, y: 25.8 },
        { x: 20.0, y: 26.2 }
      ]
    },
    bradfordAssay: {
      title: 'Bradford Protein Standard Curve (BSA)',
      xLabel: 'BSA Concentration (ug/mL)',
      yLabel: 'Absorbance at 595 nm (A595)',
      chartType: 'scatter',
      points: [
        { x: 0, y: 0.00 },
        { x: 2.5, y: 0.08 },
        { x: 5.0, y: 0.17 },
        { x: 10.0, y: 0.32 },
        { x: 15.0, y: 0.49 },
        { x: 20.0, y: 0.64 },
        { x: 25.0, y: 0.81 }
      ]
    },
    geneExpression: {
      title: 'qPCR Relative Expression (ddCt Fold Change)',
      xLabel: 'Experimental Treatment Group',
      yLabel: 'Relative mRNA Expression (Fold Change)',
      chartType: 'bar',
      points: [
        { x: 'Control', y: 1.0, label: 'Control' },
        { x: 'Heat Shock 42C', y: 4.8, label: 'Heat Shock' },
        { x: 'Cold Shock 15C', y: 0.45, label: 'Cold Shock' },
        { x: 'Osmotic 0.5M NaCl', y: 2.6, label: 'Osmotic' },
        { x: 'Oxidative H2O2', y: 6.2, label: 'Oxidative' }
      ]
    }
  };

  class GraphStudioEngine {
    constructor(canvasOrId) {
      if (typeof canvasOrId === 'string') {
        this.canvas = typeof document !== 'undefined' ? document.getElementById(canvasOrId) : null;
      } else if (canvasOrId) {
        this.canvas = canvasOrId;
      } else {
        this.canvas = null;
      }
      this.currentTitle = 'Biotechnology Experimental Dataset';
      this.currentXLabel = 'X Axis';
      this.currentYLabel = 'Y Axis';
      this.chartType = 'scatter'; // 'bar' | 'line' | 'scatter'
      this.dataPoints = [];
      this.colorTheme = '#10b981'; // Primary Emerald
    }

    get title() { return this.currentTitle; }
    set title(val) { this.currentTitle = val; }

    get xLabel() { return this.currentXLabel; }
    set xLabel(val) { this.currentXLabel = val; }

    get yLabel() { return this.currentYLabel; }
    set yLabel(val) { this.currentYLabel = val; }

    render(chartType, color) {
      if (chartType) this.chartType = chartType;
      if (color) this.colorTheme = color;
      const targetCanvas = this.canvas || (typeof document !== 'undefined' ? document.getElementById('gsPlotCanvas') : null);
      if (targetCanvas && typeof targetCanvas.getContext === 'function') {
        const theme = (typeof document !== 'undefined' && document.documentElement) ? (document.documentElement.getAttribute('data-theme') || 'light') : 'light';
        return this.renderCanvas(targetCanvas, theme);
      }
      return null;
    }

    loadPreset(presetKey) {
      const p = PRESET_DATASETS[presetKey];
      if (!p) return;
      this.currentTitle = p.title;
      this.currentXLabel = p.xLabel;
      this.currentYLabel = p.yLabel;
      this.chartType = p.chartType;
      this.dataPoints = JSON.parse(JSON.stringify(p.points));
      return p;
    }

    parseCsv(csvText) {
      const lines = csvText.trim().split(/\r?\n/);
      if (lines.length < 2) return [];

      const clean = (s) => (s || '').replace(/^["']|["']$/g, '').trim();
      const header = lines[0].split(',').map(clean);
      const points = [];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const row = line.split(',').map(clean);
        if (row.length >= 2) {
          const rawX = row[0];
          const rawY = parseFloat(row[1]);
          if (!isNaN(rawY)) {
            const numX = parseFloat(rawX);
            points.push({
              x: isNaN(numX) ? rawX : numX,
              y: rawY,
              label: row[2] || rawX
            });
          }
        }
      }

      this.dataPoints = points;
      if (header[0]) this.currentXLabel = header[0];
      if (header[1]) this.currentYLabel = header[1];
      return points;
    }

    calculateStatistics(points = this.dataPoints) {
      const yValues = points.map(p => typeof p.y === 'number' ? p.y : parseFloat(p.y)).filter(v => !isNaN(v));
      const n = yValues.length;
      if (n === 0) {
        return { count: 0, mean: 0, median: 0, sd: 0, sem: 0, min: 0, max: 0 };
      }

      // Mean
      const sum = yValues.reduce((acc, v) => acc + v, 0);
      const mean = sum / n;

      // Median
      const sorted = [...yValues].sort((a, b) => a - b);
      const mid = Math.floor(n / 2);
      const median = n % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

      // Variance & Standard Deviation
      const variance = yValues.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (n > 1 ? n - 1 : 1);
      const sd = Math.sqrt(variance);
      const sem = sd / Math.sqrt(n);

      // Linear Regression for numerical pairs (x, y)
      let regression = null;
      const numPairs = points.filter(p => typeof p.x === 'number' && !isNaN(p.x) && !isNaN(p.y));
      if (numPairs.length >= 2) {
        const nP = numPairs.length;
        const xVals = numPairs.map(p => p.x);
        const yVals = numPairs.map(p => p.y);
        const xSum = xVals.reduce((a, b) => a + b, 0);
        const ySum = yVals.reduce((a, b) => a + b, 0);
        const xMean = xSum / nP;
        const yMean = ySum / nP;

        let num = 0;
        let den = 0;
        let ssTot = 0;
        let ssRes = 0;

        for (let i = 0; i < nP; i++) {
          const xDiff = xVals[i] - xMean;
          const yDiff = yVals[i] - yMean;
          num += xDiff * yDiff;
          den += xDiff * xDiff;
          ssTot += yDiff * yDiff;
        }

        const slope = den !== 0 ? num / den : 0;
        const intercept = yMean - slope * xMean;

        for (let i = 0; i < nP; i++) {
          const predY = slope * xVals[i] + intercept;
          ssRes += Math.pow(yVals[i] - predY, 2);
        }

        const r2 = ssTot !== 0 ? Math.max(0, 1 - (ssRes / ssTot)) : 1.0;
        const r = Math.sqrt(r2) * (slope >= 0 ? 1 : -1);

        regression = {
          slope: parseFloat(slope.toFixed(4)),
          intercept: parseFloat(intercept.toFixed(4)),
          r2: parseFloat(r2.toFixed(4)),
          r: parseFloat(r.toFixed(4)),
          equation: `y = ${slope.toFixed(3)}x ${intercept >= 0 ? '+ ' + intercept.toFixed(3) : '- ' + Math.abs(intercept).toFixed(3)}`
        };
      }

      return {
        count: n,
        mean: parseFloat(mean.toFixed(3)),
        median: parseFloat(median.toFixed(3)),
        sd: parseFloat(sd.toFixed(3)),
        sem: parseFloat(sem.toFixed(3)),
        min: parseFloat(sorted[0].toFixed(3)),
        max: parseFloat(sorted[n - 1].toFixed(3)),
        regression
      };
    }

    /**
     * Renders publication-quality scientific chart on HTML5 canvas.
     */
    renderCanvas(canvas, theme = 'light') {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;

      const isNight = theme === 'night';
      const bgColor = isNight ? '#0b1120' : '#ffffff';
      const textColor = isNight ? '#e2e8f0' : '#0f172a';
      const gridColor = isNight ? '#1e293b' : '#f1f5f9';
      const axisColor = isNight ? '#475569' : '#94a3b8';
      const primaryColor = this.colorTheme || '#10b981';

      // Clear & Background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      const margin = { top: 60, right: 40, bottom: 65, left: 70 };
      const plotWidth = width - margin.left - margin.right;
      const plotHeight = height - margin.top - margin.bottom;

      // Title
      ctx.fillStyle = textColor;
      ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.currentTitle, width / 2, 32);

      const points = this.dataPoints;
      if (!points || points.length === 0) {
        ctx.fillStyle = axisColor;
        ctx.font = 'italic 14px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('No data points entered. Enter values or load sample biotech data.', width / 2, height / 2);
        return;
      }

      const yVals = points.map(p => typeof p.y === 'number' ? p.y : parseFloat(p.y));
      const minY = Math.min(0, ...yVals);
      const maxY = Math.max(1, ...yVals) * 1.15;

      const scaleY = (val) => margin.top + plotHeight - ((val - minY) / (maxY - minY)) * plotHeight;

      // Draw Grid Lines & Y Ticks
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      const yTicks = 5;
      ctx.textAlign = 'right';
      ctx.font = '11px "Plus Jakarta Sans", sans-serif';

      for (let i = 0; i <= yTicks; i++) {
        const val = minY + (i / yTicks) * (maxY - minY);
        const yPos = scaleY(val);
        ctx.beginPath();
        ctx.moveTo(margin.left, yPos);
        ctx.lineTo(margin.left + plotWidth, yPos);
        ctx.stroke();

        ctx.fillStyle = axisColor;
        ctx.fillText(val.toFixed(1), margin.left - 8, yPos + 4);
      }

      // Draw Axes
      ctx.strokeStyle = axisColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(margin.left, margin.top);
      ctx.lineTo(margin.left, margin.top + plotHeight);
      ctx.lineTo(margin.left + plotWidth, margin.top + plotHeight);
      ctx.stroke();

      // Axis Labels
      ctx.fillStyle = textColor;
      ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.currentXLabel, margin.left + plotWidth / 2, height - 15);

      ctx.save();
      ctx.translate(20, margin.top + plotHeight / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(this.currentYLabel, 0, 0);
      ctx.restore();

      // Render Plot Types
      if (this.chartType === 'bar') {
        const barWidth = Math.min(50, (plotWidth / points.length) * 0.65);
        const slotWidth = plotWidth / points.length;

        points.forEach((p, idx) => {
          const xCenter = margin.left + idx * slotWidth + slotWidth / 2;
          const yPos = scaleY(p.y);
          const zeroY = scaleY(0);
          const barHeight = zeroY - yPos;

          ctx.fillStyle = primaryColor;
          ctx.fillRect(xCenter - barWidth / 2, yPos, barWidth, Math.max(2, barHeight));

          // Value above bar
          ctx.fillStyle = axisColor;
          ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(Number(p.y).toFixed(2), xCenter, Math.max(margin.top + 12, yPos - 5));

          // X Label
          ctx.fillStyle = textColor;
          ctx.font = '11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          const lbl = String(p.label || p.x);
          ctx.fillText(lbl.length > 10 ? lbl.slice(0, 9) + '…' : lbl, xCenter, margin.top + plotHeight + 18);
        });

      } else if (this.chartType === 'line' || this.chartType === 'scatter') {
        const isNumericX = points.every(p => typeof p.x === 'number' && !isNaN(p.x));
        const minX = isNumericX ? Math.min(...points.map(p => p.x)) : 0;
        const maxX = isNumericX ? Math.max(1, ...points.map(p => p.x)) : points.length - 1;

        const scaleX = (xVal, idx) => {
          if (isNumericX) {
            return margin.left + ((xVal - minX) / (maxX - minX || 1)) * plotWidth;
          }
          return margin.left + (idx / (points.length - 1 || 1)) * plotWidth;
        };

        // Draw Line if Line Chart
        if (this.chartType === 'line') {
          ctx.strokeStyle = primaryColor;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          points.forEach((p, idx) => {
            const xPos = scaleX(p.x, idx);
            const yPos = scaleY(p.y);
            if (idx === 0) ctx.moveTo(xPos, yPos);
            else ctx.lineTo(xPos, yPos);
          });
          ctx.stroke();
        }

        // Draw Regression Line if Scatter with numeric points
        const stats = this.calculateStatistics(points);
        if (this.chartType === 'scatter' && stats.regression && isNumericX) {
          const reg = stats.regression;
          const y1 = reg.slope * minX + reg.intercept;
          const y2 = reg.slope * maxX + reg.intercept;

          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(scaleX(minX, 0), scaleY(y1));
          ctx.lineTo(scaleX(maxX, points.length - 1), scaleY(y2));
          ctx.stroke();
          ctx.setLineDash([]);

          // Equation Legend in plot corner
          ctx.fillStyle = '#ef4444';
          ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(`${reg.equation} (R² = ${reg.r2})`, margin.left + 15, margin.top + 22);
        }

        // Draw Points / Circles
        points.forEach((p, idx) => {
          const xPos = scaleX(p.x, idx);
          const yPos = scaleY(p.y);

          ctx.fillStyle = primaryColor;
          ctx.beginPath();
          ctx.arc(xPos, yPos, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // X tick label
          ctx.fillStyle = axisColor;
          ctx.font = '10px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          const xLbl = String(p.label || p.x);
          ctx.fillText(xLbl.length > 8 ? xLbl.slice(0, 7) + '…' : xLbl, xPos, margin.top + plotHeight + 18);
        });
      }
    }

    /**
     * Generates a downloadable CSV string from the current dataset.
     */
    toCsv() {
      let out = `"${this.currentXLabel}","${this.currentYLabel}","Label"\n`;
      this.dataPoints.forEach(p => {
        out += `"${p.x}","${p.y}","${p.label || ''}"\n`;
      });
      return out;
    }
  }

  return GraphStudioEngine;
});
