import { ThemeToggle } from "./theme-toggle";
import { projects, skillGroups } from "./portfolio-data";

const resume = "/Taranpreet-Singh-Saggu-Resume.pdf";
const github = "https://github.com/TaranpreetSinghSaggu";
const email = "saggutaranpreetsingh@gmail.com";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16m-6-6 6 6-6 6"} /></svg>;
}

function SectionHeading({ number, label, title, description }: { number: string; label: string; title: string; description?: string }) {
  return <div className="section-heading"><div><p className="eyebrow"><span>{number} /</span> {label}</p><h2>{title}</h2></div>{description && <p className="section-description">{description}</p>}</div>;
}

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "mcp") return <div className="project-visual mcp-visual" aria-hidden="true"><div className="mini-query"><span>↳</span> What happened across my deployments?</div><div className="mini-flow"><span>GitHub</span><i /><strong>MCPilot</strong><i /><span>Insights</span></div><div className="mini-pills"><span>5 repositories</span><span>60 builds</span><span>35 deployments</span></div></div>;
  if (kind === "rag") return <div className="project-visual rag-visual" aria-hidden="true"><div className="document-stack"><div>RBI <span>POLICY</span><i /><i /><i /></div><div>MoF <span>REPORT</span><i /><i /><i /></div></div><span className="flow-arrow">→</span><div className="retrieval-node"><span className="search-glyph">⌕</span>Semantic search<small>Context → Answer</small></div></div>;
  if (kind === "code") return <div className="project-visual code-visual" aria-hidden="true"><div className="code-window"><div className="code-title"><span><i /><i /><i /></span>notebook.ipynb</div><div className="code-line"><span>In [1]</span><code><b>%%prompt</b><br />Build a local code generation pipeline</code></div><div className="code-line"><span>Out [1]</span><code><b>def</b> generate(prompt):<br />&nbsp;&nbsp;<b>return</b> model.stream(prompt)</code></div></div></div>;
  return <div className="project-visual lnn-visual" aria-hidden="true"><div className="chart-title">VALIDATION ACCURACY <span>↑ 9.6 pp</span></div><div className="benchmark"><span>LTC</span><div><i style={{ width: "78%" }} /></div><strong>54.6%</strong></div><div className="benchmark baseline"><span>LSTM</span><div><i style={{ width: "64.3%" }} /></div><strong>45.0%</strong></div><p>32-dimensional motion data · PyTorch</p></div>;
}

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#home" aria-label="Taranpreet Singh Saggu home">taran<span>.dev</span><span className="brand-dot" /></a>
        <nav aria-label="Main navigation"><a className="nav-extra" href="#about">About</a><a href="#projects">Work</a><a className="nav-extra" href="#experience">Experience</a><a href="#contact">Contact</a></nav>
        <div className="header-actions"><ThemeToggle /><a className="header-resume" href={resume} download>Résumé <span aria-hidden="true">↓</span></a></div>
      </div>
    </header>
    <main id="main">
      <section id="home" className="container hero" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> AI ENGINEER & PRODUCT BUILDER</p>
            <h1 id="hero-title">Taranpreet<br />Singh Saggu<span>.</span></h1>
            <p className="hero-statement">From an idea to an<br /><span>intelligent, working product.</span></p>
            <p className="hero-description">I build AI systems that connect research with real-world use. Agentic workflows, deep learning, and the engineering that brings it all together.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <Arrow /></a><a className="button button-secondary" href={resume} download>Download résumé <span aria-hidden="true">↓</span></a></div>
            <div className="hero-links"><a href={github} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal /></a><span aria-hidden="true">/</span><a href={`mailto:${email}`}>Let’s talk <Arrow diagonal /></a><span className="location">Based in India</span></div>
          </div>
          <aside className="system-card" aria-label="My engineering approach">
            <div className="system-topline"><span className="eyebrow">HOW I BUILD</span><span className="system-version">01 — 04</span></div>
            <div className="system-heading">Research.<br />Build. <span>Make it useful.</span></div>
            <div className="system-pipeline">
              {[["01", "Understand", "Start with a real problem"], ["02", "Experiment", "Models, data & evaluation"], ["03", "Engineer", "Tools, APIs & interfaces"], ["04", "Deliver", "Deploy, learn & iterate"]].map(([n, title, text]) => <div className="pipeline-step" key={n}><span className="step-number">{n}</span><div><strong>{title}</strong><p>{text}</p></div><span className="step-mark" aria-hidden="true">{n === "04" ? "↗" : "+"}</span></div>)}
            </div>
            <div className="system-footer"><span className="status-dot" /> Research mindset. Product ownership.</div>
          </aside>
        </div>
        <div className="proof-strip">
          <div><strong>200<span>+</span></strong><p>Users in month one<small>Gurmat Darbar</small></p></div>
          <div><strong>80<span>+</span></strong><p>Samagams worldwide<small>Community impact</small></p></div>
          <div><strong>IIT Mandi</strong><p>AI research internship<small>Multimodal deepfake detection</small></p></div>
          <div><strong>Research <span>↗</span></strong><p>Through to deployment<small>Models, APIs & cloud</small></p></div>
        </div>
      </section>
      <section id="about" className="container section" aria-labelledby="about-title">
        <div className="about-grid"><div><p className="eyebrow"><span>01 /</span> A LITTLE ABOUT ME</p><h2 id="about-title">Curiosity in research.<br />Ownership in execution.</h2></div><div className="about-copy"><p>I’m an AI engineer and co-founder of Gurmat Darbar. I enjoy understanding how a model works, testing where it falls short, and building the complete system around it.</p><p>My work spans multimodal deepfake detection at IIT Mandi, agentic analytics, financial document retrieval, and local code generation. Alongside building, I’m pursuing degrees in data science and computer science.</p></div></div>
        <div className="focus-grid">{[{n:"01", title:"Applied AI research", text:"Conformers, Vision Transformers, and Liquid Neural Networks. Implemented, benchmarked, and evaluated."}, {n:"02", title:"Intelligent systems", text:"MCP tool orchestration, agentic RAG, and local LLM pipelines that turn information into useful workflows."}, {n:"03", title:"End-to-end delivery", text:"From frontend interfaces and secure APIs to cloud deployment and a community of real users."}].map(item => <article className="focus-card" key={item.n}><span className="card-index">{item.n}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>
      <section id="projects" className="container section" aria-label="Selected projects">
        <SectionHeading number="02" label="SELECTED WORK" title="Ideas, built into systems." description="Four projects across agentic AI, retrieval, local LLMs, and neural network research." />
        <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.title}>
          <ProjectVisual kind={project.kind} />
          <div className="project-body"><div className="project-label"><span>{project.category}</span><span>0{index + 1}</span></div><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p><p className="project-outcome"><span aria-hidden="true">↗</span> {project.outcome}</p><div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><details className="project-details"><summary>Implementation details <span aria-hidden="true">+</span></summary><ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></details><a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.linkLabel}: ${project.title} (opens in a new tab)`}>{project.linkLabel}<Arrow diagonal /></a></div>
        </article>)}</div>
      </section>
      <section id="experience" className="container section" aria-label="Experience">
        <SectionHeading number="03" label="EXPERIENCE" title="Learning deeply. Building deliberately." />
        <div className="experience-list">
          <article className="experience-card"><div className="experience-meta"><span className="company-monogram">GD</span><p>Sep 2025 — Present</p><span className="current-badge">Current</span></div><div className="experience-content"><div className="experience-heading"><div><h3>Co-Founder</h3><a href="https://www.gurmatdarbar.com" target="_blank" rel="noopener noreferrer">Gurmat Darbar <Arrow diagonal /></a></div><span className="role-type">Community web application</span></div><p>Co-founded and developed a full-stack platform connecting the community through Samagams, events, speakers, and registrations.</p><ul><li>Reached <strong>200+ users in the first month</strong> and supported <strong>80+ Samagams worldwide.</strong></li><li>Designed frontend interfaces and scalable backend APIs with secure authentication and role-based access.</li><li>Led deployment and infrastructure management on Google Cloud Platform for scalability and reliability.</li></ul><div className="tags"><span>Full-stack development</span><span>GCP</span><span>Product ownership</span></div></div></article>
          <article className="experience-card"><div className="experience-meta"><span className="company-monogram research-monogram">IIT</span><p>Aug 2025 — Dec 2025</p><span className="role-type">Research internship</span></div><div className="experience-content"><div className="experience-heading"><div><h3>AI Research Intern</h3><p className="company-name">IIT Mandi</p></div><span className="role-type">Multimodal deep learning</span></div><p>Researched multimodal deepfake detection, bringing audio and visual signals together in end-to-end experimental pipelines.</p><ul><li>Explored <strong>Conformer architectures</strong> for audio and image spoof detection.</li><li>Integrated <strong>Vision Transformers (ViT)</strong> to classify bonafide and spoof inputs with improved generalization.</li><li>Built PyTorch pipelines and optimized preprocessing, feature fusion, and model evaluation.</li></ul><div className="tags"><span>PyTorch</span><span>Conformers</span><span>Vision Transformers</span></div></div></article>
        </div>
      </section>
      <section id="skills" className="container section" aria-label="Technical skills">
        <SectionHeading number="04" label="THE TOOLKIT" title="The tools behind the work." description="A foundation in computer science, with a focus on practical AI engineering." />
        <div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-card" key={group.title}><span className="skill-symbol" aria-hidden="true">{["⌘", "✳", "⌁"][index]}</span><h3>{group.title}</h3><div className="tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>
        <div className="additional-tools"><span>Also used in my projects</span><p>MCP <span>/</span> PostgreSQL <span>/</span> Vue 3 <span>/</span> TypeScript <span>/</span> Ollama <span>/</span> GCP</p></div>
      </section>
      <section id="education" className="container section" aria-label="Education">
        <SectionHeading number="05" label="EDUCATION" title="Two paths. One foundation." />
        <div className="education-grid"><article className="education-card"><div className="education-top"><span className="eyebrow">2022 — 2027</span><span className="grade">7.0 <small>CGPA</small></span></div><h3>Indian Institute of Technology, Madras</h3><p>BS in Data Science and Applications</p><span className="education-note">Data science & applications</span></article><article className="education-card"><div className="education-top"><span className="eyebrow">2023 — 2027</span><span className="grade">9.0 <small>CGPA</small></span></div><h3>Guru Tegh Bahadur Institute of Technology</h3><p>B.Tech in Computer Science (AI & ML)</p><span className="education-note">Guru Gobind Singh Indraprastha University (GGSIPU)</span></article></div>
      </section>
      <section id="contact" className="container contact-section" aria-labelledby="contact-title"><div className="contact-panel"><div className="contact-intro"><p className="eyebrow"><span className="status-dot" /> LET’S CONNECT</p><h2 id="contact-title">Have an interesting<br />problem in mind<span>?</span></h2><p>For collaborations, opportunities, or a conversation about AI.<br className="desktop-break" /> I’d love to hear what you’re working on.</p><a className="button button-primary" href={`mailto:${email}`}>Start a conversation <Arrow diagonal /></a></div><div className="contact-links"><a href={`mailto:${email}`}><span>Email</span><strong>{email}</strong><Arrow diagonal /></a><a href="tel:+919910050802"><span>Phone</span><strong>+91 99100 50802</strong><Arrow diagonal /></a><a href={github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><strong>TaranpreetSinghSaggu</strong><Arrow diagonal /></a><a href={resume} download><span>Résumé</span><strong>Download PDF</strong><span className="download-arrow" aria-hidden="true">↓</span></a></div></div></section>
    </main>
    <footer className="container site-footer"><a className="wordmark" href="#home">taran<span>.dev</span></a><p>© {new Date().getFullYear()} Taranpreet Singh Saggu</p><a href="#home">Back to top <span aria-hidden="true">↑</span></a></footer>
  </>;
}
