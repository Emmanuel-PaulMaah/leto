import { frameworks } from "./frameworks.js";
export function detectFramework(pkg) {
    return frameworks.find((framework) => framework.detect(pkg));
}
