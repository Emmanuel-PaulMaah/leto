import { frameworks } from "./frameworks";
export function detectFramework(pkg) {
    return frameworks.find((framework) => framework.detect(pkg));
}
