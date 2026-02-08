import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Globe,
  Settings,
  Activity,
  BarChart3,
  Cpu,
  Download,
  Linkedin,
  Github,
  ChevronRight,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';
import profileImg from './assets/profile.jpg';
import './App.css';

const SectionTitle = ({ children, subtitle }) => (
  <div className="section-header">
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="gradient-text"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="subtitle"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Card = ({ children, className = "" }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={`glass p-6 ${className}`}
  >
    {children}
  </motion.div>
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('quote');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const skills = [
    { name: 'Website Design & Dev', icon: <Globe size={20} /> },
    { name: 'WordPress Development', icon: <Code2 size={20} /> },
    { name: 'CMS Administration', icon: <Settings size={20} /> },
    { name: 'UI/UX Design', icon: <Activity size={20} /> },
    { name: 'HTML5/CSS3/JS', icon: <Cpu size={20} /> },
    { name: 'PHP & MySQL', icon: <Code2 size={20} /> },
    { name: 'SEO Optimization', icon: <BarChart3 size={20} /> },
    { name: 'Server Management', icon: <Settings size={20} /> },
  ];

  const experiences = [
    {
      company: 'Agro Preciso',
      role: 'Web Administrator',
      period: '2024 – Present',
      description: 'Lead the development, deployment, and administration of WordPress-based websites, ensuring optimal performance, availability, and security. Customize and maintain themes/plugins, manage content updates, and implement SEO/performance measures.',
      achievements: ['Site Speed Optimization', 'Security Hardening', 'Cross-functional Collaboration']
    },
    {
      company: 'Fnets Technologies Ltd',
      role: 'Technology Lead',
      period: '2022 – 2024',
      description: 'Oversaw design, development, and enhancement of multiple client websites. Led front-end development using HTML, CSS, JS, and jQuery. Managed WordPress CMS environments and hosting.',
      achievements: ['UI/UX Improvement', 'Responsive Layouts', 'Team Leadership']
    },
    {
      company: 'MicroManna Ltd',
      role: 'Senior IT Administrator',
      period: '2017',
      description: 'Managed servers, hosting environments, and network infrastructure. Implemented security controls and provided technical support for web and IT systems.',
      achievements: ['High Availability', 'Security Monitoring', 'Technical Support']
    },
    {
      company: 'Binarycraft Institute',
      role: 'Computer Specialist',
      period: '2013 – 2014',
      description: 'Supported system installations, updates, and maintenance. Assisted with website and software troubleshooting.',
      achievements: ['System Maintenance', 'Troubleshooting']
    }
  ];

  const certifications = [
    "HTML5 – Web Development Fundamentals",
    "CSS3 – Responsive Web Design",
    "JavaScript – Programming Fundamentals",
    "IBM Data Analyst Professional Certificate",
    "Google Cloud Professional Data Analyst"
  ];

  return (
    <div className="portfolio">
      <div className="blob" style={{ top: '10%', left: '10%' }}></div>
      <div className="blob" style={{ bottom: '10%', right: '10%', background: 'radial-gradient(circle, var(--secondary-color) 0%, transparent 70%)', opacity: 0.2 }}></div>

      {/* Navigation */}
      <nav className="navbar glass">
        <div className="container nav-content">
          <div className="logo">MTM<span>.</span></div>

          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#about" onClick={closeMenu}>About</a></li>
            <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
            <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
            <li><a href="#contact" onClick={() => { setActiveTab('message'); closeMenu(); }}>Contact</a></li>
          </ul>

          <div className="nav-actions">
            <a href="#contact" className="btn-primary" onClick={() => { setActiveTab('quote'); closeMenu(); }}>Get a Quote</a>
            <button className="menu-toggle" onClick={toggleMenu}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="container hero-section">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <span className="badge">Available for Projects</span>
          <h1 className="hero-name">MATTHIAS <span className="gradient-text">TIA MALACHI</span></h1>
          <h2 className="hero-title">Web Administrator | WordPress Developer | Data Analyst</h2>
          <p className="hero-summary">
            Detail-oriented and results-driven Web Administrator and WordPress Developer with over 2+ years of hands-on experience in developing, launching, and managing high-performing websites that align with business goals and deliver excellent user experiences. Strong expertise in WordPress theme and plugin customization, CMS administration, SEO optimization, and website performance management.
          </p>
          <div className="hero-btns">
            <a href="#contact" className="btn-primary" onClick={() => setActiveTab('quote')}>Request a Quote <ChevronRight size={18} /></a>
            <a href="#experience" className="btn-secondary">View Work</a>
          </div>
          <div className="hero-contact-info">
            <div className="info-item"><MapPin size={18} /> Karu, Abuja, Nigeria</div>
            <div className="info-item"><Mail size={18} /> matthiasmalachi@gmail.com</div>
            <div className="info-item"><Phone size={18} /> +234 813 666 4008</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hero-visual"
        >
          <div className="profile-frame glass">
            <img src={profileImg} alt="Matthias Tia Malachi" className="profile-img" />
          </div>
        </motion.div>
      </section>

      {/* Skills / Competencies / About */}
      <section id="about" className="container">
        <SectionTitle subtitle="What I bring to the table">Core Competencies</SectionTitle>
        <div id="skills" className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="skill-card">
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.name}</h3>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="container">
        <SectionTitle subtitle="Professional Journey">Career Experience</SectionTitle>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="timeline-item"
            >
              <div className="timeline-dot"></div>
              <Card className="experience-card">
                <div className="exp-header">
                  <div>
                    <h3>{exp.role}</h3>
                    <p className="company">{exp.company}</p>
                  </div>
                  <span className="period">{exp.period}</span>
                </div>
                <p className="description">{exp.description}</p>
                <div className="achievements">
                  {exp.achievements.map((ach, i) => (
                    <span key={i} className="ach-badge">{ach}</span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education & Certs */}
      <section className="container grid-2">
        <div>
          <SectionTitle>Education</SectionTitle>
          <div className="edu-list">
            <Card className="edu-card">
              <GraduationCap className="icon-main" />
              <div>
                <h4>B.Sc. Mathematics (Hons)</h4>
                <p>Federal University Oye Ekiti</p>
                <span className="period">2015 – 2019</span>
              </div>
            </Card>
            <Card className="edu-card" style={{ marginTop: '1.5rem' }}>
              <GraduationCap className="icon-main" />
              <div>
                <h4>National Diploma, Computer Engineering</h4>
                <p>Federal Polytechnic Mubi</p>
                <span className="period">2012 – 2014</span>
              </div>
            </Card>
          </div>
        </div>
        <div>
          <SectionTitle>Certifications</SectionTitle>
          <div className="cert-list">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="cert-item"
              >
                <Award size={18} className="gradient-icon" />
                <span>{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Footer-ish Area */}
      <section className="container">
        <SectionTitle subtitle="Tools I Use">Technical Stack</SectionTitle>
        <div className="tech-pills">
          {["WordPress", "HTML5", "CSS3", "JavaScript", "jQuery", "PHP", "MySQL", "SEO Tools", "Google Cloud", "IBM Data Studio", "Data Analysis", "Server Management", "Microsoft Office", "CorelDRAW"].map(tech => (
            <span key={tech} className="tech-pill glass">{tech}</span>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container contact-section">
        <div className="contact-card glass">
          <SectionTitle subtitle="Let's build something amazing">Get In Touch</SectionTitle>
          <div className="contact-grid">
            <div className="contact-info">
              <p>I'm always open to new opportunities and collaborations. Feel free to reach out via any of the channels below.</p>
              <div className="contact-methods">
                <a href="mailto:matthiasmalachi@gmail.com" className="contact-method">
                  <Mail /> <span>matthiasmalachi@gmail.com</span>
                </a>
                <a href="tel:+2348136664008" className="contact-method">
                  <Phone /> <span>+234 813 666 4008</span>
                </a>
                <div className="contact-method">
                  <MapPin /> <span>Karu, Abuja, Nigeria</span>
                </div>
              </div>
              <div className="social-links">
                <a href="#" className="social-icon"><Linkedin /></a>
                <a href="#" className="social-icon"><Github /></a>
              </div>
            </div>
            <div className="contact-column">
              <div className="tabs glass">
                <button
                  className={`tab-btn ${activeTab === 'quote' ? 'active' : ''}`}
                  onClick={() => setActiveTab('quote')}
                >
                  Get a Quote
                </button>
                <button
                  className={`tab-btn ${activeTab === 'message' ? 'active' : ''}`}
                  onClick={() => setActiveTab('message')}
                >
                  Direct Message
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'quote' ? (
                  <motion.form
                    key="quote-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="contact-form"
                    action="https://formsubmit.co/matthiasmalachi@gmail.com"
                    method="POST"
                  >
                    <input type="hidden" name="_subject" value="New Quote Request!" />
                    <input type="hidden" name="_template" value="table" />
                    <input type="hidden" name="_captcha" value="false" />

                    <div className="form-row">
                      <div className="form-group">
                        <input type="text" name="name" placeholder="Full Name" required />
                      </div>
                      <div className="form-group">
                        <input type="email" name="email" placeholder="Email Address" required />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <select name="service" required defaultValue="">
                          <option value="" disabled>Select Service</option>
                          <option value="mobile_app">Mobile App</option>
                          <option value="web_app">Web App</option>
                          <option value="wordpress">WordPress</option>
                          <option value="data_analysis">Data Analysis</option>
                          <option value="training">Training</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <select name="budget" required defaultValue="">
                          <option value="" disabled>Estimated Budget</option>
                          <option value="500-1000">$500 - $1,000</option>
                          <option value="1000-5000">$1,000 - $5,000</option>
                          <option value="5000-10000">$5,000 - $10,000</option>
                          <option value="10000+">$10,000+</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <textarea name="message" placeholder="Details about your project..." rows="4" required></textarea>
                    </div>
                    <button type="submit" className="btn-primary w-full">Request Quote</button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="message-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="contact-form"
                    action="https://formsubmit.co/matthiasmalachi@gmail.com"
                    method="POST"
                  >
                    <input type="hidden" name="_subject" value="New Direct Message!" />
                    <input type="hidden" name="_captcha" value="false" />

                    <div className="form-group">
                      <input type="text" name="name" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                      <input type="email" name="email" placeholder="Your Email" required />
                    </div>
                    <div className="form-group">
                      <textarea name="message" placeholder="What's on your mind?" rows="6" required></textarea>
                    </div>
                    <button type="submit" className="btn-primary w-full">Send Message</button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Matthias Tia Malachi. All rights reserved.</p>
          <p className="made-with">Built with passion & precision.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
