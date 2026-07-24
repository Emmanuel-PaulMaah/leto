#!/usr/bin/env node
import { runCommand } from "./commands/run.js";
const command = process.argv[2];
switch (command) {
    case "run":
        await runCommand();
        break;
    case "--help":
    case "-h":
    default:
        console.log(`
leto v0.1

usage:
  leto run
`);
}
