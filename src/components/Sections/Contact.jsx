import { Mail, MapPin, Phone, Send } from 'lucide-react';
import React, { useState } from 'react'
import Button from '../HelperSection/Button';
const contactInfo = [
  {
      icon:Mail,
    label:"Email",
    value:"farhadhossain6996@gmail.com",
    href:"mailto:hi#.com",

  },
  {
      icon:Phone,
    label:"Phone",
    value:"01320869182",
    href:"te:l0122556",

  },
  {
      icon:MapPin,
    label:"Location",
    value:"Dhaka",
    href:"#",

  },
];

const Contact = () => {

const [formData,setFormData]=useState({
  name:"",
  emai:"",
  message:"",
})

const handleSubmit= async (e)=>{
  e.preventDefault();
}

  return (
   <section id='contact' className='py-16 md:py-32 relative overflow-x-clip'>
<div className="container mx-auto px-4 sm:px-6  relative z-10 ">

{/* Section Header */}

<div className=" mb-16 text-center ">
    <span className='text-primary text-sm font-medium tracking-wider uppercase animate-fade-in '>Get in touch</span>
    <h2 className='text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-primary'>Let's build <span className='font-serif italic font-normal text-secondary'>something great</span></h2>
<p className='text-gray-500 animate-fade-in animation-delay-200'>Have a roject in mind to hear about it.Send me a message and let's discuss how we can work together</p>
</div>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">

<div className="bg-primary/5 p-8 rounded-3xl border border-primary/30 animate-fade-in">
  <form className='space-y-6'>
    <div className="">
      <label htmlFor='name' className='block text-sm font-medium mb-2'>Name</label>
      <input id='name' type='text'required placeholder='Your name.....' 
      value={formData.name}
      onChange={(e)=>
        setFormData({...formData,name:e.target.value})
      }
      
      
      className=' w-full px-4 py-3 bg-primary/20 rounded-xl border border-border focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200 ' />
    </div>
    <div className="">
      <label htmlFor='email' className='block text-sm font-medium mb-2'>Email</label>
      <input id='email' type='text' required placeholder='your@email.com.....'
      value={formData.email}
      onChange={(e)=>
        setFormData({...formData,email:e.target.value})
      }
       className=' w-full px-4 py-3 bg-primary/20 rounded-xl border border-border focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200 ' />
    </div>
    <div className="">
      <label htmlFor='message' className='block text-sm font-medium mb-2' >Message</label>
      <textarea rows={5} id='message' type='text' required placeholder='Your message.....' 
      value={formData.message}
      onChange={(e)=>
        setFormData({...formData,message:e.target.value})
      }
      
      className=' w-full px-4 py-3 bg-primary/20 rounded-xl border border-border focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-200  resize-none' />
    </div>

<Button className="w-full cursor-pointer " type="submit" size="lg" >

  Send Message
  <Send/>
</Button>

  </form>
</div>


<div className='animate-fade-in' >
<div className="bg-primary/5 rounded-3xl p-8">
    <h3 className='text-xl font-semibold mb-6'>Contact Information</h3>
    <div className="space-y-4">
      {contactInfo.map((item, i) => {
        return (
         
          <a href={item.href} key={i} className='flex items-center gap-4 p-4 rounded-xl hover:bg-primary/20 transition-colors group'>

           
            <div className="w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary/30 flex items-center justify-center transition-colors">
              <item.icon className='w-5 h-5 text-primary'/>
            </div>
            
            <div>
              <div className="text-sm text-foreground">
                {item.label}
              </div>
              <div className="font-medium">
                {item.value}
              </div>
            </div>
          </a>
        )
      })}
    </div>
  </div>

{/* Availability card */}
<div className="rounded-3xl p-8 border border-primary/30 mt-8   ">
<div className="flex items-center gap-3 mb-4">
  <span className='w-3 h-3 bg-green-500 rounded-full animate-pulse '/>
  <span className='font-medium '>Currently Availabe</span>
</div>
<p className='text-gray-500 text-sm'>
I'm currently open to new opportuinities and exciting projects.
whether you need a full-time engineer or a freelance consulant 
Let's talk!

</p>
</div>
</div>


</div>

</div>
   </section>
  )
}

export default Contact
