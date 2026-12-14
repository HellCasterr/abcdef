import type { _SERVICE } from "../../../../declarations/parent_canister/parent_canister.did.js"

type LoginService = Pick<_SERVICE, "loginAdmin" | "loginUser" | "loginGeneralUser">

// General users receive a boolean. Hospital and admin accounts receive a
// Candid optional principal identifying the hospital they belong to.
export async function signIn(service: LoginService, role: string, email: string, password: string) {
  if (role === "general") {
    const valid = await service.loginGeneralUser(email, password)
    return valid === true ? { path: "/user-dashboard", hospitalId: null } : null
  }

  if (role !== "hospital" && role !== "admin") return null
  const [hospital] = role === "hospital"
    ? await service.loginUser(email, password)
    : await service.loginAdmin(email, password)
  return hospital ? { path: "/dashboard", hospitalId: hospital.toText() } : null
}
