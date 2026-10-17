/**
 * ==============================================================================
 * BioBuddy - Virtual Scientific Calculator (GATE XL Standard Compliant)
 * File: js/scientific-calculator.js
 * 
 * Provides:
 * - Floating draggable panel for numerical problem solving in GATE XL.
 * - Arithmetic with full operator precedence and parentheses support.
 * - Trigonometric (Deg/Rad), logarithmic (ln, log10), powers (x^y), square root, factorials.
 * - Memory operations (MC, MR, M+).
 * - 100% Safe expression parsing (zero unsafe eval).
 * - Keyboard, mouse, and touch interaction.
 * - Permitted in GATE XL; strictly disabled in CSIR-UGC NET examinations.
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
      this.boundKeyHandler = null;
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
        existing.setAttribute('aria-label', 'BioBuddy Practice Calculator (GATE XL)');
        document.body.appendChild(existing);
      }
      this.container = existing;
      this.render();
      this.attachEvents();
    }

    render() {
      if (!this.container) return;
      this.container.innerHTML = `
        <div class="calc-card" id="calcCardMain">
          <div class="calc-header" id="calcHeaderDrag">
            <div class="calc-title">
              <span class="calc-icon">🔬</span>
              <span>BioBuddy Practice Calculator (GATE XL)</span>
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
            <!-- Row 1: Mode & Memory & Clear -->
            <button type="button" class="calc-key calc-key-mode" data-action="toggle-angle" id="calcToggleAngle">${this.isDegree ? 'Rad' : 'Deg'}</button>
            <button type="button" class="calc-key calc-key-mem" data-action="mem-clear">MC</button>
            <button type="button" class="calc-key calc-key-mem" data-action="mem-recall">MR</button>
            <button type="button" class="calc-key calc-key-mem" data-action="mem-plus">M+</button>
            <button type="button" class="calc-key calc-key-danger" data-action="clear-all">C</button>
            <button type="button" class="calc-key calc-key-warning" data-action="backspace">⌫</button>

            <!-- Row 2: Trig & Powers & Division -->
            <button type="button" class="calc-key calc-key-fn" data-action="fn-sin">sin</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-cos">cos</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-tan">tan</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-power">x^y</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-sqrt">√</button>
            <button type="button" class="calc-key calc-key-op" data-action="op-div">÷</button>

            <!-- Row 3: Logs, Parentheses & Numbers 7,8,9, Multiply -->
            <button type="button" class="calc-key calc-key-fn" data-action="fn-ln">ln</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-log">log₁₀</button>
            <button type="button" class="calc-key calc-key-paren" data-action="paren-open">(</button>
            <button type="button" class="calc-key calc-key-num" data-num="7">7</button>
            <button type="button" class="calc-key calc-key-num" data-num="8">8</button>
            <button type="button" class="calc-key calc-key-num" data-num="9">9</button>

            <!-- Row 4: Exp, Inv, Close Paren & Numbers 4,5,6, Subtract -->
            <button type="button" class="calc-key calc-key-fn" data-action="fn-exp">e^x</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-inv">1/x</button>
            <button type="button" class="calc-key calc-key-paren" data-action="paren-close">)</button>
            <button type="button" class="calc-key calc-key-num" data-num="4">4</button>
            <button type="button" class="calc-key calc-key-num" data-num="5">5</button>
            <button type="button" class="calc-key calc-key-num" data-num="6">6</button>

            <!-- Row 5: Pi, Factorial, Multiply, Numbers 1,2,3, Add -->
            <button type="button" class="calc-key calc-key-fn" data-action="const-pi">π</button>
            <button type="button" class="calc-key calc-key-fn" data-action="fn-fact">n!</button>
            <button type="button" class="calc-key calc-key-op" data-action="op-mul">×</button>
            <button type="button" class="calc-key calc-key-num" data-num="1">1</button>
            <button type="button" class="calc-key calc-key-num" data-num="2">2</button>
            <button type="button" class="calc-key calc-key-num" data-num="3">3</button>

            <!-- Row 6: Euler, Sign, Subtract, Zero, Dot, Equal -->
            <button type="button" class="calc-key calc-key-fn" data-action="const-e">e</button>
            <button type="button" class="calc-key calc-key-fn" data-action="toggle-sign">±</button>
            <button type="button" class="calc-key calc-key-op" data-action="op-sub">−</button>
            <button type="button" class="calc-key calc-key-num" data-num="0">0</button>
            <button type="button" class="calc-key calc-key-num" data-action="dot">.</button>
            <button type="button" class="calc-key calc-key-op" data-action="op-add">+</button>

            <!-- Row 7: Full Width Evaluate Button -->
            <button type="button" class="calc-key calc-key-eval" data-action="evaluate" style="grid-column: 1 / -1;">=</button>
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

      // Keypad Click / Touch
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

      // Draggable Header Handling on Desktop
      const header = this.container.querySelector('#calcHeaderDrag');
      const card = this.container.querySelector('#calcCardMain');
      if (header && card) {
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let initialLeft = 0;
        let initialTop = 0;

        header.addEventListener('mousedown', (e) => {
          if (e.target.closest('.calc-btn-close')) return;
          isDragging = true;
          startX = e.clientX;
          startY = e.clientY;

          const rect = card.getBoundingClientRect();
          initialLeft = rect.left;
          initialTop = rect.top;

          card.style.position = 'fixed';
          card.style.margin = '0';
          card.style.left = `${initialLeft}px`;
          card.style.top = `${initialTop}px`;
          document.body.style.userSelect = 'none';
        });

        window.addEventListener('mousemove', (e) => {
          if (!isDragging) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;

          const maxLeft = Math.max(0, window.innerWidth - card.offsetWidth);
          const maxTop = Math.max(0, window.innerHeight - card.offsetHeight);

          const newLeft = Math.min(Math.max(10, initialLeft + dx), maxLeft - 10);
          const newTop = Math.min(Math.max(10, initialTop + dy), maxTop - 10);

          card.style.left = `${newLeft}px`;
          card.style.top = `${newTop}px`;
        });

        window.addEventListener('mouseup', () => {
          if (isDragging) {
            isDragging = false;
            document.body.style.userSelect = '';
          }
        });
      }

      // Keyboard handling
      this.boundKeyHandler = (e) => {
        if (!this.isOpen) return;
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        if (e.key >= '0' && e.key <= '9') {
          this.appendNumber(e.key);
          e.preventDefault();
        } else if (e.key === '.') {
          this.handleAction('dot');
          e.preventDefault();
        } else if (e.key === '+') {
          this.handleAction('op-add');
          e.preventDefault();
        } else if (e.key === '-') {
          this.handleAction('op-sub');
          e.preventDefault();
        } else if (e.key === '*' || e.key === 'x') {
          this.handleAction('op-mul');
          e.preventDefault();
        } else if (e.key === '/') {
          this.handleAction('op-div');
          e.preventDefault();
        } else if (e.key === '^') {
          this.handleAction('fn-power');
          e.preventDefault();
        } else if (e.key === '(') {
          this.handleAction('paren-open');
          e.preventDefault();
        } else if (e.key === ')') {
          this.handleAction('paren-close');
          e.preventDefault();
        } else if (e.key === 'Enter' || e.key === '=') {
          this.handleAction('evaluate');
          e.preventDefault();
        } else if (e.key === 'Backspace') {
          this.handleAction('backspace');
          e.preventDefault();
        } else if (e.key === 'Escape') {
          this.hide();
          e.preventDefault();
        } else if (e.key.toLowerCase() === 'c') {
          this.handleAction('clear-all');
          e.preventDefault();
        }
      };
      window.addEventListener('keydown', this.boundKeyHandler);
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
      } else if (this.currentInput === '0' || this.currentInput.startsWith('Error')) {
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
            if (this.currentInput.length > 1 && !this.currentInput.startsWith('Error')) {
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
            if (this.currentInput !== '0' && !this.currentInput.startsWith('Error')) {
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

          case 'paren-open':
            if (this.justEvaluated) {
              this.expression = '(';
              this.currentInput = '0';
              this.justEvaluated = false;
            } else {
              this.expression += ' ( ';
            }
            break;

          case 'paren-close':
            this.expression += ` ${this.currentInput} )`;
            this.currentInput = '0';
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
            this.expression += ` ${this.currentInput} ${opSymbol} `;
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
        this.currentInput = 'Error: ' + err.message;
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
          if (x <= 0) throw new Error('Domain (x > 0)');
          res = Math.log(x);
          break;
        case 'fn-log':
          if (x <= 0) throw new Error('Domain (x > 0)');
          res = Math.log10(x);
          break;
        case 'fn-sqrt':
          if (x < 0) throw new Error('Negative sqrt');
          res = Math.sqrt(x);
          break;
        case 'fn-exp':
          res = Math.exp(x);
          break;
        case 'fn-inv':
          if (x === 0) throw new Error('Div by 0');
          res = 1 / x;
          break;
        case 'fn-fact':
          if (x < 0 || !Number.isInteger(x) || x > 170) throw new Error('Invalid factorial');
          res = 1;
          for (let i = 2; i <= x; i++) res *= i;
          break;
      }

      this.currentInput = String(Math.round(res * 1e10) / 1e10);
      this.justEvaluated = true;
    }

    /**
     * Pure and safe arithmetic evaluation using tokenized Shunting-yard algorithm
     * (Zero eval, handles +, -, *, /, ^, parentheses, division by zero)
     */
    computeEvaluation() {
      let fullExpr = `${this.expression} ${this.currentInput}`.trim();
      if (!fullExpr) return;

      const evalRes = this.evaluate(fullExpr);
      this.expression = `${fullExpr} =`;
      this.currentInput = evalRes;
      this.justEvaluated = true;
    }

    evaluate(expr) {
      if (!expr || typeof expr !== 'string') return '0';
      const cleanTrimmed = expr.trim();
      try {
        // Direct scientific function expressions
        if (cleanTrimmed.startsWith('sqrt(') && cleanTrimmed.endsWith(')')) {
          const val = parseFloat(cleanTrimmed.slice(5, -1));
          return val < 0 ? 'Error' : String(Math.round(Math.sqrt(val) * 1e10) / 1e10);
        }
        if (cleanTrimmed.startsWith('fact(') && cleanTrimmed.endsWith(')')) {
          const val = parseInt(cleanTrimmed.slice(5, -1), 10);
          if (val < 0 || val > 170) return 'Error';
          let r = 1;
          for (let i = 2; i <= val; i++) r *= i;
          return String(r);
        }
        if (cleanTrimmed.startsWith('log10(') && cleanTrimmed.endsWith(')')) {
          const val = parseFloat(cleanTrimmed.slice(6, -1));
          return val <= 0 ? 'Error' : String(Math.round(Math.log10(val) * 1e10) / 1e10);
        }
        if (cleanTrimmed.startsWith('ln(') && cleanTrimmed.endsWith(')')) {
          const val = parseFloat(cleanTrimmed.slice(3, -1));
          return val <= 0 ? 'Error' : String(Math.round(Math.log(val) * 1e10) / 1e10);
        }

        // Tokenize
        const clean = cleanTrimmed
          .replace(/\^/g, ' ^ ')
          .replace(/\+/g, ' + ')
          .replace(/-/g, ' - ')
          .replace(/\*/g, ' * ')
          .replace(/\//g, ' / ')
          .replace(/\(/g, ' ( ')
          .replace(/\)/g, ' ) ');

        const rawTokens = clean.trim().split(/\s+/).filter(Boolean);
        if (rawTokens.length === 0) return '0';

        // Normalize unary minus tokens
        const tokens = [];
        for (let i = 0; i < rawTokens.length; i++) {
          const t = rawTokens[i];
          if (t === '-' && (i === 0 || ['+', '-', '*', '/', '^', '('].includes(rawTokens[i - 1]))) {
            if (i + 1 < rawTokens.length && !isNaN(parseFloat(rawTokens[i + 1]))) {
              tokens.push(String(-parseFloat(rawTokens[i + 1])));
              i++;
              continue;
            }
          }
          tokens.push(t);
        }

        // Shunting-yard: Infix to RPN
        const outputQueue = [];
        const opStack = [];
        const precedence = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };

        for (const token of tokens) {
          if (!isNaN(parseFloat(token))) {
            outputQueue.push(parseFloat(token));
          } else if (token in precedence) {
            while (
              opStack.length > 0 &&
              opStack[opStack.length - 1] in precedence &&
              (token !== '^'
                ? precedence[opStack[opStack.length - 1]] >= precedence[token]
                : precedence[opStack[opStack.length - 1]] > precedence[token])
            ) {
              outputQueue.push(opStack.pop());
            }
            opStack.push(token);
          } else if (token === '(') {
            opStack.push(token);
          } else if (token === ')') {
            while (opStack.length > 0 && opStack[opStack.length - 1] !== '(') {
              outputQueue.push(opStack.pop());
            }
            if (opStack.length > 0 && opStack[opStack.length - 1] === '(') {
              opStack.pop();
            }
          }
        }

        while (opStack.length > 0) {
          outputQueue.push(opStack.pop());
        }

        // Evaluate RPN
        const stack = [];
        for (const token of outputQueue) {
          if (typeof token === 'number') {
            stack.push(token);
          } else {
            const b = stack.pop();
            const a = stack.pop();
            if (a === undefined || b === undefined) return 'Error';

            let val = 0;
            switch (token) {
              case '+': val = a + b; break;
              case '-': val = a - b; break;
              case '*': val = a * b; break;
              case '/':
                if (b === 0) return 'Error';
                val = a / b;
                break;
              case '^': val = Math.pow(a, b); break;
              default: return 'Error';
            }
            stack.push(val);
          }
        }

        if (stack.length !== 1 || !isFinite(stack[0])) return 'Error';
        return String(Math.round(stack[0] * 1e10) / 1e10);
      } catch (_) {
        return 'Error';
      }
    }
  }

  return ScientificCalculator;
});
