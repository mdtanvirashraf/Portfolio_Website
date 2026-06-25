import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Code2, Lightbulb, Target, Rocket } from "lucide-react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Focus",
      description: "Building end-to-end web solutions with modern technologies",
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Passionate about tackling complex challenges with elegant code",
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Committed to continuous learning and professional growth",
    },
    {
      icon: Rocket,
      title: "Quick Learner",
      description: "Adaptable and eager to master new frameworks and tools",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-background" ref={ref}>
      <title>About</title>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl">
              Computer Science & Engineering Student at{" "}
              <span className="text-blue-600">North Western University</span>
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I am a dedicated CSE student at North Western University (NWU) with a strong foundation in programming and web development. My journey in computer science has equipped me with hands-on experience in building responsive, user-friendly applications.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Currently, I'm expanding my skill set by diving deeper into backend development with Node.js, mastering C++ Object-Oriented Programming, and strengthening my problem-solving abilities through Data Structures and Algorithms. I thrive on learning new technologies and applying them to create meaningful solutions.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm eager to contribute to innovative projects and collaborate with talented teams to build impactful software that makes a difference.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-all hover:scale-105"
              >
                <item.icon className="w-10 h-10 mb-4 text-blue-600" />
                <h4 className="mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
