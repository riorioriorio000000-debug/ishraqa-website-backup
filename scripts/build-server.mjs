import { build } from "esbuild";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(root, "..");
const alias = {
  "@": path.join(projectRoot, "client/src"),
  "@shared": path.join(projectRoot, "shared"),
  "@assets": path.join(projectRoot, "attached_assets"),
};

await fs.mkdir(path.join(projectRoot, "dist/server"), { recursive: true });

const common = {
  bundle: true,
  format: "esm",
  platform: "node",
  target: "node20",
  packages: "external",
  sourcemap: false,
  alias,
  jsx: "automatic",
  loader: { ".ts": "ts", ".tsx": "tsx" },
  logLevel: "info",
};

await build({ ...common, entryPoints: [path.join(projectRoot, "server/_core/index.ts")], outfile: path.join(projectRoot, "dist/index.js") });
await build({ ...common, entryPoints: [path.join(projectRoot, "client/src/entry-server.tsx")], outfile: path.join(projectRoot, "dist/server/entry-server.js") });
console.log("Built dist/index.js and dist/server/entry-server.js");
