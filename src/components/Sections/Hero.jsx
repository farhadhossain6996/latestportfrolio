import React from 'react'
import Button from '../HelperSection/Button'
import { ArrowBigRight, ArrowRight, Download } from 'lucide-react'
import AnimatedBorderButton from '../HelperSection/AnimatedBorderButton'

const Hero = () => {
  return (
    <section
    id='hero'
    
    
    className=' relative min-h-screen overflow-hidden  px-4'>

        <div className=" container mx-auto px-6 pt-32 pb-20 relative z-10 ">

<div className="grid lg:grid-cols-2 gap-12   ">

    {/* left Column-Text Content */}

<div className="space-y-8">
    <div className="animate-fade-in  ">
<span className='inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary'>
    <span className='w-2 h-2 bg-primary rounded-full animate-pulse'/>Software Engineer , React Specialist
</span>

</div>

 {/* HeadLine */}

<div className="space-y-4">
    
<h1
className='text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100'> crafting <span className='text-primary text-glow '>Digital </span>
<br />
experiences with 
<br /> 
<span className=' font-serif italic font-normal text-white'>precition</span>

</h1>

<p className='text-lg  max-w-lg animate-fade-in animation-delay-200'>
Hi,I'm Farhad Hossain - a Front-End Developer specializing in React,Next.js and javeScript.I build scalabe,performat  web applications that users love.

</p>
</div>
{/* CTAs */}

<div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300 ">
    <Button  size="lg" >

Contact Me <ArrowRight className='w-5 h-5  '/>

    </Button>


<AnimatedBorderButton />






</div>


</div>

{/* Right Column-profile Image */}
</div>

        </div>




    </section>
  )
}

export default Hero