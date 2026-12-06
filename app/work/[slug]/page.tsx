import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, ChevronLeft } from "lucide-react"

type Project = {
  title: string
  tagline: string
  status: string
  link: string
  role: string
  what: string[]
  results: string[]
}

const projects: Record<string, Project> = {
  codehere: {
    title: "codehere",
    tagline: "Verification for AI coding agents.",
    status: "On npm",
    link: "https://github.com/muhammadegaa/codehere",
    role: "Independent product: product decisions and build",
    what: [
      "An AI coding agent can report that its tests passed when they didn't. codehere re-runs every test the agent says passed and flags each claim that fails, so a team can check the agent's report before it merges anything.",
      "It's open source and published on npm.",
    ],
    results: [
      "Caught 12 of 14 false claims with zero false alarms in a 22-case evaluation.",
      "10 sign-ups.",
    ],
  },
  ravenote: {
    title: "ravenote",
    tagline: "A Chrome extension that turns lecture videos into study notes.",
    status: "Live on the Chrome Web Store",
    link: "https://ravenote.xyz",
    role: "Independent product: product decisions, build and pricing",
    what: [
      "ravenote builds study notes from lecture videos inside the browser. Each request is routed between on-device Chrome AI, a hosted proxy and the user's own model key for Claude, Gemini or OpenAI.",
    ],
    results: ["Launched with a Stripe Pro tier.", "First paying customer."],
  },
  beeready: {
    title: "beeready",
    tagline: "A voice interview coach scored against official rubrics.",
    status: "Retired",
    link: "",
    role: "Independent product: product decisions, build and evaluation",
    what: [
      "Candidates run a spoken mock interview and get a score against that interview's official rubric. It's built on OpenAI, Whisper and ElevenLabs.",
    ],
    results: ["Scoring was calibrated on 50 hand-graded sessions.", "The product is now retired."],
  },
}

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = projects[params.slug]
  if (!p) return {}
  return {
    title: `${p.title} · Muhammad Ega`,
    description: p.tagline,
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = projects[params.slug]
  if (!p) notFound()

  return (
    <article className="container mx-auto px-4 py-10 sm:py-16 max-w-3xl">
      <Link
        href="/work"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Back to work
      </Link>

      <header className="mb-10 border-b pb-8">
        <p className="text-xs uppercase tracking-wide text-muted-foreground mb-4">{p.status}</p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{p.title}</h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">{p.tagline}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {p.link && (
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium hover:underline"
            >
              {p.link.replace(/^https?:\/\//, "")}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <span className="text-muted-foreground">{p.role}</span>
        </div>
      </header>

      <section className="mb-10">
        <h2 className="font-serif text-xl sm:text-2xl font-bold mb-4">What it does</h2>
        <div className="space-y-4">
          {p.what.map((line, i) => (
            <p key={i} className="text-base leading-relaxed text-foreground/90">
              {line}
            </p>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="font-serif text-xl sm:text-2xl font-bold mb-4">Results</h2>
        <ul className="space-y-2">
          {p.results.map((r, i) => (
            <li key={i} className="text-base leading-relaxed text-foreground/90 pl-4 relative">
              <span className="absolute left-0 top-2.5 w-1 h-1 rounded-full bg-muted-foreground/60" />
              {r}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 pt-10 border-t">
        <div className="rounded-lg bg-muted/30 border p-6 sm:p-8">
          <h2 className="font-serif text-xl sm:text-2xl font-bold mb-3">Contact</h2>
          <p className="text-base text-foreground/80 leading-relaxed mb-5">
            Based in Manchester and open to product roles in the UK, especially platforms, APIs and AI in
            production. Email is the fastest way to reach me.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="mailto:simatupang.ega@gmail.com"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-foreground text-background font-medium hover:opacity-90 transition"
            >
              simatupang.ega@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/mesimatupang"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-foreground/20 font-medium hover:bg-muted transition"
            >
              LinkedIn
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="mt-10 pt-6 flex items-center justify-between text-sm">
        <Link href="/work" className="inline-flex items-center text-muted-foreground hover:text-foreground">
          <ChevronLeft className="h-4 w-4 mr-1" />
          All work
        </Link>
      </footer>
    </article>
  )
}
