import { execa } from "execa";
export async function startServer(cmd, args) {
    const subprocess = execa(cmd, args, {
        stdout: "pipe",
        stderr: "pipe"
    });
    subprocess.stdout?.on("data", (data) => {
        process.stdout.write(data);
    });
    subprocess.stderr?.on("data", (data) => {
        process.stderr.write(data);
    });
    return subprocess;
}
