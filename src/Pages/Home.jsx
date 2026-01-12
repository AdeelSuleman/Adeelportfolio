import React from 'react'
import Navbar from '../Layout/Navbar'
import Hero from '../Components/Hero'
import About from '../Components/About'
import Experience from '../Components/Experience'
import Skills from '../Components/Skills'
import MyPortfolio from '../Components/MyPortfolio'
import WhyChooseUs from '../Components/WhyChooseUs'
import Contact from '../Components/Contact'
import StarsCanvas from '../Components/Canvas/Stars'
import Footer from '../Layout/Footer'

const Home = () => {
  return (
    <section className="overflow-x-hidden">
      <Navbar />
      <div className="relative z-0 bg-[#0B0D19]">
        <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Hero />
        </div>
        <About />
        <Experience />
        <Skills/>
        {/* <Tech /> */}
        <MyPortfolio/>
        <WhyChooseUs/>
        {/* <Work /> */}
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
        <Footer />
      </div>
    </section>
  )
}

export default Home