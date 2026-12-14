import { spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import { copyFileSync, mkdirSync, readFileSync } from "node:fs"

// ICP builds always use DFX. Only use the checked snapshot when the
// executable is absent, never to hide a compiler or configuration failure.
const dfx = spawnSync("dfx", ["generate"], { stdio: "inherit" })
if (dfx.error?.code !== "ENOENT") {
  if (dfx.error) throw dfx.error
  process.exit(dfx.status ?? 1)
}

const sources = {
  "main.mo": "c930d133540f808df9edbabe6bd8030cf45a18d8a87096ef0de66d8a50936f1a",
  "hospital.mo": "6f76ad1960034dd5dd692a57f926a940e5ee7e263cc90ddc696a4d88d55ecaea",
}

for (const [name, sha] of Object.entries(sources)) {
  const source = readFileSync(`../healers-healthcare-backend/${name}`, "utf8")
  const actual = createHash("sha256").update(source.replaceAll("\r\n", "\n")).digest("hex")
  if (actual !== sha) {
    throw new Error(`${name} changed. Regenerate and review the Candid bindings with DFX before updating the snapshot.`)
  }
}

console.log("DFX unavailable. Using matching Candid bindings for a frontend-only build.")
for (const name of ["healers-healthcare-backend", "parent_canister"]) {
  const target = `../declarations/${name}`
  mkdirSync(target, { recursive: true })
  for (const suffix of ["did.js", "did.d.ts"]) {
    const file = `${name}.${suffix}`
    copyFileSync(`bindings/${file}`, `${target}/${file}`)
  }
}
