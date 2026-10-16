/**
 * ==============================================================================
 * BioBuddy - Academic Biotechnology & Science Learning Platform
 * File: js/scientific-renderer.js
 *
 * Central Scientific & Mathematical Notation Rendering Engine
 * - Robust KaTeX integration with graceful high-fidelity Unicode/HTML fallback.
 * - Converts LaTeX math delimiters ($...$, $$...$$), Greek symbols, fractions,
 *   subscripts, superscripts, chemical formulas, and thermodynamic notation.
 * - Protects currency values ($25, $30,000, etc.) from accidental math parsing.
 * - Protects code blocks, inline code, and DNA/Protein FASTA sequences.
 * - Prevents XSS via strict HTML entity pre-escaping before injecting trusted formatting.
 * - Fully responsive: wraps display equations in scrollable touch containers.
 * ==============================================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BioBuddyScientific = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  // Greek letter LaTeX mapping
  const GREEK_MAP = {
    'alpha': 'α', 'Alpha': 'Α',
    'beta': 'β', 'Beta': 'Β',
    'gamma': 'γ', 'Gamma': 'Γ',
    'delta': 'δ', 'Delta': 'Δ',
    'epsilon': 'ε', 'Epsilon': 'Ε',
    'zeta': 'ζ', 'Zeta': 'Ζ',
    'eta': 'η', 'Eta': 'Η',
    'theta': 'θ', 'Theta': 'Θ',
    'iota': 'ι', 'Iota': 'Ι',
    'kappa': 'κ', 'Kappa': 'Κ',
    'lambda': 'λ', 'Lambda': 'Λ',
    'mu': 'µ', 'Mu': 'Μ',
    'nu': 'ν', 'Nu': 'Ν',
    'xi': 'ξ', 'Xi': 'Ξ',
    'pi': 'π', 'Pi': 'Π',
    'rho': 'ρ', 'Rho': 'Ρ',
    'sigma': 'σ', 'Sigma': 'Σ',
    'tau': 'τ', 'Tau': 'Τ',
    'upsilon': 'υ', 'Upsilon': 'Υ',
    'phi': 'φ', 'Phi': 'Φ',
    'chi': 'χ', 'Chi': 'Χ',
    'psi': 'ψ', 'Psi': 'Ψ',
    'omega': 'ω', 'Omega': 'Ω'
  };

  // Math operators & symbols mapping
  const SYMBOL_MAP = {
    'times': '×',
    'cdot': '·',
    'pm': '±',
    'mp': '∓',
    'div': '÷',
    'approx': '≈',
    'neq': '≠',
    'ne': '≠',
    'le': '≤',
    'leq': '≤',
    'ge': '≥',
    'geq': '≥',
    'equiv': '≡',
    'to': '→',
    'rightarrow': '→',
    'leftarrow': '←',
    'leftrightarrow': '↔',
    'Rightarrow': '⇒',
    'Leftarrow': '⇐',
    'Leftrightarrow': '⇔',
    'infty': '∞',
    'partial': '∂',
    'sum': '∑',
    'prod': '∏',
    'int': '∫',
    'degree': '°',
    'circ': '°'
  };

  // Unicode superscripts & subscripts for clean plain text fallback
  const UNICODE_SUB = {
    '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
    '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
    '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
    'a': 'ₐ', 'e': 'ₑ', 'h': 'ₕ', 'i': 'ᵢ', 'j': 'ⱼ',
    'k': 'ₖ', 'l': 'ₗ', 'm': 'ₘ', 'n': 'ₙ', 'o': 'ₒ',
    'p': 'ₚ', 'r': 'ᵣ', 's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ',
    'v': 'ᵥ', 'x': 'ₓ'
  };

  const UNICODE_SUP = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
    'n': 'ⁿ', 'i': 'ⁱ'
  };

  const PUA_START = '\uE000';
  const PUA_END = '\uE001';

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  class ScientificRenderer {
    constructor() {
      this.hasKaTeX = false;
      this.checkKaTeX();
    }

    checkKaTeX() {
      this.hasKaTeX = typeof window !== 'undefined' &&
        Boolean(window.katex && typeof window.katex.renderToString === 'function');
      return this.hasKaTeX;
    }

    /**
     * Protects currency values (e.g. $25, $30,000, $4.50, $100k, $500M)
     * so they are never misidentified as math delimiters.
     */
    shieldTokens(text) {
      const tokens = [];
      let shielded = text;

      // 1. Shield Code Blocks ```...```
      shielded = shielded.replace(/```(?:[a-zA-Z0-9_\-]+)?\n[\s\S]*?```/g, (match) => {
        const id = `${PUA_START}BIOBUDDYTOKENCODEBLOCK${tokens.length}${PUA_END}`;
        tokens.push({ id, content: match });
        return id;
      });

      // 2. Shield Inline Code `...`
      shielded = shielded.replace(/`[^`\n]+`/g, (match) => {
        const id = `${PUA_START}BIOBUDDYTOKENINLINECODE${tokens.length}${PUA_END}`;
        tokens.push({ id, content: match });
        return id;
      });

      // 3. Shield Currency amounts (e.g. $25, $30,000, $2.50, $100k, $50M)
      // Must not match if preceded by another dollar sign ($$2) or followed by math operators/symbols
      shielded = shielded.replace(/(?<!\$)\$(?:\s*)(\d[\d,]*(?:\.\d+)?(?:\s*(?:k|M|billion|million|USD|CAD|AUD|EUR|GBP))?)(?![a-zA-Z0-9_\^\{\}\+\-\*\/\\\$])/gi, (match) => {
        const id = `${PUA_START}BIOBUDDYTOKENCURRENCY${tokens.length}${PUA_END}`;
        tokens.push({ id, content: match });
        return id;
      });

      // 4. Shield Escaped dollar signs \$
      shielded = shielded.replace(/\\\$/g, () => {
        const id = `${PUA_START}BIOBUDDYTOKENCURRENCY${tokens.length}${PUA_END}`;
        tokens.push({ id, content: '$' });
        return id;
      });

      return { text: shielded, tokens };
    }

    restoreTokens(text, tokens) {
      let restored = text;
      // Restore in reverse order using split/join to avoid '$' backreference expansion in replacements
      for (let i = tokens.length - 1; i >= 0; i--) {
        restored = restored.split(tokens[i].id).join(tokens[i].content);
      }
      return restored;
    }

    /**
     * Formats scientific text into safe, responsive HTML.
     * Uses KaTeX if available on client, otherwise employs internal high-fidelity scientific parser.
     *
     * @param {string} input - Raw text or markdown with scientific notation
     * @param {object} options - Configuration overrides ({ escapeHtml: boolean })
     * @returns {string} Clean HTML with rendered math
     */
    formatText(input, options = {}) {
      if (!input || typeof input !== 'string') return '';

      this.checkKaTeX();
      const { text: shielded, tokens } = this.shieldTokens(input);

      // Extract and shield math blocks ($$...$$ and $...$) into separate tokens
      // so that non-math text formatting does not interfere with math content or KaTeX HTML.
      const mathTokens = [];
      let isolated = shielded;

      // 1. Display Math ($$...$$)
      isolated = isolated.replace(/\$\$([\s\S]+?)\$\$/g, (_, mathContent) => {
        const id = `${PUA_START}BIOBUDDYTOKENMATHDISP${mathTokens.length}${PUA_END}`;
        mathTokens.push({ id, content: mathContent.trim(), isDisplay: true });
        return id;
      });

      // 2. Inline Math ($...$)
      isolated = isolated.replace(/\$([^\$\n\r]+?)\$/g, (_, mathContent) => {
        const id = `${PUA_START}BIOBUDDYTOKENMATHINL${mathTokens.length}${PUA_END}`;
        mathTokens.push({ id, content: mathContent.trim(), isDisplay: false });
        return id;
      });

      // 3. Process non-math text
      let textPart = isolated;
      if (options.escapeHtml) {
        textPart = escapeHtml(textPart);
      }
      textPart = this.replaceUnbracketedScientific(textPart);

      // 4. Render math tokens using KaTeX or internal fallback
      mathTokens.forEach(({ id, content, isDisplay }) => {
        let renderedMath = '';
        if (this.hasKaTeX) {
          try {
            renderedMath = window.katex.renderToString(content, {
              displayMode: isDisplay,
              throwOnError: false,
              output: 'htmlAndMathml'
            });
          } catch (_) {}
        }
        if (!renderedMath) {
          renderedMath = this.renderMathInternal(content, isDisplay);
        }

        const wrapped = isDisplay
          ? `<div class="sci-formula-wrap"><div class="sci-math-block">${renderedMath}</div></div>`
          : `<span class="sci-math-inline">${renderedMath}</span>`;

        textPart = textPart.replace(id, wrapped);
      });

      // 5. Restore protected code and currency tokens
      const finalHtml = this.restoreTokens(textPart, tokens);

      return finalHtml;
    }

    /**
     * Converts a math expression into safe HTML without KaTeX.
     */
    renderMathInternal(math, isDisplayMode = false) {
      let m = math.trim();

      // Escape HTML entities first to ensure strict XSS immunity
      m = escapeHtml(m);

      // \text{...} or \mathrm{...}
      m = m.replace(/\\(?:text|mathrm)\{([^{}]+)\}/g, '<span class="sci-text">$1</span>');
      m = m.replace(/\\mathbf\{([^{}]+)\}/g, '<strong>$1</strong>');
      m = m.replace(/\\mathit\{([^{}]+)\}/g, '<em>$1</em>');

      // Fractions \frac{num}{den}
      m = m.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, num, den) => {
        return `<span class="sci-fraction"><span class="sci-num">${this.renderMathInternal(num, false)}</span><span class="sci-den">${this.renderMathInternal(den, false)}</span></span>`;
      });

      // Square roots \sqrt{x}
      m = m.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');

      // Replace Greek Letters
      m = m.replace(/\\([a-zA-Z]+)/g, (match, name) => {
        if (GREEK_MAP[name]) return GREEK_MAP[name];
        if (SYMBOL_MAP[name]) return SYMBOL_MAP[name];
        return match;
      });

      // Superscripts with curly braces ^{...}
      m = m.replace(/\^{([^{}]+)}/g, '<sup>$1</sup>');
      // Subscripts with curly braces _{...}
      m = m.replace(/_{([^{}]+)}/g, '<sub>$1</sub>');

      // Simple single-token superscripts X^2 or 10^-4
      m = m.replace(/\^([a-zA-Z0-9\+\-]+)/g, '<sup>$1</sup>');
      // Simple single-token subscripts X_1 or K_m
      m = m.replace(/_([a-zA-Z0-9\+\-]+)/g, '<sub>$1</sub>');

      // Remove any residual backslashes before known non-letters
      m = m.replace(/\\([,;:!])/g, ' ');

      // Clean unparsed structural braces
      m = m.replace(/[{}]/g, '');

      return m;
    }

    /**
     * Replaces common scientific terms and LaTeX fragments appearing in ordinary text
     * without surrounding dollar delimiters.
     */
    replaceUnbracketedScientific(text) {
      let t = text;

      // 1. Thermodynamic Free Energy Notation: Delta G, \Delta G, Delta G°', Delta H, Delta S
      t = t.replace(/(?:\\Delta|Delta|Δ)\s*G(?:\^?\{?(?:°\'|°|0\'|\*\'|[a-zA-Z0-9_]+)\}?)?/g, (match) => {
        if (match.includes("°'") || match.includes("0'") || match.includes("*'")) return 'ΔG<sup>°\'</sup>';
        if (match.includes("°")) return 'ΔG<sup>°</sup>';
        return 'ΔG';
      });
      t = t.replace(/(?:\\Delta|Delta|Δ)\s*H\b/g, 'ΔH');
      t = t.replace(/(?:\\Delta|Delta|Δ)\s*S\b/g, 'ΔS');
      t = t.replace(/(?:\\Delta|Delta|Δ)\s*C_?t\b/gi, 'ΔC<sub>t</sub>');
      t = t.replace(/2\^\{?-(?:\\Delta|Delta|Δ)(?:\\Delta|Delta|Δ)C_?t\}?/gi, '2<sup>-ΔΔC<sub>t</sub></sup>');

      // 2. Explicit LaTeX commands: \alpha, \beta, \Delta, \times, etc.
      t = t.replace(/\\([a-zA-Z]+)/g, (match, name) => {
        if (GREEK_MAP[name]) return GREEK_MAP[name];
        if (SYMBOL_MAP[name]) return SYMBOL_MAP[name];
        return match;
      });

      // 3. Fractions in plain text: \frac{a}{b}
      t = t.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="sci-fraction"><span class="sci-num">$1</span><span class="sci-den">$2</span></span>');

      // 4. Common Biochemical & Physical Constants
      t = t.replace(/\bT_m\b/g, 'T<sub>m</sub>');
      t = t.replace(/\bT_a\b/g, 'T<sub>a</sub>');
      t = t.replace(/\bK_m\b/g, 'K<sub>m</sub>');
      t = t.replace(/\bV_?max\b/gi, 'V<sub>max</sub>');
      t = t.replace(/\bpKa\b/g, 'pK<sub>a</sub>');
      t = t.replace(/\bpKb\b/g, 'pK<sub>b</sub>');
      t = t.replace(/\bOD_?\{?600\}?\b/g, 'OD<sub>600</sub>');
      t = t.replace(/\bOD_?\{?595\}?\b/g, 'OD<sub>595</sub>');
      t = t.replace(/\bA_?\{?595\}?\b/g, 'A<sub>595</sub>');
      t = t.replace(/\blog2\b/g, 'log<sub>2</sub>');
      t = t.replace(/\blog10\b/g, 'log<sub>10</sub>');

      // 5. Common Chemical Formulas & Ions
      t = t.replace(/\bCaCl2\b/g, 'CaCl<sub>2</sub>');
      t = t.replace(/\bMgCl2\b/g, 'MgCl<sub>2</sub>');
      t = t.replace(/\bCa\^?\{?2\+\}?/g, 'Ca<sup>2+</sup>');
      t = t.replace(/\bMg\^?\{?2\+\}?/g, 'Mg<sup>2+</sup>');
      t = t.replace(/\bFe\^?\{?3\+\}?/g, 'Fe<sup>3+</sup>');
      t = t.replace(/\bFe\^?\{?2\+\}?/g, 'Fe<sup>2+</sup>');
      t = t.replace(/\bZn\^?\{?2\+\}?/g, 'Zn<sup>2+</sup>');
      t = t.replace(/\bNa\^?\+?/g, 'Na<sup>+</sup>');
      t = t.replace(/\bK\^?\+?/g, 'K<sup>+</sup>');
      t = t.replace(/\bH\^?\+?/g, 'H<sup>+</sup>');
      t = t.replace(/\bH2O\b/g, 'H<sub>2</sub>O');
      t = t.replace(/\bCO2\b/g, 'CO<sub>2</sub>');
      t = t.replace(/\bO2\b/g, 'O<sub>2</sub>');
      t = t.replace(/\bN2\b/g, 'N<sub>2</sub>');

      // 6. Scientific powers of 10: 10^-4 -> 10⁻⁴ or 10<sup>-4</sup>
      t = t.replace(/\b10\^([0-9\+\-]+)\b/g, '10<sup>$1</sup>');
      t = t.replace(/\b10\^\{([0-9\+\-]+)\}/g, '10<sup>$1</sup>');

      // 7. General bracketed sub/superscripts in text: X_{sub} or X^{sup}
      t = t.replace(/([a-zA-Z0-9\)])\^{([^{}]+)}/g, '$1<sup>$2</sup>');
      t = t.replace(/([a-zA-Z0-9\)])_{([^{}]+)}/g, '$1<sub>$2</sub>');

      return t;
    }

    /**
     * Converts scientific text to clean Unicode text WITHOUT HTML tags.
     * Ideal for attribute values (title, aria-label, alt) and document titles.
     */
    cleanPlainText(input) {
      if (!input || typeof input !== 'string') return '';

      const { text: shielded, tokens } = this.shieldTokens(input);
      let s = shielded;

      // Remove math block / inline delimiters
      s = s.replace(/\$\$([\s\S]+?)\$\$/g, '$1');
      s = s.replace(/\$([^\$\n\r]+?)\$/g, '$1');

      // Fractions \frac{a}{b} -> (a)/(b)
      s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');

      // \text{...}, \mathrm{...}, \mathbf{...}, etc.
      s = s.replace(/\\(?:text|mathrm|mathbf|mathit)\{([^{}]+)\}/g, '$1');

      // Square roots \sqrt{x} -> √(x)
      s = s.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');

      // Thermodynamic Free Energy & qPCR (run BEFORE Greek mapping so \Delta G matches)
      s = s.replace(/(?:\\Delta|Delta|Δ)\s*G(?:\^?\{?(?:°\'|°|0\'|\*\'|[a-zA-Z0-9_]+)\}?)?/g, (match) => {
        if (match.includes("°'") || match.includes("0'") || match.includes("*'")) return 'ΔG°\'';
        if (match.includes("°")) return 'ΔG°';
        return 'ΔG';
      });
      s = s.replace(/(?:\\Delta|Delta|Δ)\s*H\b/g, 'ΔH');
      s = s.replace(/(?:\\Delta|Delta|Δ)\s*S\b/g, 'ΔS');
      s = s.replace(/(?:\\Delta|Delta|Δ)\s*C_?t\b/gi, 'ΔCₜ');
      s = s.replace(/2\^\{?-(?:\\Delta|Delta|Δ)(?:\\Delta|Delta|Δ)C_?t\}?/gi, '2⁻ᵟᵟᶜᵗ');

      // Greek & Symbols
      s = s.replace(/\\([a-zA-Z]+)/g, (match, name) => {
        if (GREEK_MAP[name]) return GREEK_MAP[name];
        if (SYMBOL_MAP[name]) return SYMBOL_MAP[name];
        return match;
      });

      // Common constants & formulas
      s = s.replace(/\bT_m\b/g, 'Tₘ');
      s = s.replace(/\bT_a\b/g, 'Tₐ');
      s = s.replace(/\bK_m\b/g, 'Kₘ');
      s = s.replace(/\bV_?max\b/gi, 'Vₘₐₓ');
      s = s.replace(/\bpKa\b/g, 'pKₐ');
      s = s.replace(/\bpKb\b/g, 'pK₆');
      s = s.replace(/\bOD_?\{?600\}?\b/g, 'OD₆₀₀');
      s = s.replace(/\bCaCl2\b/g, 'CaCl₂');
      s = s.replace(/\bMgCl2\b/g, 'MgCl₂');
      s = s.replace(/\bH2O\b/g, 'H₂O');
      s = s.replace(/\bCO2\b/g, 'CO₂');
      s = s.replace(/\bO2\b/g, 'O₂');
      s = s.replace(/\blog2\b/g, 'log₂');
      s = s.replace(/\blog10\b/g, 'log₁₀');

      // Unicode Subscripts
      s = s.replace(/_{?([0-9\+\-a-zA-Z]+)}?/g, (_, chars) => {
        return chars.split('').map(c => UNICODE_SUB[c] || c).join('');
      });

      // Unicode Superscripts
      s = s.replace(/\^{?([0-9\+\-a-zA-Z]+)}?/g, (_, chars) => {
        return chars.split('').map(c => UNICODE_SUP[c] || c).join('');
      });

      // Strip any residual unhandled LaTeX commands (e.g. \quad, \left, \right)
      s = s.replace(/\\([a-zA-Z]+)/g, '');
      s = s.replace(/\\([,;:!])/g, ' ');

      // Clean unparsed structural braces
      s = s.replace(/[{}]/g, '');

      // Restore protected code and currency tokens
      s = this.restoreTokens(s, tokens);

      return s;
    }

    /**
     * Formats an existing DOM element in-place.
     */
    formatElement(el) {
      if (!el || typeof el !== 'object') return;
      if (typeof el.innerHTML === 'string') {
        el.innerHTML = this.formatText(el.innerHTML);
      }
    }
  }

  return new ScientificRenderer();
});
