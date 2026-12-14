// Run with Node 22.18+ (native TypeScript support).
import assert from "node:assert/strict"
import test from "node:test"
import { signIn } from "../src/pages/Login-Signup/login.ts"
import { publishAsset } from "../public-assets.mjs"

for (const [role, method] of [["hospital", "loginUser"], ["admin", "loginAdmin"]]) {
  test(role + " login uses its own service and requires a hospital ID", async () => {
    const service = {
      [method]: async (name, password) => {
        assert.deepEqual([name, password], ["example", "test"])
        return [{ toText: () => "hospital-1" }]
      },
    }
    assert.deepEqual(await signIn(service, role, "example", "test"), {
      path: "/dashboard", hospitalId: "hospital-1",
    })
    assert.equal(await signIn({ [method]: async () => [] }, role), null)
  })
}

test("general login handles a boolean and never carries a hospital ID", async () => {
  const service = { loginGeneralUser: async () => true }
  assert.deepEqual(await signIn(service, "general"), { path: "/user-dashboard", hospitalId: null })
  assert.equal(await signIn({ loginGeneralUser: async () => false }, "general"), null)
  assert.equal(await signIn(service, "unknown"), null)
})

test("public build retains ICP configuration and excludes obsolete exports", () => {
  for (const name of [".ic-assets.json5", "dark-room.png", "light-room.png", "new.svg"]) {
    assert.equal(publishAsset(name), true)
  }
  for (const name of ["source.zip", "assets/a.png:Zone.Identifier", "wavyBg.png"]) {
    assert.equal(publishAsset(name), false)
  }
})
