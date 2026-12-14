import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..", "..", "..");
const port = process.env.PORT || "5173";
const child = spawn(path.join(root, "node_modules", ".bin", "vp"), ["dev", "--port", port, "--host", "127.0.0.1", "--strictPort"], {
	cwd: root,
	stdio: "inherit",
	env: { ...process.env, VITE_LOCAL_DEV: "true", VITE_HTTP_PROXY_TARGET: "http://127.0.0.1:9", BROWSER: "none" },
});
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => child.kill(s));
child.on("exit", (c) => process.exit(c ?? 0));
