# WebMCP Demo Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a public, GitHub Pages-hosted demo site that lets developers explore WebMCP (Chrome's agent-ready web API) through three live Australian finance demos.

**Architecture:** Plain HTML + vanilla JS, no build pipeline. Each demo page registers WebMCP tools via `navigator.modelContext` and shows the source code inline so visitors can learn by reading. A shared detection script shows a compatibility banner when WebMCP is not available.

**Tech Stack:** HTML5, vanilla JavaScript (ES modules), CSS custom properties, GitHub Pages

**API notes (verified against Chrome developer blog):**

- Correct property name in `registerTool()` is `execute`, not `handler`
- WebMCP requires enrolling in Chrome's Early Preview Program — not just a flag toggle
- Enrollment URL: https://developer.chrome.com/origintrials (search "WebMCP")
- After enrolling and enabling "WebMCP for testing" in `chrome://flags`, `navigator.modelContext` is available

---

## File Structure

```
webmcp/
  index.html                  — landing page: what is WebMCP, setup guide, demo links
  demos/
    income-tax.html           — imperative API: calculate_income_tax tool
    gst.html                  — imperative API: calculate_gst tool
    contact.html              — declarative API: annotated HTML form
  js/
    detect.js                 — shared WebMCP compatibility banner
    income-tax.js             — tool registration + Australian tax calculation logic
    gst.js                    — tool registration + GST calculation logic
  style.css                   — shared minimalist dark-theme styles
  README.md                   — repo readme for GitHub
```

---

## Task 1: Project scaffold + git init

**Files:**

- Create: `style.css`
- Create: `README.md`
- Create: `.nojekyll` (required for GitHub Pages with custom file structure)

- [ ] **Step 1: Init git repo**

```bash
cd ~/codes/webmcp
git init
git checkout -b main
```

- [ ] **Step 2: Create `.nojekyll`**

```bash
touch .nojekyll
```

This tells GitHub Pages not to process the site through Jekyll, which would ignore files starting with `_` and cause issues.

- [ ] **Step 3: Create `README.md`**

```markdown
# WebMCP Demo Site

A public demo site for exploring [WebMCP](https://webmcp.link) — Google Chrome's API for exposing structured tools to AI agents.

## Live Site

https://yasharora2020.github.io/webmcp

## Requirements

- Chrome Canary (146+)
- `chrome://flags` → "WebMCP for testing" → Enabled

## Demos

- **Income Tax Calculator** — imperative API demo
- **GST Calculator** — imperative API demo
- **Contact Form** — declarative API demo
```

- [ ] **Step 4: Create `style.css`**

```css
:root {
  --bg: #0f1117;
  --surface: #1a1d27;
  --border: #2a2d3a;
  --text: #e2e8f0;
  --muted: #8892a4;
  --accent: #6366f1;
  --accent-hover: #818cf8;
  --warning-bg: #2d2000;
  --warning-border: #f59e0b;
  --warning-text: #fcd34d;
  --success: #34d399;
  --code-bg: #0d1117;
  --font-mono: "JetBrains Mono", "Fira Code", "Cascadia Code", monospace;
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --radius: 8px;
  --max-width: 860px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.6;
  min-height: 100vh;
}

a {
  color: var(--accent-hover);
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 24px;
}

/* ── Banner ── */
.banner {
  background: var(--warning-bg);
  border-bottom: 1px solid var(--warning-border);
  color: var(--warning-text);
  padding: 12px 24px;
  font-size: 13px;
  display: none;
  align-items: center;
  gap: 10px;
}
.banner.visible {
  display: flex;
}
.banner strong {
  font-weight: 600;
}
.banner code {
  background: rgba(245, 158, 11, 0.15);
  padding: 1px 6px;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 12px;
}

/* ── Header ── */
header {
  border-bottom: 1px solid var(--border);
  padding: 16px 0;
}
header .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.logo {
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.5px;
}
.logo span {
  color: var(--accent);
}
nav {
  display: flex;
  gap: 20px;
}
nav a {
  color: var(--muted);
  font-size: 14px;
}
nav a:hover {
  color: var(--text);
  text-decoration: none;
}

/* ── Hero ── */
.hero {
  padding: 64px 0 48px;
  border-bottom: 1px solid var(--border);
}
.hero h1 {
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -0.5px;
  line-height: 1.2;
  margin-bottom: 16px;
}
.hero h1 span {
  color: var(--accent);
}
.hero p {
  color: var(--muted);
  font-size: 17px;
  max-width: 600px;
  margin-bottom: 32px;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: var(--accent-hover);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-family: var(--font-mono);
}

/* ── Section ── */
section {
  padding: 48px 0;
  border-bottom: 1px solid var(--border);
}
section:last-child {
  border-bottom: none;
}
h2 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 24px;
  color: var(--text);
}
h3 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 12px;
  color: var(--text);
}

/* ── Setup Steps ── */
.steps {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.step {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}
.step-num {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(99, 102, 241, 0.15);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: var(--accent-hover);
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
}
.step-content p {
  color: var(--muted);
  font-size: 14px;
  margin-top: 4px;
}

/* ── Demo Cards ── */
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}
.demo-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  transition: border-color 0.2s;
}
.demo-card:hover {
  border-color: var(--accent);
}
.demo-card .tag {
  font-size: 11px;
  font-family: var(--font-mono);
  color: var(--accent-hover);
  background: rgba(99, 102, 241, 0.1);
  padding: 2px 8px;
  border-radius: 4px;
  display: inline-block;
  margin-bottom: 12px;
}
.demo-card h3 {
  margin-bottom: 8px;
}
.demo-card p {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 16px;
}
.demo-card a {
  font-size: 13px;
  font-weight: 600;
  color: var(--accent-hover);
}

/* ── Code blocks ── */
pre {
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.6;
  color: #c9d1d9;
  margin: 16px 0;
}
code {
  font-family: var(--font-mono);
  font-size: 13px;
  background: rgba(255, 255, 255, 0.06);
  padding: 2px 6px;
  border-radius: 4px;
}
pre code {
  background: none;
  padding: 0;
}

/* ── Demo page layout ── */
.demo-header {
  padding: 40px 0 32px;
  border-bottom: 1px solid var(--border);
}
.demo-header .back {
  font-size: 13px;
  color: var(--muted);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 16px;
}
.demo-header .back:hover {
  color: var(--text);
  text-decoration: none;
}
.demo-header h1 {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 8px;
}
.demo-header p {
  color: var(--muted);
  font-size: 15px;
}

.demo-body {
  padding: 40px 0;
}
.demo-body .cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  align-items: start;
}
@media (max-width: 680px) {
  .demo-body .cols {
    grid-template-columns: 1fr;
  }
}

/* ── Console output ── */
.console {
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
.console-bar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 8px 16px;
  font-size: 12px;
  font-family: var(--font-mono);
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 8px;
}
.console-bar .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
}
.console-output {
  padding: 16px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: #c9d1d9;
  min-height: 80px;
  white-space: pre-wrap;
}
.console-output .prompt {
  color: var(--accent-hover);
}
.console-output .result {
  color: var(--success);
}
.console-output .error {
  color: #f87171;
}

/* ── Form styles (declarative demo) ── */
.form-demo {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
}
.form-demo label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
  margin-bottom: 6px;
}
.form-demo input,
.form-demo textarea,
.form-demo select {
  width: 100%;
  background: var(--code-bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--text);
  padding: 10px 12px;
  font-size: 14px;
  font-family: var(--font-sans);
  margin-bottom: 16px;
  outline: none;
  transition: border-color 0.2s;
}
.form-demo input:focus,
.form-demo textarea:focus,
.form-demo select:focus {
  border-color: var(--accent);
}
.form-demo textarea {
  min-height: 100px;
  resize: vertical;
}
.form-demo button {
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.form-demo button:hover {
  background: var(--accent-hover);
}

/* ── Footer ── */
footer {
  border-top: 1px solid var(--border);
  padding: 24px 0;
}
footer .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--muted);
}
```

- [ ] **Step 5: Commit scaffold**

```bash
cd ~/codes/webmcp
git add .
git commit -m "chore: project scaffold — styles, readme, .nojekyll"
```

---

## Task 2: Shared detection script + header/footer partials

**Files:**

- Create: `js/detect.js`

- [ ] **Step 1: Create `js/detect.js`**

```js
// WebMCP compatibility detection — include on every page
(function () {
  const supported = "modelContext" in navigator;

  function showBanner() {
    const banner = document.getElementById("webmcp-banner");
    if (banner) banner.classList.add("visible");
  }

  if (!supported) showBanner();

  // Expose globally so pages can check
  window.webmcpSupported = supported;
})();
```

- [ ] **Step 2: Commit**

```bash
git add js/detect.js
git commit -m "feat: shared WebMCP detection banner script"
```

---

## Task 3: Landing page (index.html)

**Files:**

- Create: `index.html`

- [ ] **Step 1: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>WebMCP Demo — Try the Agent-Ready Web</title>
    <meta
      name="description"
      content="Interactive demos for WebMCP — Chrome's API for exposing structured tools to AI agents. Built with Australian finance examples."
    />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <!-- Compatibility banner -->
    <div class="banner" id="webmcp-banner">
      <span>⚠</span>
      <span
        ><strong>WebMCP not detected.</strong> Open this site in
        <strong>Chrome Canary</strong> and enable <code>chrome://flags</code> →
        WebMCP for testing.</span
      >
    </div>

    <!-- Header -->
    <header>
      <div class="container">
        <div class="logo">webmcp<span>.demo</span></div>
        <nav>
          <a href="#setup">Setup</a>
          <a href="#demos">Demos</a>
          <a href="https://github.com/yasharora2020/webmcp" target="_blank"
            >GitHub</a
          >
        </nav>
      </div>
    </header>

    <!-- Hero -->
    <div class="hero">
      <div class="container">
        <div class="badge">Chrome 146+ Canary · Early Preview</div>
        <h1 style="margin-top:16px">
          The <span>Agent-Ready</span> Web,<br />Live in Your Browser
        </h1>
        <p>
          WebMCP lets websites expose structured tools directly to AI agents —
          no HTML scraping, no screenshots. Try it with real Australian finance
          calculators.
        </p>
        <a
          href="#demos"
          style="display:inline-flex;align-items:center;gap:8px;background:var(--accent);color:#fff;padding:10px 20px;border-radius:6px;font-weight:600;font-size:14px;text-decoration:none"
        >
          Explore Demos →
        </a>
      </div>
    </div>

    <!-- What is WebMCP -->
    <section id="what">
      <div class="container">
        <h2>What is WebMCP?</h2>
        <p style="color:var(--muted);max-width:640px;margin-bottom:20px">
          WebMCP is a W3C standard (Google + Microsoft, shipping in Chrome 146+)
          that lets any website register MCP tools in HTML or JavaScript. When
          an AI agent visits the page, it discovers the tools and calls them
          with structured inputs — instead of guessing which buttons to click.
        </p>
        <pre><code>// Check if WebMCP is available
console.log('modelContext' in navigator) // true in Chrome Canary + flag

// See all tools on the current page
navigator.modelContext.getTools()</code></pre>
      </div>
    </section>

    <!-- Setup -->
    <section id="setup">
      <div class="container">
        <h2>Setup (2 minutes)</h2>
        <div class="steps">
          <div class="step">
            <div class="step-num">1</div>
            <div class="step-content">
              <h3>Install Chrome Canary</h3>
              <p>
                Download from
                <a href="https://www.google.com/chrome/canary/" target="_blank"
                  >google.com/chrome/canary</a
                >. It installs alongside your regular Chrome.
              </p>
            </div>
          </div>
          <div class="step">
            <div class="step-num">2</div>
            <div class="step-content">
              <h3>Enroll in the Early Preview Program</h3>
              <p>
                WebMCP requires enrollment. Visit
                <a
                  href="https://developer.chrome.com/origintrials"
                  target="_blank"
                  >developer.chrome.com/origintrials</a
                >, search <strong>WebMCP</strong>, and register your origin.
                Then in Chrome Canary go to <code>chrome://flags</code>, search
                <strong>WebMCP for testing</strong>, set to
                <strong>Enabled</strong>, and relaunch.
              </p>
            </div>
          </div>
          <div class="step">
            <div class="step-num">3</div>
            <div class="step-content">
              <h3>Open DevTools Console</h3>
              <p>
                Press <code>Cmd+Option+J</code> (Mac) or
                <code>Ctrl+Shift+J</code> (Windows). Run
                <code>navigator.modelContext.getTools()</code> on any demo page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Demos -->
    <section id="demos">
      <div class="container">
        <h2>Demos</h2>
        <div class="demo-grid">
          <div class="demo-card">
            <div class="tag">imperative API</div>
            <h3>Income Tax Calculator</h3>
            <p>
              Register a <code>calculate_income_tax</code> tool via JavaScript.
              Call it from the console with an income value and get back a full
              Australian tax breakdown.
            </p>
            <a href="demos/income-tax.html">Try demo →</a>
          </div>
          <div class="demo-card">
            <div class="tag">imperative API</div>
            <h3>GST Calculator</h3>
            <p>
              Register a <code>calculate_gst</code> tool that adds or removes
              Australian GST (10%) from any amount. Simple schema, clean output.
            </p>
            <a href="demos/gst.html">Try demo →</a>
          </div>
          <div class="demo-card">
            <div class="tag">declarative API</div>
            <h3>Contact Form</h3>
            <p>
              Annotate a plain HTML form with <code>toolname</code> and
              <code>toolparamdescription</code> attributes. Zero JavaScript
              required — Chrome generates the MCP schema automatically.
            </p>
            <a href="demos/contact.html">Try demo →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer>
      <div class="container">
        <span>Built to explore WebMCP · Australian finance examples</span>
        <a href="https://github.com/yasharora2020/webmcp" target="_blank"
          >View source on GitHub</a
        >
      </div>
    </footer>

    <script src="js/detect.js"></script>
  </body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add index.html
git commit -m "feat: landing page with hero, setup steps, and demo cards"
```

---

## Task 4: Income tax demo page

**Files:**

- Create: `js/income-tax.js`
- Create: `demos/income-tax.html`

- [ ] **Step 1: Create `js/income-tax.js`**

```js
// Australian income tax calculation (FY2024-25)
// Registers calculate_income_tax via WebMCP imperative API

function calculateIncomeTax(income) {
  // FY2024-25 tax brackets
  let tax = 0;
  if (income <= 18200) {
    tax = 0;
  } else if (income <= 45000) {
    tax = (income - 18200) * 0.19;
  } else if (income <= 135000) {
    tax = 5092 + (income - 45000) * 0.325;
  } else if (income <= 190000) {
    tax = 34325 + (income - 135000) * 0.37;
  } else {
    tax = 54325 + (income - 190000) * 0.45;
  }

  // Medicare levy (2%)
  const medicare = income > 26000 ? income * 0.02 : 0;

  // Low income tax offset (LITO)
  let lito = 0;
  if (income <= 37500) lito = 700;
  else if (income <= 45000) lito = 700 - (income - 37500) * 0.05;
  else if (income <= 66667) lito = 325 - (income - 45000) * 0.015;

  const taxAfterOffset = Math.max(0, tax - lito);
  const totalTax = taxAfterOffset + medicare;
  const netIncome = income - totalTax;
  const effectiveRate = income > 0 ? ((totalTax / income) * 100).toFixed(1) : 0;

  return {
    grossIncome: income,
    incomeTax: Math.round(taxAfterOffset),
    medicareLevy: Math.round(medicare),
    litoOffset: Math.round(lito),
    totalTax: Math.round(totalTax),
    netIncome: Math.round(netIncome),
    effectiveRate: `${effectiveRate}%`,
    financialYear: "2024-25",
  };
}

// Register WebMCP tool
if ("modelContext" in navigator) {
  navigator.modelContext.registerTool({
    name: "calculate_income_tax",
    description:
      "Calculate Australian income tax liability for a given gross income. Returns tax breakdown including Medicare levy, LITO offset, total tax, and net income for FY2024-25.",
    inputSchema: {
      type: "object",
      properties: {
        income: {
          type: "number",
          description: "Annual gross income in Australian dollars",
        },
      },
      required: ["income"],
    },
    execute: async ({ income }) => {
      if (typeof income !== "number" || income < 0) {
        return { error: "income must be a non-negative number" };
      }
      return calculateIncomeTax(income);
    },
  });

  console.log(
    "%c[WebMCP] calculate_income_tax registered",
    "color: #6366f1; font-weight: bold",
  );
} else {
  console.warn(
    "[WebMCP] navigator.modelContext not available — tool not registered",
  );
}
```

- [ ] **Step 2: Create `demos/income-tax.html`**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Income Tax Calculator — WebMCP Demo</title>
    <link rel="stylesheet" href="../style.css" />
  </head>
  <body>
    <div class="banner" id="webmcp-banner">
      <span>⚠</span>
      <span
        ><strong>WebMCP not detected.</strong> Open in
        <strong>Chrome Canary</strong> with <code>chrome://flags</code> → WebMCP
        for testing enabled.</span
      >
    </div>

    <header>
      <div class="container">
        <div class="logo">
          <a href="../index.html" style="color:inherit;text-decoration:none"
            >webmcp<span style="color:var(--accent)">.demo</span></a
          >
        </div>
        <nav>
          <a href="../index.html#setup">Setup</a>
          <a href="../index.html#demos">Demos</a>
          <a href="https://github.com/yasharora2020/webmcp" target="_blank"
            >GitHub</a
          >
        </nav>
      </div>
    </header>

    <div class="demo-header">
      <div class="container">
        <a href="../index.html" class="back">← All demos</a>
        <div class="badge">imperative API</div>
        <h1 style="margin-top:12px">Income Tax Calculator</h1>
        <p>
          Registers <code>calculate_income_tax</code> via
          <code>navigator.modelContext.registerTool()</code> — the WebMCP
          imperative API.
        </p>
      </div>
    </div>

    <div class="demo-body">
      <div class="container">
        <h2 style="margin-bottom:16px">How to use this demo</h2>
        <p style="color:var(--muted);margin-bottom:8px">
          Open DevTools Console (<code>Cmd+Option+J</code>) and run:
        </p>
        <pre><code>// 1. Check tool is registered
navigator.modelContext.getTools()

// 2. Call the tool
navigator.modelContext.callTool('calculate_income_tax', { income: 85000 })</code></pre>

        <div class="cols" style="margin-top:40px">
          <!-- Left: code -->
          <div>
            <h2 style="margin-bottom:16px">Tool Registration</h2>
            <p style="color:var(--muted);font-size:13px;margin-bottom:12px">
              This is the actual JavaScript running on this page:
            </p>
            <pre><code>if ('modelContext' in navigator) {
  navigator.modelContext.registerTool({
    name: 'calculate_income_tax',
    description: 'Calculate Australian income tax for FY2024-25.',
    inputSchema: {
      type: 'object',
      properties: {
        income: {
          type: 'number',
          description: 'Annual gross income in AUD'
        }
      },
      required: ['income']
    },
    execute: async ({ income }) => {
      return calculateIncomeTax(income)
    }
  })
}</code></pre>

            <h3 style="margin-top:28px;margin-bottom:12px">
              Tax Brackets (FY2024-25)
            </h3>
            <pre><code>$0       – $18,200   →  0%
$18,201  – $45,000   →  19%
$45,001  – $135,000  →  32.5%
$135,001 – $190,000  →  37%
$190,001+            →  45%
+ Medicare levy: 2%
- LITO offset: up to $700</code></pre>
          </div>

          <!-- Right: live output -->
          <div>
            <h2 style="margin-bottom:16px">Live Output</h2>
            <p style="color:var(--muted);font-size:13px;margin-bottom:12px">
              Try different incomes:
            </p>

            <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
              <button
                onclick="runDemo(60000)"
                style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px"
              >
                $60,000
              </button>
              <button
                onclick="runDemo(85000)"
                style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px"
              >
                $85,000
              </button>
              <button
                onclick="runDemo(120000)"
                style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px"
              >
                $120,000
              </button>
              <button
                onclick="runDemo(200000)"
                style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px"
              >
                $200,000
              </button>
            </div>

            <div class="console">
              <div class="console-bar">
                <div class="dot"></div>
                DevTools Console
              </div>
              <div class="console-output" id="console-out">
                <span class="prompt"
                  >// Click a button above or call from DevTools
                  navigator.modelContext.callTool('calculate_income_tax', {
                  income: 85000 })</span
                >
              </div>
            </div>

            <p style="color:var(--muted);font-size:12px;margin-top:12px">
              ℹ The buttons above call the tool via <code>callTool()</code> and
              display the result here. You can also call it directly from
              DevTools.
            </p>
          </div>
        </div>
      </div>
    </div>

    <footer>
      <div class="container">
        <span>← <a href="../index.html">Back to all demos</a></span>
        <span><a href="gst.html">Next: GST Calculator →</a></span>
      </div>
    </footer>

    <script src="../js/detect.js"></script>
    <script src="../js/income-tax.js"></script>
    <script>
      async function runDemo(income) {
        const out = document.getElementById("console-out");
        out.innerHTML = `<span class="prompt">&gt; navigator.modelContext.callTool('calculate_income_tax', { income: ${income} })</span>\n\n`;

        if (!window.webmcpSupported) {
          out.innerHTML += `<span class="error">Error: WebMCP not available. Use Chrome Canary + enable the flag.</span>`;
          return;
        }

        try {
          const result = await navigator.modelContext.callTool(
            "calculate_income_tax",
            { income },
          );
          out.innerHTML += `<span class="result">${JSON.stringify(result, null, 2)}</span>`;
        } catch (e) {
          out.innerHTML += `<span class="error">Error: ${e.message}</span>`;
        }
      }
    </script>
  </body>
</html>
```

- [ ] **Step 3: Commit**

```bash
git add js/income-tax.js demos/income-tax.html
git commit -m "feat: income tax demo — imperative API with live console output"
```

---

## Task 5: GST demo page

**Files:**

- Create: `js/gst.js`
- Create: `demos/gst.html`

- [ ] **Step 1: Create `js/gst.js`**

```js
// Australian GST calculation (10%)
// Registers calculate_gst via WebMCP imperative API

function calculateGst(amount, mode) {
  const GST_RATE = 0.1;

  if (mode === "add") {
    const gst = amount * GST_RATE;
    return {
      mode: "add",
      originalAmount: amount,
      gstAmount: Math.round(gst * 100) / 100,
      totalAmount: Math.round((amount + gst) * 100) / 100,
      gstRate: "10%",
    };
  } else if (mode === "remove") {
    const original = amount / (1 + GST_RATE);
    const gst = amount - original;
    return {
      mode: "remove",
      gstInclusiveAmount: amount,
      gstAmount: Math.round(gst * 100) / 100,
      gstExclusiveAmount: Math.round(original * 100) / 100,
      gstRate: "10%",
    };
  }

  return { error: 'mode must be "add" or "remove"' };
}

if ("modelContext" in navigator) {
  navigator.modelContext.registerTool({
    name: "calculate_gst",
    description:
      'Add or remove Australian GST (10%) from an amount. Use mode "add" to get the GST-inclusive price, or "remove" to extract GST from a GST-inclusive price.',
    inputSchema: {
      type: "object",
      properties: {
        amount: {
          type: "number",
          description: "The dollar amount in AUD",
        },
        mode: {
          type: "string",
          enum: ["add", "remove"],
          description:
            '"add" to add GST to a price, "remove" to extract GST from a GST-inclusive price',
        },
      },
      required: ["amount", "mode"],
    },
    execute: async ({ amount, mode }) => {
      if (typeof amount !== "number" || amount < 0) {
        return { error: "amount must be a non-negative number" };
      }
      return calculateGst(amount, mode);
    },
  });

  console.log(
    "%c[WebMCP] calculate_gst registered",
    "color: #6366f1; font-weight: bold",
  );
} else {
  console.warn(
    "[WebMCP] navigator.modelContext not available — tool not registered",
  );
}
```

- [ ] **Step 2: Create `demos/gst.html`**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>GST Calculator — WebMCP Demo</title>
    <link rel="stylesheet" href="../style.css" />
  </head>
  <body>
    <div class="banner" id="webmcp-banner">
      <span>⚠</span>
      <span
        ><strong>WebMCP not detected.</strong> Open in
        <strong>Chrome Canary</strong> with <code>chrome://flags</code> → WebMCP
        for testing enabled.</span
      >
    </div>

    <header>
      <div class="container">
        <div class="logo">
          <a href="../index.html" style="color:inherit;text-decoration:none"
            >webmcp<span style="color:var(--accent)">.demo</span></a
          >
        </div>
        <nav>
          <a href="../index.html#setup">Setup</a>
          <a href="../index.html#demos">Demos</a>
          <a href="https://github.com/yasharora2020/webmcp" target="_blank"
            >GitHub</a
          >
        </nav>
      </div>
    </header>

    <div class="demo-header">
      <div class="container">
        <a href="../index.html" class="back">← All demos</a>
        <div class="badge">imperative API</div>
        <h1 style="margin-top:12px">GST Calculator</h1>
        <p>
          Registers <code>calculate_gst</code> — shows how enum-typed inputs
          work in WebMCP schemas.
        </p>
      </div>
    </div>

    <div class="demo-body">
      <div class="container">
        <h2 style="margin-bottom:16px">How to use this demo</h2>
        <pre><code>// Add GST to a price
navigator.modelContext.callTool('calculate_gst', { amount: 100, mode: 'add' })

// Remove GST from a GST-inclusive price
navigator.modelContext.callTool('calculate_gst', { amount: 110, mode: 'remove' })</code></pre>

        <div class="cols" style="margin-top:40px">
          <div>
            <h2 style="margin-bottom:16px">Tool Registration</h2>
            <pre><code>navigator.modelContext.registerTool({
  name: 'calculate_gst',
  description: 'Add or remove Australian GST (10%).',
  inputSchema: {
    type: 'object',
    properties: {
      amount: {
        type: 'number',
        description: 'Dollar amount in AUD'
      },
      mode: {
        type: 'string',
        enum: ['add', 'remove'],
        description: '"add" or "remove" GST'
      }
    },
    required: ['amount', 'mode']
  },
  execute: async ({ amount, mode }) => calculateGst(amount, mode)
})</code></pre>

            <h3 style="margin-top:28px;margin-bottom:8px">Why enums matter</h3>
            <p style="color:var(--muted);font-size:13px">
              The <code>enum</code> constraint in the schema tells an AI agent
              exactly which values are valid — no ambiguity, no hallucination.
              This is one of WebMCP's key advantages over HTML scraping.
            </p>
          </div>

          <div>
            <h2 style="margin-bottom:16px">Live Output</h2>

            <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
              <button
                onclick="runDemo(100,'add')"
                style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px"
              >
                Add GST to $100
              </button>
              <button
                onclick="runDemo(110,'remove')"
                style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px"
              >
                Remove GST from $110
              </button>
              <button
                onclick="runDemo(1299,'remove')"
                style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:6px 14px;border-radius:6px;cursor:pointer;font-size:13px"
              >
                Remove GST from $1,299
              </button>
            </div>

            <div class="console">
              <div class="console-bar">
                <div class="dot"></div>
                DevTools Console
              </div>
              <div class="console-output" id="console-out">
                <span class="prompt"
                  >// Click a button or call from DevTools</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <footer>
      <div class="container">
        <span>← <a href="income-tax.html">Income Tax</a></span>
        <span><a href="contact.html">Next: Contact Form →</a></span>
      </div>
    </footer>

    <script src="../js/detect.js"></script>
    <script src="../js/gst.js"></script>
    <script>
      async function runDemo(amount, mode) {
        const out = document.getElementById("console-out");
        out.innerHTML = `<span class="prompt">&gt; navigator.modelContext.callTool('calculate_gst', { amount: ${amount}, mode: '${mode}' })</span>\n\n`;

        if (!window.webmcpSupported) {
          out.innerHTML += `<span class="error">Error: WebMCP not available. Use Chrome Canary + enable the flag.</span>`;
          return;
        }

        try {
          const result = await navigator.modelContext.callTool(
            "calculate_gst",
            { amount, mode },
          );
          out.innerHTML += `<span class="result">${JSON.stringify(result, null, 2)}</span>`;
        } catch (e) {
          out.innerHTML += `<span class="error">Error: ${e.message}</span>`;
        }
      }
    </script>
  </body>
</html>
```

- [ ] **Step 3: Commit**

```bash
git add js/gst.js demos/gst.html
git commit -m "feat: GST calculator demo — imperative API with enum schema"
```

---

## Task 6: Contact form demo (declarative API)

**Files:**

- Create: `demos/contact.html`

- [ ] **Step 1: Create `demos/contact.html`**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Contact Form — WebMCP Demo</title>
    <link rel="stylesheet" href="../style.css" />
  </head>
  <body>
    <div class="banner" id="webmcp-banner">
      <span>⚠</span>
      <span
        ><strong>WebMCP not detected.</strong> Open in
        <strong>Chrome Canary</strong> with <code>chrome://flags</code> → WebMCP
        for testing enabled.</span
      >
    </div>

    <header>
      <div class="container">
        <div class="logo">
          <a href="../index.html" style="color:inherit;text-decoration:none"
            >webmcp<span style="color:var(--accent)">.demo</span></a
          >
        </div>
        <nav>
          <a href="../index.html#setup">Setup</a>
          <a href="../index.html#demos">Demos</a>
          <a href="https://github.com/yasharora2020/webmcp" target="_blank"
            >GitHub</a
          >
        </nav>
      </div>
    </header>

    <div class="demo-header">
      <div class="container">
        <a href="../index.html" class="back">← All demos</a>
        <div class="badge">declarative API</div>
        <h1 style="margin-top:12px">Contact Form</h1>
        <p>
          Zero JavaScript required — Chrome generates the MCP tool schema
          automatically from HTML attributes.
        </p>
      </div>
    </div>

    <div class="demo-body">
      <div class="container">
        <h2 style="margin-bottom:16px">How to use this demo</h2>
        <pre><code>// See the tool Chrome generated from the HTML form
navigator.modelContext.getTools()

// The tool name comes from the form's toolname attribute
// Chrome auto-generates the inputSchema from the inputs</code></pre>

        <div class="cols" style="margin-top:40px">
          <div>
            <h2 style="margin-bottom:16px">The HTML</h2>
            <p style="color:var(--muted);font-size:13px;margin-bottom:12px">
              This is the actual markup of the form on the right. No JavaScript
              needed:
            </p>
            <pre><code>&lt;form
  toolname="contact_accountant"
  tooldescription="Send a message to the accountant"
&gt;
  &lt;input
    name="name"
    toolparamdescription="Your full name"
  /&gt;
  &lt;input
    name="email"
    type="email"
    toolparamdescription="Your email address"
  /&gt;
  &lt;select
    name="service"
    toolparamdescription="Service you are enquiring about"
  &gt;
    &lt;option value="tax-return"&gt;Tax Return&lt;/option&gt;
    &lt;option value="bookkeeping"&gt;Bookkeeping&lt;/option&gt;
    &lt;option value="bas"&gt;BAS Lodgement&lt;/option&gt;
    &lt;option value="advisory"&gt;Business Advisory&lt;/option&gt;
  &lt;/select&gt;
  &lt;textarea
    name="message"
    toolparamdescription="Your message or question"
  &gt;&lt;/textarea&gt;
  &lt;button type="submit"&gt;Send Message&lt;/button&gt;
&lt;/form&gt;</code></pre>

            <h3 style="margin-top:28px;margin-bottom:8px">Key attributes</h3>
            <ul
              style="color:var(--muted);font-size:13px;line-height:2;padding-left:20px"
            >
              <li>
                <code>toolname</code> — the MCP tool name Chrome registers
              </li>
              <li>
                <code>tooldescription</code> — describes what the tool does
              </li>
              <li>
                <code>toolparamdescription</code> — describes each input field
              </li>
            </ul>
          </div>

          <div>
            <h2 style="margin-bottom:16px">Live Form</h2>
            <div class="form-demo">
              <form
                toolname="contact_accountant"
                tooldescription="Send a message to the accountant to enquire about accounting, tax, or bookkeeping services"
                onsubmit="handleSubmit(event)"
              >
                <label>Full Name</label>
                <input
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  toolparamdescription="Your full name"
                />

                <label>Email Address</label>
                <input
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  toolparamdescription="Your email address for reply"
                />

                <label>Service Enquiry</label>
                <select
                  name="service"
                  toolparamdescription="The accounting service you are enquiring about"
                >
                  <option value="tax-return">Tax Return</option>
                  <option value="bookkeeping">Bookkeeping</option>
                  <option value="bas">BAS Lodgement</option>
                  <option value="advisory">Business Advisory</option>
                  <option value="other">Other</option>
                </select>

                <label>Message</label>
                <textarea
                  name="message"
                  placeholder="What would you like help with?"
                  toolparamdescription="Your message or question for the accountant"
                ></textarea>

                <button type="submit">Send Message</button>
              </form>
            </div>

            <p style="color:var(--muted);font-size:12px;margin-top:12px">
              ℹ This is a demo — form submissions are not sent anywhere.
            </p>
          </div>
        </div>
      </div>
    </div>

    <footer>
      <div class="container">
        <span>← <a href="gst.html">GST Calculator</a></span>
        <span><a href="../index.html">Back to all demos</a></span>
      </div>
    </footer>

    <script src="../js/detect.js"></script>
    <script>
      function handleSubmit(e) {
        e.preventDefault();
        // SubmitEvent.agentInvoked — true when an AI agent submitted the form
        // false (or undefined) when a human clicked the button
        if (e.agentInvoked) {
          document.getElementById("submit-result").innerHTML =
            '<span class="result">✓ Agent submitted this form. In production, return JSON here instead of rendering HTML.</span>';
        } else {
          document.getElementById("submit-result").innerHTML =
            '<span style="color:var(--muted);font-size:13px">✓ Human submission — demo only, not sent.</span>';
        }
      }
    </script>
  </body>
</html>
```

Also add this result display div inside the `.form-demo` div, after the submit button:

```html
<div
  id="submit-result"
  style="margin-top:12px;font-family:var(--font-mono);font-size:13px"
></div>
```

And add this to `style.css` to show the CSS pseudo-classes in action:

```css
/* WebMCP declarative API — style forms when agent is interacting */
form:tool-form-active {
  border: 1px solid var(--accent);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
  border-radius: var(--radius);
}
form:tool-submit-active button[type="submit"] {
  background: var(--success);
}
```

- [ ] **Step 2: Commit**

```bash
git add demos/contact.html
git commit -m "feat: contact form demo — declarative API, agentInvoked, CSS pseudo-classes"
```

---

## Task 7: GitHub repo + Pages deployment

**Files:** none (GitHub config only)

- [ ] **Step 1: Create GitHub repo**

```bash
gh repo create webmcp --public --description "WebMCP demo site — try Chrome's agent-ready web API with Australian finance examples" --homepage "https://yasharora2020.github.io/webmcp"
```

- [ ] **Step 2: Push to GitHub**

```bash
cd ~/codes/webmcp
git remote add origin https://github.com/yasharora2020/webmcp.git
git push -u origin main
```

- [ ] **Step 3: Enable GitHub Pages**

```bash
gh api repos/yasharora2020/webmcp/pages \
  --method POST \
  -f source[branch]=main \
  -f source[path]=/
```

- [ ] **Step 4: Verify deployment**

Wait ~60 seconds, then:

```bash
curl -s -o /dev/null -w "%{http_code}" https://yasharora2020.github.io/webmcp/
```

Expected: `200`

- [ ] **Step 5: Confirm live URL in README**

The site will be live at: `https://yasharora2020.github.io/webmcp`

---
