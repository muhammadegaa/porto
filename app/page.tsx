import Link from "next/link"
import { ArrowUpRight, Mail } from "lucide-react"

type Project = {
  slug: string
  name: string
  tagline: string
  url: string
  linkLabel: string
  status: string
  result: string
}

const projects: Project[] = [
  {
    slug: "codehere",
    name: "codehere",
    tagline: "Verification for AI coding agents. It re-runs the tests an agent says passed and flags every claim that fails.",
    url: "https://github.com/muhammadegaa/codehere",
    linkLabel: "GitHub",
    status: "On npm",
    result: "Caught 12 of 14 false claims with zero false alarms in a 22-case evaluation. Published on npm.",
  },
  {
    slug: "ravenote",
    name: "ravenote",
    tagline:
      "A Chrome extension that turns lecture videos into study notes, routing each request between on-device Chrome AI, a hosted proxy and the user's own model key.",
    url: "https://ravenote.xyz",
    linkLabel: "ravenote.xyz",
    status: "Live on the Chrome Web Store",
    result: "Launched with a Stripe Pro tier and a first paying customer.",
  },
  {
    slug: "beeready",
    name: "beeready",
    tagline: "A voice interview coach that scores mock interviews against official rubrics, built on OpenAI, Whisper and ElevenLabs.",
    url: "",
    linkLabel: "",
    status: "Retired",
    result: "Scoring was calibrated on 50 hand-graded sessions; the product is now retired.",
  },
]

const roles = [
  {
    role: "Product Engineer",
    company: "Jaguar Land Rover",
    period: "2024 to Nov 2026",
    location: "Manchester",
    signal:
      "Moved market rules for 62 markets into configuration, so adding a market dropped from a full sprint to under a day. Contributed 700+ Kotlin commits to the connected-vehicle app, launched in September 2026.",
  },
  {
    role: "Senior Product Manager",
    company: "Mekari",
    period: "2023 to 2024",
    location: "Jakarta",
    signal:
      "Only product manager on a B2B platform with 600+ enterprise customers. Median onboarding fell from 45 days to 14, 78% of customers adopted the API and webhook suite, and contract value signed through the product doubled year on year.",
  },
  {
    role: "Product Manager",
    company: "Shopee",
    period: "2022",
    location: "Jakarta",
    signal: "Owned onboarding for 2.8M+ sellers and lifted monthly sign-ups by 20%. Put a churn model into use with data science, cutting seller churn by 18%.",
  },
  {
    role: "Software Specialist",
    company: "IBM",
    period: "2020 to 2022",
    location: "Jakarta",
    signal:
      "Ran AI and automation in production for enterprise clients, including a chatbot handling 5,000+ conversations a day and 8 RPA systems covering 120+ workflows. Led a team of four.",
  },
]

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="border-b bg-background">
        <div className="container mx-auto px-4 py-16 sm:py-24 max-w-5xl">
          <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-6 tracking-[0.2em] uppercase">
            Muhammad Ega · Product Manager · Manchester
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-8 max-w-4xl">
            Product manager for platforms, APIs and AI in production.
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 max-w-2xl mb-10 leading-relaxed">
            I&apos;ve spent six years across product and engineering. As the only product manager on Mekari Sign, I
            owned the platform and API roadmap for 600+ enterprise customers, cut median onboarding from 45 days to
            14, and worked with sales to turn an e-signature tool into a contract-management product. At Jaguar Land
            Rover, I wrote production code for the connected-vehicle app and moved market rules for 62 markets out of
            code and into configuration.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <Link
              href="/work"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-foreground text-background font-medium hover:opacity-90 transition"
            >
              See the work
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
            <a
              href="mailto:simatupang.ega@gmail.com"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-foreground/20 font-medium hover:bg-muted transition"
            >
              <Mail className="mr-2 h-4 w-4" />
              simatupang.ega@gmail.com
            </a>
          </div>
        </div>
      </section>

      <section className="border-b bg-background">
        <div className="container mx-auto px-4 py-14 sm:py-20 max-w-5xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-2">Experience</h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-8">
            Six years across product and engineering.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {roles.map((c) => (
              <div key={c.company} className="rounded-lg border bg-background p-5">
                <div className="flex items-baseline justify-between gap-3 mb-1">
                  <div className="font-medium">{c.role}</div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap">{c.period}</div>
                </div>
                <div className="text-sm text-muted-foreground mb-3">
                  {c.company} · {c.location}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed">{c.signal}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-sm">
            <Link href="/work" className="underline underline-offset-4 font-medium">
              Full experience →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-14 sm:py-20 max-w-5xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-2">Independent products</h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-8">Designed, built and launched outside my day job.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map((p) => (
              <div key={p.slug} className="rounded-lg border bg-background p-5 flex flex-col">
                <h3 className="font-serif text-xl font-bold mb-1">{p.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{p.status}</p>
                <p className="text-sm leading-relaxed mb-3">{p.tagline}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.result}</p>
                <div className="mt-auto flex items-center justify-between pt-3 border-t text-sm">
                  <Link href={`/work/${p.slug}`} className="font-medium hover:underline">
                    Details →
                  </Link>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                    >
                      {p.linkLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container mx-auto px-4 py-12 sm:py-16 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3">Contact</h2>
              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                Based in Manchester and open to product roles in the UK, especially platforms, APIs and AI in
                production. Email is the fastest way to reach me.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 items-start">
              <a
                href="mailto:simatupang.ega@gmail.com"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-foreground text-background font-medium hover:opacity-90 transition"
              >
                <Mail className="mr-2 h-4 w-4" />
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
        </div>
      </section>
    </div>
  )
}
