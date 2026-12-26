import { ArrowUpRight } from 'lucide-react';

import { FaGithub } from 'react-icons/fa';
import AnimatedBorderButton from '../HelperSection/AnimatedBorderButton';

const projectsData = [
  {
    id: 1,
    image: '/projects/P1.png',
    title: 'Modern Travel & Tour Platform',
    description: "A modern and responsive travel and tour platform designed to help users explore destinations, compare options, and plan their dream vacations seamlessly.",
    tags: [ "Next.js", "Tailwind CSS", "TypeScript", "AOS (Animate On Scroll)"  ],
    link: 'https://travel-rho-liart.vercel.app/',
    github: 'https://github.com/farhadhossain6996/travel'
  },
  {
    id: 2,
    image: '/projects/P2.png',
    title: 'Modern Personal Portfolio Website',
    description: "An interactive and visually stunning personal portfolio showcasing modern web development projects and creative design skills.",
    tags: ["React", "Tailwind CSS", "JavaScript", "Framer Motion"],
    link: 'https://reeniweb2pojecfinal.vercel.app//',
    github: 'https://github.com/farhadhossain6996/reeniweb2pojecfinal'
  },
  {
    id: 3,
    image: '/projects/P3.png',
    title: 'Full-Stack MERN Todo & Task Manager',
    description: "A secure full-stack task management application built with the MERN stack (MongoDB, Express.js, React, Node.js). Includes user registration and login authentication using bcrypt, along with complete CRUD functionality to create, update, and delete daily tasks.",
    tags: ["React", "Tailwind CSS", "JavaScript", "React-Toastify","MongoDB","Node.js"],
    link: 'https://todomern-pi.vercel.app/',
    github: 'https://github.com/farhadhossain6996/todomern'
  },
  {
    id: 4,
    image: '/projects/P4.png',
    title: 'E-Arena BD — Esports & Gaming Platform',
    description: "Modern frontend web application built for showcasing events, schedules, and participant information with clean layout hierarchy and responsive design.",
    tags: ["Next.js", "Tailwind CSS", "JavaScript", "AOS (Animate On Scroll)"],
    link: 'https://e-arena-bd.vercel.app/',
    github: 'https://github.com/farhadhossain6996/e-arena-bd'
  },
];

const Projects = () => {
  return (
   <section id='projects'> <div className=" container mx-auto px-6  py-12">
      <div className="md:text-center mb-16">
        <span className="text-primary text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
        <h3 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-primary">
          Projects that <span className="font-serif italic font-normal text-primary-foreground">make an impact.</span>
        </h3>
        <p className="text-gray-500 animate-fade-in animation-delay-200">
          A selection of my recent work, from complex web applications to innovative tools that solve real-world problems.
        </p>
      </div>

      {/* Project Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {projectsData.map((item, idx) => {
          return (
            <div 
              key={item.id} 
              className="group rounded-2xl overflow-hidden animate-fade-in md:row-span-1 bg-card border border-border"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 md:group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60 pointer-events-none" />

                <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/50 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-300 text-primary-foreground">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-primary/30 hover:bg-primary/70 transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-primary/30 hover:bg-primary/70 transition-all"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4 ">
                <div className="flex justify-between items-start ">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{item.title}</h3>
                  <ArrowUpRight className="w-5 h-5 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all " />
                </div>
                <p className="text-sm text-gray-500">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, tagIdx) => (
                    <span key={tagIdx} className="px-4 py-1.5 rounded-full bg-primary/10 text-xs font-medium border border-border/50 text-gray-500 hover:border-primary/50 hover:text-primary transition-all duration-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

{/* view all Projects */}
<div className="text-center mt-12 animate-fade-in  animation-delay-500">
 <a href="https://github.com/farhadhossain6996" target='_blank' rel="noopener noreferrer">
   <AnimatedBorderButton>
View All Projects
<ArrowUpRight className='w-5 h-5'/>

  </AnimatedBorderButton>
 </a>
</div>

    </div>
    </section>
  );
};

export default Projects;


