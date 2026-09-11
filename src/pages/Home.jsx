import React from 'react'
import ThemeToggle from '../components/ThemeToggle'

import StarBackground from '../components/StarBackground'
import Navbar from '../components/Navbar'
import Hero from '../components/Sections/Hero'
import About from '../components/Sections/About'
import Skills from '../components/Sections/Skills'
import Projects from '../components/Sections/Projects'

const Home = () => {
  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden'>
<ThemeToggle/>

<StarBackground/>
<Navbar/>

<main>
  <Hero/>
  <About/>
  <Skills/>
  <Projects/>

</main>

    </div>
  )
}

export default Home