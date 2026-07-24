import type { Framework } from "./framework";
import type { PackageJson } from "../utils/package";

export const frameworks: Framework[] = [
  {
    id: "vite",
    name: "Vite",

    detect(pkg: PackageJson) {
      return Boolean(
        pkg.dependencies?.vite ||
        pkg.devDependencies?.vite
      );
    },

    command() {
      return {
        cmd: "npm",
        args: ["run", "dev", "--", "--host"]
      };
    }
  },

  {
    id: "next",
    name: "Next.js",

    detect(pkg: PackageJson) {
      return Boolean(
        pkg.dependencies?.next ||
        pkg.devDependencies?.next
      );
    },

    command() {
      return {
        cmd: "npm",
        args: ["run", "dev", "--", "--hostname", "0.0.0.0"]
      };
    }
  },

  {
    id: "astro",
    name: "Astro",

    detect(pkg: PackageJson) {
      return Boolean(
        pkg.dependencies?.astro ||
        pkg.devDependencies?.astro
      );
    },

    command() {
      return {
        cmd: "npm",
        args: ["run", "dev", "--", "--host"]
      };
    }
  }
];
