import { motion } from "framer-motion";
import { Calendar, MapPin, Code, Coffee, Heart } from "lucide-react";

const About = () => {
  const skills = [
    { category: "Frontend", items: ["React", , "Tailwind CSS", "HTML", "CSS", "Java Script"] },
    { category: "Backend", items: ["Node.js", "Java", "SpringBoot", "RestAPI"] },
    { category: "Database", items: [ "MySQL", "MangoDB", "Firebase", "Supabase"] },
    { category: "Tools", items: ["Git", "VS Code", "Figma", "Adobe XD", "Canva"] },
    { category: "DevOps", items: [ "Docker", "GitHub Actions",] },
    
  ];

  const experience = [
    {
      title: "Full Stack Developer React - Intern",
      company: "Innolift Ventures (Hybrid)",
      period: "May 2025 - Present",
      description: "Led development of scalable web applications using React and Node.js. Managed a team of 4 developers and improved system performance by 40%."
    },
    {
      title: "Full Stack Developer Java - Intern",
      company: "GB Tech Corp (On-site), Tambaram, Chennai",
      period: "July 2025 - Aug 2025",
      description: "Built responsive web applications and collaborated with designers to create engaging user experiences. Implemented modern Java frameworks."
    },
    {
      title: "Full Stack Developer - Intern",
      company: "Code Bind Technologies (On-site), T-Nagar, Chennai",
      period: "Aug 2024",
      description: "Developed features for mobile applications and learned agile development methodologies. Contributed to open-source projects."
    },
    {
      title: "Web Developement - Intern",
      company: "InternPE - Virtual",
      
      description: "Built responsive web applications and collaborated with designers to create engaging user experiences. Implemented modern Java frameworks."
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">About Me</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A passionate and creative full-stack developer, UI/UX designer, Prompt Engineer and AI tool Expert with a strong interest in building smart, elegant, and user-friendly web applications. I love doing hands-on projects that combine both frontend and backend technologies
          </p>
        </motion.div>

        {/* Personal Info */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-card p-8 mb-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-4 text-foreground">Hello! I'm Mohan Raj</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  I'm a passionate full-stack developer & UI/UX designer, specializing in 
                  creating exceptional digital experiences. When I'm not coding, you'll find me 
                  exploring new technologies, or enjoying a good cup 
                  of coffee while sketching out my next project idea.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>Tamil Nadu, India</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>1+ Years Experience</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Coffee className="h-4 w-4 text-primary" />
                    <span>Coffee Enthusiast</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="glass-card p-4">
                    <div className="text-2xl font-bold text-primary">5+</div>
                    <div className="text-sm text-muted-foreground">Projects</div>
                  </div>
                  <div className="glass-card p-4">
                    <div className="text-2xl font-bold text-primary">1+</div>
                    <div className="text-sm text-muted-foreground">Years Exp</div>
                  </div>
                  <div className="glass-card p-4">
                    <div className="text-2xl font-bold text-primary">4</div>
                    <div className="text-sm text-muted-foreground">Happy Clients</div>
                  </div>
                  <div className="glass-card p-4">
                    <div className="text-2xl font-bold text-primary">10+</div>
                    <div className="text-sm text-muted-foreground">Technologies</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gradient">Skills & Technologies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillCategory, index) => (
              <motion.div
                key={skillCategory.category}
                className="glass-card p-6 group hover:glow transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-2 mb-4">
                  <Code className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">{skillCategory.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillCategory.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gradient">Experience</h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                className="glass-card p-6 group hover:glow transition-all duration-300"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <span className="text-muted-foreground font-medium">{exp.period}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Fun Facts */}
        <motion.section
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-card p-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Heart className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Fun Facts</h3>
            </div>
            <p className="text-muted-foreground">
              I've contributed to 5+ open source projects, can debug code faster with coffee, 
              and my favorite programming quote is "Code never lies, comments sometimes do."
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;