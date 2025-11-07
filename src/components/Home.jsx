import React from 'react'
import HeroBanner from './Banner'
import Testimonials from './Testimonials'
import AboutSection from './AboutSection'
import DivisionsSection from './DivisionsSection'
import LatestJobs from './LatestJobs'
import WhyChoose from './WhyChoose'

export default function Home() {
  return (
    <div>
        <HeroBanner />
        <Testimonials />
        <AboutSection />
        <DivisionsSection />
        <LatestJobs />
        <WhyChoose />
      
    </div>
  )
}
