import os from "node:os";
export function getLocalIp() {
    const interfaces = os.networkInterfaces();
    for (const network of Object.values(interfaces)) {
        if (!network)
            continue;
        for (const address of network) {
            if (address.family === "IPv4" &&
                !address.internal) {
                return address.address;
            }
        }
    }
    return null;
}
