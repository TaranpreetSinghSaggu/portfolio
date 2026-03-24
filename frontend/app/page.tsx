import { ThemeToggle } from "./theme-toggle";

const proofPoints = [
  "Co-Founder at Gurmat Darbar",
  "AI Research Intern at IIT Mandi",
  "200+ users in first month",
];

const featuredProjects = [
  {
    title: "Autocoder: Local Code Generation System",
    label: "Local LLM Systems",
    summary:
      "Built an Ollama-based local code generation pipeline with custom ModelFile configuration on local .gguf models.",
    approach:
      "Developed a Jupyter magic command (%%prompt) to stream responses and auto-insert generated Python code into notebook cells.",
    outcome:
      "Implemented an end-to-end workflow with CLI testing and notebook integration for interactive code generation and execution.",
    stack: ["Ollama", "LLM", "Jupyter", "Python", "CLI"],
  },
  {
    title: "Finetuning Techniques",
    label: "LLM Fine-Tuning",
    summary:
      "Built a comprehensive experimentation repository for LLM fine-tuning across multiple datasets.",
    approach:
      "Explored both single-dataset and multi-dataset fine-tuning strategies by combining datasets to improve generalization and downstream performance.",
    outcome:
      "Implemented and evaluated dataset curation, parameter tuning, and training optimization techniques for improved outcomes.",
    stack: ["Fine-Tuning", "Datasets", "Training", "Evaluation", "LLMs"],
  },
  {
    title: "StockLens: Agentic RAG System for Financial Policy Analysis",
    label: "Agentic RAG",
    summary:
      "Built a financial document intelligence platform to analyze Ministry of Finance and RBI policy documents.",
    approach:
      "Indexed 2024 monthly financial reports with vector embeddings to enable semantic search over government publications.",
    outcome:
      "Implemented agentic workflows with Redis caching and vector search to improve query efficiency and response latency.",
    stack: ["Python", "LangChain", "Redis", "Vector Search", "RAG"],
  },
  {
    title: "Hand Gesture Segmentation with LNN",
    label: "Research Systems",
    summary:
      "Explored Liquid Neural Networks (LNNs), a continuous-time recurrent architecture using Liquid Time Constants for temporal adaptability.",
    approach:
      "Reproduced the Liquid Time-Constant (LTC) network and implemented hand gesture segmentation from scratch using 32-dimensional time-series motion data.",
    outcome:
      "Built custom LTC cells in PyTorch and benchmarked against LSTM, achieving 54.6% validation accuracy vs 45.0% with a 23% lower generalization gap.",
    stack: ["PyTorch", "LNN", "LTC", "Time Series", "Evaluation"],
  },
];

const experience = [
  {
    role: "Co-Founder",
    company: "Gurmat Darbar (Community Web Application)",
    period: "Sep 2025 - Present",
    bullets: [
      "Co-founded and developed a full-stack community platform managing Samagams, events, speakers, and registrations.",
      "Grew to 200+ users in the first month of launch and supported the creation of 80+ samagams worldwide.",
      "Designed frontend interfaces and scalable backend APIs with secure authentication and role-based access.",
      "Led deployment and infrastructure management on Google Cloud Platform (GCP) ensuring scalability and reliability.",
    ],
  },
  {
    role: "AI Research Intern",
    company: "IIT Mandi",
    period: "Aug 2025 - Dec 2025",
    bullets: [
      "Researched multimodal deepfake detection using Conformer architectures for audio and image spoof detection.",
      "Integrated Vision Transformers (ViT) to classify inputs as bonafide or spoof with improved generalization.",
      "Built end-to-end experimental pipelines in PyTorch, optimizing preprocessing, feature fusion, and model evaluation.",
    ],
  },
];

const education = [
  {
    school: "Indian Institute of Technology, Madras",
    degree: "BS in Data Science and Applications",
    detail: "2022 - 2027  |  CGPA: 7.0",
  },
  {
    school: "Guru Tegh Bahadur Institute of Technology (GGSIPU)",
    degree: "B.Tech in Computer Science (AI & ML)",
    detail: "2023 - 2027  |  CGPA: 9.0",
  },
];

const skillGroups = [
  {
    title: "Languages & Core",
    skills: ["Python", "C++", "DSA", "OOP", "Linux"],
  },
  {
    title: "ML & AI",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Data Science",
      "Generative AI",
    ],
  },
  {
    title: "Frameworks & Tools",
    skills: [
      "PyTorch",
      "Scikit-learn",
      "Flask",
      "FastAPI",
      "Redis",
      "LangChain",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Git",
      "SQL",
    ],
  },
];

const contactLinks = [
  {
    label: "Phone",
    href: "tel:+919910050802",
    value: "+91-9910050802",
  },
  {
    label: "Email",
    href: "mailto:saggutaranpreetsingh@gmail.com",
    value: "saggutaranpreetsingh@gmail.com",
  },
  {
    label: "GitHub",
    href: "https://github.com/TaranpreetSinghSaggu",
    value: "github.com/TaranpreetSinghSaggu",
  },
  {
    label: "Resume",
    href: "/Taranpreet-Singh-Saggu-Resume.pdf",
    value: "Download PDF",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-slate-600 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

function ContactIcon({ label }: { label: string }) {
  if (label === "Phone") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v2.5a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 3.7 2 2 0 0 1 4.1 1.5h2.5a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.62a2 2 0 0 1-.45 2.1L7.7 9a16 16 0 0 0 7.3 7.3l1.06-1.07a2 2 0 0 1 2.1-.45c.85.29 1.72.5 2.62.62A2 2 0 0 1 22 16.92Z" />
      </svg>
    );
  }

  if (label === "Email") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 7 9-7" />
      </svg>
    );
  }

  if (label === "GitHub") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="currentColor"
      >
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.33 6.84 9.68.5.1.66-.22.66-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.55 2.34 1.1 2.91.84.09-.66.35-1.1.63-1.35-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.74-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.83c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.71 1.03 1.62 1.03 2.74 0 3.95-2.34 4.82-4.57 5.08.36.32.68.95.68 1.92 0 1.39-.01 2.5-.01 2.84 0 .27.16.6.67.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M15 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </svg>
  );
}

export default function Home() {
  const primaryContactLinks = contactLinks.filter(
    (link) =>
      link.label === "Phone" ||
      link.label === "Email" ||
      link.label === "GitHub",
  );

  return (
    <main className="relative overflow-hidden">

      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 pb-20 pt-24 sm:px-10 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div className="relative space-y-8">

  

            <div className="relative z-10 space-y-6">
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Taranpreet Singh Saggu
              </h1>
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-accent)] sm:text-base">
                Phone: +91-9910050802
              </p>
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-accent)] sm:text-base">
                Email: saggutaranpreetsingh@gmail.com
              </p>
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--color-accent)] sm:text-base">
                GitHub: github.com/TaranpreetSinghSaggu
              </p>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                I am an AI engineer focused on turning machine learning and LLM
                ideas into reliable products, from multimodal experimentation to
                agentic RAG systems and full-stack delivery.
              </p>
            </div>

            <div className="relative z-10 grid gap-3 sm:grid-cols-3">
              {primaryContactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hero-contact-link"
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-slate-500">
                    {link.label}
                  </p>
                  <p className="mt-2 flex items-center gap-2 break-all text-base font-semibold text-slate-950">
                    <ContactIcon label={link.label} />
                    {link.value}
                  </p>
                </a>
              ))}
            </div>

            <div className="relative z-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                View Projects
              </a>
              <a
                href="/Taranpreet-Singh-Saggu-Resume.pdf"
                download
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Download Resume
              </a>
              <ThemeToggle />
            </div>
          </div>

          <div className="panel-surface grid gap-4 p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">
                Snapshot
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                Quick overview of my current focus and strengths.
              </p>
            </div>

            <div className="grid gap-3">
              {proofPoints.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-sm text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="grid gap-3 border-t border-slate-200 pt-4 text-sm text-slate-600">
              <div className="flex items-center justify-between gap-4">
                <span>Location</span>
                <span className="font-medium text-slate-900">India</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Focus</span>
                <span className="font-medium text-slate-900">
                  AI / ML Systems
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Strength</span>
                <span className="font-medium text-slate-900">
                  Research + Product Delivery
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:px-12">
        <SectionHeading
          eyebrow="About"
          title="An AI profile built around both experimentation and execution."
          description="My work sits at the intersection of deep learning research, intelligent document systems, and product engineering. I enjoy building from first principles, benchmarking what matters, and carrying ideas through APIs, deployment, and user-facing delivery."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="panel-surface p-6">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Research
            </p>
            <p className="mt-4 text-lg font-medium text-slate-950">
              Multimodal models, deepfake detection, and custom neural network
              implementations.
            </p>
          </div>
          <div className="panel-surface p-6">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Systems
            </p>
            <p className="mt-4 text-lg font-medium text-slate-950">
              RAG pipelines, vector retrieval, Redis-backed workflows, and
              production-minded evaluation.
            </p>
          </div>
          <div className="panel-surface p-6">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Delivery
            </p>
            <p className="mt-4 text-lg font-medium text-slate-950">
              Full-stack product ownership spanning frontend, backend APIs,
              authentication, and cloud deployment.
            </p>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:px-12"
      >
        <SectionHeading
          eyebrow="Featured Projects"
          title="Projects that show how I build AI systems end to end."
          description="These projects highlight my mix of LLM systems thinking, research rigor, and product ownership."
        />

        <div className="mt-10 grid gap-6">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="panel-surface grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
                  {project.label}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
                  {project.title}
                </h3>
                <p className="text-base leading-7 text-slate-600">
                  {project.summary}
                </p>
              </div>

              <div className="space-y-5">
                <p className="text-base leading-7 text-slate-700">
                  {project.approach}
                </p>
                <p className="text-base leading-7 text-slate-700">
                  {project.outcome}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-20 sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-12">
        <div className="panel-surface p-6 sm:p-8">
          <SectionHeading
            eyebrow="Experience"
            title="Research and product work with clear ownership."
            description="My experience reflects a mix of experimental depth and shipping responsibility."
          />

          <div className="mt-8 grid gap-8">
            {experience.map((item) => (
              <article key={`${item.role}-${item.company}`} className="grid gap-4">
                <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-950">
                      {item.role}
                    </h3>
                    <p className="text-base text-slate-600">{item.company}</p>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                    {item.period}
                  </p>
                </div>

                <ul className="grid gap-3 text-sm leading-7 text-slate-700">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="panel-surface p-6 sm:p-8">
            <SectionHeading
              eyebrow="Education"
              title="Strong academic grounding in data science and AI."
              description="A dual-degree path that supports both theory-heavy learning and practical engineering work."
            />

            <div className="mt-8 grid gap-4">
              {education.map((item) => (
                <article
                  key={item.school}
                  className="rounded-3xl border border-slate-200/80 bg-white/85 p-5"
                >
                  <h3 className="text-lg font-semibold text-slate-950">
                    {item.school}
                  </h3>
                  <p className="mt-2 text-base text-slate-700">{item.degree}</p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel-surface p-6 sm:p-8">
            <SectionHeading
              eyebrow="Skills"
              title="A stack shaped for modern AI engineering."
              description="Organized around how I design, build, and ship practical AI systems."
            />

            <div className="mt-8 grid gap-4">
              {skillGroups.map((group) => (
                <article
                  key={group.title}
                  className="rounded-3xl border border-slate-200/80 bg-white/85 p-5"
                >
                  <h3 className="text-base font-semibold text-slate-950">
                    {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:px-12">
        <div className="panel-surface grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--color-accent)]">
              Resume + Contact
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Building and sharing practical AI work across research and
              production.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              If you want to collaborate, discuss ideas, or explore my projects
              in more detail, feel free to connect.
            </p>
          </div>

          <div className="grid gap-3">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hero-contact-link"
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">
                  {link.label}
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-900 sm:text-base">
                  <ContactIcon label={link.label} />
                  {link.value}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
