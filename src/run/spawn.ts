import { execa } from "execa";
import readline from "node:readline";

export interface ServerStarted {
  url: string;
}

export async function startServer(
  cmd: string,
  args: string[],
  onStarted?: (server: ServerStarted) => void
) {
  const subprocess = execa(cmd, args, {
    stdout: "pipe",
    stderr: "inherit",
    stdin: "inherit",
  });

  if (!subprocess.stdout) {
    throw new Error("Failed to capture stdout.");
  }

  const rl = readline.createInterface({
    input: subprocess.stdout,
  });

  let fired = false;

  rl.on("line", (line) => {
    console.log(line);

    if (fired) return;

    const match = line.match(/Network:\s+(http:\/\/[^\s]+)/);

    if (match) {
      fired = true;

      onStarted?.({
        url: match[1],
      });
    }
  });

  return subprocess;
}
