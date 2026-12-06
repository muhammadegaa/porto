import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

export const metadata = {
  title: "About · Muhammad Ega",
  description:
    "Product manager for platforms, APIs and AI in production, based in Manchester. MSc Human-Computer Interaction, University of Birmingham (Distinction).",
}

const skills = [
  "Roadmaps and prioritisation",
  "Customer discovery and user research",
  "Requirements, user stories and acceptance criteria",
  "Release sign-off and test plans",
  "Public APIs and webhooks",
  "Conversational AI in production",
  "LLM evaluation and rubric scoring",
  "Multi-provider model routing",
  "Chrome extensions (MV3)",
  "Amplitude, Mixpanel",
  "SQL, Python, TypeScript, Kotlin",
  "Jira, Confluence, Figma",
]

const education = [
  {
    school: "University of Birmingham",
    program: "MSc Human-Computer Interaction, Distinction",
    period: "Sep 2022 to Sep 2023",
    location: "Birmingham, UK",
  },
  {
    school: "Padjadjaran University",
    program: "BSc Electrical Engineering (3.42 / 4.00)",
    period: "Aug 2015 to Feb 2019",
    location: "Bandung, Indonesia",
  },
]

const honors = [
  {
    title: "Claude Certified Architect – Foundations",
    org: "Anthropic · March 2026",
    summary:
      "Anthropic's certification on designing Claude-based systems: agentic architectures, tool use, and grounding models in real data.",
    href: "https://verify.skilljar.com/c/8o5njbwqyihb",
  },
  {
    title: "AI Cybersecurity and Governance",
    org: "Columbia+ · October 2026",
    summary:
      "Columbia's certificate on securing AI systems and governing their use in organisations.",
  },
  {
    title: "2nd Prize · Grab Hack for Good 2022",
    org: "Grab × HackerEarth · Team Round Tofu · Grab Traditional Market",
    summary:
      "Predictive modeling and real-time operational data applied to bringing Indonesia's traditional markets onto Grab.",
    href: "https://grabhackforgood.hackerearth.com/community/challenges/hackathon/hackforgood-grab-hackathon-2022/",
  },
  {
    title: "Top 10 at CultivHacktion",
    org: "World Bank × TaniHub · Team Dosirak Tech",
    summary:
      "Patani, a machine learning recommendation system that analyses soil conditions and recommends crop strategies for unused agricultural land.",
    href: "https://www.linkedin.com/posts/at-tanihub-group-we-believe-that-everyones-share-6861497969708015616-W9-M/",
  },
]

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com/in/mesimatupang", icon: Linkedin },
  { name: "GitHub", href: "https://github.com/muhammadegaa", icon: Github },
  {
    name: "Email",
    href: "mailto:simatupang.ega@gmail.com?subject=Hello%20Ega",
    icon: Mail,
  },
]

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-16 max-w-3xl">
      <header className="mb-12">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6">About</h1>
        <div className="space-y-4 text-base sm:text-lg leading-relaxed text-foreground/90">
          <p>
            I&apos;m Ega, a product manager in Manchester. I&apos;ve worked in both product and engineering roles, and
            the decisions I&apos;m proudest of are platform decisions: replacing one-off client builds at Mekari with a
            self-serve API, and taking market rules at Jaguar Land Rover out of the code so a new market no longer
            needs a code change.
          </p>
          <p>
            I started at IBM in Jakarta, running AI and automation in production for enterprise clients. At Shopee, I
            owned seller onboarding for 2.8M+ sellers. At Mekari, I was the only product manager on Mekari Sign, where
            I owned the platform, API and AI roadmap, presented it to C-level and VP leadership, and mentored two
            junior product managers. In 2024, I moved to the UK to join Jaguar Land Rover as a product engineer,
            writing production code for the connected-vehicle app that launched in September 2026.
          </p>
          <p>
            Outside work, I build and launch my own products:{" "}
            <Link href="/work/codehere" className="underline underline-offset-4 font-medium">
              codehere
            </Link>
            ,{" "}
            <Link href="/work/ravenote" className="underline underline-offset-4 font-medium">
              ravenote
            </Link>{" "}
            and{" "}
            <Link href="/work/beeready" className="underline underline-offset-4 font-medium">
              beeready
            </Link>
            .
          </p>
        </div>
      </header>

      <section className="mb-12">
        <h2 className="font-serif text-xl sm:text-2xl font-bold mb-4">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span
              key={s}
              className="text-sm px-3 py-1 rounded-full border text-foreground/80 bg-background"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-serif text-xl sm:text-2xl font-bold mb-4">Education</h2>
        <div className="space-y-4">
          {education.map((e) => (
            <div key={e.school} className="rounded-lg border p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-medium">{e.school}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{e.period}</p>
              </div>
              <p className="text-sm text-muted-foreground">{e.program}</p>
              <p className="text-xs text-muted-foreground">{e.location}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-serif text-xl sm:text-2xl font-bold mb-4">Certifications and honors</h2>
        <div className="space-y-4">
          {honors.map((h) => (
            <div key={h.title} className="rounded-lg border p-4 sm:p-5">
              <p className="font-medium">{h.title}</p>
              <p className="text-sm text-muted-foreground mb-2">{h.org}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{h.summary}</p>
              {h.href && (
                <a
                  href={h.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs underline underline-offset-4 text-muted-foreground hover:text-foreground inline-block mt-2"
                >
                  official results ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-xl sm:text-2xl font-bold mb-4">Contact</h2>
        <div className="flex flex-wrap gap-4">
          {socialLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition"
              >
                <Icon className="h-4 w-4" />
                {link.name}
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}
