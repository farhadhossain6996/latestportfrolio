import { Code2, Lightbulb, Rocket, Users } from 'lucide-react'
import React from 'react'


const highlights =[

    {
        icon:Code2,
        title:"Clean Code",
        description:"Writing maintainable code that stands the test of time."
    },
    {
        icon:Rocket,
        title:"Performance",
        description:"Optimizing for speed and delivering lightning-fast user experiences."
    },
    {
        icon:Users,
        title:"Collaboration",
        description:"Working closely with teams to bring ideas to life",
    },
    {
        icon:Lightbulb,
        title:"Innovation",
        description:"Staying ahead with latest technologies and best practices."
    },
];


const About = () => {
  return (
   <section id='about' className='py-32 relative overflow-hidden'>

<div className="container mx-auto px-6 relative z-10 ">
<div className="grid lg:grid-cols-2 gap-16 items-center ">
    {/* Left Column */}
 <div className="animate-fade-in">
       <div className="space-y-8">
        <div><span className=' text-primary-foreground text-sm font-medium tracking-wider uppercase '>About Me </span></div>

   <h2 className='text-4xl md:text-5xl leading-tight animate-fade-in animation-delay-100 text-primary'>Building the Future,
 <span className='font-serif italic font-normal text-foreground'> one componet at a time.</span>
</h2>

<div className="space-y-4 text-gray-500 animate-fade-in animation-delay-200 ">
    <p>
        I'm a passionate software engineer with ovr 5 years of experience crafting digital products that make a difference.My journey started with a curiosity for how things work on the web,and it has wnvolved into a deep expertise in modern fronted technologies
    </p>
    <p>
I  specialize in React, Next.js, and TypeScript,JavaScript ,building everything from sleek landing pages to complex enterprise applications.My approach combines technical exellence with a keen eye for design and user experience

    </p>

    <p> When i'm not coding, You will find me exploring new technologies,contributing to open-source projects,or sharing knowledge with the developer community</p>
</div>
<div  className='bg-primary/10  rounded-2xl glow-border animate-fade-in animation-delay-300   p-6'>
<p className='text-lg font-medium italic text-foreground'>
    "My mission is to create digital experience that are not just functional, but truly delightful-products that users love to use and developers love to maintain"
</p>

</div>


    </div>



 
 </div>

    {/* Right Column-Higlights */}
    <div className="grid sm:grid-cols-2 gap-6">

{highlights.map((item,idx)=>{
    return(
       <div key={idx} className="bg-primary/5 p-5  rounded-2xl animate-fade-in"
       style={{animationDelay:`${idx + 1} * 100  ms`}}>
         <div className='w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-4 hover:bg-primary/30' >
            <item.icon className='w-6 h-6 text-primary'/>
        </div>
        <h3 className='text-lg font-semibold mb-2 '>{item.title}</h3>
        <p className='text-sm text-gray-500  mb-2 '>{item.description}</p>
       </div>
    
    )
})}

    </div>



   
</div>

</div>

   </section>
  )
}

export default About
