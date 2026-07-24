import type { PackageJson } from "../utils/package";

export interface Framework {
  id: string;
  name: string;

  detect(pkg: PackageJson): boolean;

  command(pkg: PackageJson): {
    cmd: string;
    args: string[];
  };
}
