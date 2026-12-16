// Minimal resolve hook so `node --test` understands the "@/..." path alias
// and extensionless relative imports in TypeScript sources. Test-only.
import { fileURLToPath, pathToFileURL } from "node:url";
import { existsSync } from "node:fs";
import { dirname, resolve as pathResolve } from "node:path";

const root = pathResolve(dirname(fileURLToPath(import.meta.url)), "..", "src");

const withTs = (url) => {
  const p = fileURLToPath(url);
  if (/\.(ts|tsx|js|mjs|json)$/.test(p)) return url;
  for (const ext of [".ts", ".tsx"]) if (existsSync(p + ext)) return pathToFileURL(p + ext).href;
  for (const idx of ["/index.ts", "/index.tsx"]) if (existsSync(p + idx)) return pathToFileURL(p + idx).href;
  return url;
};

export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) {
    const target = pathResolve(root, specifier.slice(2));
    return next(withTs(pathToFileURL(target).href), context);
  }
  if (specifier.startsWith(".")) {
    try {
      return await next(specifier, context);
    } catch {
      const base = new URL(specifier, context.parentURL).href;
      return next(withTs(base), context);
    }
  }
  return next(specifier, context);
}
