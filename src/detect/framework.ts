import type { PackageJson } from "../utils/package.js";
import type { PackageManager } from "../package-manager/detect.js";

export interface Framework {
  id: string;
  name: string;

  detect(pkg: PackageJson): boolean;

  command(pm: PackageManager): {
    cmd: string;
    args: string[];
  };
}
