const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const projects = [
  {
    title: "AI Study Assistants",
    description:
      "A learning helper that summarizes chapters, answers questions, and turns notes into quick revision prompts.",
    stack: ["React", "Python", "OpenAI API"],
  },
  {
    title: "Smart Quiz Generator",
    description:
      "A project that creates quizzes from text content and helps students practice with instant feedback.",
    stack: ["JavaScript", "Tailwind", "Node.js"],
  },
  {
    title: "Mini Vision Classifier",
    description:
      "An AI experiment focused on identifying simple image categories and understanding model behavior.",
    stack: ["TensorFlow", "Python", "HTML"],
  },
];

const contacts = [
  { label: "Email", value: "shristidey2003@gmail.com", href: "mailto:shristidey20@gmail.com" },
  { label: "LinkedIn", value: "linkedin.com/in/your-profile", href: "https://linkedin.com/in/your-profile" },
  { label: "GitHub", value: "github.com/your-username", href: "https://github.com/your-username" },
  { label: "Instagram", value: "instagram.com/your-handle", href: "https://instagram.com/your-handle" },
];

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-lg font-semibold tracking-tight text-cyan-300">
            Shristi Dey
          </a>
          <div className="flex items-center gap-2 sm:gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-neutral-300 transition hover:bg-cyan-400 hover:text-neutral-950"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main id="home">
        <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              Class 11 Student • Learning AI • Building Projects
            </p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                I’m Shristi Dey, a student exploring AI through hands-on projects.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-neutral-300">
                I am currently learning artificial intelligence, experimenting with practical ideas,
                and building projects that help me understand real-world problem solving.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-neutral-950 transition hover:bg-cyan-300"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:border-cyan-300 hover:text-cyan-200"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 p-8 shadow-2xl shadow-cyan-950/40">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.25),_transparent_45%),radial-gradient(circle_at_bottom_left,_rgba(244,114,182,0.18),_transparent_35%)]" />
            <div className="relative space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-neutral-400">Current Focus</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Learning, building, improving</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-neutral-400">Primary Track</p>
                  <p className="mt-2 text-lg font-medium text-cyan-200">Artificial Intelligence</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-neutral-400">Working Style</p>
                  <p className="mt-2 text-lg font-medium text-pink-200">Project-based learning</p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-neutral-400">What I enjoy</p>
                <p className="mt-3 leading-7 text-neutral-200">
                  Turning ideas into small working products, learning new tools, and improving with every build.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-y border-white/10 bg-neutral-900/60">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-cyan-300">About</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">A student building with curiosity</h2>
            </div>
            <div className="space-y-5 text-neutral-300">
              <p>
                I’m a class 11 student with a strong interest in AI and technology. My current focus is learning by
                building, testing ideas, and understanding how software can solve practical problems.
              </p>
              <p>
                I enjoy exploring new concepts, creating project prototypes, and strengthening my skills in web
                development and intelligent systems.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {["React.js", "Tailwind CSS", "JavaScript", "AI Basics", "Project Building"].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-cyan-300">Projects</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Things I’m building while learning AI</h2>
            </div>
            <p className="max-w-xl text-neutral-400">
              These sample projects reflect the kind of work I am interested in as I keep learning and building.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-neutral-900 p-6 transition hover:-translate-y-1 hover:border-cyan-300/50"
              >
                <div>
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-4 leading-7 text-neutral-300">{project.description}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-cyan-100 ring-1 ring-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 bg-neutral-900/70">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-cyan-300">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Let’s connect</h2>
              <p className="mt-4 max-w-lg leading-7 text-neutral-300">
                For collaborations, student opportunities, or project discussions, you can reach me through the
                details here.
              </p>
            </div>
            <div className="grid gap-4">
              {contacts.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="rounded-3xl border border-white/10 bg-neutral-950 px-6 py-5 transition hover:border-cyan-300/50 hover:bg-neutral-900"
                >
                  <p className="text-sm text-neutral-400">{contact.label}</p>
                  <p className="mt-2 text-lg font-medium text-white">{contact.value}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-neutral-500">
        © 2026 Shristi Dey. Built with React and Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;
