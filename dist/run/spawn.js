import { execa } from "execa";
export async function startServer(cmd, args) {
    const subprocess = execa(cmd, args, {
        stdout: "inherit",
        stderr: "inherit",
        stdin: "inherit",
    });
    return subprocess;
}
