import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A fully responsive e-commerce website built with React and modern CSS. Features include product listings, shopping cart functionality, and a seamless checkout experience.",
      tech: ["React", "JavaScript", "CSS3", "HTML5"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Portfolio Website",
      description:
        "A modern, animated portfolio website showcasing projects and skills. Built with React and Tailwind CSS, featuring smooth scrolling and interactive elements.",
      tech: ["React", "Tailwind CSS", "Motion", "JavaScript"],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Task Management App",
      description:
        "An intuitive task management application with drag-and-drop functionality. Helps users organize their daily tasks with priority levels and deadlines.",
      tech: ["React", "JavaScript", "CSS3"],
      gradient: "from-orange-500 to-red-500",
    },
    {
      title: "Weather Dashboard",
      description:
        "A real-time weather application that displays current conditions and forecasts. Clean UI with responsive design and dynamic weather icons.",
      tech: ["React", "API Integration", "CSS3"],
      gradient: "from-green-500 to-teal-500",
    },
    {
      title: "Algorithm Visualizer",
      description:
        "An interactive tool to visualize sorting and searching algorithms. Helps students understand algorithm behavior through visual representation.",
      tech: ["JavaScript", "HTML5", "CSS3", "Canvas"],
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      title: "Blog Platform",
      description:
        "A blogging platform with CRUD functionality. Users can create, edit, and delete posts with a clean and intuitive interface.",
      tech: ["React", "JavaScript", "CSS3"],
      gradient: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">My Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for web development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              <div className="p-6">
                <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-muted text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity">
                    <Github className="w-4 h-4" />
                    Code
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg text-sm hover:bg-muted/80 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
