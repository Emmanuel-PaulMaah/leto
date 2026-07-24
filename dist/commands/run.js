import pc from "picocolors";
import { getPackageJson } from "../utils/package";
import { detectFramework } from "../detect/detect";
import { startServer } from "../run/spawn";
export async function runCommand() {
    const pkg = getPackageJson();
    const framework = detectFramework(pkg);
    if (!framework) {
        console.log(pc.red("unsupported framework"));
        return;
    }
    console.log(pc.green("✓"), "detected", framework.name);
    const { cmd, args } = framework.command(pkg);
    console.log(pc.dim(`starting: ${cmd} ${args.join(" ")}`));
    await startServer(cmd, args);
}
