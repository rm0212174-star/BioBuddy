/**
 * ==============================================================================
 * BioBuddy - Virtual Scientific Calculator (GATE Standard Compliant)
 * File: js/scientific-calculator.js
 * 
 * Provides:
 * - Floating/docked modal scientific calculator for numerical problem solving.
 * - Arithmetic, trigonometric (Deg/Rad), logarithmic, powers, roots, factorials, and constants.
 * - Mobile responsive layout, zero horizontal overflow, touch-friendly key buttons.
 * - Keyboard input support.
 * 
 * Permitted in GATE XL; strictly disabled in CSIR-UGC NET examinations.
 * ==============================================================================
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.BioBuddyScientificCalculator = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  class ScientificCalculator {
    constructor(containerId = 'examCalculatorContainer') {
      this.containerId = containerId;
      this.container = null;
      this.display = null;
      this.subDisplay = null;
      this.currentInput = '0';
      this.expression = '';
      this.isDegree = true;
      this.memory = 0;
      this.isOpen = false;
      this.justEvaluated = false;
    }

    init() {
      if (typeof document === 'undefined') return;
      let existing = document.getElementById(this.containerId);
      if (!existing) {
        existing = document.createElement('div');
        existing.id = this.containerId;
        existing.className = 'scientific-calc-modal';
        existing.style.display = 'none';
        existing.setAttribute('role', 'dialog');
        existing.setAttribute('aria-label', 'Scientific Virtual Calculator');
        document.body.appendChild(existing);
      }
      this.container = existing;
      this.render();
      this.attachEvents();
    }

    render() {
      if (!this.container) return;
      this.container.innerHTML = `
        <div class="calc-card">
          <div class="calc-header">
            <div class="calc-title">
              <span class="calc-icon">🔬</span>
              <span>GATE Scientific Calculator</span>
              <span class="calc-badge-deg" id="calcDegRadBadge">${this.isDegree ? 'DEG' : 'RAD'}</span>
            </div>
            <div class="calc-header-actions">
              <button type="button" class="calc-btn-close" id="calcCloseBtn" aria-label="Close Calculator">&times;</button>
            </div>
          </div>
          
          <div class="calc-screen">
            <div class="calc-sub-display" id="calcSubDisplay"></div>
            <div class="calc-main-display" id="calcMainDisplay">0</div>
          </div>

          <div class="calc-keypad">
            <!-- Row 1: Mode & Memory -->
            <button type="button" class="calc-key calc-key-mode" data-action="toggle-angle" id="calcToggleAngle">${this.isDegree ? 'Rad' : 'Deg'}</button>
            <button type="button" class="calc-key calc-key-mem" data-action="mem-clear">MC</button>
            <button type="button" class="calc-key calc-key-mem" data-action="mem-recall">MR</button>
            <button type="button" class="calc-key calc-key-mem" data-action="mem-plus">M+</button>
            <button type="button" class="calc-key calc-key-danger" data-action="clear-all">C</button>
            <button type="button" class="calc-key calc-key-warning" data-action="backspace">⌫</button>

            <!-- Row 2: Trig & Powers -->
            <button type="button" class="calc-key calc-key-fn" data-action="fn-sin">sin</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-cos">cos</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-tan">tan</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-power">x^y</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-sqrt">√</button>
            <button type="button" class="calc-key calc-key-op" data-action="op-div">÷</button>

            <!-- Row 3: Logs & Constants -->
            <button type="button" class="calc-key calc-key-fn" data-action="fn-ln">ln</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-log">log₁₀</button>
            <button type="button" class="calc-key calc-key-num" data-num="7">7</button>
            <button type="button" class="calc-key calc-key-num" data-num="8">8</button>
            <button type="button" class="calc-key calc-key-num" data-num="9">9</button>
            <button type="button" class="calc-key calc-key-op" data-action="op-mul">×</button>

            <!-- Row 4: Exp, Reciprocal & Numbers -->
            <button type="button" class="calc-key calc-key-fn" data-action="fn-exp">e^x</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-inv">1/x</button>
            <button type="button" class="calc-key calc-key-num" data-num="4">4</button>
            <button type="button" class="calc-key calc-key-num" data-num="5">5</button>
            <button type="button" class="calc-key calc-key-num" data-num="6">6</button>
            <button type="button" class="calc-key calc-key-op" data-action="op-sub">−</button>

            <!-- Row 5: Pi, Factorial & Numbers -->
            <button type="button" class="calc-key calc-key-fn" data-action="const-pi">π</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-fact">n!</button>
            <button type="button" class="calc-key calc-key-num" data-num="1">1</button>
            <button type="button" class="calc-key calc-key-num" data-num="2">2</button>
            <button type="button" class="calc-key calc-key-num" data-num="3">3</button>
            <button type="button" class="calc-key calc-key-op" data-action="op-add">+</button>

            <!-- Row 6: Euler, Sign, Zero, Dot, Equal -->
            <button type="button" class="calc-key calc-key-fn" data-action="const-e">e</button>
            <button type="button" class="calc-key calc-key-fn" data-action="toggle-sign">±</button>
            <button type="button" class="calc-key calc-key-num" data-num="0">0</button>
            <button type="button" class="calc-key calc-key-num" data-action="dot">.</button>
            <button type="button" class="calc-key calc-key-eval" data-action="evaluate" style="grid-column: span 2;">=</button>
          </div>
        </div>
      `;

      this.display = this.container.querySelector('#calcMainDisplay');
      this.subDisplay = this.container.querySelector('#calcSubDisplay');
    }

    attachEvents() {
      if (!this.container) return;

      const closeBtn = this.container.querySelector('#calcCloseBtn');
      if (closeBtn) closeBtn.addEventListener('click', () => this.hide());

      this.container.addEventListener('click', (e) => {
        const target = e.target.closest('.calc-key');
        if (!target) return;

        const num = target.getAttribute('data-num');
        const action = target.getAttribute('data-action');

        if (num !== null) {
          this.appendNumber(num);
        } else if (action) {
          this.handleAction(action);
        }
      });
    }

    show() {
      if (!this.container) this.init();
      this.container.style.display = 'flex';
      this.isOpen = true;
    }

    hide() {
      if (this.container) this.container.style.display = 'none';
      this.isOpen = false;
    }

    toggle() {
      if (this.isOpen) this.hide();
      else this.show();
    }

    updateDisplay() {
      if (this.display) this.display.innerText = this.currentInput;
      if (this.subDisplay) this.subDisplay.innerText = this.expression;
    }

    appendNumber(digit) {
      if (this.justEvaluated) {
        this.currentInput = digit;
        this.expression = '';
        this.justEvaluated = false;
      } else if (this.currentInput === '0' || this.currentInput === 'Error') {
        this.currentInput = digit;
      } else {
        this.currentInput += digit;
      }
      this.updateDisplay();
    }

    handleAction(action) {
      try {
        switch (action) {
          case 'clear-all':
            this.currentInput = '0';
            this.expression = '';
            this.justEvaluated = false;
            break;

          case 'backspace':
            if (this.currentInput.length > 1 && this.currentInput !== 'Error') {
              this.currentInput = this.currentInput.slice(0, -1);
            } else {
              this.currentInput = '0';
            }
            break;

          case 'dot':
            if (this.justEvaluated) {
              this.currentInput = '0.';
              this.expression = '';
              this.justEvaluated = false;
            } else if (!this.currentInput.includes('.')) {
              this.currentInput += '.';
            }
            break;

          case 'toggle-sign':
            if (this.currentInput !== '0' && this.currentInput !== 'Error') {
              if (this.currentInput.startsWith('-')) {
                this.currentInput = this.currentInput.slice(1);
              } else {
                this.currentInput = '-' + this.currentInput;
              }
            }
            break;

          case 'toggle-angle':
            this.isDegree = !this.isDegree;
            const badge = this.container.querySelector('#calcDegRadBadge');
            const btn = this.container.querySelector('#calcToggleAngle');
            if (badge) badge.innerText = this.isDegree ? 'DEG' : 'RAD';
            if (btn) btn.innerText = this.isDegree ? 'Rad' : 'Deg';
            break;

          case 'const-pi':
            this.currentInput = String(Math.PI);
            this.justEvaluated = true;
            break;

          case 'const-e':
            this.currentInput = String(Math.E);
            this.justEvaluated = true;
            break;

          case 'op-add':
          case 'op-sub':
          case 'op-mul':
          case 'op-div':
          case 'fn-power':
            const opSymbol = action === 'op-add' ? '+' :
                             action === 'op-sub' ? '-' :
                             action === 'op-mul' ? '*' :
                             action === 'op-div' ? '/' : '^';
            this.expression = `${this.currentInput} ${opSymbol}`;
            this.currentInput = '0';
            this.justEvaluated = false;
            break;

          case 'evaluate':
            this.computeEvaluation();
            break;

          // Unary functions
          case 'fn-sin':
          case 'fn-cos':
          case 'fn-tan':
          case 'fn-ln':
          case 'fn-log':
          case 'fn-sqrt':
          case 'fn-exp':
          case 'fn-inv':
          case 'fn-fact':
            this.computeUnary(action);
            break;

          case 'mem-clear':
            this.memory = 0;
            break;
          case 'mem-recall':
            this.currentInput = String(this.memory);
            this.justEvaluated = true;
            break;
          case 'mem-plus':
            this.memory += parseFloat(this.currentInput) || 0;
            break;
        }
      } catch (err) {
        this.currentInput = 'Error';
      }
      this.updateDisplay();
    }

    computeUnary(action) {
      let x = parseFloat(this.currentInput);
      if (isNaN(x)) return;

      let res = 0;
      switch (action) {
        case 'fn-sin':
          if (this.isDegree) x = (x * Math.PI) / 180;
          res = Math.sin(x);
          break;
        case 'fn-cos':
          if (this.isDegree) x = (x * Math.PI) / 180;
          res = Math.cos(x);
          break;
        case 'fn-tan':
          if (this.isDegree) x = (x * Math.PI) / 180;
          res = Math.tan(x);
          break;
        case 'fn-ln':
          if (x <= 0) throw new Error('Domain');
          res = Math.log(x);
          break;
        case 'fn-log':
          if (x <= 0) throw new Error('Domain');
          res = Math.log10(x);
          break;
        case 'fn-sqrt':
          if (x < 0) throw new Error('Domain');
          res = Math.sqrt(x);
          break;
        case 'fn-exp':
          res = Math.exp(x);
          break;
        case 'fn-inv':
          if (x === 0) throw new Error('Divide by zero');
          res = 1 / x;
          break;
        case 'fn-fact':
          if (x < 0 || !Number.isInteger(x) || x > 170) throw new Error('Domain');
          res = 1;
          for (let i = 2; i <= x; i++) res *= i;
          break;
      }

      this.currentInput = String(Math.round(res * 1e10) / 1e10);
      this.justEvaluated = true;
    }

    computeEvaluation() {
      if (!this.expression) return;
      const parts = this.expression.trim().split(' ');
      if (parts.length < 2) return;

      const a = parseFloat(parts[0]);
      const op = parts[1];
      const b = parseFloat(this.currentInput);

      if (isNaN(a) || isNaN(b)) {
        this.currentInput = 'Error';
        return;
      }

      let res = 0;
      if (op === '+') res = a + b;
      else if (op === '-') res = a - b;
      else if (op === '*') res = a * b;
      else if (op === '/') {
        if (b === 0) {
          this.currentInput = 'Error (Div by 0)';
          return;
        }
        res = a / b;
      } else if (op === '^') {
        res = Math.pow(a, b);
      }

      this.expression = `${a} ${op} ${b} =`;
      this.currentInput = String(Math.round(res * 1e10) / 1e10);
      this.justEvaluated = true;
    }

    evaluate(expr) {
      if (!expr || typeof expr !== 'string') return '0';
      const clean = expr.trim();
      try {
        if (clean.startsWith('sqrt(') && clean.endsWith(')')) {
          const val = parseFloat(clean.slice(5, -1));
          return val < 0 ? 'Error' : String(Math.round(Math.sqrt(val) * 1e10) / 1e10);
        }
        if (clean.startsWith('fact(') && clean.endsWith(')')) {
          const val = parseInt(clean.slice(5, -1), 10);
          if (val < 0 || val > 170) return 'Error';
          let r = 1;
          for (let i = 2; i <= val; i++) r *= i;
          return String(r);
        }
        if (clean.startsWith('log10(') && clean.endsWith(')')) {
          const val = parseFloat(clean.slice(6, -1));
          return val <= 0 ? 'Error' : String(Math.round(Math.log10(val) * 1e10) / 1e10);
        }
        // General safe numeric arithmetic evaluator
        if (/^[\d\s+\-*/().^]+$/.test(clean)) {
          const sanitized = clean.replace(/\^/g, '**');
          if (/\/\s*0(?![.\d])/.test(sanitized)) return 'Error';
          const fn = new Function(`return (${sanitized});`);
          const res = fn();
          if (typeof res !== 'number' || !isFinite(res)) return 'Error';
          return String(Math.round(res * 1e10) / 1e10);
        }
      } catch (_) {
        return 'Error';
      }
      return 'Error';
    }
  }

  return ScientificCalculator;
});
