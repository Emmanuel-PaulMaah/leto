import type { PackageJson } from "../utils/package.js";
import { frameworks } from "./frameworks.js";
import { Framework } from "./framework.js";

export function detectFramework(pkg: PackageJson) {
  return frameworks.find((framework: Framework) => framework.detect(pkg));
}
