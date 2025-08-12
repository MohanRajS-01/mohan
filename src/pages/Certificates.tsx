import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink } from "lucide-react";
import stprice from '../assets/Projectimages/1stprice.jpg';
import ndprice from '../assets/Projectimages/2ndprice.jpg';
import python from '../assets/Projectimages/python.png';
import java from '../assets/Projectimages/java.png';
import html from '../assets/Projectimages/html.jpg';
import datas from '../assets/Projectimages/datascience.jpg';
import dataa from '../assets/Projectimages/dataanalytics.jpg';
import userexp from '../assets/Projectimages/userexp.jpg';
import webc from '../assets/Projectimages/websitecreation.jpg';
import tm from '../assets/Projectimages/timemanage.jpg';
import present from '../assets/Projectimages/presentation.jpg';
import email from '../assets/Projectimages/email.jpg';
import wrok from '../assets/Projectimages/wokshop.jpg';
import vox from '../assets/Projectimages/voxel.jpg';
import training from '../assets/Projectimages/training.jpg';
import i from '../assets/Projectimages/intern1.jpg';
import int from '../assets/Projectimages/intern2.jpg';
import inte from '../assets/Projectimages/intern3.jpg';
import inter from '../assets/Projectimages/intern4.jpg';
import intern from '../assets/Projectimages/intern5.jpg';
import hack from '../assets/Projectimages/hacking.jpg';
import plant from '../assets/Projectimages/inplant.jpg';
import tw from '../assets/Projectimages/twin.png';



const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: "1st Price",
      issuer: "ELITEZ'24",
      date: "sept 2024",
      image: stprice,
      credentialUrl: "https://drive.google.com/drive/u/1/folders/1tpWQ76mI_WseHpRYQWJq2b3HvnzZvZWE",
      description: "Secured 1st place for Editing Competition in a Nation Level Technical Symposium."
    },
    {
      id: 2,
      title: "1st Price",
      issuer: "Hackathon - Chatbot Development",
      date: "Feb 2025",
      image: stprice,
      credentialUrl: "https://example.com",
      description: "Secured 1st place in Inter College Hackathon, For Creating a Chat-bot."
    },
    {
      id: 3,
      title: "1st Price",
      issuer: "Computer Society of India",
      date: "2025",
      image: stprice,
      credentialUrl: "https://example.com",
      description: "Achieved 1st place in Future ideathon among 100 of participants which was conducted by Computer Society Of India."
    },
    {
      id: 4,
      title: "2nd Price",
      issuer: "Innovista'25",
      date: "2025",
      image: ndprice,
      credentialUrl: "https://example.com",
      description: "Achieved 2nd Place in Paper Presentation at Innovista'25 among 50+ participants conducted by Arunai Engineering College "
    },
    {
      id: 5,
      title: "2nd Price",
      issuer: "Neural Nexus - 2k25",
      date: "2025",
      image: ndprice,
      credentialUrl: "https://example.com",
      description: "Secured 2nd Place in Start-up Presentation at a Nation Level Technical Seminar on Exploring the Wronders of AI and ML"
    },
    {
      id: 6,
      title: "Basic of Java",
      issuer: "NPTEL",
      date: "2024",
      image: java,
      credentialUrl: "https://example.com",
      description: "Completed the NPTEL Java Programming course, gaining strong knowledge in object-oriented programming and core Java concepts."
    },
    {
      id: 7,
      title: "Python For Data Science",
      issuer: "NPTEL",
      date: "2025",
      image: datas,
      credentialUrl: "https://example.com",
      description: "Successfully completed the NPTEL Python For Data Science course, gaining practical knowledge in data analysis, visualization, and Python-based data handling."
    },
    {
      id: 8,
      title: "Data Analytics with Python",
      issuer: "NPTEL",
      date: "2025",
      image: dataa,
      credentialUrl: "https://example.com",
      description: "completed the NPTEL Data Analytics with Python course, gaining hands-on experience in data analysis, statistical methods, and visualization using Python."
    },
    {
      id: 8,
      title: "Java Basics",
      issuer: "coursera",
      date: "2024",
      image: java,
      credentialUrl: "https://example.com",
      description: "Completed Java Basics on Coursera, learning core concepts and syntax."
    },
    {
      id: 8,
      title: "Basics Of Python",
      issuer: "Udemy",
      date: "2024",
      image: python,
      credentialUrl: "https://example.com",
      description: "Learned Python on Udemy with hands-on coding and projects."
    },
    {
      id: 8,
      title: "HTML",
      issuer: "Udemy",
      date: "2024",
      image: html,
      credentialUrl: "https://example.com",
      description: "Completed HTML course on Udemy, mastering structure and basic tags."
    },
    {
      id: 8,
      title: "Basics of Python",
      issuer: "Infosys | SpringBoard",
      date: "2024",
      image: python,
      credentialUrl: "https://example.com",
      description: "Learned basic Python programming concepts with hands-on examples and exercises."
    },
    {
      id: 8,
      title: "HTML5",
      issuer: "Infosys | SpringBoard",
      date: "2025",
      image: html,
      credentialUrl: "https://example.com",
      description: "Gained knowledge of HTML5 structure, elements, forms, and tags."
    },
    {
      id: 8,
      title: "Website Creation",
      issuer: "Infosys | SpringBoard",
      date: "2025",
      image: webc,
      credentialUrl: "https://example.com",
      description: "Built simple websites using HTML, CSS, and layout techniques."
    },
    {
      id: 8,
      title: "User Experience",
      issuer: "Infosys | SpringBoard",
      date: "2025",
      image: userexp,
      credentialUrl: "https://example.com",
      description: "Learned user experience principles for designing user-friendly digital interfaces."
    },
    {
      id: 8,
      title: "High-Impact Presentaitons",
      issuer: "Infosys | SpringBoard",
      date: "2025",
      image: present,
      credentialUrl: "https://example.com",
      description: "Developed presentation skills for impactful and confident communication delivery."
    },
    {
      id: 8,
      title: "Email Writing ",
      issuer: "Infosys | SpringBoard",
      date: "2025",
      image: email,
      credentialUrl: "https://example.com",
      description: "Agile methodologies and best practices for software development teams."
    },
    {
      id: 8,
      title: "Time Management",
      issuer: "Infosys | SpringBoard",
      date: "2025",
      image: tm,
      credentialUrl: "https://example.com",
      description: "Understood time management strategies to boost productivity and meet deadlines."
    },
    {
      id: 8,
      title: "Wrokshop - AI In Web Development",
      issuer: "CodeBind Technologies",
      date: "2024",
      image: wrok,
      credentialUrl: "https://example.com",
      description: "Explored AI tools and techniques used in modern web development."
    },
    {
      id: 8,
      title: "Inplant Training in Web Development",
      issuer: "CodeBind Technologies",
      date: "2024",
      image: plant,
      credentialUrl: "https://example.com",
      description: "Gained practical web development experience through industry-level inplant training."
    },
    {
      id: 8,
      title: "Corporate Training Test",
      issuer: "CodeBind Technologies",
      date: "2024",
      image: training,
      credentialUrl: "https://example.com",
      description: "Completed corporate training test assessing technical and communication skillsets effectively."
    },
    {
      id: 8,
      title: "Cyber security & Ethical Hacking",
      issuer: "Prompt Infotech",
      date: "2024",
      image: hack,
      credentialUrl: "https://example.com",
      description: "Learned fundamentals of cyber threats, security techniques, and ethical hacking."
    },
    {
      id: 8,
      title: "Workshop - Next-Gen Digital Twin Tech",
      issuer: "SRM dept of CI",
      date: "2024",
      image: tw,
      credentialUrl: "https://example.com",
      description: "Understood digital twin systems for real-time virtual simulation and monitoring."
    },
    {
      id: 8,
      title: "Workshop - 3D voxel",
      issuer: "Nova Tech Creations",
      date: "2024",
      image: vox,
      credentialUrl: "https://example.com",
      description: "Explored 3D voxel-based modeling concepts and applications in digital design."
    },
    {
      id: 8,
      title: "web Devlopment - Intern",
      issuer: "CodeBind Technologies",
      date: "2024",
      image: i,
      credentialUrl: "https://example.com",
      description: "Developed responsive websites using HTML, CSS, JavaScript, and backend tools."
    },
    {
      id: 8,
      title: "Fornt-end Development - Intern",
      issuer: "TechnoHacks Solutions Pv. Ltd.",
      date: "2024",
      image: int,
      credentialUrl: "https://example.com",
      description: "Built interactive user interfaces using HTML, CSS, and JavaScript frameworks."
    },
    {
      id: 8,
      title: "Web Development - Intern",
      issuer: "InternPe",
      date: "2024",
      image: inter,
      credentialUrl: "https://example.com",
      description: "Created web pages and handled basic backend integration using PHP."
    },
    {
      id: 8,
      title: "Web design & Development",
      issuer: "Prompt Infotech",
      date: "2024",
      image: intern,
      credentialUrl: "https://example.com",
      description: "Designed and developed websites with modern UI and responsive layout."
    },
    {
      id: 8,
      title: "Full Stack Web Dev Java",
      issuer: "GB Tech Corp",
      date: "2025",
      image: inte,
      credentialUrl: "https://example.com",
      description: "Learned full stack development using Java, MySQL, and Spring Boot."
    },
  ];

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
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Certifications</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional certifications that demonstrate my commitment to continuous learning 
            and expertise in various technologies and methodologies.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="glass-card p-6 text-center">
            <div className="text-2xl font-bold text-primary mb-2">30</div>
            <div className="text-muted-foreground">Certificates</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-2xl font-bold text-primary mb-2">6</div>
            <div className="text-muted-foreground">Platforms</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-2xl font-bold text-primary mb-2">3</div>
            <div className="text-muted-foreground">Years</div>
          </div>
          <div className="glass-card p-6 text-center">
            <div className="text-2xl font-bold text-primary mb-2">100%</div>
            <div className="text-muted-foreground">Valid</div>
          </div>
        </motion.div>

        {/* Certificates Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              className="glass-card group hover:glow transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
            >
              {/* Certificate Image */}
              <div className="relative overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <div className="bg-primary/20 text-primary p-2 rounded-full">
                    <Award className="h-4 w-4" />
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-background/80 text-foreground px-2 py-1 rounded text-xs font-medium">
                    {cert.date}
                  </span>
                </div>
              </div>

              {/* Certificate Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {cert.title}
                </h3>
                
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-primary font-medium text-sm">{cert.issuer}</span>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                  {cert.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{cert.date}</span>
                  </div>
                  
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-primary hover:text-primary-glow transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span className="text-sm">View</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Award className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-bold text-foreground">Continuous Learning</h3>
            </div>
            <p className="text-muted-foreground mb-6">
              I'm constantly updating my skills and pursuing new certifications to stay 
              current with the latest technologies and industry best practices.
            </p>
            <p className="text-sm text-muted-foreground">
              All certificates are verified and can be validated through their respective 
              issuing platforms using the provided credential links.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Certificates;