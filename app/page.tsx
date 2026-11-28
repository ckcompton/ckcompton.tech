const toolbox = {
  "AI & LLMs": [
    "Prompt Design & Iteration",
    "LLM Output Quality Review",
    "LLM API Integration",
    "Agentic AI Workflows",
    "AIOps",
  ],
  "Software Engineering": [
    "Python",
    "Node.js",
    "PowerShell",
    "Groovy",
    "Bash",
    "SQL",
    "REST API Design & Integration",
    "Automation Tooling",
    "Git Code Review & PRs",
  ],
  "Cloud & Infrastructure": [
    "AWS",
    "Azure",
    "GCP",
    "Linux",
    "Windows Server",
    "Docker",
    "Hybrid Architecture",
    "Networking",
  ],
  Observability: ["Monitoring", "Logs", "APM", "CMDB", "Root-Cause Analysis"],
  "Cybersecurity & Compliance": [
    "NIST CSF",
    "C2M2",
    "NERC Compliance & Audit Readiness",
    "Risk Programs",
  ],
  "Energy & Utilities": [
    "SCADA Operations",
    "Mission-Critical Utility Infrastructure",
    "Electrical Engineering",
  ],
};

const experience = [
  {
    role: "Senior Solutions Engineer / Pre-Sales Engineer",
    company: "LogicMonitor",
    dates: "Dec 2024 – Present",
    bullets: [
      "Build a Node.js application and internal automation using custom prompts and LLM API integrations to generate technical POV/POC documentation, iteratively evaluating and refining model output for technical accuracy, completeness, and tone (100+ Git commits and pull requests).",
      "Demonstrate and explain Edwin AI agentic AIOps capabilities to enterprise technical audiences—alert correlation, root-cause analysis, and remediation workflows—and assess where AI reasoning adds value and where it falls short.",
      "Architect solutions spanning on-premises infrastructure, AWS, Azure, GCP, SaaS applications, logs, APM, REST APIs, and CMDB integrations.",
      "Run discovery to break ambiguous business problems into precise technical requirements and lead hands-on POV/POC evaluations against defined success criteria.",
    ],
  },
  {
    role: "Managing Consultant",
    company: "Guidehouse",
    dates: "Jul 2024 – Dec 2024",
    bullets: [
      "Advised enterprise clients on cybersecurity, compliance, and risk programs, turning regulatory and technical requirements into practical recommendations for regulated environments.",
      "Supported NERC compliance and audit readiness for energy-sector clients, applying NIST CSF, C2M2, and related frameworks to evaluate cybersecurity programs.",
    ],
  },
  {
    role: "Solutions Architect / Associate Solutions Architect",
    company: "LogicMonitor",
    dates: "Dec 2020 – Jul 2024",
    bullets: [
      "Designed REST API integrations and Python automation to customer requirements; contributed ~3,000 lines of code (54 commits in one year) to a customer-facing automation toolkit.",
      "Led discovery, assessments, solution architecture, and implementation for enterprise SaaS monitoring deployments; wrote RFP responses, proposals, SOWs, and technical presentations.",
    ],
  },
  {
    role: "System Administrator",
    company: "Austin Energy",
    dates: "Oct 2016 – Dec 2020",
    bullets: [
      "Administered Windows and Linux systems supporting mission-critical SCADA operations at a regulated municipal utility, including monitoring, patching, backup and restore, change management, and physical networking.",
    ],
  },
];

const whatIDo = [
  {
    title: "AI Evaluation & Prompt Engineering",
    body: "I design and iterate on prompts, integrate LLMs through APIs, and critically review AI-generated technical content for accuracy, completeness, and tone—spotting errors and edge cases and explaining clearly why an output is right or wrong.",
  },
  {
    title: "Technical Sales & Solution Engineering",
    body: "I work with customers to understand technical challenges, evaluate requirements, demonstrate solutions, and translate complex technology into practical business outcomes.",
  },
  {
    title: "Observability & Infrastructure",
    body: "I work with monitoring and observability technologies across servers, networks, applications, and infrastructure to better understand system health, performance, and availability.",
  },
  {
    title: "Automation & APIs",
    body: "I use Python, PowerShell, Bash, REST APIs, and other tools to automate repetitive processes, integrate systems, and build practical technical solutions.",
  },
  {
    title: "Networking & Systems",
    body: "I enjoy working with networks, Linux systems, containers, protocols, and infrastructure—especially troubleshooting how different systems communicate and interact.",
  },
];

const currentlyExploring = [
  "AI and automation",
  "APIs and system integrations",
  "Infrastructure monitoring and observability",
  "Linux and containerized environments",
  "Networking and home lab infrastructure",
  "Full-stack web development",
  "Cloud infrastructure",
  "Aviation technology",
];

const skills = [
  "Python",
  "PowerShell",
  "Bash",
  "SQL",
  "REST APIs",
  "Docker",
  "Git",
  "Linux",
  "Networking",
  "Observability",
  "Infrastructure Automation",
  "Electrical Engineering",
  "Systems Integration",
  "Web Development",
  "AI & Automation",
  "LLM Evaluation",
  "Prompt Engineering",
  "Cloud (AWS / Azure / GCP)",
  "Cybersecurity Compliance",
  "Aviation",
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
      {children}
    </h2>
  );
}

function Divider() {
  return (
    <div className="h-px w-full bg-zinc-200 dark:bg-zinc-800" aria-hidden />
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col items-start gap-14">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Cameron Compton
          </h1>
          <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">
            Senior Solutions Engineer &middot; AI Evaluation &amp; Prompt
            Engineering
          </p>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Technical subject-matter expert with 9+ years across software
            automation, solution architecture, cybersecurity compliance, and
            energy-sector infrastructure. I design prompts, integrate LLMs
            through APIs, and critically evaluate AI-generated technical
            content&mdash;the expert judgment needed to evaluate and improve
            AI model outputs.
          </p>
          <div className="flex gap-4 text-base font-medium">
            <a
              href="https://github.com/ckcompton"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/cameroncompton/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-4">
          <SectionHeading>About Me</SectionHeading>
          <div className="flex flex-col gap-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            <p>
              I&rsquo;m a Senior Solutions Engineer at LogicMonitor with a
              B.S. in Electrical Engineering (Computer Science concentration,
              Applied Mathematics minor) from Texas State University. My
              career has taken me from running SCADA systems at a municipal
              utility, to cybersecurity compliance consulting, to architecting
              observability and AIOps solutions for enterprise customers.
            </p>
            <p>
              I enjoy getting hands-on with technology&mdash;whether
              that&rsquo;s working with APIs, writing automation,
              troubleshooting infrastructure, building applications, or
              digging into how a system works.
            </p>
            <p>
              Lately, much of that work involves AI: building LLM-powered
              tooling, refining model output, and assessing where AI reasoning
              adds value and where it falls short. My work combines technical
              problem-solving with the ability to break complex systems down
              and write precise, well-reasoned explanations.
            </p>
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-5">
          <SectionHeading>What I Do</SectionHeading>
          <div className="flex flex-col gap-5">
            {whatIDo.map((item) => (
              <div key={item.title} className="flex flex-col gap-1">
                <h3 className="text-base font-semibold text-black dark:text-zinc-50">
                  {item.title}
                </h3>
                <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <Divider />

        <div className="flex w-full flex-col gap-6">
          <SectionHeading>Experience</SectionHeading>
          <div className="flex flex-col gap-8">
            {experience.map((job) => (
              <div key={`${job.company}-${job.dates}`} className="flex flex-col gap-2">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-base font-semibold text-black dark:text-zinc-50">
                    {job.role}
                  </h3>
                  <span className="shrink-0 text-sm text-zinc-500 dark:text-zinc-400">
                    {job.dates}
                  </span>
                </div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  {job.company}
                </p>
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-base leading-7 text-zinc-600 marker:text-zinc-400 dark:text-zinc-400">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-4">
          <SectionHeading>Education &amp; Certifications</SectionHeading>
          <div className="flex flex-col gap-1">
            <h3 className="text-base font-semibold text-black dark:text-zinc-50">
              Texas State University
            </h3>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
              B.S. Electrical Engineering, Computer Science Concentration;
              Minor in Applied Mathematics &middot; Dec 2015
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-base font-semibold text-black dark:text-zinc-50">
              ITIL Foundation in IT Service Management
            </h3>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Certified Jun 2023
            </p>
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-5">
          <SectionHeading>Technical Toolbox</SectionHeading>
          <div className="flex flex-col gap-4">
            {Object.entries(toolbox).map(([category, items]) => (
              <div key={category} className="flex flex-col gap-2">
                <h3 className="text-base font-semibold text-black dark:text-zinc-50">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-zinc-300 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-3">
          <SectionHeading>Projects &amp; Building</SectionHeading>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            I enjoy building tools and experimenting with technology outside
            of my day-to-day work. My projects typically involve automation,
            infrastructure, networking, APIs, web applications, or solving
            practical problems with software.
          </p>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            My public projects and experiments can be found on{" "}
            <a
              href="https://github.com/ckcompton"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
            >
              GitHub
            </a>
            .
          </p>
        </div>

        <Divider />

        <div className="flex flex-col gap-4">
          <SectionHeading>Currently Exploring</SectionHeading>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            I&rsquo;m continually experimenting with technologies and systems
            that help me better understand how modern infrastructure works.
            Current areas of interest include:
          </p>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {currentlyExploring.map((item) => (
              <li
                key={item}
                className="text-base text-zinc-600 dark:text-zinc-400"
              >
                &bull; {item}
              </li>
            ))}
          </ul>
        </div>

        <Divider />

        <div className="flex flex-col gap-4">
          <SectionHeading>Aviation</SectionHeading>
          <div className="flex flex-col gap-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            <p>Aviation is one of my biggest interests outside of technology.</p>
            <p>
              I&rsquo;m particularly interested in general aviation, aircraft
              systems, avionics, navigation, weather, and the engineering
              behind how aircraft operate.
            </p>
            <p>
              Flying combines many of the things I enjoy most: technology,
              engineering, continuous learning, decision-making, and
              understanding complex systems.
            </p>
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-3">
          <SectionHeading>Skills &amp; Interests</SectionHeading>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-zinc-300 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <Divider />

        <div className="flex flex-col gap-3">
          <SectionHeading>Connect</SectionHeading>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            I&rsquo;m always interested in connecting with people working in
            technology, engineering, infrastructure, observability, and
            aviation.
          </p>
          <div className="flex gap-4 text-base font-medium">
            <a
              href="https://github.com/ckcompton"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/cameroncompton/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
