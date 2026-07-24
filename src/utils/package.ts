import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export interface PackageJson {
  name?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

export function getPackageJson(): PackageJson {
  const packagePath = path.join(process.cwd(), "package.json");

  if (!existsSync(packagePath)) {
    throw new Error("no package.json found in the current directory.");
  }

  const content = readFileSync(packagePath, "utf8");

  return JSON.parse(content);
}
