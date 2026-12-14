import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { NavbarDemo } from "../../components/Navbar/Navbar2"
import Hero from "../../components/HeroSection/Hero.jsx"

const Details = lazy(() => import("../../components/CardSpotlightEffect"))

export default function LandingPage() {
  const marker = useRef(null)
  const [showDetails, setShowDetails] = useState(Boolean(window.location.hash))
  useEffect(() => {
    if (showDetails) return
    if (!("IntersectionObserver" in window)) {
      setShowDetails(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShowDetails(true)
    }, { rootMargin: "160px" })
    observer.observe(marker.current)
    return () => observer.disconnect()
  }, [showDetails])

  return (
    <div className="overflow-hidden bg-background text-foreground">
      <NavbarDemo />
      <Hero />
      <div ref={marker} className="min-h-[12rem]" id="details">
        {showDetails && (
          <Suspense fallback={<p className="p-8 text-center" role="status">Loading features…</p>}>
            <Details />
          </Suspense>
        )}
      </div>
    </div>
  )
}
