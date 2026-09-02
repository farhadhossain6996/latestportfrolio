import React from 'react'
import ThemeToggle from '../components/ThemeToggle'
import StarBackgrond from '../components/StarBackgrond'

const Home = () => {
  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden'>
<ThemeToggle/>

<StarBackgrond/>


    </div>
  )
}

export default Home