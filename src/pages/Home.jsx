import React from 'react'
import { SmoothScrollHero } from '../components/Section'
import Hero from '../components/Hero'
import { PerformanceMetrics } from '../components/PerformanceMetrics'
import Results from '../components/Results'
import AuthorityLedger from '../components/AuthorityLedger'
import ContactCommand from '../components/ContactCommand'
import KineticFooter from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Hero/>
      
        <SmoothScrollHero/>
        <PerformanceMetrics/>
        <Results/>
        <AuthorityLedger/>
        <ContactCommand/>
        <KineticFooter/>
       
    </div>
  )
}

export default Home