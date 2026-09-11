import React from "react";
import Button from "../HelperSection/Button";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import AnimatedBorderButton from "../HelperSection/AnimatedBorderButton";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden px-4 ">
      <div className=" container  mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* left Column-Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary bg-primary/10">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Engineer, React Specialist
              </span>
            </div>

            {/* HeadLine */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                crafting
                <span className="text-primary text-glow">Digital </span>
                <br />
                experiences with
                <br />
                <span className="font-serif italic font-normal text-white">
                  precision
                </span>
              </h1>

              <p className="text-lg max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm Farhad Hossain - a Front-End Developer specializing in
                React, Next.js and JavaScript. I build scalable, performant web
                applications that users love.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300 items-center">
              <Button size="lg">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton>
 <Download className='w-5 h-5'/> 
Download CV 

              </AnimatedBorderButton>

              {/* Social Links */}
              <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
                <span className="text-sm text-gray-500 ">Follow Me:</span>
                <div className="flex items-center gap-3">
                  {[
                    { icon: <FaGithub className="w-5 h-5" />, href: "#" },
                    { icon: <FaLinkedin className="w-5 h-5" />, href: "#" },
                    { icon: <FaTwitter className="w-5 h-5" />, href: "#" },
                  ].map((social, idx) => (
                    <a
                      key={idx}
                      href={social.href}
                      className="p-2 rounded-full glass hover:text-primary hover:bg-primary/10 transition-all duration-300"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column-profile Image */}

          <div className="relative  animate-fade-in animation-delay-300">
            {/* Profile Image */}
            {/* ay part box outline guladd */}
            <div className="relative max-w-md mx-auto">
              <img
                src="/projects/myphoto.jpg"
                alt="Farhad Hossain "
                className="w-full aspect-4/5 object-cover rounded-2xl"
              />
              {/* Stats Badge */}
              <div className="absolute -top-4 -left-4 bg-primary/10 rounded-xl px-4 py-3 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">
                    Available for work
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

       <div className="mt-20 ">
         <div className="    absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-foreground hover:text-primary"
          >
<span className="text-base uppercase tracking-wider ">Scroll</span>
<ChevronDown className="w-6 h-6 animate-bounce"/>
          </a>
        </div>
       </div>
      </div>
    </section>
  );
};

export default Hero;
