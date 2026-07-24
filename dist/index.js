#!/usr/bin/env node
import { Command } from "commander";
import { runCommand } from "./commands/run.js";
const program = new Command();
program
    .name("leto")
    .description("zero-friction local development.")
    .version("0.1.0");
program
    .command("run")
    .description("start your project & generate a QR code.")
    .action(runCommand);
program.parse();
