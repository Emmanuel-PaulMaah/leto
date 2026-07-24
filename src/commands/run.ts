import pc from "picocolors";

import { getPackageJson } from "../utils/package";
import { detectFramework } from "../detect/detect";

export async function runCommand() {
  const pkg = getPackageJson();

  const framework = detectFramework(pkg);

  if (!framework) {
    console.log(pc.yellow("unknown framework"));
    return;
  }

  console.log(pc.green("✓"), "detected", framework.name);

  console.log();

  console.log(framework.command(pkg));
}
