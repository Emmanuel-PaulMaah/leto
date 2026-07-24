export const frameworks = [
    {
        id: "vite",
        name: "Vite",
        detect(pkg) {
            return Boolean(pkg.dependencies?.vite ||
                pkg.devDependencies?.vite);
        },
        command(pm) {
            switch (pm) {
                case "pnpm":
                    return {
                        cmd: "pnpm",
                        args: ["dev", "--host"],
                    };
                case "yarn":
                    return {
                        cmd: "yarn",
                        args: ["dev", "--host"],
                    };
                case "bun":
                    return {
                        cmd: "bun",
                        args: ["run", "dev", "--host"],
                    };
                default:
                    return {
                        cmd: "npm",
                        args: ["run", "dev", "--", "--host"],
                    };
            }
        },
    },
    {
        id: "next",
        name: "Next.js",
        detect(pkg) {
            return Boolean(pkg.dependencies?.next ||
                pkg.devDependencies?.next);
        },
        command(pm) {
            switch (pm) {
                case "pnpm":
                    return {
                        cmd: "pnpm",
                        args: ["dev", "--", "--hostname", "0.0.0.0"],
                    };
                case "yarn":
                    return {
                        cmd: "yarn",
                        args: ["dev", "--hostname", "0.0.0.0"],
                    };
                case "bun":
                    return {
                        cmd: "bun",
                        args: ["run", "dev", "--hostname", "0.0.0.0"],
                    };
                default:
                    return {
                        cmd: "npm",
                        args: ["run", "dev", "--", "--hostname", "0.0.0.0"],
                    };
            }
        },
    },
    {
        id: "astro",
        name: "Astro",
        detect(pkg) {
            return Boolean(pkg.dependencies?.astro ||
                pkg.devDependencies?.astro);
        },
        command(pm) {
            switch (pm) {
                case "pnpm":
                    return {
                        cmd: "pnpm",
                        args: ["dev", "--host"],
                    };
                case "yarn":
                    return {
                        cmd: "yarn",
                        args: ["dev", "--host"],
                    };
                case "bun":
                    return {
                        cmd: "bun",
                        args: ["run", "dev", "--host"],
                    };
                default:
                    return {
                        cmd: "npm",
                        args: ["run", "dev", "--", "--host"],
                    };
            }
        },
    },
];
