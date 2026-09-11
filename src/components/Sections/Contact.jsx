import { Mail, MapPin, Phone } from 'lucide-react';
import React from 'react'
const contactInfo = [
  {
      icon:Mail,
    label:"Email",
    value:"hi*gamil.com",
    href:"mailto:hi#.com",

  },
  {
      icon:Phone,
    label:"Phone",
    value:"021548982",
    href:"te:l0122556",

  },
  {
      icon:MapPin,
    label:"Location",
    value:"San Francisco,CA",
    href:"#",

  },
];

const Contact = () => {
  return (
   <section id='contact' className='py-32 relative overflow-hidden'>
<div className="container mx-auto px-6  relative z-10 ">

{/* Section Header */}

<div className=" mb-16 ">
    <span className='text-primary text-sm font-medium tracking-wider uppercase animate-fade-in '>Career Journey</span>
    <h2 className='text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-primary'>Experience that <span className='font-serif italic font-normal text-secondary'>speaks volumes.</span></h2>
<p className='text-gray-500 animate-fade-in animation-delay-200'>A timeline of my professional growth, from curious beginner to senior engineer lleading teams and building products at scale</p>
</div>

</div>
   </section>
  )
}

export default Contact
