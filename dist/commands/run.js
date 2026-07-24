import pc from "picocolors";
import { getPackageJson } from "../utils/package.js";
import { detectFramework } from "../detect/detect.js";
import { detectPackageManager } from "../package-manager/detect.js";
import { startServer } from "../run/spawn.js";
export async function runCommand() {
    const pkg = getPackageJson();
    const framework = detectFramework(pkg);
    if (!framework) {
        console.log(pc.red("Unsupported framework"));
        return;
    }
    const packageManager = detectPackageManager();
    console.log(pc.green("✓"), "detected", framework.name);
    console.log(pc.dim(`Using ${packageManager}`));
    const { cmd, args } = framework.command(packageManager);
    console.log(pc.dim(`starting: ${cmd} ${args.join(" ")}`));
    await startServer(cmd, args);
}
