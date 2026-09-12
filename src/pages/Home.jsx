import React from 'react'
import ThemeToggle from '../components/ThemeToggle'

import StarBackground from '../components/StarBackground'
import Navbar from '../components/Navbar'
import Hero from '../components/Sections/Hero'
import About from '../components/Sections/About'
import Skills from '../components/Sections/Skills'
import Projects from '../components/Sections/Projects'
import Experience from '../components/Sections/Experience'
import Contact from '../components/Sections/Contact'


const Home = () => {
  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden '>
<ThemeToggle/>

<StarBackground/>
<Navbar/>

<main >
  <Hero/>
  <About/>
  <Skills/>
  <Projects/>
  <Experience/>
  <Contact/>

</main>

    </div>
  )
}

export default Home