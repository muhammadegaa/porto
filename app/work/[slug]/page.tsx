import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, ChevronLeft } from "lucide-react"

type Section = {
  heading: string
  body: string | string[]
}

type CaseStudy = {
  title: string
  tagline: string
  tldr: string
  archetype: string
  status: string
  liveUrl: string
  role: string
  stack: string[]
  theCall: string
  sections: Section[]
}

const caseStudies: Record<string, CaseStudy> = {
  codehere: {
    title: "codehere",
    tagline:
      "An open-source, local-first audit and cost layer for the AI coding agents a team already uses: what each agent cost, a signed record of what it did, and a safety hook that blocks dangerous commands before they run.",
    archetype: "AI dev tools · safety",
    status: "v1.0 on npm · 9 sign-ups",
    liveUrl: "https://codehere.uk",
    role: "Solo PM + builder, product strategy, PRD, go-to-market",
    tldr: "Started as an AI coding agent with an audit layer; now a vendor-neutral layer across Claude Code, Codex, Aider, Gemini and OpenCode. One npm install, no account. v1.0 on npm with 1,371 automated tests. Early traction: 9 sign-ups and an inbound request for a sandbox setup.",
    stack: [
      "Node/TS CLI + local web UI",
      "Claude Agent SDK (pre-execution hook)",
      "Adapters for Claude Code, Codex, Aider, Gemini, OpenCode",
      "Append-only JSONL audit log",
      "Vercel (landing)",
      "npm distribution",
    ],
    theCall:
      "CLI over IDE extension. Owning the audit layer beats competing on raw coding quality, and a CLI is what an enterprise security review can read in one pass. IDE extension stays on the roadmap once the governance primitive is stable.",
    sections: [
      {
        heading: "The bet",
        body: [
          "Enterprises are replacing junior engineers with AI coding agents, but nobody is shipping the apprenticeship-upgrade path. Meanwhile, DeepMind/MIT (2025) measured 17.2× error amplification in multi-agent systems, and 45% of AI-generated code contains vulnerabilities.",
          "codehere's wedge is not \"another coding agent.\" It's the pre-execution audit layer that every agent will need. We own the governance step, the scanner that runs before an AI write touches disk, and bundle it with a coding agent so developers get the value without an extra tool.",
        ],
      },
      {
        heading: "What it does",
        body: [
          "Tracks sessions across five coding agents and ends the day with one report: what each agent did, what it cost, and a trust score.",
          "For Claude Code, a pre-execution hook checks every Bash, Edit and Write call in under 5 ms, blocks destructive, credential-leak and injection patterns, and appends each decision to a local audit log.",
          "Shared project memory, so switching agents does not mean starting cold. Everything stays on the user's machine.",
        ],
      },
      {
        heading: "PM decisions I'm proud of",
        body: [
          "Changed direction once the market moved. OpenAI and Anthropic now sell enterprise agent platforms, so codehere stopped competing as a coding agent and became the vendor-neutral record for individuals and small teams that run several agents.",
          "Scoped down hard. The original PRD was a full agentic IDE. I cut it to CLI + audit layer because owning one verifiable step beats a half-working competitor to GitHub Copilot.",
          "Wrote a 20-scenario futures analysis (World A–D) to pressure-test positioning: if hyperscalers ship first-party audit, where do we win? If they don't, where do we win? Answer: the \"bring-your-own-agent\" adapter surface where enterprises already have tool proliferation.",
          "Chose Ollama + local SQLite over managed vector DBs. Cost goes to zero on the user side, and enterprises get a story for their security team on day one.",
        ],
      },
      {
        heading: "Tradeoffs I'd revisit",
        body: [
          "Pattern-based scanning has a false-positive ceiling. Next iteration uses an LLM-judge over flagged diffs, but that re-introduces a dependency I initially wanted to avoid.",
          "Multi-provider is a feature for early users and a tax on me. Each provider has different streaming, tool-calling, and error shapes. A thin adapter abstraction paid for itself by v0.3 but slowed v0.1.",
        ],
      },
    ],
  },
  ravenote: {
    title: "ravenote",
    tagline:
      "A Chrome extension that auto-captures lectures from Udemy and YouTube, generates AI study notes, and quizzes you on them. Live on the Chrome Web Store with a Stripe-backed Pro tier.",
    archetype: "Consumer AI · monetization",
    status: "v1.0 live on Chrome Web Store · first paying customer",
    liveUrl: "https://ravenote.xyz",
    role: "Solo PM + builder, product, pricing, backend, GTM",
    tldr: "Chrome extension that turns Udemy and YouTube lectures into AI study notes and quizzes. Free tier is bring-your-own-OpenRouter-key; Pro tier proxies through a backend that reconciles generation cost against Stripe revenue. Live on the Chrome Web Store with a paid tier.",
    stack: [
      "Chrome extension (MV3)",
      "OpenRouter multi-model routing",
      "Stripe subscriptions",
      "Firebase Auth + Firestore",
      "Vercel Functions (backend proxy)",
      "Edge Config (cost tracking)",
    ],
    theCall:
      "Free tier is bring-your-own-OpenRouter-key. It caps viral growth because users need to set up an account elsewhere, but it keeps COGS inside margin from day one. Before external funding that is the correct tradeoff. I would make the same call again.",
    sections: [
      {
        heading: "The problem",
        body: "Self-learners on Udemy and YouTube spend hours in passive video playback. The comprehension wins they want, structured notes, spaced retrieval quizzes, require re-watching and manual effort. Generative models can do this in seconds; nobody had shipped a zero-friction capture loop inside the actual learning surface.",
      },
      {
        heading: "What it does",
        body: [
          "Content scripts on Udemy and YouTube silently capture the lecture transcript as you watch, then one-click generates structured notes (headings, key concepts, summary) and a short recall quiz.",
          "Free tier: 3 lectures/day, bring-your-own OpenRouter key, users own the cost.",
          "Pro tier (Stripe subscription): unlimited generation via our backend proxy that hides the key; we absorb the LLM cost and reconcile against subscription revenue.",
        ],
      },
      {
        heading: "PM decisions I'm proud of",
        body: [
          "Cost-aware routing as a product feature. The backend defaults to Sonnet 4.6 and falls back across Gemini / Qwen / OpenAI via OpenRouter if the primary errors. When Anthropic retires old 3.5 models, our router auto-remaps, zero user-facing break.",
          "Bring-your-own-key for free tier is the anti-VC-burn lever. Free users can't spike our costs; Pro users pay for abstraction (they don't want to manage keys). This kept COGS inside margin from day one.",
          "Webhook-based cost reconciliation. OpenRouter reports actual generation cost ~1s after the response; we store it and reconcile against the Stripe subscription. If a user is in deficit we know which model choices to rebalance.",
        ],
      },
      {
        heading: "Tradeoffs I'd revisit",
        body: [
          "I used Firebase Auth + Firestore because it's the fastest path to production. At scale the cold-start on Vercel Functions + Firestore is visible; a Cloudflare Workers + D1 migration is on the list.",
          "Model choice default is Sonnet 4.6. It's right for quality, but for bullet-style notes a cheaper model with a tighter prompt gets 90% of the win. A/B on the free tier is overdue.",
        ],
      },
    ],
  },
  beeready: {
    title: "beeready",
    tagline:
      "A voice-first AI interview coach for Indonesian scholarship (LPDP, Chevening) and civil-service (CPNS) candidates. GPT-4o + ElevenLabs, scoring against official rubrics.",
    archetype: "Vertical voice AI",
    status: "v1 shipped · sunset after validation",
    liveUrl: "",
    role: "Solo PM + builder, product, evals design, pricing",
    tldr: "Voice AI interview coach scoring candidates against official LPDP, IELTS, and TOEFL rubrics. Chose GPT-4o over Claude because following a 40-row rubric without drifting is the product, not open-ended writing. Shipped with three IDR pricing tiers.",
    stack: [
      "GPT-4o (evaluation + coaching)",
      "ElevenLabs (realtime voice)",
      "Next.js + Vercel",
      "Rubric-based scoring engine",
      "Stripe / local payment rails",
    ],
    theCall:
      "GPT-4o over Claude for evaluation. Claude 3.5/4 wins on open-ended writing; GPT-4o wins on following a 40-row rubric without drifting, which is the thing the product sells. The rubric is the product, not the prose.",
    sections: [
      {
        heading: "The problem",
        body: "LPDP (Indonesia's largest scholarship), Chevening, IELTS/TOEFL, and CPNS (civil service) interviews are high-stakes moments for Indonesian applicants. Practice is expensive, inconsistent, and almost never benchmarked against the actual rubrics real evaluators use. Candidates rehearse with friends and hope.",
      },
      {
        heading: "What it does",
        body: [
          "A realtime voice interview with 4 distinct AI evaluator personas across interview phases (warm-up, behavioral, technical/situational, closing).",
          "Scoring happens against official rubrics: LPDP band descriptors, IELTS band descriptors, TOEFL speaking rubrics. Output dimensions: Communication, Problem-solving, Leadership, with specific evidence pulled from the session transcript.",
          "For professional interviews, a CV-to-JD gap analysis seeds the questions so practice matches the role, not a generic template.",
        ],
      },
      {
        heading: "PM decisions I'm proud of",
        body: [
          "Rubric-first, not LLM-first. The scoring module ingests the actual official rubric as context and has the model produce a score with citations from the transcript. This is the difference between \"fuzzy encouragement\" and \"actionable feedback\", and it's what lets us charge.",
          "GPT-4o over Claude for evaluation. I chose GPT-4o specifically because structured-output reliability and instruction-following under rubric constraints tested better on our golden set. Claude 3.5/4 wins on open-ended writing; GPT-4o wins on \"follow this 40-row rubric without drifting.\"",
          "ElevenLabs over OpenAI realtime. Voice is the product. ElevenLabs' emotional range on Indonesian + English code-switching beats alternatives for the local market, and code-switching is the default in real LPDP interviews.",
          "Pricing in IDR with granularity. Rp 10K single session is lower than a coffee. Rp 28K pack nudges toward commitment. Rp 150K monthly locks in power users. The ladder is designed for the psychology of exam-prep spend, not SaaS.",
        ],
      },
      {
        heading: "Tradeoffs I'd revisit",
        body: [
          "Voice latency is the single biggest UX lever; turn-taking under 800ms is what makes it feel like a real interview. Getting there meant carefully sequencing TTS chunks and accepting slightly worse-quality prosody at the boundaries.",
          "Calibrating the rubric scoring against actual human graders is the next milestone. Right now I sanity-check against my own graded set; scaling this needs partnerships with LPDP-prep tutors.",
        ],
      },
    ],
  },
  nectic: {
    title: "nectic",
    tagline:
      "Reads WhatsApp sales conversations and delivers weekly product intelligence to PM teams. No filters, no drama.",
    archetype: "AI for emerging-market GTM",
    status: "Landing live · relaunch in progress",
    liveUrl: "https://nectic.xyz",
    role: "Solo PM + builder, product, positioning, GTM",
    tldr: "LLM summarization of WhatsApp sales conversations into a weekly product intelligence digest for SE Asia PM teams. Weekly cadence chosen over real-time dashboard because PMs do not need another live feed. Landing live, private-beta pilot work in progress.",
    stack: [
      "WhatsApp Business API (conversation ingestion)",
      "LLM summarization (topic + theme extraction)",
      "Weekly digest delivery (email / Slack)",
      "Next.js + Vercel (landing)",
    ],
    theCall:
      "Weekly digest, not a real-time dashboard. PMs do not need another live feed. A once-a-week signal that actually changes prioritization beats a dashboard that gets ignored after week two. The cadence is the product.",
    sections: [
      {
        heading: "The problem",
        body: "In Southeast Asia, sales happens on WhatsApp. Not Salesforce, not HubSpot. The transcript of what customers are actually objecting to, asking for, and calling broken sits in thousands of private chat threads across the sales team. PM teams at SE Asia companies fly blind because the qualitative signal is trapped in a channel they do not own or read. Regular CRM tooling does not solve this because it assumes the sales conversation is already structured.",
      },
      {
        heading: "What it does",
        body: [
          "Connects to a company's WhatsApp Business account and ingests sales conversations (with consent) into a processing pipeline.",
          "LLM summarization extracts recurring themes: feature requests, objections, competitor mentions, pricing friction, onboarding confusion.",
          "Delivers a weekly product intelligence digest to the PM team by email or Slack. Structured, not a raw dump: top themes, direct customer quotes, week-over-week deltas.",
        ],
      },
      {
        heading: "PM decisions I'm proud of",
        body: [
          "Starting from the user channel, not the PM channel. Most analytics tools assume the data lives somewhere structured. Nectic starts from where the conversation actually happens (WhatsApp) and backs into the structure. That framing is the whole product.",
          "Positioning on weekly digest, not real-time dashboard. PMs do not need another live feed. They need a signal they read once a week that changes how they prioritize. The cadence is the product.",
          "No filters, no drama. Explicit tagline choice. Competing tools summarize conversations into CRM-friendly prose. The signal gets sanitized out. Nectic keeps the raw customer voice in the digest, with citations.",
          "Vertical on SE Asia first. A WhatsApp-first product does not make sense in most Western markets where sales uses email or Salesforce. Picking SE Asia as the wedge is a market-fit bet, not a generic expansion plan.",
        ],
      },
      {
        heading: "Tradeoffs I'd revisit",
        body: [
          "WhatsApp Business API has real limits on scraping at the scale required for enterprise. Getting consent and the right API tier is a GTM problem as much as a technical one.",
          "LLM summarization quality is heavily prompt-dependent. The real product work is not the model choice; it is the rubric for what counts as a theme worth surfacing. That rubric does not exist yet in a calibrated form.",
          "Current state is landing plus positioning. The live product needs a first pilot customer to stress-test the ingestion and digest quality at actual volume. That is the immediate next step.",
        ],
      },
    ],
  },
}

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const cs = caseStudies[params.slug]
  if (!cs) return {}
  return {
    title: `${cs.title}, Case study · Muhammad Ega`,
    description: cs.tagline,
  }
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = caseStudies[params.slug]
  if (!cs) notFound()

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
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="text-xs uppercase tracking-wide text-muted-foreground">
            {cs.archetype}
          </span>
          <span className="text-xs text-muted-foreground">·</span>
          <span className="text-xs text-muted-foreground">{cs.status}</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-4">{cs.title}</h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
          {cs.tagline}
        </p>
        <p className="text-sm sm:text-base leading-relaxed text-foreground bg-muted/40 border-l-2 border-foreground pl-4 py-3 mb-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground block mb-1">
            In one sentence
          </span>
          {cs.tldr}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {cs.liveUrl && (
            <a
              href={cs.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium hover:underline"
            >
              {cs.liveUrl.replace(/^https?:\/\//, "")}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <span className="text-muted-foreground">{cs.role}</span>
        </div>
      </header>

      <section className="mb-12">
        <h2 className="font-serif text-lg font-bold mb-3">Stack</h2>
        <div className="flex flex-wrap gap-1.5">
          {cs.stack.map((s) => (
            <span
              key={s}
              className="text-xs px-2.5 py-1 rounded bg-muted text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="rounded-lg border-l-4 border-foreground bg-muted/40 px-5 py-5 sm:px-6 sm:py-6">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
            The call I&apos;d own
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-foreground">
            {cs.theCall}
          </p>
        </div>
      </section>

      {cs.sections.map((section) => (
        <section key={section.heading} className="mb-10">
          <h2 className="font-serif text-xl sm:text-2xl font-bold mb-4">{section.heading}</h2>
          {Array.isArray(section.body) ? (
            <div className="space-y-4">
              {section.body.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-foreground/90">
                  {p}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-base leading-relaxed text-foreground/90">{section.body}</p>
          )}
        </section>
      ))}

      <section className="mt-16 pt-10 border-t">
        <div className="rounded-lg bg-muted/30 border p-6 sm:p-8">
          <h2 className="font-serif text-xl sm:text-2xl font-bold mb-3">
            Want to talk about {cs.title}?
          </h2>
          <p className="text-base text-foreground/80 leading-relaxed mb-5">
            Currently taking conversations about senior AI PM and founding PM roles in the UK,
            EU, the Gulf, and Southeast Asia. Remote also works. Fastest reply is email.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:simatupang.ega@gmail.com?subject=About%20${encodeURIComponent(cs.title)}`}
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
        <Link
          href="/work"
          className="inline-flex items-center text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          All work
        </Link>
      </footer>
    </article>
  )
}
