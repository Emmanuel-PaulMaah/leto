# leto

start your local dev server & open it on your phone with a qr code.

leto detects your framework & package manager, exposes the server to your local network & forwards its logs.

## install

requires node.js 18.19 or newer.

```bash
npm install --global leto-cli
```

or run it without installing:

```bash
npx leto-cli run
```

## usage

open a terminal in your project:

```bash
leto run
```

your computer & phone must be on the same local network.

## supports

- vite
- next.js
- astro
- npm
- pnpm
- yarn
- bun
