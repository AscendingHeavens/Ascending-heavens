"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Compass,
  Landmark,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useContact } from "@/components/ContactProvider";

const deliverables = [
  {
    number: "01",
    title: "A dedicated digital presence",
    description:
      "A central online destination introducing the temple and helping visitors explore its history, traditions, and visitor information.",
    icon: Landmark,
  },
  {
    number: "02",
    title: "History and heritage",
    description:
      "Dedicated space for historical and spiritual context, heritage content, architectural details, and the heritage gallery.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Timings and festivals",
    description:
      "Separate sections for worship timings, the daily schedule, festival listings, dates, and related rituals.",
    icon: Clock3,
  },
  {
    number: "04",
    title: "Contact and visitor information",
    description:
      "Published contact details, an enquiry form, and useful information to help visitors plan their visit or get in touch.",
    icon: MessageCircle,
  },
];

const outcomes = [
  "A single place to explore the temple’s history and visitor information.",
  "Clear information architecture across heritage, timings, festivals, and contact details.",
  "Accessible enquiry channels through published contact information and a contact form.",
  "A dedicated online space for the temple’s heritage and cultural content.",
];

export default function SriSaptakotishwarCaseStudyPage() {
  const { open } = useContact();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-13rem] h-[42rem] w-[70rem] -translate-x-1/2 rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(168,85,247,0.22) 0%, rgba(168,85,247,0.09) 38%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_20%,black_20%,transparent_78%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 lg:px-10 lg:pt-36">
        {/* Back link */}
        <motion.a
          href="/case-studies"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All case studies
        </motion.a>

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="relative"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/65 sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            Case study · Website design & development
          </div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-medium tracking-wide text-purple-300">
                Sri Saptakotishwar Temple · Narve, Goa
              </p>
              <h1 className="max-w-4xl text-[clamp(2.65rem,7vw,5.8rem)] font-medium leading-[0.98] tracking-[-0.055em]">
                Bringing heritage
                <br />
                <span className="text-white/45">and devotion online.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
                We built and delivered a dedicated website that brings the
                temple’s story, worship timings, festival information, and
                visitor resources together in one clear digital experience.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://srisaptakotishwar.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
                >
                  Visit live website
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={() => open("case-study")}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 text-sm text-white/80 transition-colors hover:bg-white/[0.07] hover:text-white"
                >
                  Discuss a project
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                  Project type
                </p>
                <p className="mt-2 text-sm font-medium text-white/90">
                  Temple website
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl">
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                  Status
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-white/90">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  Delivered
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Project summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.65 }}
          className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3"
        >
          <div className="bg-[#090909] p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-white/40">Client</p>
            <p className="mt-2 text-sm text-white/85">Sri Saptakotishwar Temple</p>
          </div>
          <div className="bg-[#090909] p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-white/40">Focus</p>
            <p className="mt-2 text-sm text-white/85">Heritage & visitor information</p>
          </div>
          <div className="bg-[#090909] p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-white/40">Delivered by</p>
            <p className="mt-2 text-sm text-white/85">Ascending Heavens</p>
          </div>
        </motion.div>

        {/* Overview and challenge */}
        <section className="mt-24 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-300">01 / Context</p>
            <h2 className="mt-4 max-w-sm text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
              A digital home for a place of heritage.
            </h2>
          </div>
          <div className="space-y-5 text-[15px] leading-7 text-white/60 sm:text-base sm:leading-8">
            <p>
              A temple website needs to do more than introduce a place of
              worship. It should help people understand its significance, find
              essential details, explore traditions, and plan a visit.
            </p>
            <p>
              The experience needed to bring historical and spiritual context,
              worship timings, festival information, and contact options
              together without making visitors search across disconnected
              sources.
            </p>
            <p>
              Our focus was to give each type of information a clear place and
              create a straightforward route from learning about the temple to
              finding practical visitor details.
            </p>
          </div>
        </section>

        {/* Approach */}
        <section className="mt-20 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-300">02 / Approach</p>
            <h2 className="mt-4 max-w-sm text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
              Structure the experience around visitors.
            </h2>
          </div>
          <div className="space-y-5 text-[15px] leading-7 text-white/60 sm:text-base sm:leading-8">
            <p>
              We organized the website around the questions visitors are most
              likely to have. Dedicated sections separate the temple’s story
              from practical details, while keeping the overall experience
              connected and easy to explore.
            </p>
            <p>
              This information-first approach gives heritage content room to be
              explored and makes everyday details—such as timings, festivals,
              and contact information—easy to locate.
            </p>
          </div>
        </section>

        {/* Deliverables */}
        <section className="mt-20 border-t border-white/10 pt-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-300">03 / What we delivered</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
                The essentials, brought together.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/45">
              A set of focused sections designed to make the temple’s history
              and practical visitor information easier to navigate.
            </p>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            {deliverables.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors hover:border-purple-300/25 hover:bg-white/[0.045] sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-purple-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-white/25">{item.number}</span>
                  </div>
                  <h3 className="mt-7 text-lg font-medium tracking-tight text-white/90">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/55">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Outcome */}
        <section className="mt-20 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-300">04 / Outcome</p>
            <h2 className="mt-4 max-w-sm text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
              One destination. Clearer access to information.
            </h2>
          </div>
          <div>
            <p className="mb-7 text-[15px] leading-7 text-white/60 sm:text-base sm:leading-8">
              The delivered website brings the temple’s key information into a
              single online destination. It provides a structured way to explore
              heritage content, find visitor details, and contact the temple.
            </p>
            <ul className="space-y-4">
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 text-sm leading-6 text-white/70 sm:text-[15px]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-300" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-xs leading-5 text-white/35">
              This case study describes the delivered website and its available
              content. No traffic, conversion, or engagement metrics are claimed.
            </p>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="relative mt-24 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0b] px-6 py-12 sm:px-10 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-40 h-[25rem] w-[25rem] rounded-full blur-[80px]"
            style={{ background: "rgba(168,85,247,0.18)" }}
          />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-purple-200">
              <Sparkles className="h-4 w-4" />
              Have a project in mind?
            </div>
            <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">
              Let’s build something meaningful.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              From focused websites to ambitious digital products, Ascending
              Heavens helps turn ideas into useful digital experiences.
            </p>
            <button
              type="button"
              onClick={() => open("case-study-cta")}
              className="group mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </section>

        <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Ascending Heavens</span>
          <a
            href="https://srisaptakotishwar.org/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white/70"
          >
            srisaptakotishwar.org <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </footer>
      </div>
    </main>
  );
}
