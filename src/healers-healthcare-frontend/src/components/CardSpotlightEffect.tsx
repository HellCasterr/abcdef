import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TracingBeam } from './ui/tracing-beam'
import Features3 from './FeatureSection/Feature3'
import { BentoGridThirdDemo } from './BentoGrid1'
import BentoGrid2 from './BentoGrid2'
import VideoComponent from './Youtube-Video'
import HospitalCarousel from './Hospital-Carousel'
import MobileAppSection from './MobileAppSection'
import FAQ from './FAQ'
import { BackgroundBoxesDemo } from './BackgroundBoxes'
import Footer from './Footer/Footer'

const CardSpotlight = () => {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <div className="relative max-w-full overflow-hidden rounded-xl">
      <TracingBeam className="">
        <div className="py-20">
          <p id="features" className="mt-16 mb-16 z-10 whitespace-pre-wrap text-center text-3xl sm:text-5xl font-medium tracking-tighter text-black dark:text-white">
            Hospital management features
          </p>
          <Features3 />
        </div>
        <motion.div ref={ref} style={{ opacity }}>
          <BentoGridThirdDemo />
        </motion.div>
        <p id="aboutUs" className="mt-36 mb-10 z-10 whitespace-pre-wrap text-center text-3xl sm:text-5xl font-medium tracking-tighter text-black dark:text-white">
          Your Healthcare Management Companion
        </p>
        <BentoGrid2 />
      </TracingBeam>
      <p id="ytLinks" className="mt-36 sm:mt-56 mb-10 z-10 whitespace-pre-wrap text-center text-3xl sm:text-5xl font-medium tracking-tighter text-black dark:text-white">
        Latest From Our Creators and Partners
      </p>
      <VideoComponent />
      <p id="clients" className="mt-36 mb-10 z-10 whitespace-pre-wrap text-center text-3xl sm:text-5xl font-medium tracking-tighter text-black dark:text-white">
        Clients Onboard with Us
      </p>
      <HospitalCarousel />
      <MobileAppSection />
      <p id="faq" className="mt-36 mb-10 sm:mb-20 z-10 whitespace-pre-wrap text-center text-3xl sm:text-5xl font-medium tracking-tighter text-black dark:text-white">
        Frequently Asked Questions
      </p>
      <FAQ />
      <p id="contactUs" className="mt-36 mb-10 z-10 whitespace-pre-wrap text-center text-3xl sm:text-5xl font-medium tracking-tighter text-black dark:text-white">
        That's Healers For You
      </p>
      <BackgroundBoxesDemo />
      <Footer />
    </div>
  )
}

export default CardSpotlight