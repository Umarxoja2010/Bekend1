import React from 'react'
import Hero from '../Components/Hero'
import Service from '../Components/Service'
import ServiceCard from '../Components/ServiceCard'
import About from '../Components/About'
import AboutCard from '../Components/AboutCard'
import AllCervices from '../Components/AllCervices'

function HomePage() {
  return (
<main>
  <Hero/>
  <Service/>
  <ServiceCard/>
  <About/>
  <AboutCard/>
  <AllCervices/>
</main>
  )
}

export default HomePage
