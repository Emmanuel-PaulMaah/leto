import type { PackageJson } from "../utils/package";
import { frameworks } from "./frameworks";

export function detectFramework(pkg: PackageJson) {
  return frameworks.find((framework) => framework.detect(pkg));
}
