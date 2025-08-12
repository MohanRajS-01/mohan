import { motion } from "framer-motion";
import { ExternalLink, Github, Calendar } from "lucide-react";
import BookMyDOc from '../assets/Projectimages/BookMyDOc.png';
import ASSUMPTION from '../assets/Projectimages/ASSUMPTION.png';
import EnglishMastery from '../assets/Projectimages/EnglishMastery.png';
import FITMAXX from '../assets/Projectimages/FITMAXX.png';
import JEEVANCENTER from '../assets/Projectimages/JEEVAN FITNESS.png';
import Choosify from '../assets/Projectimages/Choosify.png';
import MovieBot from '../assets/Projectimages/MOVIE-BOT.png';
import Mototiler from '../assets/Projectimages/Mototiler.png';
import evtiller from '../assets/Projectimages/eve tiller.png';


const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Book-My-Doc",
      description: " A full-stack doctor consultation web app with appointment booking, chat, and medical record management using React, Node.js, and MySQl.",
      image: BookMyDOc,
      technologies: ["React", "Node.js", "MySQL", "Spring Boot", "Tailwind CSS"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
      date: "2024"
    },
    {
      id: 2,
      title: "English Mastery",
      description: "A web-based learning platform to improve English skills through interactive lessons, quizzes, and vocabulary practice using React, and Firebase.",
      image: EnglishMastery,
      technologies: ["React", "Firebase", "Figma"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: true,
      date: "2024"
    },
    {
      id: 3,
      title: "FitMaxx",
      description: "A static website built using HTML, CSS, and JavaScript, where users can send messages that directly open in WhatsApp for instant communication.",
      image: FITMAXX,
      technologies: ["Reactjs", "tailwindCSS"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: false,
      date: "2023"
    },
    {
      id: 4,
      title: "Jeevan Fitness Center",
      description: "Local Gym Website – A simple static site designed with HTML, CSS, and JavaScript that allows users to contact the gym instantly via WhatsApp messaging.",
      image: JEEVANCENTER,
      technologies: ["Reactjs", "tailwindCSS"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: false,
      date: "2023"
    },
    {
      id: 5,
      title: "Choosify",
      description: "A personalized product recommendation website built using ReactJs, Rest APIs helping users make smart choices based on their preferences.",
      image: Choosify,
      technologies: ["React JS", "Rest APIs", "Supabase", "CSS3"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: false,
      date: "2023"
    },
    {
      id: 6,
      title: "Movie-Bot",
      description: "An AI-powered chatbot web app that provides movie-related information using NLP, supporting voice input, multimedia content, and multilingual responses.",
      image: MovieBot,
      technologies: [ "React JS", "Rest APIs", "CSS3"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: false,
      date: "2022"
    },
    {
      id: 6,
      title: "Agri-Moto-Tiller",
      description: "A custom-built tiller using a motorcycle engine, designed for efficient weed removal with features like low fuel consumption, adjustable blades.",
      image: Mototiler,
      technologies: ["Hardware"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: false,
      date: "2022"
    },
    {
      id: 6,
      title: "Agri-EV-Tiller",
      description: "An electric tiller designed for eco-friendly farming, featuring lightweight build, adjustable blades, and plans for solar charging.",
      image: evtiller,
      technologies: ["HareWare"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: false,
      date: "2022"
    },
    {
      id: 6,
      title: "Assumption",
      description: "A short film created using AI tools for scriptwriting, voiceover, and editing, highlighting how technology can enhance storytelling around human emotions and misunderstandings.",
      image: ASSUMPTION,
      technologies: ["Text to music", "Img to Vdo", "Text to Speech", "Text to Music","Text to Img"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      featured: false,
      date: "2022"
    },
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">My Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A collection of projects that showcase my skills and passion for creating 
            innovative digital solutions.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-12 text-gradient text-center">Featured Projects</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="glass-card group hover:glow transition-all duration-500 overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm">
                      Featured
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{project.date}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-surface text-foreground rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Other Projects */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-12 text-gradient text-center">Other Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="glass-card group hover:glow transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-background/80 text-foreground px-2 py-1 rounded text-xs">
                      {project.date}
                    </span>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-surface text-foreground rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-surface text-muted-foreground rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex justify-between">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      <span className="text-sm">Code</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span className="text-sm">Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Projects;
