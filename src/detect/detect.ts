import type { PackageJson } from "../utils/package";
import { Framework } from "./framework.js";
import { frameworks } from "./frameworks";

export function detectFramework(pkg: PackageJson) {
  return frameworks.find((framework: Framework) => framework.detect(pkg));
}
