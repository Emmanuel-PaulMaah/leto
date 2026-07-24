import { execa } from "execa";

export async function startServer(
  cmd: string,
  args: string[]
) {
  const subprocess = execa(cmd, args, {
    stdout: "pipe",
    stderr: "pipe"
  });

  subprocess.stdout?.on("data", (data: Buffer) => {
    process.stdout.write(data);
  });

  subprocess.stderr?.on("data", (data: Buffer) => {
    process.stderr.write(data);
  });

  return subprocess;
}
