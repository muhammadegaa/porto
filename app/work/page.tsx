import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export const metadata = {
  title: "Work · Muhammad Ega",
  description:
    "Six years of product and engineering at Jaguar Land Rover, Mekari, Shopee and IBM, and the AI projects I build on my own time.",
}

type Role = {
  role: string
  company: string
  location: string
  period: string
  summary: string
  wins: string[]
}

const roles: Role[] = [
  {
    role: "Product Engineer",
    company: "Jaguar Land Rover",
    location: "Manchester, UK",
    period: "Sep 2024 to Nov 2026",
    summary: "Android engineer and market-requirements owner in the squad behind the connected-vehicle app, released in September 2026.",
    wins: [
      "Delivered market configuration for 62 markets (localised terms, legal documents, address formats), cutting the time to add a market from a full sprint to under a day; recognised by JLR's market delivery lead at the September 2026 launch.",
      "Owned market requirements and developed Android features for the connected-vehicle app: authored three feature modules from scratch and contributed 700+ commits in Kotlin.",
      "Implemented three sign-in methods (passcode, SMS one-time passcode, passkey) and migrated the app to a new identity platform now live in every market.",
      "Built account flows to ensure compliance with data-protection rules across markets, including data-sharing consent when adding a vehicle, and the remove-vehicle and delete-account flows.",
    ],
  },
  {
    role: "Senior Product Manager",
    company: "Mekari",
    location: "Jakarta",
    period: "Sep 2023 to Aug 2024",
    summary:
      "The only product manager on Mekari Sign. Owned the platform, API and AI roadmap and presented it to C-level and VP leadership. Enterprise customers grew from about 200 to 600+ during my time there.",
    wins: [
      "Launched the AI compliance track (eKYC with face-match and liveness checks, certificate issuance and batch signing), reducing median enterprise onboarding from 45 days to 14.",
      "Delivered the developer integration suite (eSignature API, AutoSign and webhooks), used by 78% of enterprise customers; the value of contracts signed through Mekari Sign doubled year on year.",
      "Replaced one-off client builds with self-serve webhooks to enable faster integrations with zero custom engineering per deal; AutoSign allowed automated signing within Indonesian regulations.",
      "Turned new regulation flagged by legal (PSrE certificate rules, UU PDP data protection) into product changes and owned release sign-off: zero API releases rolled back in 12 months; mentored 2 junior PMs.",
      "Launched approval management v1 and ran AI experiments to extend it: signing insights for enterprises to analyse contract activity and automatic detection of document contents to route approvals.",
    ],
  },
  {
    role: "Product Manager",
    company: "Shopee",
    location: "Jakarta",
    period: "Feb 2022 to Sep 2022",
    summary: "Product manager for seller onboarding and retention in Indonesia.",
    wins: [
      "Owned seller onboarding for 2.8M+ sellers: ran cohort analysis to identify the main drop-off (document upload), simplified the flow with the legal team, and lifted monthly new-seller sign-ups by 20%.",
      "Led user research with 50+ top-quartile sellers by GMV; resulting product changes cut support tickets by 32% and raised CSAT from 3.2 to 4.0.",
      "Defined the use case and retention actions for a machine-learning churn-prediction model built with the data science team, cutting seller churn by 18% and retaining an estimated $1.2M GMV.",
    ],
  },
  {
    role: "Software Specialist",
    company: "IBM",
    location: "Jakarta",
    period: "May 2020 to Jan 2022",
    summary: "AI and automation in production for enterprise clients, with a team of four.",
    wins: [
      "Designed and deployed a conversational AI chatbot for COVID-19 exposure tracing, handling 5,000+ daily conversations across 2,000+ enterprise employees.",
      "Built and deployed 8 production RPA systems automating 120+ finance and operations workflows, achieving about 99% uptime.",
      "Led a 4-person team delivering AI and automation solutions for enterprise clients, processing 10,000+ transactions monthly and handling approximately $2.5M in total value.",
      "Built monitoring and alerting for production systems, cutting incident response time by 50%.",
    ],
  },
]

type Project = {
  slug: string
  name: string
  subtitle: string
  liveUrl: string
  highlights: string[]
}

const projects: Project[] = [
  {
    slug: "codehere",
    name: "codehere",
    subtitle: "Verification for AI coding agents. It re-runs the tests an agent says passed and flags every claim that fails.",
    liveUrl: "https://github.com/muhammadegaa/codehere",
    highlights: [
      "Caught 12 of 14 false claims with zero false alarms in a 22-case evaluation.",
      "Published on npm; 10 sign-ups.",
    ],
  },
  {
    slug: "ravenote",
    name: "ravenote",
    subtitle:
      "A Chrome extension that turns lecture videos into study notes, routing each request between on-device Chrome AI, a hosted proxy and the user's own model key.",
    liveUrl: "https://ravenote.xyz",
    highlights: ["Live on the Chrome Web Store.", "Launched with a Stripe Pro tier and a first paying customer."],
  },
  {
    slug: "beeready",
    name: "beeready",
    subtitle: "A voice interview coach that scores mock interviews against official rubrics, built on OpenAI, Whisper and ElevenLabs.",
    liveUrl: "",
    highlights: ["Scoring was calibrated on 50 hand-graded sessions.", "The product is now retired."],
  },
]

export default function WorkPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-16 max-w-5xl">
      <header className="mb-10 sm:mb-14">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Work</h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Six years across product and engineering, and the products I build and launch outside my day job.
        </p>
      </header>

      <section className="mb-14 sm:mb-20">
        <h2 className="font-serif text-xl sm:text-2xl font-bold mb-6">Experience</h2>
        <div className="space-y-4 sm:space-y-5">
          {roles.map((c) => (
            <div key={c.company + c.period} className="rounded-lg border bg-background p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold">
                    {c.role}
                    <span className="font-normal text-muted-foreground"> · {c.company}</span>
                  </h3>
                  <p className="text-xs text-muted-foreground">{c.location}</p>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">{c.period}</p>
              </div>
              <p className="text-sm sm:text-base mb-3 leading-relaxed">{c.summary}</p>
              <ul className="space-y-1.5">
                {c.wins.map((w, i) => (
                  <li key={i} className="text-sm text-muted-foreground leading-relaxed pl-4 relative">
                    <span className="absolute left-0 top-2 w-1 h-1 rounded-full bg-muted-foreground/50" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-xl sm:text-2xl font-bold mb-6">Independent products</h2>
        <div className="grid grid-cols-1 gap-4 sm:gap-5">
          {projects.map((p) => (
            <div key={p.slug} className="rounded-lg border bg-background p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold">{p.name}</h3>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                  >
                    {p.liveUrl.replace(/^https?:\/\//, "")}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <p className="text-sm sm:text-base mb-4 leading-relaxed">{p.subtitle}</p>
              <ul className="space-y-1.5 mb-4">
                {p.highlights.map((h, i) => (
                  <li key={i} className="text-sm text-muted-foreground leading-relaxed pl-4 relative">
                    <span className="absolute left-0 top-2 w-1 h-1 rounded-full bg-muted-foreground/50" />
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href={`/work/${p.slug}`}
                className="text-sm font-medium underline underline-offset-4 hover:text-foreground"
              >
                Details →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
