import Link from "next/link"
import { ArrowUpRight, Mail } from "lucide-react"

import { TextScramble } from "@/components/ui/text-scramble"
import { ProductCard } from "@/components/ui/product-card"

type Product = {
  slug: string
  name: string
  tagline: string
  url: string
  archetype: string
  status: string
  stack: string[]
  signal: string
}

const products: Product[] = [
  {
    slug: "codehere",
    name: "codehere",
    tagline: "Open-source audit and cost layer for AI coding agents: what each agent did, and what it cost.",
    url: "https://codehere.uk",
    archetype: "AI dev tools / safety",
    status: "Live · npm v1.0",
    stack: ["Claude Agent SDK", "5 agent adapters", "Local-first", "Audit log"],
    signal:
      "v1.0 on npm · 1,371 automated tests · pre-execution safety hook · 9 sign-ups and an inbound sandbox request",
  },
  {
    slug: "ravenote",
    name: "ravenote",
    tagline: "Chrome extension that turns Udemy & YouTube lectures into AI study notes and quizzes.",
    url: "https://ravenote.xyz",
    archetype: "Consumer AI / monetization",
    status: "Live · Chrome Web Store v1.0",
    stack: ["Chrome MV3", "OpenRouter", "Stripe", "Firebase Auth", "Vercel Functions"],
    signal:
      "Live on Chrome Web Store v1.0 · Stripe-backed Pro tier · first paying customer · OpenRouter fallback routing across 4 providers",
  },
  {
    slug: "beeready",
    name: "beeready",
    tagline: "AI voice interview coach scoring candidates against official LPDP / IELTS / TOEFL rubrics.",
    url: "",
    archetype: "Vertical voice AI",
    status: "v1 shipped · sunset",
    stack: ["GPT-4o", "ElevenLabs", "Realtime voice", "Rubric-based evals"],
    signal:
      "3-tier pricing (Rp 10K to 150K) · 4 evaluator personas · instant scoring across Communication / Problem-solving / Leadership dimensions",
  },
  {
    slug: "nectic",
    name: "nectic",
    tagline: "Reads WhatsApp sales conversations and delivers weekly product intelligence to PM teams.",
    url: "https://nectic.xyz",
    archetype: "AI for emerging-market GTM",
    status: "Landing live · relaunch in progress",
    stack: ["WhatsApp Business API", "LLM summarization", "Weekly digest delivery"],
    signal:
      "Addresses a SE-Asia-specific gap: sales runs on WhatsApp, PM teams fly blind. Landing live, early-stage.",
  },
]

const corporate = [
  {
    role: "Product Engineer",
    company: "Jaguar Land Rover",
    period: "2024 to Present",
    location: "Manchester",
    signal: "PM-track engineering on connected-vehicle services. Contributed to the enterprise evaluation of an AI coding tool for a 1,000+ engineer organisation.",
  },
  {
    role: "Senior Product Manager",
    company: "Mekari",
    period: "2023 to 2024",
    location: "Jakarta",
    signal: "AI compliance automation for 600+ enterprise customers. Onboarding 45 days to 14. 78% adoption of the developer integration suite.",
  },
  {
    role: "Product Manager",
    company: "Shopee",
    period: "2022",
    location: "Jakarta",
    signal: "Seller onboarding adopted by 2.8M+ sellers. Churn down 18%. CSAT 3.2 to 4.0.",
  },
  {
    role: "Software Specialist",
    company: "IBM",
    period: "2020 to 2022",
    location: "Jakarta",
    signal: "Led a 4-person AI team. COVID exposure-tracing chatbot, 5,000+ daily conversations, 2,000+ employees.",
  },
]

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="border-b bg-background">
        <div className="container mx-auto px-4 py-16 sm:py-24 max-w-5xl">
          <p className="text-xs sm:text-sm font-medium text-muted-foreground mb-6 tracking-[0.2em] uppercase">
            Muhammad Ega  ·  AI Product Manager
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-8">
            In AI, evals and cost
            <br className="hidden sm:block" />
            are the product.
            <br className="hidden sm:block" />
            <span className="text-muted-foreground">Not the model.</span>
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 max-w-2xl mb-10 leading-relaxed">
            Building codehere and ravenote; shipped and sunset beeready; relaunching nectic.
            Before that, Senior PM at Mekari, shipping AI compliance to 600+ enterprise customers.
            Claude Certified Architect (Anthropic).
            Now at Jaguar Land Rover, closing the systems-engineering gap between PM and shipped AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <Link
              href="/work"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-foreground text-background font-medium hover:opacity-90 transition"
            >
              <TextScramble text="SEE THE WORK" className="text-sm" />
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
            <a
              href="mailto:simatupang.ega@gmail.com?subject=AI%20PM%20role"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-foreground/20 font-medium hover:bg-muted transition"
            >
              <Mail className="mr-2 h-4 w-4" />
              simatupang.ega@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Shipped AI products */}
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-14 sm:py-20 max-w-5xl">
          <div className="mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-2">Shipped AI products</h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Four shipped products across four AI product archetypes. Early-stage and building in public: two live, one sunset, one relaunching.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {products.map((p, i) => (
              <ProductCard key={p.slug} index={i}>
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-serif text-xl font-bold">{p.name}</h3>
                  <span className="text-xs text-muted-foreground uppercase tracking-wide">
                    {p.archetype}
                  </span>
                </div>
                <div className="mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded-full border text-muted-foreground">
                    {/live/i.test(p.status) && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                    )}
                    {p.status}
                  </span>
                </div>
                <p className="text-sm sm:text-base mb-4 leading-relaxed">{p.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] px-2 py-0.5 rounded bg-muted text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{p.signal}</p>
                <div className="mt-auto flex items-center justify-between pt-3 border-t text-sm">
                  <Link
                    href={`/work/${p.slug}`}
                    className="font-medium hover:underline"
                  >
                    Case study{" "}
                    <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                  </Link>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                    >
                      live site
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}
                </div>
              </ProductCard>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate track record */}
      <section className="bg-background">
        <div className="container mx-auto px-4 py-14 sm:py-20 max-w-5xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-2">Corporate PM track record</h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-8">
            Business outcomes from six years in product and engineering across enterprise SaaS, marketplaces, automotive, and enterprise IT.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {corporate.map((c) => (
              <div key={c.company} className="rounded-lg border bg-background p-5">
                <div className="flex items-baseline justify-between mb-1">
                  <div className="font-medium">{c.role}</div>
                  <div className="text-xs text-muted-foreground">{c.period}</div>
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
              Full case studies →
            </Link>
          </div>
        </div>
      </section>

      {/* Contact panel */}
      <section className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-12 sm:py-16 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3">Let&apos;s talk.</h2>
              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                Currently taking conversations about senior AI PM and founding PM roles in the UK,
                EU, the Gulf, and Southeast Asia. Remote also works. Fastest reply is email.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 items-start">
              <a
                href="mailto:simatupang.ega@gmail.com?subject=AI%20PM%20role"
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
