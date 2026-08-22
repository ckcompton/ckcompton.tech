const toolbox = {
  "Languages & Scripting": ["Python", "PowerShell", "Bash", "SQL"],
  "Infrastructure & Systems": ["Linux", "Docker", "Git", "Networking"],
  "Integration & Automation": [
    "REST APIs",
    "Infrastructure Automation",
    "Systems Integration",
    "Scripting & Automation",
  ],
  Observability: [
    "Infrastructure Monitoring",
    "Application Monitoring",
    "Network Monitoring",
    "Performance Troubleshooting",
  ],
  Engineering: [
    "Electrical Engineering",
    "Systems Thinking",
    "Technical Troubleshooting",
    "Problem Solving",
  ],
};

const whatIDo = [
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
            Sales Engineer
          </p>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            I bridge the gap between complex technology and real-world
            problems. With a background in electrical engineering and
            hands-on experience across software, infrastructure, networking,
            automation, and observability, I enjoy understanding how systems
            work and helping people find practical solutions.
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
              I&rsquo;m a Sales Engineer with an electrical engineering
              background and a strong interest in software, infrastructure,
              networking, and automation.
            </p>
            <p>
              I enjoy getting hands-on with technology&mdash;whether
              that&rsquo;s working with APIs, writing automation,
              troubleshooting infrastructure, building applications, or
              digging into how a system works.
            </p>
            <p>
              My work combines technical problem-solving with the ability to
              take complicated concepts and make them understandable and
              useful.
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
