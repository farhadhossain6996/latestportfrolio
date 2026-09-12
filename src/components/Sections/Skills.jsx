import React from "react";
import {
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiGit,
  SiRedux,
  SiNodedotjs,
  SiMongodb,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

const skillsData = [
  {
    id: 1,
    name: "Tailwind CSS",
    icon: (
      <SiTailwindcss className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 2,
    name: "React.js",
    icon: (
      <SiReact className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 3,
    name: "Next.js",
    icon: (
      <SiNextdotjs className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 4,
    name: "JavaScript",
    icon: (
      <SiJavascript className="w-8 h-8 text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 5,
    name: "TypeScript",
    icon: (
      <SiTypescript className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 6,
    name: "Node.js",
    icon: (
      <SiNodedotjs className="w-8 h-8 text-green-500 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 7,
    name: "MongoDB",
    icon: (
      <SiMongodb className="w-8 h-8 text-green-400 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 8,
    name: "Git & Github",
    icon: (
      <SiGit className="w-8 h-8 text-orange-500 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 9,
    name: "Redux",
    icon: (
      <SiRedux className="w-8 h-8 text-purple-500 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
  {
    id: 10,
    name: "Rest APIs",
    icon: (
      <TbApi className="w-8 h-8 text-green-400 group-hover:scale-110 transition-transform duration-300" />
    ),
  },
];

const Skills = () => {
  return (
    <section id="skills" className=" py-20 overflow-hidden">
      <div className="container mx-auto px-4 mb-10 animate-fade-in animation-delay-300  ">
       <div className="md:text-center">
         <h3 className=" text-3xl font-bold tracking-wider">
       
          My <span className="text-primary  italic">Skills</span>{" "}
        </h3>
        <p className="text-gray-500 text-sm mt-4 mb-15">
          Technologies and tools I use to bring ideas to life
        </p>
       </div>

       
        <div className="relative overflow-hidden">
       
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none "></div>
          <div className="aabsolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

          <div className="flex w-max">
            
            <div className="flex animate-marquee gap-6 items-center shrink-0 pr-6">
              {skillsData.map((skill, index) => (
                <div
                  key={`skill-1-${index}`}
                  className="shrink-0 group relative px-6 py-4 rounded-2xl flex items-center gap-4 bg-primary/5  hover:glow-border hover:bg-primary/10 transition-all duration-300 shadow-lg cursor-pointer min-w-45"
                >
                  <div className="p-3 rounded-xl ">
                    {skill.icon}
                  </div>
                  <div className=" font-semibold tracking-wide text-sm">
                    {skill.name}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="flex animate-marquee gap-6 items-center shrink-0 pr-6"
              aria-hidden="true"
            >
              {skillsData.map((skill, index) => (
                <div
                  key={`skill-2-${index}`}
                  className="shrink-0 group relative px-6 py-4 rounded-2xl flex items-center gap-4 bg-primary/5 hover:glow-border hover:bg-primary/10 transition-all duration-300 shadow-lg cursor-pointer min-w-45"
                >
                  <div className="p-3 rounded-xl ">
                    {skill.icon}
                  </div>
                  <div className=" font-semibold tracking-wide text-sm">
                    {skill.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
