import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Download,
  ExternalLink, Github, Linkedin, Mail, Menu, Smartphone, X, Send,
  Layers3, Database, Wrench, Globe2, Sparkles
} from 'lucide-react'

const profile = {
  name: 'Ajith Babu',
  role: 'Flutter Developer',
  experience: '2.3+ years',
  email: 'ajithpersonaluse@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ajith-babu-29b16527b',
}

const skills = [
  { title: 'Mobile development', icon: Smartphone, items: ['Flutter', 'Dart'] },
  { title: 'State management', icon: Layers3, items: ['BLoC', 'Provider'] },
  { title: 'Backend & APIs', icon: Globe2, items: ['REST APIs', 'Dio', 'HTTP', 'Firebase'] },
  { title: 'Data & storage', icon: Database, items: ['MySQL', 'Hive', 'SharedPreferences'] },
  { title: 'Architecture', icon: Code2, items: ['Clean Architecture', 'Modular Design'] },
  { title: 'Tools & platforms', icon: Wrench, items: ['VS Code', 'Android Studio', 'Git', 'ServiceNow', 'Linux'] },
]

const projects = [
  {
    name: 'Alpha Mea',
    category: 'Photography · Social Networking',
    subtitle: 'Global Photography Community Platform',
    description: 'A social networking platform built for photographers and photography enthusiasts to showcase their creativity, discover creators and connect with a worldwide community.',
    overview: 'Alpha Mea brings photographers together in one creative community. Members can publish photographs, explore work from creators around the world, discover photography resources and participate in community activities.',
    features: ['Photography feed with posts from creators worldwide', 'Explore photography content and discover creators', 'Authentication and photographer profiles', 'Create and publish posts with captions and genre tags', 'Likes, shares, followers and community interactions', 'Photography tutorials, podcasts and events', 'Gear discovery and recommendations'],
    contributions: ['Developed the application UI using Flutter', 'Integrated REST APIs for dynamic application data', 'Implemented state management using BLoC and Provider', 'Developed authentication and user profile modules', 'Implemented Feed, Explore and Post functionality'],
    stack: ['Flutter', 'Dart', 'BLoC', 'Provider', 'REST APIs'],
    cover: '/images/alpha-mea/home-upcoming-events.png',
    screenshots: [
      { title: 'Home & Upcoming Events', src: '/images/alpha-mea/home-upcoming-events.png' },
      { title: 'Photography Tutorials', src: '/images/alpha-mea/tutorials.png' },
      { title: 'Explore Feed', src: '/images/alpha-mea/explore-feed.png' },
      { title: 'Gear Hub', src: '/images/alpha-mea/gear-hub.png' },
      { title: 'Photographer Profile', src: '/images/alpha-mea/photographer-profile.png' },
      { title: 'Profile Photo Grid', src: '/images/alpha-mea/profile-photo-grid.png' },
      { title: 'Alpha Femme Community', src: '/images/alpha-mea/home-alpha-femme.png' },
    ],
  },
  {
    name: 'ProxVision',
    category: 'AI · Accessibility',
    subtitle: 'AI-Powered Accessibility Application',
    description: 'An intelligent assistance application designed to support visually impaired people, helping them understand their surroundings and carry out everyday activities with greater independence.',
    overview: 'ProxVision combines camera-based workflows, AI-assisted features and accessibility-focused interactions to make information about the surrounding world more accessible to visually impaired users.',
    features: ['Currency identification', 'AI-powered scene description', 'Text reading and image-to-text extraction', 'Multilingual text and speech support', 'Smart Search', 'Video calling', 'TalkBack and accessibility support'],
    contributions: ['Developed Flutter UI and feature workflows', 'Integrated REST APIs and AI-powered services', 'Implemented BLoC-based state management', 'Worked on Firebase integration', 'Built camera and image-processing workflows', 'Implemented text extraction, language selection and audio playback', 'Improved accessibility and multilingual support'],
    stack: ['Flutter', 'Dart', 'BLoC', 'Firebase', 'REST APIs', 'OpenAI integration'],
    cover: '/images/proxvision/home-features.png',
    screenshots: [
      { title: 'Home & Accessibility Features', src: '/images/proxvision/home-features.png' },
      { title: 'Currency Identification', src: '/images/proxvision/currency-identification.png' },
      { title: 'Navigation & Support Menu', src: '/images/proxvision/navigation-menu.png' },
      { title: 'Feedback & Ratings', src: '/images/proxvision/feedback-screen.png' },
      { title: 'Text Reading & Language Selection', src: '/images/proxvision/text-reading-language.png' },
      { title: 'Text Reading & Speech Playback', src: '/images/proxvision/text-reading-result.png' },
    ],
  },
]

const navItems = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Contact', '#contact'],
]

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Ajith Babu home">
          <span className="brand-mark">A<span>.</span></span>
          <span>AJITH BABU</span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot" /> OPEN TO OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Ajith Babu<span className="accent">.</span></h1>
            <h2>I build <span>mobile experiences</span><br />with Flutter.</h2>
            <p className="hero-description">
              Flutter Developer with {profile.experience} of experience creating
              responsive, reliable and user-focused mobile applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <button onClick={copyEmail}><Mail size={17} /> {copied ? 'Email copied' : 'Copy email'}</button>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative developer illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-glow" />
            <div className="code-window">
              <div className="window-top"><span /><span /><span /><small>mobile_app.dart</small></div>
              <div className="code-lines">
                <p><i>01</i><b>class</b> <em>Developer</em> {'{'}</p>
                <p><i>02</i>&nbsp;&nbsp;final skill = <strong>'Flutter'</strong>;</p>
                <p><i>03</i>&nbsp;&nbsp;final focus = <strong>'Quality'</strong>;</p>
                <p><i>04</i>&nbsp;&nbsp;void build() {'{'}</p>
                <p><i>05</i>&nbsp;&nbsp;&nbsp;&nbsp;createSomethingGreat();</p>
                <p><i>06</i>&nbsp;&nbsp;{'}'}</p>
                <p><i>07</i>{'}'}</p>
              </div>
              <div className="window-footer"><span className="status-led" /> Building thoughtful apps</div>
            </div>
            <div className="floating-chip chip-flutter"><span>✦</span> Flutter</div>
            <div className="floating-chip chip-dart"><span>◆</span> Dart</div>
            <div className="hero-stats">
              <strong>2.3+</strong><span>YEARS<br />EXPERIENCE</span>
            </div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="A little about me" />
          <div className="about-grid">
            <div className="about-lead">
              <h3>Turning ideas into<br /><span>useful applications.</span></h3>
            </div>
            <div className="about-content">
              <p>
                I'm a Flutter Developer focused on building clean, maintainable
                and user-friendly mobile applications. I enjoy working across
                the development process — from translating UI designs into
                polished screens to integrating APIs and managing application state.
              </p>
              <p>
                I value readable code, thoughtful architecture and collaboration
                with designers, backend developers and QA teams to deliver dependable
                products.
              </p>
              <div className="about-highlights">
                <div><Sparkles size={18} /><span>Clean, maintainable code</span></div>
                <div><Layers3 size={18} /><span>Scalable app architecture</span></div>
                <div><BriefcaseBusiness size={18} /><span>Collaborative development</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title="Skills & technologies" text="The tools and technologies I use to build mobile applications." />
          <div className="skill-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <article className="skill-card" key={title}>
                <div className="skill-icon"><Icon size={20} /></div>
                <h3>{title}</h3>
                <div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Featured projects" text="A closer look at two applications I've contributed to as a Flutter Developer." />
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className={`project-visual visual-${index + 1} ${project.cover ? 'has-project-cover' : ''}`}>
                  {project.cover && <img className="project-cover-image" src={project.cover} alt={`${project.name} home screen`} />}
                  <div className="project-visual-top"><span>{project.category}</span><span className="project-number">0{index + 1}</span></div>
                  {!project.cover && <div className="project-placeholder">
                    <Smartphone size={34} strokeWidth={1.2} />
                    <span>PROJECT PREVIEW</span>
                    <small>{project.name}</small>
                  </div>}
                  {project.cover && <span className="project-status">App interface preview</span>}
                </div>
                <div className="project-info">
                  <div className="project-title-row"><div><h3>{project.name}</h3><span className="project-subtitle">{project.subtitle}</span></div><span className="project-arrow"><ArrowUpRight size={18} /></span></div>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
                  <button className="project-details-toggle" onClick={() => setActiveProject(activeProject === project.name ? null : project.name)} aria-expanded={activeProject === project.name}>
                    {activeProject === project.name ? 'Close case study' : 'View project details'} <ArrowRight size={15} />
                  </button>
                  {activeProject === project.name && (
                    <div className="project-details">
                      <h4>Overview</h4><p>{project.overview}</p>
                      <h4>Key features</h4><ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul>
                      <h4>My contributions</h4><ul>{project.contributions.map(item => <li key={item}>{item}</li>)}</ul>
                      {project.screenshots?.length > 0 && <>
                        <h4>App screenshots</h4>
                        <div className="project-screenshot-gallery">
                          {project.screenshots.map(item => (
                            <figure className="project-screenshot" key={item.src}>
                              <img src={item.src} alt={`${project.name} — ${item.title}`} loading="lazy" />
                              <figcaption>{item.title}</figcaption>
                            </figure>
                          ))}
                        </div>
                      </>}
                      {(!project.screenshots || project.screenshots.length === 0) && <p className="gallery-note">Screenshots for this project can be added when you share them.</p>}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="project-note"><span>Privacy first</span> Only these two projects are showcased. Confidential client projects and private implementation details are intentionally excluded.</p>
        </section>

        <section className="experience section-wrap section-block" id="experience">
          <SectionHeading eyebrow="04 / EXPERIENCE" title="Professional journey" />
          <div className="experience-card">
            <div className="experience-icon"><BriefcaseBusiness size={22} /></div>
            <div className="experience-main">
              <div className="experience-top"><div><h3>Flutter Developer</h3><p>Professional mobile application development</p></div><span className="experience-duration">2.3+ YEARS</span></div>
              <p className="experience-description">
                Developing Flutter applications with a focus on responsive UI,
                state management, API integration, local storage and maintainable
                application architecture.
              </p>
              <div className="tag-list"><span className="tag">Flutter</span><span className="tag">Dart</span><span className="tag">BLoC</span><span className="tag">REST APIs</span><span className="tag">Firebase</span></div>
              <p className="edit-hint">Company name, employment dates and key achievements can be added here.</p>
            </div>
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div className="contact-copy">
              <span className="eyebrow">05 / GET IN TOUCH</span>
              <h2>Have a project<br />in mind<span className="accent">?</span></h2>
              <p>I'm always interested in connecting with people, exploring opportunities and discussing great ideas.</p>
              <a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}>Say hello <Send size={16} /></a>
            </div>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><span className="contact-icon"><Mail size={19} /></span><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={17} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={19} /></span><span><small>LINKEDIN</small>Connect with me</span><ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span>AJITH BABU</span></a>
        <p>Designed & built with care. © {new Date().getFullYear()} Ajith Babu.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  )
}

export default App
