import { useState, useEffect, useRef, useCallback } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaMedium } from "react-icons/fa";
import { motion, AnimatePresence } from 'framer-motion';



function Portfolio() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [isAboutVisible, setIsAboutVisible] = useState(false);
  const [isProjectsVisible, setIsProjectsVisible] = useState(false);
  const [active, setActive] = useState(0);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());

    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsAboutVisible(true); },
      { threshold: 0.3 }
    );

    const projectsObserver = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsProjectsVisible(true); },
      { threshold: 0.2 }
    );

    if (aboutRef.current) observer.observe(aboutRef.current);
    if (projectsRef.current) projectsObserver.observe(projectsRef.current);

    return () => {
      if (aboutRef.current) observer.unobserve(aboutRef.current);
      if (projectsRef.current) projectsObserver.unobserve(projectsRef.current);
    };
  }, []);

  const goTo = (e, targetId) => {
    e.preventDefault();
    e.stopPropagation();
    const el = document.querySelector(targetId);
    if (!el) return;
    el.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  /* ====== CONSTS ====== */
  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.5 } })
  };

  const tabItem = {
    rest: { opacity: 0.6, x: 0 },
    hover: { opacity: 1, x: 4 },
    active: { opacity: 1, x: 6 },
  };

  const panelVariants = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
    exit: { opacity: 0, y: -6, transition: { duration: 0.2 } },
  };

  const projectCardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };



  const PROJECTS = [
    {
      title: "Medical Clinicic System",
      description: "Final integrative project. ASP.NET Web Forms app for managing a medical clinic: patients, appointments, doctors, and users.",
      tags: [".NET", "C#", "SQL"],
      github: "https://github.com/TomasVales/MedicalClinicSystem",
      link: "https://github.com/TomasVales/MedicalClinicSystem",
    },
    {
      title: "Face Unlock",
      description: "FaceUnlock is a simple facial recognition system using Python, OpenCV, and DeepFace.",
      tags: ["Python", "OpenCV", "DeepFace"],
      github: "https://github.com/TomasVales/FaceUnlock",
    },
    {
      title: "Inventory API",
      description: "A complete Inventory Management & Point of Sale (POS) backend built with FastAPI.",
      tags: ["FastAPI", "SQL", "Pydantic"],
      github: "https://github.com/TomasVales/InventoryAPI",
      link: "https://github.com/TomasVales/InventoryAPI",
    },
    {
      title: "Terrazas del Lago",
      description: "A full-stack food ordering web application for a local restaurant",
      tags: ["React", "PostgreSQL", "JavaScript"],
      github: "https://github.com/TomasVales/TerrazasDelLago",
    },
    {
      title: "Order Manager System",
      description: "Simple and efficient backend API for managing food orders in restaurants or delivery services.",
      tags: ["FastAPI", "Python", "Twilio"],
      github: "https://github.com/TomasVales/OrderManagementSystem",
    },
    {
      title: "Cloud Delivery",
      description: " Full-stack web application designed to efficiently manage products, users, and orders from both the admin and user perspectives.",
      tags: ["PostgreSQL", "Node.js", "React"],
      github: "https://github.com/TomasVales/Cloud_Delivery",
      link: "https://github.com/TomasVales/Cloud_Delivery",
    }
  ];

  const EXPERIENCES = [
    {
      company: "KIAD",
      role: "Co-founder & Backend Developer",
      link: "https://kiad.dev/",
      period: "Apr 2025 – Present",
      bullets: [
        "Co-founded the startup and defined the technical roadmap and architecture.",
        "Designed and implemented RESTful APIs and database schemas using Node.js and PostgreSQL.",
        "Managed deployments and hosting environments, ensuring scalability and reliability for client projects."
      ],
    },

    {
      company: "National Technological University",
      role: "Academic Project Collaborator",
      link: "https://www.frgp.utn.edu.ar",
      period: "Feb 2025 –  May 2025",
      bullets: [
        "Collaborated with students and faculty on programming projects (web apps and utility scripts).",
        "Contributed targeted fixes and enhancements (debugging, refactors, small features) and documented changes.",
        "Promoted best practices: version control, repository organization, and component structuring."
      ],
    },
    {
      company: "ACQ IT",
      role: "IT Support Technician",
      link: "https://acqit.com.ar/es/",
      period: "Jan 2025 – Feb 2025",
      bullets: [
        "Gained hands-on experience with IT tools such as Bitwarden, FortiClient, and Active Directory.",
        "Collaborated with senior technicians to document and standardize support processes.",
        "Assisted with user onboarding, account creation, permission assignment, and troubleshooting."
      ],
    },
  ];


  /* ======================================== */

  return (
    <div className="min-h-screen bg-[#0b1b2b] text-slate-200 font-sans">

      <nav className="fixed top-0 w-full bg-[#0b1b2b]/80 backdrop-blur-sm z-50 ">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">

          <div className="text-xl font-semibold">
            <span className="text-slate-300">Tomas</span>
            <span className="text-[#5e7ce2]">Vales</span>
          </div>


          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-slate-300 hover:text-[#5e7ce2] transition-colors">Home</a>
            <a href="#about" className="text-slate-300 hover:text-[#5e7ce2] transition-colors">About</a>
            <a href="#experience" className="text-slate-300 hover:text-[#5e7ce2] transition-colors">Experience</a>
            <a href="#projects" className="text-slate-300 hover:text-[#5e7ce2] transition-colors">Projects</a>
          </div>


          <div className="flex space-x-4">
            <a href="mailto:contacto.tomasvales@gmail.com" className="text-slate-300 hover:text-[#5e7ce2] transition-colors" aria-label="Email">
              <FaEnvelope className="h-5 w-5" />
            </a>
            <a href="https://github.com/tomasvales" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-[#5e7ce2] transition-colors" aria-label="GitHub">
              <FaGithub className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com/in/tomasvales" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-[#5e7ce2] transition-colors" aria-label="LinkedIn">
              <FaLinkedin className="h-5 w-5" />
            </a>
            <a href="https://medium.com/@tomasvales.dev" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-[#5e7ce2] transition-colors" aria-label="LinkedIn">
              <FaMedium className="h-5 w-5" />
            </a>
          </div>
        </div>
      </nav>

      <section id="home" className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden">

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#5e7ce2]/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#8a9eff]/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-4xl mx-auto text-center">

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-slate-300">Hi, I'm </span>
            <span className="bg-gradient-to-r from-[#5e7ce2] via-[#8a9eff] to-[#5e7ce2] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">Tomas</span>
            <span className="text-[#5e7ce2]">.</span>
            <span
              className="ml-1 w-1 h-16 bg-[#5e7ce2] inline-block animate-blink"
              style={{ animation: 'blink 1.2s steps(2, start) infinite' }}
            />
          </motion.h1>


          <motion.p
            className="text-2xl md:text-4xl text-slate-400 mb-4 font-light"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            I <span className="text-[#8da6ff]">build things</span> with code
          </motion.p>


          <motion.p
            className="text-slate-400 max-w-2xl mx-auto mb-12 text-lg md:text-xl leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            I'm a software developer from Argentina passionate about creating digital experiences.
            I've built <span className="text-[#8da6ff] font-medium">50+ projects</span> while exploring different technologies
            and enjoy turning ideas into clean, functional solutions.
          </motion.p>


          <motion.div
            className="flex flex-col sm:flex-row gap-5 justify-center"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <motion.a
              href="mailto:contacto.tomasvales@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-[#5e7ce2] to-[#8a9eff] text-white font-medium rounded-lg hover:shadow-lg hover:shadow-[#5e7ce2]/30 transition-all duration-300 flex items-center justify-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Say Hello!
            </motion.a>

            <motion.a
              href="#projects"
              className="px-8 py-4 border border-[#5e7ce2] text-[#5e7ce2] font-medium rounded-lg hover:bg-[#5e7ce2]/10 transition-all duration-300 flex items-center justify-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              View Projects
            </motion.a>
          </motion.div>


          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.2 }}
          >
            <div className="animate-bounce flex flex-col items-center text-slate-500">
              <span className="text-sm mb-2">Scroll down</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </motion.div>
        </div>

        <style jsx>{`
    @keyframes gradient {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    .animate-gradient {
      animation: gradient 3s ease infinite;
    }
  `}</style>
      </section>


      <section
        id="about"
        ref={aboutRef}
        className="py-24 relative"
      >

        <div className="absolute -top-24 left-1/4 w-72 h-72 bg-[#5e7ce2]/5 rounded-full"></div>

        <div className="mx-auto w-full max-w-6xl px-6 md:px-8 relative z-10">

          <motion.h2
            className="mb-14 flex items-center gap-4 text-4xl font-bold text-slate-200"
            initial={{ opacity: 0, y: 20 }}
            animate={isAboutVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[#5e7ce2] font-mono">01.</span>
            <span>About Me</span>
            <span className="h-px flex-1 bg-gradient-to-r from-slate-700/60 to-transparent" />
          </motion.h2>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">

            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, x: -40 }}
              animate={isAboutVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="space-y-6">
                <p className="text-slate-300/90 text-lg leading-8">
                  I studied a <span className="text-[#8da6ff] font-semibold">Degree in Programming</span> at the
                  <span className="text-[#8da6ff] font-semibold"> Universidad Tecnológica Nacional (UTN)</span>,
                  where I built a strong foundation in algorithms, data structures, and software design.
                  My time at UTN gave me the chance to work on diverse projects, from small applications to larger team-based systems,
                  and it solidified my passion for problem solving through code.
                </p>

                <p className="text-slate-300/90 text-lg leading-8">
                  Currently, I am enrolled in <span className="text-[#8da6ff] font-semibold">Computer Science</span> at the
                  <span className="text-[#8da6ff] font-semibold"> Sapienza University of Rome</span>.
                  This path is helping me expand my knowledge in software engineering and prepare for an international career in technology.
                </p>
              </div>

              <div className="mt-8 p-6 rounded-xl bg-slate-800/20 border border-slate-700/30">
                <p className="text-slate-400 mb-4 font-medium">
                  Here are some technologies I have been working with:
                </p>

                <motion.ul
                  className="grid max-w-xl grid-cols-2 gap-3 text-slate-300/80"
                  initial="hidden"
                  animate={isAboutVisible ? "visible" : ""}
                >
                  {['Python', 'C++', 'C#', 'JavaScript', 'Java', 'React.js', 'Node.js', 'SQL'].map((tech, i) => (
                    <motion.li
                      key={tech}
                      custom={i}
                      variants={listItemVariants}
                      className="flex items-center gap-3 py-1 group"
                    >
                      <span className="text-[#5e7ce2] transition-transform group-hover:scale-125">▹</span>
                      <span className="group-hover:text-slate-200 transition-colors">{tech}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              <p className="text-slate-300/90 mt-8 text-lg leading-8">
                Outside of my studies, I enjoy playing video games, listening to music, and discovering new places.
              </p>
            </motion.div>

            <motion.div
              className="lg:col-span-5 lg:justify-self-end flex flex-col items-center gap-8"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={isAboutVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <motion.div
                className="relative group"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative z-10 overflow-hidden rounded-2xl border-2 border-[#5e7ce2]/30 shadow-2xl shadow-[#5e7ce2]/10">
                  <div className="flex h-80 w-80 items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-slate-400">
                    <div className="relative z-10 overflow-hidden rounded-2xl border-2 border-[#5e7ce2]/30 shadow-2xl shadow-[#5e7ce2]/10">
                      <img
                        src="/image0.webp"
                        alt="Tomas Vales"
                        className="h-80 w-80 object-cover rounded-2xl"
                      />
                    </div>
                    <div className="absolute -inset-3 -z-10 rounded-2xl bg-gradient-to-br from-[#5e7ce2]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  </div>
                </div>
                <div className="absolute -inset-3 -z-10 rounded-2xl bg-gradient-to-br from-[#5e7ce2]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>

              <div className="w-full max-w-xs">
                <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#8ff0c6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                  </svg>
                  My Coding Playlist
                </h3>
                <iframe
                  style={{ borderRadius: "12px" }}
                  src="https://open.spotify.com/embed/playlist/1tcYs39yyIUt9azkpa4rqD?utm_source=generator&theme=0"
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="shadow-lg"
                  title="Spotify playlist"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      <section id="experience" className="py-24 relative">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8 relative z-10">
          <div className="mb-16 flex items-center gap-4">
            <h2 className="text-4xl font-bold text-slate-200">
              <span className="text-[#5e7ce2] font-mono">02.</span> Experience
            </h2>
            <span className="h-px flex-1 bg-gradient-to-r from-slate-700/60 to-transparent" />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">

            <div className="relative lg:col-span-3 self-start">
              <div className="hidden lg:block absolute left-0 inset-y-0 w-0.5 bg-gradient-to-b from-[#5e7ce2]/30 via-slate-700/50 to-slate-700/30" />

              <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2 lg:gap-0 pb-2 custom-scrollbar">
                {EXPERIENCES.map((exp, i) => {
                  const isActive = i === active;
                  return (
                    <motion.button
                      key={exp.company}
                      onClick={() => setActive(i)}
                      className={`relative group flex items-center w-full rounded-lg lg:rounded-r-none px-4 py-3 text-left transition-all duration-300 ease-out ${isActive
                        ? "bg-gradient-to-r from-[#5e7ce2]/10 to-transparent border-l-2 border-[#5e7ce2]"
                        : "hover:bg-slate-800/30 border-l-2 border-transparent"
                        }`}
                      variants={tabItem}
                      initial="rest"
                      whileHover="hover"
                      animate={isActive ? "active" : "rest"}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="exp-active-glow"
                          className="absolute inset-0 bg-gradient-to-r from-[#5e7ce2]/5 to-transparent rounded-lg"
                          transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        />
                      )}

                      <div className="relative z-10 flex flex-col">
                        <span className={`text-sm font-medium transition-colors ${isActive ? "text-[#8da6ff]" : "text-slate-400 group-hover:text-slate-200"}`}>
                          {exp.company}
                        </span>
                        <span className="text-xs mt-1 text-slate-500 group-hover:text-slate-400">
                          {exp.period.split(' - ')[0]}
                        </span>
                      </div>


                      {isActive && (
                        <div className="ml-2 w-2 h-2 rounded-full bg-[#5e7ce2] lg:hidden"></div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-9 self-start">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  variants={panelVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="relative overflow-hidden rounded-2xl bg-slate-800/10 border border-slate-700/30 p-6 lg:p-8 shadow-xl min-h-[300px]"
                >
                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <h3 className="text-2xl md:text-3xl font-bold text-slate-200">
                        {EXPERIENCES[active].role}{" "}
                        <span className="text-[#5e7ce2]">@</span>{" "}
                        <a
                          href={EXPERIENCES[active].link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#5e7ce2] hover:text-[#5e7ce2]/80 transition-colors duration-300 inline-flex items-center gap-1 group"
                        >
                          {EXPERIENCES[active].company}
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </h3>

                      <span className="inline-flex px-3 py-1 text-xs rounded-full bg-slate-800/50 text-slate-400 border border-slate-700/30 w-fit">
                        {EXPERIENCES[active].period}
                      </span>
                    </div>

                    <ul className="mt-8 space-y-4">
                      {EXPERIENCES[active].bullets.map((b, idx) => (
                        <motion.li
                          key={idx}
                          className="flex gap-4 text-slate-300/90 leading-7 group"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <span className="flex-shrink-0 mt-1.5 text-[#5e7ce2] transform group-hover:scale-110 transition-transform">▹</span>
                          <span className="group-hover:text-slate-200 transition-colors">{b}</span>
                        </motion.li>
                      ))}
                    </ul>


                    {EXPERIENCES[active].technologies && (
                      <div className="mt-8 pt-6 border-t border-slate-700/30">
                        <h4 className="text-sm font-medium text-slate-400 mb-3">Technologies used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {EXPERIENCES[active].technologies.map((tech, idx) => (
                            <span key={idx} className="px-3 py-1 text-xs rounded-full bg-slate-800/30 text-slate-400 border border-slate-700/20">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>


      <section
        id="projects"
        ref={projectsRef}
        className="py-24 relative"
      >

        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#5e7ce2]/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#8a9eff]/5 rounded-full blur-3xl -z-10"></div>

        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">

          <motion.h2
            className="mb-16 flex items-center gap-4 text-4xl font-bold text-slate-200"
            initial={{ opacity: 0, y: 20 }}
            animate={isProjectsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[#5e7ce2] font-mono">03.</span>
            <span>Pet Projects</span>
            <span className="h-px flex-1 bg-gradient-to-r from-slate-700/60 to-transparent" />
          </motion.h2>


          <motion.div
            className="relative mb-20 rounded-2xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isProjectsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="carousel w-full h-[500px]">

              <div id="slide1" className="carousel-item relative w-full h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50 z-10"></div>
                <img
                  src="/aol.webp"
                  className="absolute inset-0 w-full h-full object-cover"
                  alt="Aoth of Laenor"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-center px-12 md:px-20">
                  <div className="max-w-2xl">
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Aoth of Laenor</h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      Oath of Laenor is a 2D action-platformer prototype made with Unity. The player controls a warrior who can run, jump, and fight enemies while navigating through traps and platforms.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">Unity</span>
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">C#</span>

                    </div>
                    <div className="flex gap-4">

                      <a
                        href="https://github.com/TomasVales/AothofLaenor"
                        className="px-5 py-2.5 border border-slate-600 text-slate-300 rounded-lg font-medium hover:border-[#5e7ce2] hover:text-[#8da6ff] transition-colors flex items-center gap-2"
                      >
                        <FaGithub className="h-4 w-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-30">
                  <button
                    type="button"
                    onClick={(e) => goTo(e, '#slide1')}
                    className="btn btn-circle bg-slate-800/70 border-slate-600 hover:bg-slate-700/70"
                  >❮</button>
                  <button
                    type="button"
                    onClick={(e) => goTo(e, '#slide2')}
                    className="btn btn-circle bg-slate-800/70 border-slate-600 hover:bg-slate-700/70"
                  >❯</button>
                </div>
              </div>


              <div id="slide2" className="carousel-item relative w-full">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50 z-10"></div>
                <img
                  src="/SoL.jpeg"
                  className="w-full h-full object-cover"
                  alt="Shadows of Laenor"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-center px-12 md:px-20">
                  <div className="max-w-2xl">
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Shadows of Laenor</h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      Shadows of Laenor is a Dark Souls-inspired RPG built as a final project for Programming II.
                      It applies OOP, event handling, and physics simulation with SFML.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">C++</span>
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">SFML</span>

                    </div>
                    <div className="flex gap-4">

                      <a
                        href="https://github.com/TomasVales/Shadows-of-Laenor"
                        className="px-5 py-2.5 border border-slate-600 text-slate-300 rounded-lg font-medium hover:border-[#5e7ce2] hover:text-[#8da6ff] transition-colors flex items-center gap-2"
                      >
                        <FaGithub className="h-4 w-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-30">
                  <button
                    type="button"
                    onClick={(e) => goTo(e, '#slide1')}
                    className="btn btn-circle bg-slate-800/70 border-slate-600 hover:bg-slate-700/70"
                  >❮</button>
                  <button
                    type="button"
                    onClick={(e) => goTo(e, '#slide3')}
                    className="btn btn-circle bg-slate-800/70 border-slate-600 hover:bg-slate-700/70"
                  >❯</button>
                </div>
              </div>


              <div id="slide3" className="carousel-item relative w-full">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50 z-10"></div>
                <img
                  src="/NoteCloud.jpeg"
                  className="w-full h-full object-cover"
                  alt="NoteCloud"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-center px-12 md:px-20">
                  <div className="max-w-2xl">
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">NoteCloud</h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      A full-stack music streaming web app I built inspired by Spotify.
                      Features include artist/album management, tracklists, user profiles, and JWT authentication.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">React</span>
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">FastApi</span>
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">SQLite</span>

                    </div>
                    <div className="flex gap-4">

                      <a
                        href="https://github.com/TomasVales/NoteCloud"
                        className="px-5 py-2.5 border border-slate-600 text-slate-300 rounded-lg font-medium hover:border-[#5e7ce2] hover:text-[#8da6ff] transition-colors flex items-center gap-2"
                      >
                        <FaGithub className="h-4 w-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-30">
                  <button
                    type="button"
                    onClick={(e) => goTo(e, '#slide2')}
                    className="btn btn-circle bg-slate-800/70 border-slate-600 hover:bg-slate-700/70"
                  >❮</button>
                  <button
                    type="button"
                    onClick={(e) => goTo(e, '#slide4')}
                    className="btn btn-circle bg-slate-800/70 border-slate-600 hover:bg-slate-700/70"
                  >❯</button>
                </div>
              </div>


              <div id="slide4" className="carousel-item relative w-full">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50 z-10"></div>
                <img
                  src="/ch.png"
                  className="w-full h-full object-cover"
                  alt="Chronosphere"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-center px-12 md:px-20">
                  <div className="max-w-2xl">
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">Chronosphere</h3>
                    <p className="text-slate-300 mb-6 leading-relaxed">
                      Chronosphere is a modern landing page for a luxury watch brand.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">React</span>
                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">Tailwind CSS</span>

                      <span className="rounded-full bg-[#5e7ce2]/20 px-3 py-1 text-sm text-[#8da6ff]">Vite</span>
                    </div>
                    <div className="flex gap-4">

                      <a
                        href="https://github.com/TomasVales/KIAD-Port"
                        className="px-5 py-2.5 border border-slate-600 text-slate-300 rounded-lg font-medium hover:border-[#5e7ce2] hover:text-[#8da6ff] transition-colors flex items-center gap-2"
                      >
                        <FaGithub className="h-4 w-4" />
                        Code
                      </a>
                    </div>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-30">
                  <button
                    type="button"
                    onClick={(e) => goTo(e, '#slide3')}
                    className="btn btn-circle bg-slate-800/70 border-slate-600 hover:bg-slate-700/70"
                  >❮</button>
                  <button
                    type="button"
                    onClick={(e) => goTo(e, '#slide4')}
                    className="btn btn-circle bg-slate-800/70 border-slate-600 hover:bg-slate-700/70"
                  >❯</button>
                </div>
              </div>



            </div>


            <div className="flex justify-center gap-2 absolute bottom-5 left-0 right-0 z-30">
              <a href="#slide1" className="h-3 w-3 rounded-full bg-slate-600 hover:bg-slate-400 transition-colors"></a>
              <a href="#slide2" className="h-3 w-3 rounded-full bg-slate-600 hover:bg-slate-400 transition-colors"></a>
              <a href="#slide3" className="h-3 w-3 rounded-full bg-slate-600 hover:bg-slate-400 transition-colors"></a>
              <a href="#slide4" className="h-3 w-3 rounded-full bg-slate-600 hover:bg-slate-400 transition-colors"></a>
            </div>
          </motion.div>


          <motion.h3
            className="text-2xl font-semibold text-slate-200 mb-8 text-center"
            initial={{ opacity: 0 }}
            animate={isProjectsVisible ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Other Projects
          </motion.h3>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={projectCardVariants}
                initial="hidden"
                animate={isProjectsVisible ? "visible" : "hidden"}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group rounded-xl border border-slate-700/30 bg-slate-800/10 p-6 shadow-lg hover:border-[#5e7ce2]/40 hover:shadow-[#5e7ce2]/10 transition-all duration-300"
              >

                <div className="mb-4 flex items-center justify-between">
                  <div className="text-xl text-[#5e7ce2]">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 22c-5.514 0-10-4.486-10-10s4.486-10 10-10 10 4.486 10 10-4.486 10-10 10zm-1-17h2v10h-2v-10zm0 12h2v2h-2v-2z" />
                    </svg>
                  </div>
                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      className="text-slate-400 hover:text-[#5e7ce2] transition-colors"
                      aria-label="GitHub Repository"
                    >
                      <FaGithub className="h-4 w-4" />
                    </a>
                    {project.link && (
                      <a
                        href={project.link}
                        className="text-slate-400 hover:text-[#5e7ce2] transition-colors"
                        aria-label="Live Project"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>


                <h4 className="mb-3 text-lg font-semibold text-slate-200 group-hover:text-[#8da6ff] transition-colors">
                  {project.title}
                </h4>


                <p className="mb-4 text-slate-400 text-sm leading-relaxed">
                  {project.description}
                </p>


                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-[#5e7ce2]/10 px-2 py-1 text-xs text-[#8da6ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>


          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isProjectsVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center"
          >
            <a
              href="https://github.com/tomasvales"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border border-[#5e7ce2] text-[#5e7ce2] font-medium rounded-lg hover:bg-[#5e7ce2]/10 transition-colors group"
            >
              View All Projects
              <svg className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>


      <footer className="py-8 text-center text-slate-400">
        <p>© {currentYear} Tomas Vales. Built with React and Tailwind CSS.</p>
      </footer>


      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default Portfolio;