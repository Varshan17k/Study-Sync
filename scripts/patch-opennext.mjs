// Reapply OpenNext patches after a dependency install (see package.json postinstall).
// 1. Windows cannot create symlinks without admin rights, so OpenNext's copy step
//    fails with EPERM on Prisma's traced symlink. Copy the real folder instead.
// 2. OpenNext 1.21 rejects the generated wrangler assets config, which has no
//    html_handling value. Warn instead of failing.
// 3. The Worker bundler adds __name() calls to function names. The inline theme
//    script from next-themes runs in the browser, where __name does not exist.
// 4. OpenNext copies .env files and their values into the Worker bundle. Keep
//    secrets out of the bundle so they come from runtime bindings only.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();

function patch(relPath, edits) {
  const file = join(root, relPath);
  if (!existsSync(file)) return;
  let src = readFileSync(file, "utf8");
  let changed = false;
  for (const [from, to] of edits) {
    if (src.includes(to)) continue;
    if (!src.includes(from)) continue;
    src = src.replace(from, to);
    changed = true;
  }
  if (changed) {
    writeFileSync(file, src);
    console.log(`Patched ${relPath}`);
  }
}

patch("node_modules/@opennextjs/aws/dist/build/copyTracedFiles.js", [
  [
    'import { chmodSync, copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, readlinkSync, statSync, symlinkSync, writeFileSync, } from "node:fs";',
    'import { chmodSync, copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, readlinkSync, rmSync, statSync, symlinkSync, writeFileSync, } from "node:fs";',
  ],
  [
    `        if (symlink) {
            try {
                symlinkSync(symlink, to);
            }
            catch (e) {
                if (e.code !== "EEXIST") {
                    throw e;
                }
            }
        }`,
    `        if (symlink) {
            /* freebuff-windows-prisma-fix */
            try {
                symlinkSync(symlink, to);
            }
            catch (e) {
                if (e.code !== "EEXIST") {
                    if (existsSync(to)) {
                        rmSync(to, { recursive: true, force: true });
                    }
                    cpSync(from, to, { recursive: true, dereference: true });
                    const alias = path.basename(from);
                    if (path.basename(path.dirname(from)) === "@prisma" && alias.startsWith("client-")) {
                        const projectAlias = path.join(process.cwd(), "node_modules", "@prisma", alias);
                        if (!existsSync(projectAlias)) {
                            cpSync(from, projectAlias, { recursive: true, dereference: true });
                        }
                    }
                }
            }
        }`,
  ],
]);

patch("node_modules/@opennextjs/cloudflare/dist/cli/build/utils/ensure-assets-config.js", [
  [
    'throw new Error("When `run_worker_first` is enabled',
    'console.warn("When `run_worker_first` is enabled',
  ],
]);

// The Worker bundler keeps function names by adding `__name(...)` calls. That
// helper does not exist in the browser, so the inline theme script from
// next-themes fails. Define the helper inside that inline script.
for (const [file, name] of [
  ["node_modules/next-themes/dist/index.mjs", "M"],
  ["node_modules/next-themes/dist/index.js", "I"],
]) {
  patch(file, [[
    `dangerouslySetInnerHTML:{__html:\`($\{${name}.toString()\})($\{p\})\`}`,
    `dangerouslySetInnerHTML:{__html:\`(()=>{const __name=(fn,name)=>{try{Object.defineProperty(fn,"name",{value:name,configurable:true})}catch{}};return ($\{${name}.toString()\})})()($\{p\})\`}`,
  ]]);
}

// Do not compile project .env values into cloudflare/next-env.mjs.
patch("node_modules/@opennextjs/cloudflare/dist/cli/build/open-next/compile-env-files.js", [
  [
    "JSON.stringify(extractProjectEnvVars(mode, buildOpts))",
    '"{}"',
  ],
]);

// Do not copy .env files into the server bundle.
patch("node_modules/@opennextjs/aws/dist/build/helper.js", [
  [
    "export function copyEnvFile(appPath, packagePath, outputPath) {",
    "export function copyEnvFile(appPath, packagePath, outputPath) {\n    /* freebuff-no-env */\n    return;",
  ],
]);

// The D1 adapter needs the client engine generated from prisma/schema.prisma.
// Dependency installs can regenerate it, so make sure it uses engineType "client".
const prismaCli = join(root, "node_modules/prisma/build/index.js");
if (existsSync(prismaCli)) {
  const result = spawnSync(process.execPath, [prismaCli, "generate"], { cwd: root, stdio: "inherit" });
  if (result.status !== 0) {
    console.warn("Prisma client generate failed during postinstall");
  }
}
