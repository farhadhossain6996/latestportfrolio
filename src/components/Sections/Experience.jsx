import React from 'react'

const experience=[
{
    period:"2022-Present",
    role:"Senior Frontend Engineer",
    company:"Tech Innovators Inc",
    description:"Leading frontend architecture for a suite of fintech products.",
    technologies:["React","TypeScript","Next.js","GraphQL"],
    current:true
},
{
    period:"202-Present",
    role:"Senior Frontend Engineer",
    company:"Tech Innovators Inc",
    description:"Leading frontend architecture for a suite of fintech products.",
    technologies:["React","TypeScript","Next.js","GraphQL"],
    current:true
},
{
    period:"202-Present",
    role:"Senior Frontend Engineer",
    company:"Tech Innovators Inc",
    description:"Leading frontend architecture for a suite of fintech products.",
    technologies:["React","TypeScript","Next.js","GraphQL"],
    current:true
},
{
    period:"202-Present",
    role:"Senior Frontend Engineer",
    company:"Tech Innovators Inc",
    description:"Leading frontend architecture for a suite of fintech products.",
    technologies:["React","TypeScript","Next.js","GraphQL"],
    current:true
}


]



const Experience = () => {
  return (
  <section id='experience'
  className='py-32 relative overflow-hidden'>
    <div className="container mx-auto px-6 relative z-10">
{/* Section Header */}
<div className=" mb-16 ">
    <span className='text-primary text-sm font-medium tracking-wider uppercase animate-fade-in '>Career Journey</span>
    <h2 className='text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-primary'>Experience that <span className='font-serif italic font-normal text-secondary'>speaks volumes.</span></h2>
<p className='text-gray-500 animate-fade-in animation-delay-200'>A timeline of my professional growth, from curious beginner to senior engineer lleading teams and building products at scale</p>
</div>
{/* TimeLine */}

<div className="relative">
   <div class="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(131,111,247,0.8)]">
    </div>
      {/* Experience items */}
<div className="space-y-12">
{experience.map((exp,idx) => {
    return(
        <div key={idx} className="relative grid md:grid-cols-2 gap-8 animate-fade-in "
        style={{animationDelay:`${(idx + 1) * 150}ms`}}
        
        >
{/* Timeline Dot */}

<div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background ">
{exp.current && <span className='absolute inset-0 rounded-full bg-primary animate-ping opacity-75'/>}
</div>

{/* Content */}

<div className={`pl-8 md:pl-0 ${idx % 2 ===0 ? "md:pr-16 md:text-right ":"md:col-start-2 md:pl-16"}`}>
    <div className={`bg-primary/10 p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500 `}>
        <span className='text-sm text-primary font-medium'>{exp.period}</span>

        <h3 className='text-xl font-semibold  mt-2 '>{exp.role}</h3>
        <p className='text-gray-500 '>{exp.company}</p>
        <p className='text-sm text-gray-500 mt-4'>{exp.description}</p>
        <div className={`flex flex-wrap gap-2 mt-4 ${idx % 2 === 0 ? "md:justify-end":""}`}>
            {exp.technologies.map((tech,techIdx)=>{
                return(
                    <span key={techIdx} className='px-3 py-1  bg-primary/10 rounded-full text-gray-500 '>{tech}</span>
                )
            })}
        </div>
    </div>
</div>

        </div>
    )
})}

</div>

</div>

    </div>





  </section>
  )
}

export default Experience


