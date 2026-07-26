import pc from "picocolors";
import qrcode from "qrcode-terminal";
import { getPackageJson } from "../utils/package.js";
import { detectFramework } from "../detect/detect.js";
import { detectPackageManager } from "../package-manager/detect.js";
import { startServer } from "../run/spawn.js";
export async function runCommand() {
    const pkg = getPackageJson();
    const framework = detectFramework(pkg);
    if (!framework) {
        console.log(pc.red("unsupported framework"));
        process.exit(1);
    }
    const packageManager = detectPackageManager();
    console.log(pc.green("✓"), "detected", framework.name);
    console.log(pc.dim(`Using ${packageManager}`));
    const { cmd, args } = framework.command(packageManager);
    console.log(pc.dim(`Starting: ${cmd} ${args.join(" ")}`));
    console.log();
    await startServer(cmd, args, ({ url }) => {
        console.log();
        console.log(pc.green("📱 scan on your phone"));
        console.log(pc.cyan(url));
        console.log();
        qrcode.generate(url, {
            small: true,
        });
    });
}
