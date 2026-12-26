import { readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
export async function projectState(root) {
  const paths = [];
  async function walk(dir) {
    for (const entry of await readdir(path.join(root, dir), {
      withFileTypes: true,
    })) {
      const relative = path.posix.join(dir, entry.name);
      if (entry.isDirectory() && entry.name !== "tests") await walk(relative);
      else if (entry.isFile() && /\.(js|css|html|json)$/.test(relative))
        paths.push(relative);
    }
  }
  for (const dir of [
    "lib",
    "config",
    "contratos",
    "pilotos/marcenaria/prototipo",
    "pilotos/supermercado/prototipo",
  ])
    await walk(dir);
  paths.push("index.html");
  const sourceFiles = await Promise.all(
    paths.sort().map(async (file) => ({
      path: file,
      sha256: createHash("sha256")
        .update(await readFile(path.join(root, file)))
        .digest("hex"),
    })),
  );
  const sourceDigest = createHash("sha256")
    .update(
      sourceFiles
        .map((item) => `${item.path}:${item.sha256}`)
        .sort()
        .join("\n"),
    )
    .digest("hex");
  return { sourceFiles, sourceDigest };
}
