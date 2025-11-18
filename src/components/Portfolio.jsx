import React, { useState } from 'react';
import { Menu, X, ExternalLink, Phone, Mail, Github, Linkedin } from 'lucide-react';

function Portfolio() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      const mailtoLink = `mailto:kathiravan15801@gmailcom?subject=Message from ${formData.name}&body=${formData.message}%0D%0A%0D%0AFrom: ${formData.name}%0D%0AEmail: ${formData.email}`;
      window.open(mailtoLink, '_blank');
      setFormData({ name: '', email: '', message: '' });
    }
  };

  const openResume = () => {
    window.open('https://drive.google.com/file/d/1-S5UBr0u9jpG6Evt1DyYv89ElDiete68/view?usp=drive_link', '_blank');
  };

  const skills = [
    { name: 'React', icon: '⚛️' },
    { name: 'JavaScript', icon: '🟨' },
    { name: 'Java', icon: '☕' },
    { name: 'HTML/CSS', icon: '🌐' },
    { name: 'Tailwind', icon: '🎨' },
    { name: 'Git', icon: '📦' },
    { name: 'Node.js', icon: '🟩' },
    { name: 'SQL', icon: '🗄️' },
    { name: 'Spring', icon: '🍃' },
    { name: 'Hibernate', icon: '💾' },
    { name: 'Servlets', icon: '🔧' },
    { name: 'JSP', icon: '📄' },
    { name: 'JDBC', icon: '🔌' },
    { name: 'Spring Boot', icon: '✳' }
  ];

  const projects = [
    {
      title: 'Food Delivery App',
      description: 'A full-featured food delivery application with restaurant browsing, cart management, and order tracking.',
      technologies: ["JSP","JDBC","J2EE","JavaScript","CSS"],
      link: 'https://github.com/KathiravansCode/FoodTruck'
    },
    {
      title: 'Recipe Book Application',
      description: 'A digital recipe management system allowing users to browse, save, and share their favorite recipes.',
      technologies: ["Spring Boot","REST API","MYSQL"],
      link: 'https://github.com/KathiravansCode/recipe-app'
    }
  ];

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Kathiravan
          </h1>
          
          <div className="hidden md:flex gap-8">
            {['home', 'skills', 'projects', 'about', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize transition-all ${
                  activeSection === section
                    ? 'text-purple-400 font-semibold'
                    : 'text-gray-300 hover:text-purple-300'
                }`}
              >
                {section === 'about' ? 'About Me' : section}
              </button>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md border-t border-purple-500/20">
            <div className="flex flex-col px-4 py-4 space-y-4">
              {['home', 'skills', 'projects', 'about', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize text-left py-2 transition-all ${
                    activeSection === section
                      ? 'text-purple-400 font-semibold'
                      : 'text-gray-300'
                  }`}
                >
                  {section === 'about' ? 'About Me' : section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6">
        <div className="max-w-4xl text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Kathiravan</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-4">
            Passionate Full Stack Developer | Java Enthusiast | React Beginner
          </p>
          <p className="text-base sm:text-lg text-gray-400 mb-8 max-w-2xl mx-auto px-4">
            I'm a dedicated developer with expertise in building modern web applications using React, Java, and JavaScript. 
            Currently pursuing advanced training in Java development while creating innovative solutions that combine elegant 
            design with powerful functionality.
          </p>
          <button
            onClick={openResume}
            className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105"
          >
            View My Resume
          </button>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-20">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-12 sm:mb-16">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Skills</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-4 sm:p-6 text-center transform transition-all hover:scale-110 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/30 cursor-pointer"
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{skill.icon}</div>
                <h3 className="text-white font-semibold text-sm sm:text-base">{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-20">
        <div className="max-w-6xl w-full">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-12 sm:mb-16">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 sm:p-8 hover:border-purple-500/50 transition-all hover:shadow-xl hover:shadow-purple-500/20"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-gray-400 mb-6 text-sm sm:text-base">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-purple-500/20 text-purple-300 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm border border-purple-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm sm:text-base"
                >
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-20">
        <div className="max-w-4xl w-full">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-12 sm:mb-16">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Me</span>
          </h2>
          <div className="space-y-6 sm:space-y-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-purple-400 mb-4">🎓 Education</h3>
              <div className="space-y-4 text-gray-300 text-sm sm:text-base">
                {/* <div>
                  <h4 className="text-lg sm:text-xl font-semibold text-white">High School</h4>
                  <p className="text-gray-400">Your School Name | Year - Year</p>
                  <p>Percentage/CGPA: XX%</p>
                </div> */}
                <div>
                  <h4 className="text-lg sm:text-xl font-semibold text-white">Undergraduate (UG)</h4>
                  <p className="text-gray-400">B.SC. Mathematics</p>
                  <p className="text-gray-400">Loyola College. | 2019 - 2022</p>
                  <p>CGPA: 7.5</p>
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-semibold text-white">Postgraduate (PG)</h4>
                  <p className="text-gray-400">Master's in Computer Applications</p>
                  <p className="text-gray-400">SRM University | 2022 - 2024</p>
                  <p>CGPA: 8.1</p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-purple-400 mb-4">💼 TAP ACADEMY</h3>
              <p className="text-gray-300 text-base sm:text-lg">
                Currently enrolled in an intensive Java Developer Course at TAP Academy, 
                focusing on advanced Java concepts, Spring Framework, Spring Boot, and industry best practices. 
                Committed to continuous learning and staying updated with the latest technologies in software development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-20">
        <div className="max-w-4xl w-full">
          <h2 className="text-4xl sm:text-5xl font-bold text-white text-center mb-12 sm:mb-16">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Touch</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-12">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-4">
                <a href="tel:+91 6380895395" className="flex items-center gap-3 text-gray-300 hover:text-purple-400 transition-colors text-sm sm:text-base">
                  <Phone className="text-purple-400 flex-shrink-0" size={20} />
                  <span>+91 6380895395</span>
                </a>
                <a href="mailto:kathiravan15801@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-purple-400 transition-colors text-sm sm:text-base break-all">
                  <Mail className="text-purple-400 flex-shrink-0" size={20} />
                  <span>kathiravan15801@gmail.com</span>
                </a>
                <a href="https://github.com/KathiravansCode" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-purple-400 transition-colors text-sm sm:text-base break-all">
                  <Github className="text-purple-400 flex-shrink-0" size={20} />
                  <span>github.com/KathiravansCode</span>
                </a>
                <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-300 hover:text-purple-400 transition-colors text-sm sm:text-base break-all">
                  <Linkedin className="text-purple-400 flex-shrink-0" size={20} />
                  <span>linkedin.com/in/kathiravan07/</span>
                </a>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">Send a Message</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-900/50 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 text-sm sm:text-base"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-900/50 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 text-sm sm:text-base"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-900/50 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 text-sm sm:text-base"
                />
                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 text-sm sm:text-base"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-purple-500/20 py-6 text-center text-gray-400 px-4">
        <p className="text-sm sm:text-base">© 2025 B.Kathiravan. All rights reserved.</p>
      </footer>
    </div>
    </>
  );
}

export default Portfolio;