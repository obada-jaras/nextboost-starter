import { spawnSync } from "node:child_process";
import { parseEnv } from "node:util";
import { readFileSync, existsSync } from "node:fs";
import { checkTarget } from "./target.mjs";

const local = existsSync(".env.local") ? parseEnv(readFileSync(".env.local", "utf8")) : {};
const target = checkTarget(local);
for (const key of Object.keys(process.env)) {
  if (
    (key.startsWith("CONVEX_") || key === "NEXT_PUBLIC_CONVEX_URL") &&
    process.env[key] &&
    process.env[key] !== local[key]
  )
    throw new Error("Conflicting Convex environment override");
}
console.log(target.name, target.url);
if (process.argv[2] === "dev") {
  const result = spawnSync(process.execPath, ["node_modules/convex/bin/main.js", "dev", "--env-file", ".env.local"], {
    stdio: "inherit",
  });
  process.exitCode = result.status ?? 1;
}
