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
  "Aviation",
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <main className="flex w-full max-w-xl flex-col items-start gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Cameron Compton
          </h1>
          <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">
            Sales Engineer
          </p>
        </div>

        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Sales Engineer with an electrical engineering background and
          experience in observability, infrastructure, automation, and
          networking. I enjoy solving complex technical problems and
          translating technology into practical solutions.
        </p>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Skills &amp; Interests
          </h2>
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
            href="https://linkedin.com/in/cameroncompton"
            target="_blank"
            rel="noopener noreferrer"
            className="text-black underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
          >
            LinkedIn
          </a>
          <a
            href="mailto:cameron.compton6@gmail.com"
            className="text-black underline underline-offset-4 hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
          >
            Email
          </a>
        </div>
      </main>
    </div>
  );
}
