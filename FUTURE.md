# Leto Roadmap

Leto is a CLI that removes friction from local development and testing.

## Vision

One command should be enough to:

- Start a project
- Detect the framework automatically
- Make it accessible on the local network
- Generate a QR code
- Share it with anyone

Eventually:

```bash
leto run
```

should be the only command needed to preview an app on any device.

---

# v0.1 (Current MVP)

- [x] `leto run`
- [x] Detect project
- [x] Detect framework
- [x] Start dev server
- [x] Show localhost URL
- [x] Show LAN URL
- [x] Display QR code
- [x] Forward server logs
- [ ] Graceful Ctrl+C shutdown

Supported:

- Vite
- Next.js
- Astro
- Generic `npm run dev`

---

# v0.2

Framework support

- [x] Bun
- [x] pnpm
- [x] Yarn
- [ ] Python http.server
- [ ] React Native Web
- [ ] Remix
- [ ] Nuxt
- [ ] SvelteKit
- [ ] SolidStart

---

# v0.3

Networking

- [ ] Multiple network interfaces
- [ ] Better IP detection
- [ ] IPv6
- [ ] Custom host
- [ ] Custom port
- [ ] Copy URL to clipboard

---

# v0.4

Developer Experience

- [ ] Browser auto-open
- [x] Detect package manager
- [ ] Pretty terminal UI
- [ ] Better startup logs
- [ ] Config file (`leto.config.ts`)
- [ ] `leto doctor`

---

# v0.5

Sharing

- [ ] `leto share`
- [ ] Cloudflare Tunnel
- [ ] ngrok
- [ ] Temporary public URLs
- [ ] QR for public URL

---

# v0.6

Devices

- [ ] Detect phones on network
- [ ] Open directly on Android
- [ ] Open directly on iPhone
- [ ] Remember recent devices

---

# v1

Leto becomes the universal local development launcher.

Example:

```bash
leto run
```

Automatically:

- Detects package manager
- Detects framework
- Starts the correct server
- Enables LAN access
- Prints local and network URLs
- Shows QR code
- Watches server health
- Handles shutdown cleanly

No configuration required.

## Technical Improvements

### Architecture

- [ ] Evaluate switching from ESM (NodeNext) to CommonJS if it simplifies the developer experience.
- [ ] Introduce a command registry (`commands/index.ts`) instead of a switch statement.
- [ ] Plugin system for framework detection.
- [ ] Plugin system for package managers.
- [ ] Structured logging.
- [ ] Config file support (`leto.config.ts`).
- [ ] Unit tests.
- [ ] Integration tests against real Vite, Next.js and Astro projects.
