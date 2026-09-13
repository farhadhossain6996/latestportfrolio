import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import AnimatedBorderButton from "../HelperSection/AnimatedBorderButton";
import Button from "../HelperSection/Button";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden  flex flex-col justify-center">
      <div className="container mx-auto px-6  py-30 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary bg-primary/10">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Expert Developer & Graphic Designer
              </span>
            </div>

            {/* HeadLine */}
            <div className="space-y-4 ">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                   Hi,I'm
                <span className="text-primary text-glow font-serif italic font-normal"> Farhad  Hossain  </span>
                <br />
                <span className="font-serif italic font-normal">
              
                </span>
              </h1>



                 

              <p className="text-lg max-w-lg animate-fade-in animation-delay-200">
                 A Front-End Developer specializing in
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
                <Download className="w-5 h-5" /> 
                Download CV 
              </AnimatedBorderButton>

             
            </div>

 {/* Social Links */}
              <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
                <span className="text-sm text-gray-500">Follow Me:</span>
                <div className="flex items-center gap-3">
                  {[
                    { icon: <FaGithub className="w-5 h-5 "  />, href: "https://github.com/farhadhossain6996"   },
                    { icon: <FaLinkedin className="w-5 h-5" />, href: "#" },
                    { icon: <FaTwitter className="w-5 h-5" />, href: "#" },
                  ].map((social, idx) => (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank" rel="noopener noreferrer"
                      className="p-2 rounded-full glass hover:text-primary hover:bg-primary/10 transition-all duration-300"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>



          </div>

          {/* Right Column - Profile Image with Dual Animated Border */}
          <div className="relative animate-fade-in animation-delay-300 flex justify-center">
            <div className="relative p-0.75 rounded-2xl overflow-hidden group w-full max-w-md">
              
            
              <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_320deg,#a855f7_360deg)] animate-spin-slow"></div>

            
              <div className="absolute inset-[-100%] bg-[conic-gradient(from_140deg,transparent_0deg,transparent_320deg,#3b82f6_360deg)] animate-spin-slow"></div>

         
              <div className="relative rounded-2xl overflow-hidden bg-background">
                <img
                  src="/projects/myphoto.jpg"
                  alt="Farhad Hossain"
                  className="w-full aspect-4/5 object-cover rounded-2xl"
                />
                
                {/* Stats Badge */}
                <div className="absolute top-3 left-4 bg-violet-400 backdrop-blur-md rounded-xl px-4 py-3 animate-float   z-10">
                  <div className="flex items-center gap-3 ">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800  ">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            <span className="text-xs uppercase tracking-wider">Scroll</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;




// Crafting
// Digital
// Experiences with
//  Code and Creative Design