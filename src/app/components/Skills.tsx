// import { motion } from "motion/react";
// import { useInView } from "motion/react";
// import { useRef } from "react";

// export function Skills() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   const skillCategories = [
//     {
//       category: "Proficient",
//       skills: [
//         { name: "C Programming", level: 90 },
//         { name: "HTML5", level: 95 },
//         { name: "CSS3", level: 90 },
//         { name: "JavaScript", level: 85 },
//         { name: "React", level: 80 },
//       ],
//     },
//     {
//       category: "Currently Learning",
//       skills: [
//         { name: "C++ OOP", level: 55 },
//         { name: "Data Structures", level: 65 },
//         { name: "Algorithms", level: 60 },
//         { name: "Node.js", level: 30 },
//         { name: "Python", level: 40 },
//         { name: "AI / ML", level: 20 },
//       ],
//     },
//     {
//       category: "Tools & Others",
//       skills: [
//         { name: "Git & GitHub", level: 75 },
//         { name: "Tailwind CSS", level: 85 },
//         { name: "Responsive Design", level: 90 },
//         { name: "VS Code", level: 90 },
//       ],
//     },
//   ];

//   return (
//     <section id="skills" className="py-20 px-4 bg-muted/30" ref={ref}>
//       <div className="max-w-6xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-4xl md:text-5xl mb-4">My Skills</h2>
//           <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
//           <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto">
//             A comprehensive overview of my technical expertise and the technologies I work with
//           </p>
//         </motion.div>

//         <div className="grid md:grid-cols-3 gap-8">
//           {skillCategories.map((category, categoryIndex) => (
//             <motion.div
//               key={categoryIndex}
//               initial={{ opacity: 0, y: 50 }}
//               animate={isInView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: categoryIndex * 0.2, duration: 0.8 }}
//               className="bg-card p-8 rounded-xl border border-border shadow-sm hover:shadow-lg transition-shadow"
//             >
//               <h3 className="text-2xl mb-6 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                 {category.category}
//               </h3>
//               <div className="space-y-6">
//                 {category.skills.map((skill, skillIndex) => (
//                   <div key={skillIndex}>
//                     <div className="flex justify-between mb-2">
//                       <span className="text-sm">{skill.name}</span>
//                       <span className="text-sm text-muted-foreground">{skill.level}%</span>
//                     </div>
//                     <div className="h-2 bg-muted rounded-full overflow-hidden">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         animate={isInView ? { width: `${skill.level}%` } : {}}
//                         transition={{
//                           delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
//                           duration: 1,
//                           ease: "easeOut",
//                         }}
//                         className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
//                       />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiPython,
  SiReact,
  SiNodedotjs,
  SiHtml5,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiMongodb,
  SiFirebase,
  SiExpress,

} from "react-icons/si";

import { FaBrain, FaCodeBranch, FaCss3, FaDatabase, FaLaptopCode } from "react-icons/fa";

export function Skills() {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  const skillCategories = [
    {
      category: "Programming Languages",
      skills: [
        {
          name: "C Programming",
          level: 90,
          icon: <SiC className="text-blue-500 text-xl" />,
        },
        {
          name: "C++ OOP",
          level: 55,
          icon: <SiCplusplus className="text-blue-600 text-xl" />,
        },
        {
          name: "JavaScript",
          level: 85,
          icon: <SiJavascript className="text-yellow-400 text-xl" />,
        },
        {
          name: "Python",
          level: 40,
          icon: <SiPython className="text-blue-700 text-xl" />,
        },
      ],
    },

    {
      category: "Frameworks & Libraries",
      skills: [
        {
          name: "React",
          level: 80,
          icon: <SiReact className="text-cyan-400 text-xl" />,
        },
        {
          name: "Node.js",
          level: 30,
          icon: <SiNodedotjs className="text-green-500 text-xl" />,
        },
        {
          name: "Tailwind CSS",
          level: 85,
          icon: <SiTailwindcss className="text-sky-400 text-xl" />,
        },
      ],
    },

    {
      category: "Web Technologies",
      skills: [
        {
          name: "HTML5",
          level: 95,
          icon: <SiHtml5 className="text-orange-500 text-xl" />,
        },
        {
          name: "CSS3",
          level: 90,
          icon: <FaCss3 className="text-purple-500 text-xl"></FaCss3>,
        },
        {
          name: "Responsive Design",
          level: 90,
          icon: <FaLaptopCode className="text-purple-500 text-xl" />,
        },
      ],
    },

    {
      category: "Tools & Platforms",
      skills: [
        {
          name: "Git",
          level: 75,
          icon: <SiGit className="text-orange-500 text-xl" />,
        },
        {
          name: "GitHub",
          level: 75,
          icon: <SiGithub className="text-black dark:text-white text-xl" />,
        },
        {
          name: "VS Code",
          level: 90,
          icon: <FaLaptopCode className="text-blue-700 dark:text-white text-xl"></FaLaptopCode>,
        },
      ],
    },

    {
      category: "Database & Backend",
      skills: [
        {
          name: "MongoDB",
          level: 45,
          icon: <SiMongodb className="text-green-600 text-xl" />,
        },
        {
          name: "Firebase",
          level: 60,
          icon: <SiFirebase className="text-yellow-500 text-xl" />,
        },
        {
          name: "Express",
          level: 50,
          icon: <SiExpress></SiExpress>
        },
      ],
    },
    {
      category: "Computer Science Fundamentals",
      skills: [
        {
          name: "Data Structures",
          level: 65,
          icon: <FaDatabase className="text-pink-500 text-xl" />,
        },
        {
          name: "Algorithms",
          level: 60,
          icon: <FaCodeBranch className="text-purple-500 text-xl" />,
        },
        {
          name: "Problem Solving",
          level: 70,
          icon: <FaBrain className="text-cyan-500 text-xl" />,
        },
        {
          name: "Competitive Programming",
          level: 55,
          icon: <FaLaptopCode className="text-orange-500 text-xl" />,
        },
      ],
    }

  ];

  return (
    <section
      id="skills"
      className="py-20 px-4 bg-muted/30"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            My Skills
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>

          <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and technologies.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: categoryIndex * 0.2,
                duration: 0.8,
              }}
              whileHover={{ y: -5 }}
              className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all"
            >
              <h3 className="text-2xl mb-6 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {category.category}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>

                    {/* Skill Name */}
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-3">
                        {skill.icon}
                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>

                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={
                          isInView
                            ? { width: `${skill.level}%` }
                            : {}
                        }
                        transition={{
                          delay:
                            categoryIndex * 0.2 +
                            skillIndex * 0.1 +
                            0.3,
                          duration: 1,
                          ease: "easeOut",
                        }}
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                      />
                    </div>

                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}