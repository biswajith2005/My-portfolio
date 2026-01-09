import { useEffect, useState } from "react";
import { Github, Linkedin, Twitter, Mail, Download, ExternalLink, Code } from "lucide-react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const roles = [
  "Full Stack Developer",
  "Frontend Engineer",
  "React & UI Enthusiast",
];
export default function App() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      if (j < roles[i].length) {
        setText((p) => p + roles[i][j]);
        setJ(j + 1);
      } else {
        setTimeout(() => {
          setText("");
          setJ(0);
          setI((i + 1) % roles.length);
        }, 1200);
        clearInterval(t);
      }
    }, 100);
    return () => clearInterval(t);
  }, [i, j]);

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen">
      <Navbar />
      <Hero text={text} />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />
      <Footer />
    </div>
  );
}

/* NAVBAR */
function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
<span className="text-xl md:text-2xl font-bold tracking-wide text-indigo-300
               transition-all duration-300 cursor-pointer
               hover:text-indigo-400 hover:-translate-y-[1px]
               hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]">
  My Portfolio
</span>




        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-sm text-gray-300 hover:text-indigo-400 transition
                         after:absolute after:left-0 after:-bottom-1 after:h-[2px]
                         after:w-0 after:bg-indigo-400 after:transition-all
                         hover:after:w-full"
            >
              {item}
            </a>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 px-4 py-2 text-sm border border-white/20 rounded-lg
                       hover:border-indigo-400 hover:text-indigo-400 transition"
          >
            Resume
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-300"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="bg-black/90 backdrop-blur border-t border-white/10 px-6 py-6 space-y-6">
          {["Home", "About", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block text-lg text-gray-300 hover:text-indigo-400 transition"
            >
              {item}
            </a>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center px-4 py-3 border border-white/20 rounded-lg
                       hover:border-indigo-400 hover:text-indigo-400 transition"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}


/* HERO */
function Hero({ text }) {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Hi, I’m <span className="text-indigo-400">Biswajith
          </span>
        </h2>
        <p className="text-2xl md:text-3xl font-medium text-indigo-300 h-10 mb-6">
          {text}|
        </p>
        <p className="text-gray-400 mb-8 leading-relaxed">
          I’m a Computer Science student focused on building modern, responsive web
          applications with React, clean UI design, and attention to user experience.
        </p>

        <div className="flex justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:bg-indigo-500 hover:shadow-xl hover:shadow-indigo-500/40"
          >
            View Work
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-white/30 rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:border-indigo-400 hover:text-indigo-400 hover:shadow-xl hover:shadow-indigo-400/30"
          >
            Contact Me
          </a>
        </div>

      </motion.div>
    </section>
  );
}

/* SKILLS */
function Skills() {
  const skills = [
    "Java (Core)",
    "HTML & CSS",
    "Firebase (Authentication & Basics)",
    "Problem Solving (DSA)",
    "Git & GitHub",
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <h3 className="text-2xl font-semibold mb-6 text-center">
        About Me
      </h3>
      <p className="max-w-3xl mx-auto text-center text-gray-400 leading-relaxed mb-12">
        I’m a Computer Science undergraduate passionate about building clean,
        user-focused web applications. I enjoy working with React and modern
        frontend tools to create responsive interfaces, smooth interactions,
        and intuitive user experiences. I’m continuously learning, improving
        my problem-solving skills, and building projects that reflect real-world
        use cases.
      </p>
      <h4 className="text-xl font-semibold mb-6 text-center">
        Skills
      </h4>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((s) => (
          <motion.div
            key={s}
            whileHover={{ scale: 1.035 }}
            className="bg-white/5 border border-white/10 rounded-xl py-4 text-center backdrop-blur transition hover:border-indigo-400/80 hover:shadow-md hover:shadow-indigo-400/20"
          >
            {s}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* PROJECTS */
function Projects() {
  const projects = [
    {
      title: "Peer2Peer Platform",
      desc: "Campus peer-to-peer learning platform for sharing skills and resources.",
      tech: ["React", "Firebase"],
      code: "https://github.com/biswajith2005/Peer2Peer",
      live: "https://example.com",
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio showcasing projects, skills, and experience.",
      tech: ["React", "Tailwind CSS"],
      code: "https://github.com/",
      live: "https://example.com",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <h3 className="text-2xl font-semibold mb-12 text-center">
        Projects
      </h3>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <motion.div
            key={p.title}
            whileHover={{ y: -8 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur transition hover:border-indigo-400/70 hover:shadow-md hover:shadow-indigo-400/15"
          >
            <h4 className="text-xl font-semibold mb-2">
              {p.title}
            </h4>

            <p className="text-gray-400 mb-4">
              {p.desc}
            </p>

            <div className="flex gap-2 mb-4">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs bg-indigo-600/20 px-2 py-1 rounded"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-4 text-sm">
              <a
                href={p.code}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-indigo-400"
              >
                <Github size={16} /> Code
              </a>

              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-indigo-400"
              >
                <ExternalLink size={16} /> Live
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


/* TIMELINE */
function Timeline() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      <h3 className="text-2xl font-semibold mb-12 text-center">
        Experience
      </h3>

      <div className="border-l-2 border-indigo-400/40 pl-8 space-y-10">

        {/* Item 1 */}
        <div className="relative">


          <h4 className="font-semibold text-lg">B.Tech CSE</h4>
          <p className="text-gray-400 text-sm">2023 – 2027</p>
          <p className="text-gray-500 text-sm mt-1">
            Undergraduate studies in Computer Science & Engineering.
          </p>
        </div>

        {/* Item 2 */}
        <div className="relative">

          <h4 className="font-semibold text-lg">Frontend Intern</h4>
          <p className="text-gray-400 text-sm">2025</p>
          <p className="text-gray-500 text-sm mt-1">
            Worked on responsive UI, animations, and component design.
          </p>
        </div>

      </div>
    </section>
  );
}

/* CONTACT */
function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto">
      <h3 className="text-2xl font-semibold mb-10 text-center">Contact</h3>
      <form className="grid gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="bg-white/5 p-3 rounded-lg outline-none border border-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="bg-white/5 p-3 rounded-lg outline-none border border-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition"
        />

        <textarea
          rows="4"
          placeholder="Your Message"
          className="bg-white/5 p-3 rounded-lg outline-none border border-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition resize-none"
        />

        <button
          type="button"
          className="mt-2 bg-indigo-600 py-3 rounded-lg transition transform hover:-translate-y-1 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/30"
        >
          Send Message
        </button>
      </form>

    </section>
  );
}

/* FOOTER */
function Footer() {
  return (
    <footer className="py-8 flex flex-col items-center gap-4 text-gray-400">
      <div className="flex gap-6">
        <a
          href="https://github.com/biswajith2005"
          target="_blank"
          rel="noopener noreferrer"
          className="transition transform hover:-translate-y-1 hover:text-indigo-400"
        >
          <Github />
        </a>

        <a
          href="https://www.linkedin.com/in/biswajith-bathula-85b4192a8"
          target="_blank"
          rel="noopener noreferrer"
          className="transition transform hover:-translate-y-1 hover:text-indigo-400"
        >
          <Linkedin />
        </a>

        <a
          href="mailto:biswajith122005@email.com"
          className="transition transform hover:-translate-y-1 hover:text-indigo-400"
        >
          <Mail />
        </a>
      </div>

      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} Biswajith. All rights reserved.
      </p>
    </footer>
  );
}



