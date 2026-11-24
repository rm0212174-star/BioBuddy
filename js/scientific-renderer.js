/**
 * ==============================================================================
 * BioBuddy - Academic Biotechnology & Science Learning Platform
 * File: js/scientific-renderer.js
 *
 * Central Scientific & Mathematical Notation Rendering Engine
 * - Robust KaTeX integration with graceful high-fidelity Unicode/HTML fallback.
 * - Converts LaTeX math delimiters ($...$, $$...$$, \[...\], \(...\)), Greek symbols,
 *   fractions, subscripts, superscripts, chemical formulas, and thermodynamic notation.
 * - Protects currency values ($25, $30,000, etc.) from accidental math parsing.
 * - Protects code blocks, inline code, and DNA/Protein FASTA sequences.
 * - Safe Markdown pipeline: renders headings (h2-h6), bold, lists, tables, blockquotes.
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
    'circ': '°',
    'quad': '   ',
    'qquad': '      ',
    'max': 'max',
    'min': 'min',
    'lim': 'lim',
    'ln': 'ln',
    'log': 'log',
    'sin': 'sin',
    'cos': 'cos',
    'tan': 'tan',
    'exp': 'exp'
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

  function sanitizeUrl(url) {
    if (!url) return '#';
    const clean = String(url).trim();
    if (/^(?:https?:\/\/|mailto:|\/|#)/i.test(clean)) {
      return clean;
    }
    return '#';
  }

  function extractBalancedBraces(str, startIndex) {
    if (!str || startIndex < 0 || startIndex >= str.length || str[startIndex] !== '{') return null;
    let depth = 0;
    for (let i = startIndex; i < str.length; i++) {
      if (str[i] === '{') depth++;
      else if (str[i] === '}') {
        depth--;
        if (depth === 0) return { content: str.slice(startIndex + 1, i), endIndex: i };
      }
    }
    return null;
  }

  function replaceFractions(str, renderFn) {
    if (!str || typeof str !== 'string' || !str.includes('\\frac')) return str;
    let idx = 0;
    let guard = 0;
    while ((idx = str.indexOf('\\frac', idx)) !== -1 && guard++ < 50) {
      let brace1 = idx + 5;
      while (brace1 < str.length && /\s/.test(str[brace1])) brace1++;
      if (str[brace1] !== '{') {
        idx += 5;
        continue;
      }
      const num = extractBalancedBraces(str, brace1);
      if (!num) {
        idx += 5;
        continue;
      }
      let brace2 = num.endIndex + 1;
      while (brace2 < str.length && /\s/.test(str[brace2])) brace2++;
      if (str[brace2] === '{') {
        const den = extractBalancedBraces(str, brace2);
        if (den) {
          const replacement = renderFn(num.content, den.content);
          str = str.slice(0, idx) + replacement + str.slice(den.endIndex + 1);
          idx += replacement.length;
          continue;
        }
      }
      const replacement = renderFn(num.content, null);
      str = str.slice(0, idx) + replacement + str.slice(num.endIndex + 1);
      idx += replacement.length;
    }
    return str;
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
     * and code blocks so they are never misidentified as math delimiters.
     * Guaranteed never to intercept math expressions like $58.44\text{ g}$.
     */
    shieldTokens(text) {
      const tokens = [];
      let shielded = String(text || '');

      // 1. Shield Code Blocks ```...```
      shielded = shielded.replace(/```(?:[a-zA-Z0-9_\-]+)?\n([\s\S]*?)```/g, (match, code) => {
        const id = `${PUA_START}BIOBUDDYTOKENCODEBLOCK${tokens.length}${PUA_END}`;
        tokens.push({ id, content: match, codeContent: code, isCode: true, isBlock: true });
        return id;
      });

      // 2. Shield Inline Code `...`
      shielded = shielded.replace(/`([^`\n]+)`/g, (match, code) => {
        const id = `${PUA_START}BIOBUDDYTOKENINLINECODE${tokens.length}${PUA_END}`;
        tokens.push({ id, content: match, codeContent: code, isCode: true, isBlock: false });
        return id;
      });

      // 3. Shield Currency amounts (e.g. $25, $30,000, $2.50, $100k, $50M)
      // Must not match if preceded by another dollar sign ($$2) or followed by math operators/symbols or primes (' or ′)
      shielded = shielded.replace(/(?<![\$\\])\$(?:\s*)(\d+(?:,\d{3})*(?:\.\d+)?(?:\s*(?:k|M|billion|million|USD|CAD|AUD|EUR|GBP))?)(?![a-zA-Z0-9_\^\{\}\+\-\*\/\\\$'′]|\.\d)/gi, (match, num, offset, fullStr) => {
        // If followed on the same line by a closing $ that has math commands, this is MATH, not currency!
        const after = fullStr.slice(offset + match.length);
        const lineEnd = after.indexOf('\n');
        const sameLineAfter = lineEnd === -1 ? after : after.slice(0, lineEnd);
        const closingDollar = sameLineAfter.indexOf('$');
        if (closingDollar !== -1) {
          const between = sameLineAfter.slice(0, closingDollar);
          if (/\\\w+|[\^_{}=±×·÷≤≥≠~]/.test(between)) {
            return match; // Legitimate math expression
          }
        }

        const id = `${PUA_START}BIOBUDDYTOKENCURRENCY${tokens.length}${PUA_END}`;
        tokens.push({ id, content: match, isCurrency: true });
        return id;
      });

      // 4. Shield Escaped dollar signs \$
      shielded = shielded.replace(/\\\$/g, () => {
        const id = `${PUA_START}BIOBUDDYTOKENCURRENCY${tokens.length}${PUA_END}`;
        tokens.push({ id, content: '$', isCurrency: true });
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
     * Extracts and shields math blocks ($$...$$, $...$, \[...\], \(...\))
     */
    extractMathTokens(text) {
      const mathTokens = [];
      let isolated = String(text || '');

      // 1. Normalize LaTeX display & inline math delimiters
      isolated = isolated.replace(/\\\[([\s\S]+?)\\\]/g, '$$$$$1$$$$');
      isolated = isolated.replace(/\\\(([\s\S]+?)\\\)/g, '$$$1$$');

      // 2. Display Math ($$...$$)
      isolated = isolated.replace(/\$\$([\s\S]+?)\$\$/g, (_, mathContent) => {
        const id = `${PUA_START}BIOBUDDYTOKENMATHDISP${mathTokens.length}${PUA_END}`;
        mathTokens.push({ id, content: mathContent.trim(), isMath: true, isDisplay: true });
        return id;
      });

      // 3. Inline Math with explicit LaTeX commands or math indicators:
      isolated = isolated.replace(/\$([^\$\n\r]+?)\$/g, (match, mathContent) => {
        if (/\\\w+|[\^_{}=±×·÷≤≥≠~]|(?:\b(?:mol|g|kg|mg|mL|L|kDa|bp|kb|M|mM|pH)\b)/.test(mathContent)) {
          const id = `${PUA_START}BIOBUDDYTOKENMATHINL${mathTokens.length}${PUA_END}`;
          mathTokens.push({ id, content: mathContent.trim(), isMath: true, isDisplay: false });
          return id;
        }
        return match;
      });

      // 4. Any remaining inline math $...$ (e.g. $x$, $T_m$, $CaCl_2$)
      isolated = isolated.replace(/\$([^\$\n\r]+?)\$/g, (_, mathContent) => {
        const id = `${PUA_START}BIOBUDDYTOKENMATHINL${mathTokens.length}${PUA_END}`;
        mathTokens.push({ id, content: mathContent.trim(), isMath: true, isDisplay: false });
        return id;
      });

      return { text: isolated, mathTokens };
    }

    /**
     * Normalizes nucleic acid base notations and eliminates raw LaTeX or mangled text artifacts
     * (e.g. extA, extT, extC, extG, \text{A}, \text{T}, \text{C}, \text{G}).
     * Guarantees that legitimate scientific vocabulary (extension, extraction, extremophile,
     * extracellular, external, extinction, textbook, next, context, etc.) is NEVER corrupted.
     *
     * @param {string} input - Raw scientific or markdown text
     * @returns {string} Clean scientific text with standardized base notation
     */
    normalizeDnaBaseNotation(input) {
      if (!input || typeof input !== 'string') return '';
      let s = input;

      // 1. Explicit DNA/RNA base names with artifacts in parentheses:
      // Handles: Adenine (extA), **Adenine** (extA), **Adenine (extA)**, Adenine (\text{A}), Adenine ($\text{A}$), Adenine (\text A)
      s = s.replace(/(\*{1,2})?\b(Adenine|Thymine|Cytosine|Guanine|Uracil)\b(\*{1,2})?\s*\(\s*(?:\$?\\*(?:text|mathrm|textnormal)?\{?\s*|ext\s*)?([ATCGU])\}?\$?\s*\)(\*{1,2})?/gi, (m, b1, name, b2, letter, b3) => {
        const capName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
        const l = letter.toUpperCase();
        if (b1 && b3 && b1 === b3) return `${b1}${capName} (${l})${b1}`;
        if (b1 && b2 && b1 === b2) return `${b1}${capName}${b1} (${l})`;
        if (b1) return `${b1}${capName} (${l})${b1}`;
        return `${capName} (${l})`;
      });

      // 2. Base names followed by colon or equals: e.g. Adenine: extA -> Adenine: A
      s = s.replace(/\b(Adenine|Thymine|Cytosine|Guanine|Uracil)\s*[:=]\s*(?:\$?\\*(?:text|mathrm|textnormal)?\{?\s*|ext\s*)?([ATCGU])\}?\$?/gi, (m, name, letter) => {
        const capName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
        return `${capName}: ${letter.toUpperCase()}`;
      });

      // 3. Full base names inside math or \text{...}
      // e.g. $\text{Adenine}$ -> Adenine, \text{Thymine} -> Thymine
      s = s.replace(/\$(?:\\*(?:text|mathrm|textnormal)\{)?(Adenine|Thymine|Cytosine|Guanine|Uracil)\}?\$/gi, '$1');
      s = s.replace(/\\(?:text|mathrm|textnormal)\{(Adenine|Thymine|Cytosine|Guanine|Uracil)\}/gi, '$1');

      // 4. Deoxynucleotides: \text{dA}, \text{dT}, \text{dC}, \text{dG} or ext(dA), extdA
      s = s.replace(/\\(?:text|mathrm|textnormal)\{d([ATCGU])\}/gi, 'd$1');
      s = s.replace(/\bext\s*d([ATCGU])\b/gi, 'd$1');

      // 5. Base pairing notation with \text or ext:
      // e.g. \text{A–T}, \text{A-T}, \text{C–G}, \text{C-G}, \text{A}=\text{T}, \text{C}\equiv\text{G}
      s = s.replace(/\\(?:text|mathrm|textnormal)\{([ATCGU])\s*([–\-=—\:\≡]+)\s*([ATCGU])\}/g, '$1$2$3');

      // 6. Single base letter in \text{...} or \text A
      s = s.replace(/\\(?:text|mathrm|textnormal)\{([ATCGU])\}/g, '$1');
      s = s.replace(/\\(?:text|mathrm|textnormal)\s+([ATCGU])\b/g, '$1');

      // 7. Standalone artifact words extA, extT, extC, extG, extU (strictly bounded by word boundaries)
      // Must NEVER match extension, extraction, extremophile, extracellular, external, etc.
      s = s.replace(/\bext([ATCGU])\b/g, '$1');
      s = s.replace(/\bext\(([ATCGU])\)/g, '($1)');

      // --------------------------------------------------------------------------
      // 8. DNA/RNA Directionality & Prime Notation Standardization
      // --------------------------------------------------------------------------
      // Directionality arrows: $5' \rightarrow 3'$, $5' \to 3'$, $5' -> 3'$, $5' → 3'$, $5′ → 3′$
      s = s.replace(/(^|[\s\(\[\{])\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*(?:\\rightarrow|\\to|->|→)\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$15′ → 3′');
      s = s.replace(/(^|[\s\(\[\{])\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*(?:\\rightarrow|\\to|->|→)\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$13′ → 5′');

      // Directionality with "to": $5'$ to $3'$, $5′$ to $3′$, $5' to $3'$, $5′ to $3′$, 5' to 3'
      s = s.replace(/(^|[\s\(\[\{])\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$15′ to 3′');
      s = s.replace(/(^|[\s\(\[\{])\$?\s*3(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$13′ to 5′');

      // Carbon numbering ranges: $1'$ to $5'$, $1′$ to $5′$, $1' to $5'$, 1' to 5', 1′ to 5′
      s = s.replace(/(^|[\s\(\[\{])\$?\s*1(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+to\s+\$?\s*5(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))(?:\s*\$)?/g, '$11′ to 5′');

      // Prime functional groups: $5'$ phosphate, $3'$ hydroxyl (OH) group, 3'-OH, 5'-phosphate
      s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s*-\s*OH\b/gi, '$1$2′-OH');
      s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s*-\s*phosphate\b/gi, '$1$2′-phosphate');
      s = s.replace(/(^|[\s\(\[\{])\$?\s*([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\s*\$?\s+(phosphate|hydroxyl|end|carbon|position|terminus|cap|overhang|nucleotide|poly\(A\))\b/gi, '$1$2′ $3');

      // Standalone prime carbons in math delimiters: $5'$, $3'$, $2'$, $1'$, $4'$, $5′$, $3′$, $2′$, $1′$, $4′$, $5^\prime$
      s = s.replace(/\$([1-5])(?:\'|′|\^\\*(?:prime|\{\\*(?:prime|\'\})\}))\$/g, '$1′');
      // Stray unclosed dollar before prime carbon: e.g. $5′, $3′, $2′, $5', $3', $2'
      s = s.replace(/(^|[\s\(\[\{])\$([1-5])[\'′](?!\$)/g, '$1$2′');
      // Standardize 1'-5' with ASCII apostrophe in plain scientific prose (preserves oligonucleotide sequences like 5'-AGATC...-3')
      s = s.replace(/(?<![A-Za-z]{2,}\-)\b([1-5])\'(?=\s*(?:end|phosphate|hydroxyl|carbon|position|terminus|cap|overhang|nucleotide|poly|to|→|->|–|\)|,|;|\.|\?|$))(?!\-[A-Za-z]{3,})/gi, '$1′');

      // --------------------------------------------------------------------------
      // 9. Chemical Groups in Prose (H group instead of OH, etc.)
      // --------------------------------------------------------------------------
      s = s.replace(/\$?\\*(?:text|mathrm)?\{?H\}?\$?\s+group\s+instead\s+of\s+(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?OH\}?\$?/gi, 'H group instead of OH');
      s = s.replace(/\b(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?H\}?\$?\s+instead\s+of\s+(?:an?\s+)?\$?\\*(?:text|mathrm)?\{?OH\}?\$?/gi, 'H instead of OH');

      return s;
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

      input = this.normalizeDnaBaseNotation(input);
      this.checkKaTeX();
      const { text: shielded, tokens } = this.shieldTokens(input);
      const { text: isolated, mathTokens } = this.extractMathTokens(shielded);

      let textPart = isolated;
      if (options.escapeHtml) {
        textPart = escapeHtml(textPart);
      }
      textPart = this.replaceUnbracketedScientific(textPart);

      // Render math tokens using KaTeX or internal fallback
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

        textPart = textPart.split(id).join(wrapped);
      });

      // Restore protected code and currency tokens
      const finalHtml = this.restoreTokens(textPart, tokens);

      return finalHtml;
    }

    /**
     * Complete Markdown and Scientific Equation Rendering Pipeline.
     * Renders Markdown headings (h2-h6), bold, italic, lists, code, tables, blockquotes,
     * links, and mathematical equations ($...$, $$...$$, \[...\], \(...\)) safely without raw markers.
     *
     * @param {string} input - Raw Markdown text with mathematical expressions
     * @param {object} options - Configuration overrides
     * @returns {string} Fully formatted, sanitized, responsive HTML
     */
    formatMarkdown(input, options = {}) {
      if (!input || typeof input !== 'string') return '';

      this.checkKaTeX();

      // 1. Normalize line endings & ensure separation before headings
      let text = input.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
      text = text.replace(/([^\n])\n(#{1,6}\s+)/g, '$1\n\n$2');

      // Sanitize dangerous HTML elements, event handlers, and javascript URIs before markdown parsing
      text = text.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
      text = text.replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '');
      text = text.replace(/\bon\w+\s*=\s*(['"]).*?\1/gi, '');
      text = text.replace(/\bon\w+\s*=\s*[^>\s]+/gi, '');
      text = text.replace(/javascript\s*:/gi, '');

      // Normalize DNA base notation and LaTeX artifacts before shielding
      text = this.normalizeDnaBaseNotation(text);

      // 2. Shield code and currency tokens, then extract math
      const { text: shielded, tokens } = this.shieldTokens(text);
      const { text: isolated, mathTokens } = this.extractMathTokens(shielded);
      let md = isolated;

      // Strict HTML entity escaping on markdown prose to eliminate XSS
      md = escapeHtml(md);

      // Apply unbracketed scientific notations (T_m, CaCl2, Ca2+, ΔG, etc.)
      md = this.replaceUnbracketedScientific(md);
      md = this.normalizeDnaBaseNotation(md);

      // 3. Markdown Tables (GFM syntax)
      md = md.replace(/(?:^|\n)\|(.+)\|\n\|[-:| ]+\|\n((?:\|.+\|\n?)+)/g, (match, header, rows) => {
        const ths = header.split('|').map(s => s.trim()).filter(Boolean).map(h => `<th>${h}</th>`).join('');
        const rowLines = rows.trim().split('\n');
        const trs = rowLines.map(r => {
          const tds = r.split('|').map(s => s.trim()).filter(Boolean).map(d => `<td>${d}</td>`).join('');
          return `<tr>${tds}</tr>`;
        }).join('');
        return `\n<div class="ai-table-wrap"><table class="ai-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>\n`;
      });

      // 4. Headings: #, ##, ###, ####, #####, ###### (Strip all raw hashes!)
      md = md.replace(/^\s*######\s+(.*?)(?:\s*#*)?$/gm, '<h6 class="ai-msg-h6">$1</h6>');
      md = md.replace(/^\s*#####\s+(.*?)(?:\s*#*)?$/gm, '<h5 class="ai-msg-h5">$1</h5>');
      md = md.replace(/^\s*####\s+(.*?)(?:\s*#*)?$/gm, '<h4 class="ai-msg-h4">$1</h4>');
      md = md.replace(/^\s*###\s+(.*?)(?:\s*#*)?$/gm, '<h3 class="ai-msg-h3">$1</h3>');
      md = md.replace(/^\s*##\s+(.*?)(?:\s*#*)?$/gm, '<h2 class="ai-msg-h2">$1</h2>');
      md = md.replace(/^\s*#\s+(.*?)(?:\s*#*)?$/gm, '<h2 class="ai-msg-h2">$1</h2>');

      // 5. Blockquotes > quote
      md = md.replace(/^\s*&gt;\s+(.*)$/gm, '<blockquote class="ai-blockquote">$1</blockquote>');
      md = md.replace(/(<blockquote class="ai-blockquote">[\s\S]*?<\/blockquote>)\n+(?=<blockquote)/g, '$1');

      // 6. Bold, Italic, Strikethrough
      md = md.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
      md = md.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      md = md.replace(/__([^_]+)__/g, '<strong>$1</strong>');
      md = md.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
      md = md.replace(/_([^_\n]+)_/g, '<em>$1</em>');
      md = md.replace(/~~([^~]+)~~/g, '<del>$1</del>');

      // 7. Sanitized Links [text](url)
      md = md.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, url) => {
        const safeHref = sanitizeUrl(url);
        return `<a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer" class="ai-link">${label}</a>`;
      });

      // 8. Lists (Unordered & Ordered Numbered Steps)
      md = md.replace(/^\s*[-*+]\s+(.*)$/gm, '<li class="ai-list-item">$1</li>');
      md = md.replace(/^\s*(\d+)\.\s+(.*)$/gm, '<li class="ai-num-item"><strong class="num-prefix">$1.</strong> $2</li>');

      md = md.replace(/((?:<li class="ai-list-item">.*?<\/li>\s*)+)/g, '<ul class="ai-bullet-list">$1</ul>');
      md = md.replace(/((?:<li class="ai-num-item">.*?<\/li>\s*)+)/g, '<ol class="ai-num-list">$1</ol>');

      // 9. Horizontal rules
      md = md.replace(/^\s*(?:---|\*\*\*|___)\s*$/gm, '<hr class="ai-divider">');

      // 10. Paragraphs & block-level separation
      const blocks = md.split(/\n{2,}/);
      const formattedBlocks = blocks.map(block => {
        const trimmed = block.trim();
        if (!trimmed) return '';
        // If already a structural block element, do not wrap in <p>
        if (/^<(?:h[2-6]|pre|div|table|ul|ol|blockquote|hr)/.test(trimmed)) {
          return trimmed;
        }
        const withBreaks = trimmed.replace(/\n/g, '<br>');
        return `<p class="ai-msg-p">${withBreaks}</p>`;
      });

      let result = formattedBlocks.filter(Boolean).join('\n\n');

      // 11. Render math tokens and restore into result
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

        result = result.split(id).join(wrapped);
      });

      // 12. Restore code and currency tokens
      for (let i = tokens.length - 1; i >= 0; i--) {
        const tok = tokens[i];
        let replacement = '';
        if (tok.isCode) {
          if (tok.isBlock) {
            replacement = `<pre class="ai-code-block"><code>${escapeHtml(tok.codeContent)}</code></pre>`;
          } else {
            replacement = `<code class="ai-inline-code">${escapeHtml(tok.codeContent)}</code>`;
          }
        } else if (tok.isCurrency) {
          replacement = escapeHtml(tok.content);
        } else {
          replacement = escapeHtml(tok.content);
        }

        result = result.split(tok.id).join(replacement);
      }

      // 13. Final cleanup of accidental container nestings
      result = result.replace(/<p class="ai-msg-p">\s*(<div class="sci-formula-wrap"[\s\S]*?<\/div>\s*<\/div>)\s*<\/p>/g, '$1');
      result = result.replace(/<p class="ai-msg-p">\s*(<pre class="ai-code-block"[\s\S]*?<\/pre>)\s*<\/p>/g, '$1');
      result = result.replace(/<p class="ai-msg-p">\s*<\/p>/g, '');

      return result;
    }

    /**
     * Converts a math expression into safe HTML without KaTeX.
     */
    renderMathInternal(math, isDisplayMode = false, isTopLevel = true) {
      try {
        let m = String(math || '').trim();
        m = this.normalizeDnaBaseNotation(m);
        if (isTopLevel) {
          m = escapeHtml(m);
        }

        // \text{...}, \mathrm{...}, \textnormal{...}, \operatorname{...}
        m = m.replace(/\\(?:text|mathrm|textnormal|operatorname)\{([^{}]+)\}/g, '<span class="sci-text">$1</span>');
        m = m.replace(/\\(?:text|mathrm|textnormal|operatorname)\s+([a-zA-Z0-9_\-]+)/g, '<span class="sci-text">$1</span>');
        m = m.replace(/\\mathbf\{([^{}]+)\}/g, '<strong>$1</strong>');
        m = m.replace(/\\mathit\{([^{}]+)\}/g, '<em>$1</em>');

        // Fractions \frac{num}{den} with balanced brace support
        m = replaceFractions(m, (num, den) => {
          if (den !== null) {
            return `<span class="sci-fraction"><span class="sci-num">${this.renderMathInternal(num, false, false)}</span><span class="sci-den">${this.renderMathInternal(den, false, false)}</span></span>`;
          }
          return `(${this.renderMathInternal(num, false, false)})`;
        });

        // Thermodynamic Free Energy & Constants
        m = m.replace(/(?:\\Delta|Delta|Δ)\s*G(?:\^?\{?(?:°\'|°|0\'|\*\'|[a-zA-Z0-9_]+)\}?)?/g, (match) => {
          if (match.includes("°'") || match.includes("0'") || match.includes("*'")) return 'ΔG°\'';
          if (match.includes("°")) return 'ΔG°';
          return 'ΔG';
        });
        m = m.replace(/(?:\\Delta|Delta|Δ)\s*H\b/g, 'ΔH');
        m = m.replace(/(?:\\Delta|Delta|Δ)\s*S\b/g, 'ΔS');

        // Replace Greek Letters & Symbols
        m = m.replace(/\\([a-zA-Z]+)/g, (match, name) => {
          if (GREEK_MAP[name]) return GREEK_MAP[name];
          if (SYMBOL_MAP[name]) return SYMBOL_MAP[name];
          return match;
        });

        // Superscripts with curly braces ^{...}
        m = m.replace(/\^{([^{}]+)}/g, '<sup>$1</sup>');
        // Subscripts with curly braces _{...}
        m = m.replace(/_{([^{}]+)}/g, '<sub>$1</sub>');

        // Simple single-token superscripts X^2 or 10^-4 or Na^+
        m = m.replace(/\^([a-zA-Z0-9\+\-]+)/g, '<sup>$1</sup>');
        // Simple single-token subscripts X_1 or K_m
        m = m.replace(/_([a-zA-Z0-9\+\-]+)/g, '<sub>$1</sub>');

        // Remove any residual backslashes before known non-letters or spaces
        m = m.replace(/\\([,;:! ])/g, ' ');

        // Clean unparsed structural braces
        m = m.replace(/[{}]/g, '');

        return m;
      } catch (_) {
        return escapeHtml(math);
      }
    }

    /**
     * Replaces common scientific terms and LaTeX fragments appearing in ordinary text
     * without surrounding dollar delimiters.
     */
    replaceUnbracketedScientific(text) {
      let t = this.normalizeDnaBaseNotation(text);

      // 1. Unbracketed \text{...}, \mathrm{...}, \mathbf{...}, \mathit{...} outside math
      t = t.replace(/\\(?:text|mathrm|textnormal|operatorname)\{([^{}]+)\}/g, '$1');
      t = t.replace(/\\(?:text|mathrm|textnormal|operatorname)\s+([a-zA-Z0-9_\-]+)/g, '$1');
      t = t.replace(/\\mathbf\{([^{}]+)\}/g, '<strong>$1</strong>');
      t = t.replace(/\\mathit\{([^{}]+)\}/g, '<em>$1</em>');

      // 2. Thermodynamic Free Energy Notation: Delta G, \Delta G, Delta G°', Delta H, Delta S
      t = t.replace(/(?:\\Delta|Delta|Δ)\s*G(?:\^?\{?(?:°\'|°|0\'|\*\'|[a-zA-Z0-9_]+)\}?)?/g, (match) => {
        if (match.includes("°'") || match.includes("0'") || match.includes("*'")) return 'ΔG<sup>°\'</sup>';
        if (match.includes("°")) return 'ΔG<sup>°</sup>';
        return 'ΔG';
      });
      t = t.replace(/(?:\\Delta|Delta|Δ)\s*H\b/g, 'ΔH');
      t = t.replace(/(?:\\Delta|Delta|Δ)\s*S\b/g, 'ΔS');
      t = t.replace(/(?:\\Delta|Delta|Δ)\s*C_?t\b/gi, 'ΔC<sub>t</sub>');
      t = t.replace(/2\^\{?-(?:\\Delta|Delta|Δ)(?:\\Delta|Delta|Δ)C_?t\}?/gi, '2<sup>-ΔΔC<sub>t</sub></sup>');

      // 3. Explicit LaTeX commands: \alpha, \beta, \Delta, \times, etc.
      t = t.replace(/\\([a-zA-Z]+)/g, (match, name) => {
        if (GREEK_MAP[name]) return GREEK_MAP[name];
        if (SYMBOL_MAP[name]) return SYMBOL_MAP[name];
        return match;
      });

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

      // 5. Common Chemical Formulas & Ions (Requires charge for ions; does NOT corrupt elemental symbols or compound names)
      t = t.replace(/\bCaCl2\b/g, 'CaCl<sub>2</sub>');
      t = t.replace(/\bMgCl2\b/g, 'MgCl<sub>2</sub>');
      t = t.replace(/\bCa(?:\^\{?2\+\}?|\^?2\+)(?![a-zA-Z0-9])/g, 'Ca<sup>2+</sup>');
      t = t.replace(/\bMg(?:\^\{?2\+\}?|\^?2\+)(?![a-zA-Z0-9])/g, 'Mg<sup>2+</sup>');
      t = t.replace(/\bFe(?:\^\{?3\+\}?|\^?3\+)(?![a-zA-Z0-9])/g, 'Fe<sup>3+</sup>');
      t = t.replace(/\bFe(?:\^\{?2\+\}?|\^?2\+)(?![a-zA-Z0-9])/g, 'Fe<sup>2+</sup>');
      t = t.replace(/\bZn(?:\^\{?2\+\}?|\^?2\+)(?![a-zA-Z0-9])/g, 'Zn<sup>2+</sup>');
      t = t.replace(/\bNa(?:\^\{?\+\}?|\^?\+)(?![a-zA-Z0-9])/g, 'Na<sup>+</sup>');
      t = t.replace(/\bK(?:\^\{?\+\}?|\^?\+)(?![a-zA-Z0-9])/g, 'K<sup>+</sup>');
      t = t.replace(/\bH(?:\^\{?\+\}?|\^?\+)(?![a-zA-Z0-9])/g, 'H<sup>+</sup>');
      t = t.replace(/\bCl(?:\^\{?\-\}?|\^?\-)(?![a-zA-Z0-9])/g, 'Cl<sup>-</sup>');
      t = t.replace(/\bH2O\b/g, 'H<sub>2</sub>O');
      t = t.replace(/\bCO2\b/g, 'CO<sub>2</sub>');
      t = t.replace(/\bO2\b/g, 'O<sub>2</sub>');
      t = t.replace(/\bN2\b/g, 'N<sub>2</sub>');

      // 6. Scientific powers of 10: 10^-4 -> 10<sup>-4</sup>
      t = t.replace(/\b10\^([0-9\+\-]+)\b/g, '10<sup>$1</sup>');
      t = t.replace(/\b10\^\{([0-9\+\-]+)\}/g, '10<sup>$1</sup>');

      // 7. General bracketed sub/superscripts in text: X_{sub} or X^{sup}
      t = t.replace(/([a-zA-Z0-9\)])\^{([^{}]+)}/g, '$1<sup>$2</sup>');
      t = t.replace(/([a-zA-Z0-9\)])_{([^{}]+)}/g, '$1<sub>$2</sub>');

      // 8. Clean up stray or unclosed math delimiters in prose
      t = t.replace(/\\\(|\\\)/g, '');
      t = t.replace(/\\\[|\\\]/g, '');
      t = t.replace(/\$\$/g, '');
      // Clean stray unclosed dollar sign before punctuation or space
      t = t.replace(/(?<!\w)\$\s*(?=[,\.;:!\?\)\s]|$)/g, '');

      return t;
    }

    /**
     * Converts scientific text to clean Unicode text WITHOUT HTML tags.
     * Ideal for attribute values (title, aria-label, alt) and document titles.
     */
    cleanPlainText(input) {
      if (!input || typeof input !== 'string') return '';

      input = this.normalizeDnaBaseNotation(input);
      const { text: shielded, tokens } = this.shieldTokens(input);
      let s = shielded;

      // Normalize LaTeX delimiters
      s = s.replace(/\\\[([\s\S]+?)\\\]/g, '$1');
      s = s.replace(/\\\(([\s\S]+?)\\\)/g, '$1');

      // Remove math block / inline delimiters
      s = s.replace(/\$\$([\s\S]+?)\$\$/g, '$1');
      s = s.replace(/\$([^\$\n\r]+?)\$/g, '$1');

      // Fractions \frac{a}{b} -> (a)/(b) with balanced brace support
      s = replaceFractions(s, (num, den) => {
        return den !== null ? `(${num})/(${den})` : `(${num})`;
      });

      // \text{...}, \mathrm{...}, \mathbf{...}, etc.
      s = s.replace(/\\(?:text|mathrm|mathbf|mathit)\{([^{}]+)\}/g, '$1');
      s = s.replace(/\\(?:text|mathrm|mathbf|mathit)\s+([a-zA-Z0-9_\-]+)/g, '$1');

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

      // Clean stray unclosed dollar sign
      s = s.replace(/(?<!\w)\$\s*(?=[,\.;:!\?\)\s]|$)/g, '');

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
        el.innerHTML = this.formatMarkdown(el.innerHTML);
      }
    }

    /**
     * Renders any remaining LaTeX math in a DOM element via KaTeX auto-render if available.
     */
    renderElement(el) {
      if (!el || typeof el !== 'object') return;
      if (typeof window !== 'undefined' && typeof window.renderMathInElement === 'function') {
        try {
          window.renderMathInElement(el, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '\\[', right: '\\]', display: true },
              { left: '\\(', right: '\\)', display: false },
              { left: '$', right: '$', display: false }
            ],
            throwOnError: false
          });
        } catch (_) {}
      }
    }
  }

  return new ScientificRenderer();
});
