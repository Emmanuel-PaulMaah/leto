// playground/vite-app/src/App.tsx
import { useState } from 'react';
import './App.css';

const supported = ['Vite', 'Next.js', 'Astro', 'npm', 'pnpm', 'yarn', 'bun'];

const signals = [
  {
    title: 'Detects your stack',
    body: 'Finds the framework and package manager before it starts the preview.',
  },
  {
    title: 'Shares on your LAN',
    body: 'Makes the dev server reachable from a phone on the same network.',
  },
  {
    title: 'Keeps logs in view',
    body: 'Forwards the running server output back into the terminal.',
  },
];

const flow = [
  {
    step: '01',
    title: 'Run one command',
    body: 'Open a project and run leto run.',
  },
  {
    step: '02',
    title: 'Scan the QR',
    body: 'Open the preview on your phone without rebuilding your setup.',
  },
  {
    step: '03',
    title: 'Keep moving',
    body: 'Edit code, watch logs, and test on real hardware in the same loop.',
  },
];

const quickStart = [
  {
    title: 'Install',
    command: 'npm install --global leto-cli',
    note: 'Install once, then run it in any project.',
  },
  {
    title: 'Run',
    command: 'leto run',
    note: 'Detects the stack, starts the preview, and prints the QR.',
  },
  {
    title: 'Skip install',
    command: 'npx leto-cli run',
    note: 'Try it immediately without adding a global package.',
  },
];

function CopyableCommand({
  title,
  command,
  note,
}: {
  title: string;
  command: string;
  note: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="command-card">
      <div className="command-card-top">
        <h3>{title}</h3>
        <button type="button" className="copy-button" onClick={handleCopy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <button type="button" className="command-line" onClick={handleCopy}>
        <span className="prompt">$</span>
        <span>{command}</span>
      </button>

      <p>{note}</p>
    </article>
  );
}

function App() {
  return (
    <main className="page">
      <header className="topbar">
        <div className="brand">
          <div className="brand-name">LETO</div>
          <div className="brand-note">a quiet desert echo</div>
        </div>

        <nav className="nav" aria-label="Primary">
          <a href="#install">Install</a>
          <a href="#what-it-does">What it does</a>
          <a href="#workflow">Workflow</a>
          <a href="https://github.com/Emmanuel-PaulMaah/leto" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">LOCAL DEV TOOL · PHONE PREVIEW</p>
          <h1>Open your local server on a phone, without leaving the terminal.</h1>
          <p className="lede">
            Leto detects your stack, exposes the server on your network, and prints a QR code you can scan
            from a real device.
          </p>

          <div className="cta-row">
            <a className="cta" href="#install">
              Get started
            </a>
            <a
              className="cta secondary"
              href="https://github.com/Emmanuel-PaulMaah/leto"
              target="_blank"
              rel="noreferrer"
            >
              View source
            </a>
          </div>

          <div className="meta" aria-label="Supported tools">
            <span className="pill">Node 18.19+</span>
            {supported.map((item) => (
              <span key={item} className="pill">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="panel">
          <section className="frame terminal" aria-label="Terminal preview">
            <div className="frame-head">
              <span>TERMINAL</span>
              <span>LETO RUN</span>
            </div>
            <pre className="code">
{`$ leto run

→ detected: vite + pnpm
→ exposing: http://192.168.1.24:5173
→ qr: ready
→ logs: forwarding

  scan with your phone and keep coding.`}
            </pre>
          </section>

          <section className="phone" aria-label="Phone preview">
            <div className="phone-shell">
              <div className="frame-head">
                <span>PHONE</span>
                <span>PREVIEW</span>
              </div>
              <div className="phone-screen">
                <div className="phone-title">Same app. Same session.</div>
                <div className="status">
                  <span className="dot" />
                  QR available on the local network
                </div>
                <div className="phone-command">
                  <div>$ ready</div>
                  <div className="dim">→ open the site from this device</div>
                  <div className="dim">→ watch the terminal for logs</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="section section-quickstart" id="install">
        <div className="section-head">
          <h2>Quick start</h2>
          <p>Three commands. One loop. Copy any line and run it immediately.</p>
        </div>

        <div className="command-grid">
          {quickStart.map((item) => (
            <CopyableCommand
              key={item.title}
              title={item.title}
              command={item.command}
              note={item.note}
            />
          ))}
        </div>
      </section>

      <section className="section" id="what-it-does">
        <h2>What it does</h2>
        <div className="cards">
          {signals.map((signal) => (
            <article className="card" key={signal.title}>
              <h3>{signal.title}</h3>
              <p>{signal.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="workflow">
        <h2>Workflow</h2>
        <div className="flow">
          {flow.map((item) => (
            <article className="step" key={item.step}>
              <div className="num">{item.step}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>Open source.</span>
        <span>Local network first.</span>
        <span>Named Leto with a desert echo.</span>
      </footer>
    </main>
  );
}

export default App;
