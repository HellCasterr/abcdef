import { Link } from "react-router-dom"
import { useTheme } from "../ThemeProvider/theme-provider"

export default function Hero() {
  const { theme } = useTheme()
  return (
    <section id="hero" className="bg-gradient-to-b from-transparent via-sky-400/10 to-transparent">
      <div className="mx-auto grid min-h-[86svh] max-w-7xl items-center gap-8 px-6 py-14 text-center sm:px-10 lg:grid-cols-2 lg:text-left">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Appointments and patient records <span className="text-sky-700 dark:text-cyan-300">in one place.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground lg:ml-0">
            Schedule visits, review patient histories and track hospital inventory with Healers Healthcare.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link className="rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground" to="/login?role=hospital">
              Hospital login
            </Link>
            <a className="rounded-full border border-current px-5 py-3" href="mailto:operations@healershealthcare.in?subject=Hospital%20demo%20request">
              Request a demo
            </a>
          </div>
        </div>
        <img src={theme === "dark" ? "/dark-room.png" : "/light-room.png"}
          width="1522" height="834" alt="Hospital consultation room" className="mx-auto h-auto w-full max-w-xl" />
      </div>
    </section>
  )
}
