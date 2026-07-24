import { existsSync } from "node:fs";
import path from "node:path";

export type PackageManager =
  | "npm"
  | "pnpm"
  | "yarn"
  | "bun";

export function detectPackageManager(): PackageManager {
  const cwd = process.cwd();

  if (existsSync(path.join(cwd, "pnpm-lock.yaml"))) return "pnpm";
  if (existsSync(path.join(cwd, "yarn.lock"))) return "yarn";
  if (existsSync(path.join(cwd, "bun.lockb"))) return "bun";
  if (existsSync(path.join(cwd, "bun.lock"))) return "bun";

  return "npm";
}
