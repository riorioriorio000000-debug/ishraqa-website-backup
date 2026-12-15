import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const dist = join(root, "dist");
const index = await readFile(join(dist, "index.html"), "utf8");
const routes = JSON.parse(await readFile(join(root, "public/manus-routes.json"), "utf8")).routes.map((route) => route.path);

for (const route of routes) {
  if (route === "/") continue;
  const target = join(dist, route.replace(/^\//, ""), "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, index);
}
await writeFile(join(dist, "404.html"), index);
await cp(join(dist, "index.html"), join(dist, "200.html"));
console.log(`Prerendered ${routes.length} routes`);
