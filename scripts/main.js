import { projects } from "../data/projects.js";

const contactEmail = "sksushant063@gmail.com";
const contactFormEndpoint = `https://formsubmit.co/ajax/${contactEmail}`;
const resumeUrl = "/assets/sushant-shivaputra-kumbar-resume.pdf";
const resumeDownloadName = "Sushant_Shivaputra_Kumbar_Resume.pdf";
const downloadIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const pdfIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l4 4v16H6V2Zm8 0v5h5M9 13h6M9 17h6M9 9h2" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const emailComposeUrl = (subject, body = "") =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const image = (url, alt, className = "", loading = "lazy") =>
  `<img class="${className}" src="${url}" alt="${alt}" loading="${loading}" fetchpriority="${loading === "eager" ? "high" : "auto"}" decoding="async">`;

const showLocalCredentialPhotos = ["localhost", "127.0.0.1"].includes(location.hostname);
const localCredentialPhoto = (url, alt, label) =>
  showLocalCredentialPhotos
    ? `<a class="credential-image" href="${url}" target="_blank" rel="noreferrer" aria-label="${label}">${image(url, alt)}</a>`
    : "";

const pdfDownload = (url, name) =>
  `<a class="pdf-download" href="${url}" download="${name}" aria-label="Download ${name}">
    <span class="pdf-download__name">${name}</span>
    <span class="pdf-download__icon">${pdfIcon}${downloadIcon}</span>
  </a>`;

const projectMeta = (project) => `${project.category} <span aria-hidden="true">·</span> ${project.year || project.client}`;

const projectCard = (project, index) => `
  <article class="project-card reveal">
    <a class="project-image project-image--${project.color} project-image--screenshot" href="/project/?slug=${project.slug}" aria-label="View ${project.title} project">
      ${image(project.image, project.alt)}
      <span class="image-link">View project <span aria-hidden="true">↗</span></span>
      <span class="project-number">0${index + 1}</span>
    </a>
    <div class="project-card__details">
      <div>
        <p class="eyebrow">${projectMeta(project)}</p>
        <h3><a href="/project/?slug=${project.slug}">${project.title}</a></h3>
        <p class="project-description">${project.description}</p>
        <div class="tag-list project-card__tags" aria-label="Project categories">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        ${project.demo ? `<a class="project-demo-link" href="${project.demo}" target="_blank" rel="noreferrer">Live project <span aria-hidden="true">↗</span></a>` : ""}
      </div>
      <a class="round-link" href="/project/?slug=${project.slug}" aria-label="View ${project.title}" title="View project">↗</a>
    </div>
  </article>
`;

const footer = `
  <footer class="site-footer">
    <div class="footer-top">
      <div>
        <p class="eyebrow">Have something in mind?</p>
        <h2>Let's make it<br><em>mean something.</em></h2>
      </div>
      <a class="button button--light" href="/contact/">Start a conversation <span aria-hidden="true">↗</span></a>
    </div>
    <div class="footer-bottom">
      <a class="footer-wordmark" href="/" aria-label="Sushant S Kumbar home">SK<span>.</span></a>
      <p>Building the future, one line of code at a time.</p>
      <nav aria-label="Footer navigation">
        <a href="/">Home</a>
        <a href="/about/">About</a>
        <a href="/#skills">Skills</a>
        <a href="/work/">Projects</a>
        <a href="/#experience">Experience</a>
        <a href="/contact/">Contact</a>
      </nav>
      <div class="footer-socials">
        <a href="https://www.linkedin.com/in/sushant-shivaputra-kumbar-268321351" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        <a href="https://github.com/SushantSK05" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      </div>
      <small>© <span data-year></span> Sushant S Kumbar</small>
    </div>
  </footer>
`;

const header = `
  <header class="site-header">
    <a class="wordmark" href="/" aria-label="Sushant S Kumbar home">Sushant S Kumbar<span>.</span></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
      <span class="menu-toggle__label">Menu</span><span class="menu-icon" aria-hidden="true"><i></i><i></i></span>
    </button>
    <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
      <a href="/" data-nav="home">Home</a>
      <a href="/work/" data-nav="work">Work</a>
      <a href="/#skills">Skills</a>
      <a href="/about/" data-nav="about">About</a>
      <a class="nav-contact" href="/contact/" data-nav="contact">Let's talk <span aria-hidden="true">↗</span></a>
      <a class="resume-download-icon" href="${resumeUrl}" download="${resumeDownloadName}" aria-label="Download resume PDF" title="Download resume PDF">${downloadIcon}</a>
      <button class="theme-toggle" type="button" aria-label="Enable light theme" aria-pressed="true"><span aria-hidden="true">◐</span><span class="theme-toggle__label">Light theme</span></button>
    </nav>
  </header>
`;

const skillDoors = [
  {
    id: "python", number: "01", name: "Python Development",
    description: "Building application logic, data workflows, and reliable server-side features.",
    technologies: [
      { name: "Python", detail: "Write application logic, scripts, and backend workflows." },
      { name: "SQL", detail: "Query and manage structured data used by applications." },
      { name: "Problem solving", detail: "Break requirements into smaller, testable steps." }
    ]
  },
  {
    id: "frontend", number: "02", name: "Frontend Development",
    description: "Creating responsive, accessible interfaces that feel clear and intuitive.",
    technologies: [
      { name: "HTML5", detail: "Structure pages with semantic, accessible markup." },
      { name: "CSS3", detail: "Build responsive layouts, visual styles, and transitions." },
      { name: "JavaScript", detail: "Add behavior, interactions, and client-side logic." },
      { name: "React.js", detail: "Compose interfaces from reusable UI components." }
    ]
  },
  {
    id: "backend", number: "03", name: "Backend Development",
    description: "Connecting user experiences to secure application logic and useful data.",
    technologies: [
      { name: "Python", detail: "Implement server-side logic and application workflows." },
      { name: "Django", detail: "Use models, views, and routing to structure web applications." },
      { name: "REST APIs", detail: "Connect clients and services through structured HTTP endpoints." },
      { name: "MySQL", detail: "Store and query relational application data." }
    ]
  },
  {
    id: "artificial-intelligence", number: "04", name: "Artificial Intelligence",
    description: "Exploring practical AI concepts and ways intelligent features can support people.",
    technologies: [
      { name: "Generative AI fundamentals", detail: "Understand how generative systems produce new content." },
      { name: "LLM concepts", detail: "Explore prompts, context, and language-model responses." },
      { name: "AI-powered applications", detail: "Connect AI capabilities to useful application workflows." }
    ]
  },
  {
    id: "generative-ai", number: "05", name: "Generative AI",
    description: "Learning to work thoughtfully with generative tools and AI-assisted development.",
    technologies: [
      { name: "Prompting fundamentals", detail: "Give clear goals and context to guide useful responses." },
      { name: "AI-assisted development", detail: "Use AI tools for support, then review and verify their output." },
      { name: "Continuous learning", detail: "Experiment with new tools and evaluate what works." }
    ]
  }
];

function homePage() {
  return `
    <section class="hero section-wrap">
      <div class="hero-kicker reveal"><span class="availability-dot"></span> Available for full-time roles &amp; internships · Belagavi, India</div>
      <h1 class="hero-title reveal"><span class="hero-name">Sushant S Kumbar</span><br><span class="hero-role">Python Full Stack Developer</span><br><em>Turning ideas into intelligent digital experiences.</em></h1>
      <div class="hero-bottom reveal">
        <p>I build responsive web applications and explore the power of AI to create smarter digital solutions. My approach brings clean code, creative thinking, and continuous learning together.</p>
        <div class="hero-actions">
          <a class="button button--dark" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
          <a class="button button--outline" href="/about/#credentials">View credentials <span aria-hidden="true">↗</span></a>
          <a class="resume-download-button" href="${resumeUrl}" download="${resumeDownloadName}" aria-label="Download resume PDF"><span class="resume-download-button__icon">${downloadIcon}</span><span>Download resume</span></a>
          <a class="text-link" href="/contact/">Let’s connect <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="hero-visual reveal">
        <div class="hero-portrait">
          ${image("/assets/sushant-kumbar.jpg", "Portrait of Sushant S Kumbar", "", "eager")}
          <span class="hero-portrait__ring" aria-hidden="true"></span>
          <span class="hero-portrait__caption">ECE graduate · Full-stack developer</span>
        </div>
        <div class="terminal-card" role="img" aria-label="Code illustration showing Sushant's development approach">
          <div class="terminal-bar"><span class="terminal-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>developer-notes.js</span><span>•••</span></div>
          <div class="terminal-code">
            <p class="terminal-comment">// turning ideas into useful technology</p>
            <p><span class="code-purple">const</span> <span class="code-blue">toolkit</span> = {</p>
            <p class="code-indent"><span class="code-green">backend</span>: <span class="code-yellow">"Python + Django"</span>,</p>
            <p class="code-indent"><span class="code-green">interfaces</span>: <span class="code-yellow">"HTML + CSS + JavaScript"</span>,</p>
            <p class="code-indent"><span class="code-green">database</span>: <span class="code-yellow">"SQL"</span>,</p>
            <p class="code-indent"><span class="code-green">mindset</span>: <span class="code-yellow">"learn, build, improve"</span></p>
            <p>};</p>
            <div class="terminal-ready"><span class="availability-dot"></span> OPEN TO OPPORTUNITIES <span class="terminal-cursor" aria-hidden="true"></span></div>
          </div>
        </div>
        <span class="orbit orbit--one" aria-hidden="true"></span><span class="orbit orbit--two" aria-hidden="true"></span>
        <span class="hero-float hero-float--stack"><span>01 / FOCUS</span> Full stack · AI</span>
        <span class="hero-float hero-float--build"><span class="availability-dot"></span> Curious by design</span>
        <div class="hero-visual__caption"><span>Clean code. Thoughtful experiences.</span><span>Scroll to explore ↓</span></div>
      </div>
      <div class="hero-scroll"><span>Scroll to explore</span><span aria-hidden="true">↓</span></div>
    </section>

    <section class="skills-room section-wrap" id="skills" aria-labelledby="skills-heading">
      <div class="section-heading reveal">
        <div><p class="eyebrow">Explore the toolkit</p><h2 id="skills-heading">Step into my<br><em>developer room.</em></h2></div>
        <p class="section-aside">Five doors. Five areas I’m building, learning, and growing in.</p>
      </div>
      <div class="room-layout">
        <div class="door-grid" role="group" aria-label="Technical skill categories">
          ${skillDoors.map((door) => `
            <div class="skill-door-card">
              <button class="skill-door reveal" type="button" data-skill-door="${door.id}" aria-pressed="false" aria-expanded="false" aria-controls="skill-panel skill-technologies-${door.id}" aria-label="Explore ${door.name}">
                <span class="skill-door__panel skill-door__panel--upper" aria-hidden="true"></span>
                <span class="skill-door__panel skill-door__panel--lower" aria-hidden="true"></span>
                <span class="skill-door__hinge skill-door__hinge--upper" aria-hidden="true"></span>
                <span class="skill-door__hinge skill-door__hinge--lower" aria-hidden="true"></span>
                <span class="skill-door__number">${door.number}</span>
                <span class="skill-door__name">${door.name}</span>
                <span class="skill-door__action">Open door <span aria-hidden="true">↗</span></span>
              </button>
              <ul class="skill-door__technologies" id="skill-technologies-${door.id}" aria-label="${door.name} technologies" hidden>
                ${door.technologies.map((technology) => `<li>${technology.name}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
        <aside class="skill-reveal" id="skill-panel" data-skill-panel aria-labelledby="skill-panel-heading" aria-live="polite" hidden>
          <div class="skill-reveal__top"><span class="eyebrow" data-skill-number>Inside the door</span><button class="skill-close" type="button" data-skill-close aria-label="Close skill details">×</button></div>
          <h3 id="skill-panel-heading" data-skill-title></h3>
          <p data-skill-description></p>
          <p class="eyebrow skill-detail-label">Technologies, in practice</p>
          <div class="skill-detail-list" data-skill-details></div>
        </aside>
      </div>
      <div class="toolbelt reveal"><span class="eyebrow">Daily toolkit</span><div class="tag-list"><span>Git</span><span>GitHub</span><span>VS Code</span><span>Cursor</span><span>Antigravity AI</span></div></div>
      <nav class="skills-social-links reveal" aria-label="Social profiles">
        <p class="eyebrow">Find me online</p>
        <div class="skills-social-links__items">
          <a href="https://www.linkedin.com/in/sushant-shivaputra-kumbar-268321351" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.89 1.63-1.83 3.36-1.83 3.59 0 4.26 2.36 4.26 5.42v6.3zM5.36 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM3.58 9h3.56v11.45H3.58z"/></svg>
            <span>LinkedIn</span>
          </a>
          <a href="https://github.com/SushantSK05" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.16 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.65 1.64.24 2.86.12 3.16.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57A12 12 0 0 0 12 .5z"/></svg>
            <span>GitHub</span>
          </a>
          <a href="https://www.instagram.com/sushant__sk_?avpt=MXM5cXM5cnVmczYzOA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram profile">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.8" r="1.2" fill="currentColor"/></svg>
            <span>Instagram</span>
          </a>
        </div>
      </nav>
    </section>

    <section class="section section-work section-wrap" id="projects" aria-labelledby="featured-heading">
      <div class="section-heading reveal">
        <div><p class="eyebrow">Selected work · Web applications</p><h2 id="featured-heading">Projects with<br><em>purpose.</em></h2></div>
        <a class="text-link" href="/work/">Explore all projects <span aria-hidden="true">↗</span></a>
      </div>
      <div class="project-grid project-grid--home">${projects.map(projectCard).join("")}</div>
      <p class="project-disclaimer reveal">Project screenshots are supplied interface views; additional application views can be added when available.</p>
    </section>

    <section class="about-preview">
      <div class="about-preview__image reveal">
        ${image("/assets/sushant-kumbar.jpg", "Sushant S Kumbar in a dark suit and white shirt")}
        <span class="photo-note">Hello, I’m Sushant.</span>
      </div>
      <div class="about-preview__copy reveal">
        <p class="eyebrow">Electronics engineer · Developer</p>
        <h2>More than<br>just <em>code.</em></h2>
        <p>I’m an Electronics and Communication Engineering graduate who enjoys learning new technologies, solving problems, and building practical projects. At KodNest Technologies, I completed a Python Full Stack Using AI internship and training program.</p>
        <a class="text-link" href="/about/">More about my journey <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section class="experience section-wrap" id="experience">
      <div class="section-heading reveal"><div><p class="eyebrow">The path so far</p><h2>Learning by<br><em>doing.</em></h2></div></div>
      <div class="experience-list">
        <article class="experience-row reveal"><span class="eyebrow">Feb – May 2026</span><div><h3>Python Full Stack Using AI</h3><div class="experience-employer"><img src="/assets/kodnest-logo.png" alt="KodNest logo" loading="lazy" decoding="async"><span>KodNest Technologies Pvt. Ltd.</span></div><p>Completed an internship and training program, building and testing Django and React.js applications and collaborating on development, code reviews, and debugging.</p></div><span class="experience-type">Internship</span></article>
        <article class="experience-row reveal"><span class="eyebrow">2022 – 2026</span><div><h3>B.E. Electronics &amp; Communication Engineering</h3><div class="experience-employer experience-employer--college"><img src="/assets/hirasugar-college-logo.jpg" alt="Hirasugar Institute of Technology logo" loading="lazy" decoding="async"><span>Hirasugar Institute of Technology</span></div><p>CGPA: 8.33 / 10. An engineering foundation shaped by analytical thinking and practical problem-solving.</p></div><span class="experience-type">Education</span></article>
      </div>
    </section>

    <section class="credentials-preview section-wrap" id="credentials" aria-labelledby="credentials-preview-heading">
      <div class="section-heading reveal">
        <div><p class="eyebrow">Internship &amp; learning</p><h2 id="credentials-preview-heading">The KodNest<br><em>chapter.</em></h2></div>
        <a class="text-link" href="/about/#credentials">All credentials <span aria-hidden="true">↗</span></a>
      </div>
      <div class="credential-grid credentials-preview__grid">
        <figure class="credential-card credential-card--text reveal">
          ${localCredentialPhoto("/assets/certificate-internship-kodnest.jpg", "Python Full Stack Using AI internship certificate", "Open the KodNest internship certificate")}
          <figcaption>
            <p class="eyebrow">Feb – May 2026 · Internship</p>
            <h3>Python Full Stack Using AI</h3>
            <div class="experience-employer"><img src="/assets/kodnest-logo.png" alt="KodNest logo" loading="lazy" decoding="async"><span>KodNest Technologies Pvt. Ltd.</span></div>
            ${pdfDownload("/assets/Internship-Certificate.pdf", "Internship Certificate.pdf")}
          </figcaption>
        </figure>
        <figure class="credential-card credential-card--text reveal">
          ${localCredentialPhoto("/assets/certificate-python-full-stack-ai.jpg", "Python Full Stack Development Using AI course certificate", "Open the KodNest Python Full Stack Development Using AI course certificate")}
          <figcaption>
            <p class="eyebrow">KodNest · Course certificate</p>
            <h3>Python Full Stack Development Using AI</h3>
            <div class="experience-employer"><img src="/assets/kodnest-logo.png" alt="KodNest logo" loading="lazy" decoding="async"><span>KodNest Technologies Pvt. Ltd.</span></div>
            ${pdfDownload("/assets/Course-Certificate.pdf", "Course Certificate.pdf")}
          </figcaption>
        </figure>
      </div>
    </section>
  `;
}

function workPage() {
  return `
    <section class="page-intro section-wrap">
      <p class="eyebrow reveal">From idea to implementation</p>
      <h1 class="reveal">Selected <em>work</em></h1>
      <p class="intro-copy reveal">Practical web applications shaped by curiosity, iteration, and a growing development toolkit.</p>
      <div class="work-count reveal"><span>Web development</span><span>${String(projects.length).padStart(2, "0")} selected projects <span aria-hidden="true">↓</span></span></div>
    </section>
    <section class="section section-wrap work-list" aria-label="Selected projects">
      <div class="project-grid project-grid--work">${projects.map(projectCard).join("")}</div>
    </section>
    <section class="work-note section-wrap reveal"><span class="availability-dot"></span><p>Project cards use supplied screenshots and live demos when available. <a href="/contact/">Get in touch</a></p></section>
  `;
}

function aboutPage() {
  return `
    <section class="about-hero section-wrap">
      <div class="about-hero__copy">
        <p class="eyebrow reveal">A little about me</p>
        <h1 class="reveal">More than<br><em>just code.</em></h1>
        <p class="intro-copy reveal">I’m Sushant S Kumbar, an Electronics and Communication Engineering graduate and Python Full Stack Developer passionate about modern web applications, AI-powered solutions, and useful digital experiences.</p>
        <div class="about-social-links reveal" aria-label="Social profiles">
          <a href="https://www.linkedin.com/in/sushant-shivaputra-kumbar-268321351" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="https://github.com/SushantSK05" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="${resumeUrl}" download="${resumeDownloadName}" aria-label="Download resume PDF">Resume <span>${downloadIcon}</span></a>
          <a href="#credentials">Credentials <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div class="about-hero__photo reveal">
        ${image("/assets/sushant-kumbar.jpg", "Sushant S Kumbar in a dark suit and white shirt")}
        <span class="photo-note">Hello, I’m Sushant.</span>
      </div>
    </section>
    <section class="about-story section-wrap">
      <p class="eyebrow reveal">The short version</p>
      <div class="about-story__body reveal">
        <h2>Building useful software, <em>one problem at a time.</em></h2>
        <p>I enjoy learning new technologies, solving problems, and building practical projects. My engineering background informs an analytical approach to software, while my full-stack training helps me turn ideas into usable applications.</p>
        <p>I completed a Python Full Stack Using AI internship and training program at KodNest Technologies Pvt. Ltd., gaining practical experience with Python, Django, React.js, SQL, development workflows, and AI-assisted tools.</p>
        <a class="text-link" href="/contact/">Let’s connect <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <section class="expertise section-wrap">
      <div class="section-heading reveal"><div><p class="eyebrow">Languages, frameworks, and tools</p><h2>Technical <em>skills</em></h2></div></div>
      <div class="expertise-grid">
        <article class="expertise-card reveal"><span>01</span><h3>Programming</h3><p>Core languages for application development and working with data.</p><div class="tag-list"><span>Python</span><span>JavaScript</span><span>SQL</span></div></article>
        <article class="expertise-card reveal"><span>02</span><h3>Web development</h3><p>Building full-stack apps, responsive interfaces, and database-backed features.</p><div class="tag-list"><span>Django</span><span>React.js</span><span>HTML5</span><span>CSS3</span><span>REST APIs</span></div></article>
        <article class="expertise-card reveal"><span>03</span><h3>AI &amp; workflow</h3><p>Exploring generative AI concepts and the tools that support thoughtful development.</p><div class="tag-list"><span>LLM concepts</span><span>Git</span><span>GitHub</span><span>VS Code</span><span>Cursor</span><span>Antigravity AI</span></div></article>
      </div>
      <div class="tools-note reveal"><span class="eyebrow">Technical interests</span><p>AI-powered applications · REST APIs · Product thinking · Continuous learning</p></div>
    </section>
    <section class="experience section-wrap">
      <div class="section-heading reveal"><div><p class="eyebrow">The path so far</p><h2>Experience &amp; <em>education</em></h2></div></div>
      <div class="experience-list">
        <article class="experience-row reveal"><span class="eyebrow">Feb – May 2026</span><div><h3>Python Full Stack Using AI</h3><div class="experience-employer"><img src="/assets/kodnest-logo.png" alt="KodNest logo" loading="lazy" decoding="async"><span>KodNest Technologies Pvt. Ltd.</span></div><p>Built and tested Django and React.js applications; collaborated on development, code reviews, and debugging.</p></div><span class="experience-type">Internship</span></article>
        <article class="experience-row reveal"><span class="eyebrow">2022 – 2026</span><div><h3>B.E. in Electronics and Communication</h3><div class="experience-employer experience-employer--college"><img src="/assets/hirasugar-college-logo.jpg" alt="Hirasugar Institute of Technology logo" loading="lazy" decoding="async"><span>Hirasugar Institute of Technology</span></div><p>CGPA: 8.33 / 10</p></div><span class="experience-type">Education</span></article>
      </div>
    </section>
    <section class="academic-records section-wrap" id="academic-records" aria-labelledby="academic-records-heading">
      <div class="section-heading reveal">
        <div><p class="eyebrow">School to university</p><h2 id="academic-records-heading">Academic results <em>&amp; certificates</em></h2></div>
      </div>
      <p class="academic-records__intro reveal">Official results and certificates from my secondary, pre-university, and engineering studies.</p>
      <div class="credential-grid academic-records__grid">
        <figure class="credential-card credential-card--text reveal">
          ${localCredentialPhoto("/assets/sslc-marks-card.jpg", "Karnataka SSLC marks card", "Open the SSLC marks card")}
          <figcaption><p class="eyebrow">Karnataka SSLC · 2020</p><h3>10th Standard (SSLC)</h3><p>472 / 625 · 75.52%</p>${pdfDownload("/assets/10th-Marksheet.pdf", "10th Marksheet.pdf")}</figcaption>
        </figure>
        <figure class="credential-card credential-card--text reveal">
          ${localCredentialPhoto("/assets/puc-marks-card.jpg", "Karnataka Pre-University Examination marks card", "Open the 2nd PUC marks card")}
          <figcaption><p class="eyebrow">Pre-University · April 2022</p><h3>12th Standard (2nd PUC)</h3><p>440 / 600 · 73.33% · First Class</p>${pdfDownload("/assets/12th-Marksheet.pdf", "12th Marksheet.pdf")}</figcaption>
        </figure>
        <figure class="credential-card credential-card--text reveal">
          ${localCredentialPhoto("/assets/degree-certificate-vtu.jpg", "Visvesvaraya Technological University degree certificate", "Open the Visvesvaraya Technological University degree certificate")}
          <figcaption><p class="eyebrow">VTU, Belagavi · July 2026</p><h3>Bachelor of Engineering</h3><p>Electronics and Communication Engineering · CGPA: 8.33 / 10 · First Class with Distinction</p>${pdfDownload("/assets/Degree-Certificate.pdf", "Degree Certificate.pdf")}</figcaption>
        </figure>
      </div>
    </section>
    <section class="credentials section-wrap" id="credentials" aria-labelledby="credentials-heading">
      <div class="section-heading reveal">
        <div><p class="eyebrow">Milestones and certifications</p><h2 id="credentials-heading">Credentials <em>&amp; learning</em></h2></div>
      </div>
      <div class="credential-grid credentials__grid">
        <figure class="credential-card credential-card--text reveal">
          ${localCredentialPhoto("/assets/certificate-python-full-stack-ai.jpg", "Python Full Stack Development Using AI course certificate", "Open the Python Full Stack Development Using AI course certificate")}
          <figcaption><p class="eyebrow">KodNest · 11 June 2026</p><h3>Python Full Stack Development Using AI</h3><p>Six-month training program covering Python, web development, SQL, and generative AI.</p>${pdfDownload("/assets/Course-Certificate.pdf", "Course Certificate.pdf")}</figcaption>
        </figure>
        <figure class="credential-card credential-card--text reveal">
          ${localCredentialPhoto("/assets/certificate-internship-kodnest.jpg", "Python Full Stack Using AI internship certificate", "Open the KodNest internship certificate")}
          <figcaption><p class="eyebrow">KodNest Campus2 · 2026</p><h3>Python Full Stack Using AI Internship</h3><p>Onsite internship completed from 9 February to 9 May 2026.</p>${pdfDownload("/assets/Internship-Certificate.pdf", "Internship Certificate.pdf")}</figcaption>
        </figure>
      </div>
    </section>
    <section class="about-closer section-wrap reveal">
      <p class="eyebrow">Open to opportunities</p><h2>Let’s build<br>something <em>useful.</em></h2>
      <div><p>For full-stack roles, projects, or a hello.</p><a class="button button--dark" href="/contact/">Get in touch <span aria-hidden="true">↗</span></a></div>
    </section>
  `;
}

function contactPage() {
  return `
    <section class="contact-page section-wrap">
      <div class="contact-copy">
        <p class="eyebrow reveal">Let’s connect</p>
        <h1 class="reveal">Have an idea?<br>Let’s build something <em>amazing.</em></h1>
        <p class="intro-copy reveal">Have an opportunity, a project, or a thoughtful question? I’d love to hear what you’re working on.</p>
        <div class="contact-details reveal">
            <div><span class="eyebrow">Email</span><a href="mailto:${contactEmail}">${contactEmail} <span aria-hidden="true">↗</span></a></div>
            <div><span class="eyebrow">Elsewhere</span><p><a href="https://www.linkedin.com/in/sushant-shivaputra-kumbar-268321351" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/SushantSK05" target="_blank" rel="noreferrer">GitHub ↗</a></p></div>
            <div class="contact-quick-links"><a class="button button--outline" href="${emailComposeUrl("Portfolio inquiry", "Hi Sushant,\n\n")}">Email me <span aria-hidden="true">↗</span></a></div>
        </div>
      </div>
      <form class="contact-form reveal" novalidate>
        <label for="contact-name">Your name</label>
        <input id="contact-name" name="name" autocomplete="name" required minlength="2" placeholder="How should I call you?">
        <label for="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com">
        <label for="contact-subject">What’s this about?</label>
        <input id="contact-subject" name="subject" required minlength="3" placeholder="A project, a question, a hello…">
        <label for="contact-message">A little more</label>
        <textarea id="contact-message" name="message" rows="5" required minlength="10" placeholder="Tell me a little about what you have in mind…"></textarea>
        <button class="button button--dark" type="submit">Send message <span aria-hidden="true">↗</span></button>
        <p class="form-feedback" aria-live="polite" role="status"></p>
        <p class="form-note">Messages are delivered by FormSubmit. The first submission requires confirming the activation email sent to ${contactEmail}.</p>
      </form>
    </section>
  `;
}

function projectPage() {
  const slug = new URLSearchParams(location.search).get("slug");
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) {
    return `<section class="not-found section-wrap"><p class="eyebrow">A little detour</p><h1>That project<br><em>isn't here.</em></h1><a class="button button--dark" href="/work/">Back to selected work <span aria-hidden="true">↗</span></a></section>`;
  }
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  document.title = `${project.title} — Sushant S Kumbar`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", `${project.description} ${project.category} project by Sushant S Kumbar.`);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${project.title} — Sushant S Kumbar`);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", project.description);
  document.querySelector('meta[property="og:image"]')?.setAttribute("content", project.image);
  return `
    <article class="project-detail">
      <section class="detail-hero section-wrap">
        <a class="back-link reveal" href="/work/"><span aria-hidden="true">←</span> All projects</a>
        <div class="detail-heading reveal"><p class="eyebrow">${projectMeta(project)}</p><h1>${project.title}</h1><p>${project.description}</p></div>
        <div class="detail-image detail-image--screenshot project-image--${project.color} reveal">${image(project.image, project.alt, "", "eager")}</div>
        <dl class="project-facts reveal">
          <div><dt>Client / context</dt><dd>${project.client}</dd></div><div><dt>My role</dt><dd>${project.role}</dd></div><div><dt>Timeline</dt><dd>${project.timeline}</dd></div><div><dt>Tools</dt><dd>${project.tools}</dd></div><div><dt>Deliverables</dt><dd>${project.deliverables}</dd></div>
        </dl>
      </section>
      <section class="detail-story section-wrap">
        <div class="detail-story__label reveal"><p class="eyebrow">The story</p><span>01 — 04</span></div>
        <div class="detail-story__content">
          <section class="story-section reveal"><h2>Overview</h2><p>${project.overview}</p></section>
          <section class="story-section reveal"><h2>The challenge</h2><p>${project.challenge}</p></section>
          <section class="story-section reveal"><h2>The approach</h2><p>${project.approach}</p></section>
          <section class="story-section reveal"><h2>The outcome</h2><p>${project.outcome}</p><div class="tag-list">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div></section>
        </div>
      </section>
      <section class="project-links section-wrap reveal" aria-label="Project links">
        <p class="eyebrow">Explore the project</p>
        <div>
          ${project.repository ? `<a class="button button--outline" href="${project.repository}" target="_blank" rel="noreferrer">GitHub repository <span aria-hidden="true">↗</span></a>` : `<span class="project-link-unavailable">GitHub repository not provided</span>`}
          ${project.demo ? `<a class="button button--outline" href="${project.demo}" target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>` : `<span class="project-link-unavailable">Live demo URL not provided</span>`}
        </div>
      </section>
      ${project.gallery.length ? `<section class="detail-gallery section-wrap" aria-label="Project gallery">${project.gallery.map((url, i) => image(url, `${project.title} project image ${i + 1}`, "reveal")).join("")}</section>` : ""}
      <section class="next-project section-wrap reveal"><p class="eyebrow">Up next</p><a href="/project/?slug=${next.slug}"><span>${next.title}</span><span class="next-arrow" aria-hidden="true">↗</span></a><p>${next.category} · ${next.year || next.client}</p></section>
    </article>
  `;
}

const route = location.pathname.replace(/\/+$/, "") || "/";
const isProject = route === "/project";
const routeName = route === "/" ? "home" : route.split("/")[1];
const page = {
  home: homePage,
  work: workPage,
  about: aboutPage,
  contact: contactPage,
  project: projectPage
}[routeName] || homePage;

document.querySelector("#site-header").innerHTML = header;
document.querySelector("#main").innerHTML = page();
document.querySelector("#site-footer").innerHTML = footer;
document.querySelector(`[data-nav="${isProject ? "work" : routeName}"]`)?.setAttribute("aria-current", "page");
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const mobileNavigation = window.matchMedia("(max-width: 760px)");
const setMenuOpen = (open) => {
  menuToggle?.setAttribute("aria-expanded", String(open));
  menuToggle?.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  const menuLabel = menuToggle?.querySelector(".menu-toggle__label");
  if (menuLabel) menuLabel.textContent = open ? "Close" : "Menu";
  primaryNav?.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
};
menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  setMenuOpen(open);
  if (open) primaryNav?.querySelector("a")?.focus();
});
document.addEventListener("keydown", (event) => {
  if (menuToggle?.getAttribute("aria-expanded") !== "true") return;
  if (event.key === "Escape") {
    setMenuOpen(false);
    menuToggle.focus();
    return;
  }
  if (event.key !== "Tab" || !primaryNav) return;
  const focusableItems = [...primaryNav.querySelectorAll("a, button")];
  const firstItem = focusableItems[0];
  const lastItem = focusableItems[focusableItems.length - 1];
  if (event.shiftKey && document.activeElement === firstItem) {
    event.preventDefault();
    lastItem?.focus();
  } else if (!event.shiftKey && document.activeElement === lastItem) {
    event.preventDefault();
    firstItem?.focus();
  }
});
mobileNavigation.addEventListener("change", (event) => {
  if (!event.matches) setMenuOpen(false);
});

const themeToggle = document.querySelector(".theme-toggle");
const themeKey = "sushant-portfolio-theme";
let storedTheme;
try {
  storedTheme = localStorage.getItem(themeKey);
} catch (error) {
  console.error("Unable to read the saved theme preference.", error);
}
if (storedTheme === "light" || storedTheme === "dark") document.documentElement.dataset.theme = storedTheme;
const updateThemeControl = () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  themeToggle?.setAttribute("aria-pressed", String(isDark));
  themeToggle?.setAttribute("aria-label", `Enable ${isDark ? "light" : "dark"} theme`);
  const label = themeToggle?.querySelector(".theme-toggle__label");
  if (label) label.textContent = isDark ? "Light theme" : "Dark theme";
};
updateThemeControl();
themeToggle?.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = isDark ? "light" : "dark";
  try {
    localStorage.setItem(themeKey, isDark ? "light" : "dark");
  } catch (error) {
    console.error("Unable to save the theme preference.", error);
  }
  updateThemeControl();
});

const skillPanel = document.querySelector("[data-skill-panel]");
const skillRoom = document.querySelector(".room-layout");
const skillDoorsButtons = [...document.querySelectorAll("[data-skill-door]")];
const closeSkillPanel = () => {
  if (!skillPanel) return;
  skillPanel.hidden = true;
  skillRoom?.classList.remove("has-skill-panel");
  skillDoorsButtons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-expanded", "false");
    button.classList.remove("is-open");
    button.closest(".skill-door-card")?.classList.remove("is-open");
    const technologies = button.closest(".skill-door-card")?.querySelector(".skill-door__technologies");
    if (technologies) technologies.hidden = true;
  });
};
skillDoorsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const skill = skillDoors.find((door) => door.id === button.dataset.skillDoor);
    if (!skill || !skillPanel) return;
    skillDoorsButtons.forEach((doorButton) => {
      const active = doorButton === button;
      doorButton.setAttribute("aria-pressed", String(active));
      doorButton.setAttribute("aria-expanded", String(active));
      doorButton.classList.toggle("is-open", active);
      doorButton.closest(".skill-door-card")?.classList.toggle("is-open", active);
      const technologies = doorButton.closest(".skill-door-card")?.querySelector(".skill-door__technologies");
      if (technologies) technologies.hidden = !active;
    });
    skillPanel.querySelector("[data-skill-number]").textContent = `INSIDE · DOOR ${skill.number}`;
    skillPanel.querySelector("[data-skill-title]").textContent = skill.name;
    skillPanel.querySelector("[data-skill-description]").textContent = skill.description;
    const detailsList = skillPanel.querySelector("[data-skill-details]");
    detailsList.replaceChildren();
    skill.technologies.forEach((technology) => {
      const item = document.createElement("article");
      item.className = "skill-detail";
      const title = document.createElement("h4");
      title.textContent = technology.name;
      const description = document.createElement("p");
      description.textContent = technology.detail;
      item.append(title, description);
      detailsList.append(item);
    });
    skillPanel.hidden = false;
    skillRoom?.classList.add("has-skill-panel");
  });
});
document.querySelector("[data-skill-close]")?.addEventListener("click", closeSkillPanel);


const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (motionAllowed && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.addEventListener("pointermove", (event) => {
    document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
  }, { passive: true });
  document.querySelectorAll(".button, .nav-contact").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const bounds = button.getBoundingClientRect();
      button.style.setProperty("--mag-x", `${(event.clientX - bounds.left - bounds.width / 2) * 0.08}px`);
      button.style.setProperty("--mag-y", `${(event.clientY - bounds.top - bounds.height / 2) * 0.08}px`);
    });
    button.addEventListener("pointerleave", () => {
      button.style.setProperty("--mag-x", "0px");
      button.style.setProperty("--mag-y", "0px");
    });
  });
}
primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
  });
});

const form = document.querySelector(".contact-form");
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const feedback = form.querySelector(".form-feedback");
  const fields = [...form.querySelectorAll("input, textarea")];
  const invalid = fields.find((field) => !field.validity.valid);
  if (invalid) {
    feedback.textContent = invalid.validity.valueMissing
      ? "Please fill in this field before sending."
      : invalid.validity.typeMismatch
        ? "Please enter a valid email address."
        : `Please enter at least ${invalid.minLength} characters.`;
    invalid.focus();
    return;
  }
  const values = new FormData(form);
  const subject = String(values.get("subject"));
  const submitButton = form.querySelector('button[type="submit"]');
  const buttonContent = submitButton.innerHTML;
  const payload = new URLSearchParams(values);
  payload.set("_subject", subject);
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  form.setAttribute("aria-busy", "true");
  feedback.textContent = "Sending your message…";

  try {
    const response = await fetch(contactFormEndpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: payload
    });
    const result = await response.json();
    if (!response.ok || (result.success !== true && result.success !== "true")) {
      throw new Error(result.message || "The email service could not accept your message.");
    }
    form.reset();
    feedback.textContent = "Your message was submitted. Thank you for reaching out!";
  } catch (error) {
    feedback.textContent = error instanceof Error
      ? `Your message could not be sent: ${error.message} Please try again or email ${contactEmail} directly.`
      : `Your message could not be sent. Please try again or email ${contactEmail} directly.`;
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = buttonContent;
    form.removeAttribute("aria-busy");
  }
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
