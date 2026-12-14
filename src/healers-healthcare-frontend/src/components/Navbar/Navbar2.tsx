import { Link } from "react-router-dom"
import { ModeToggle } from "../mode-toggle"

export function NavbarDemo() {
  return (
    <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-10">
      <Link to="/">
        <img src="/HealersHealthcareOfficialLogo.png" alt="Healers Healthcare" className="w-32 sm:w-40" />
      </Link>
      <div className="flex items-center gap-3">
        <a href="mailto:operations@healershealthcare.in" className="mr-4 hidden sm:inline hover:underline">Contact us</a>
        <ModeToggle />
        <Link to="/login" className="rounded-full bg-primary px-5 py-2 font-medium text-primary-foreground">Sign in</Link>
      </div>
    </nav>
  )
}
