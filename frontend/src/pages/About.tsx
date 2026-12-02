import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import { Lightbulb, Users, Code2, TrendingUp, Sparkles } from "lucide-react";

const About = () => {
  const reasons = [
    {
      number: "01",
      title: "Business-First",
      description: "We start by understanding the business problem.",
      accent: "bg-brand",
    },
    {
      number: "02",
      title: "End-to-End",
      description: "From planning and development to deployment and support.",
      accent: "bg-accent",
    },
    {
      number: "03",
      title: "Transparent",
      description: "Clear communication throughout the project.",
      accent: "bg-cyan-500",
    },
    {
      number: "04",
      title: "Scalable",
      description: "Solutions designed to grow with your business.",
      accent: "bg-brand",
    },
    {
      number: "05",
      title: "Long-Term Support",
      description: "We can continue supporting your technology after launch.",
      accent: "bg-accent",
    },
  ];

  // Six steps matching the homepage
  const processSteps = [
    {
      number: "01",
      title: "Discover",
      description: "Understand your business, goals, and requirements.",
    },
    {
      number: "02",
      title: "Plan",
      description: "Define the scope, features, and approach for the solution.",
    },
    {
      number: "03",
      title: "Design",
      description: "Create a clear and practical design around your needs.",
    },
    {
      number: "04",
      title: "Build",
      description: "Develop the solution using suitable technologies.",
    },
    {
      number: "05",
      title: "Test",
      description: "Check functionality, fix issues, and ensure quality.",
    },
    {
      number: "06",
      title: "Launch",
      description: "Deploy the solution and prepare it for use.",
    },
  ];

  const [activeConcept, setActiveConcept] = useState("Innovation");

  const concepts = {
    Innovation: {
      description: "Turning fresh ideas into practical digital solutions.",
      icon: Lightbulb,
    },
    Collaboration: {
      description: "Working closely with businesses to understand their needs.",
      icon: Users,
    },
    Technology: {
      description: "Using the right technologies to solve real problems.",
      icon: Code2,
    },
    Growth: {
      description:
        "Building scalable solutions that evolve with your business.",
      icon: TrendingUp,
    },
  };

  const ActiveIcon = concepts[activeConcept as keyof typeof concepts].icon;

  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="overflow-hidden border-b border-border bg-[#F1F5FF]">
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-8 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-20">
            {/* LEFT CONTENT */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                ABOUT VIXIT
              </p>

              <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-ink lg:text-5xl">
                Building Practical Technology
                <span className="text-brand"> for Growing Businesses.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-muted lg:text-base">
                Vixit Technologies helps businesses turn ideas, processes, and
                challenges into practical digital solutions across web,
                software, data, automation, and cloud.
              </p>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="absolute h-72 w-72 rounded-full bg-brand/10 blur-3xl" />

              <div className="relative w-full max-w-[520px] overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-[0_25px_60px_rgba(15,23,42,0.08)]">
                {/* TOP */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                      OUR IDENTITY
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-ink">
                      Technology with Purpose.
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Sparkles size={21} />
                  </div>
                </div>

                {/* CENTER */}
                <div className="relative mt-10 flex items-center justify-center">
                  <div className="absolute h-48 w-48 animate-[spin_30s_linear_infinite] rounded-full border border-dashed border-brand/20" />
                  <div className="absolute h-36 w-36 rounded-full border border-brand/10" />

                  {/* ACTIVE CONCEPT */}
                  <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-brand to-accent px-2 text-center text-white shadow-xl shadow-brand/20 transition-all duration-300">
                    <ActiveIcon size={27} />
                    <span className="mt-2 text-xs font-semibold">
                      {activeConcept}
                    </span>
                    <span className="mt-1 text-[9px] text-white/80">
                      VIXIT TECHNOLOGIES
                    </span>
                  </div>

                  {/* CLICKABLE CONCEPTS */}
                  {(
                    [
                      {
                        title: "Innovation",
                        icon: Lightbulb,
                        position: "left-[8%] top-[5%]",
                      },
                      {
                        title: "Collaboration",
                        icon: Users,
                        position: "right-[8%] top-[5%]",
                      },
                      {
                        title: "Technology",
                        icon: Code2,
                        position: "left-[12%] bottom-[2%]",
                      },
                      {
                        title: "Growth",
                        icon: TrendingUp,
                        position: "right-[12%] bottom-[2%]",
                      },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setActiveConcept(item.title)}
                        aria-label={`Show ${item.title}`}
                        aria-pressed={activeConcept === item.title}
                        className={`absolute ${item.position} flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                          activeConcept === item.title
                            ? "border-brand bg-brand text-white shadow-lg shadow-brand/20"
                            : "border-border bg-white text-brand shadow-md"
                        }`}
                      >
                        <Icon size={21} />
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 min-h-[48px] text-center">
                  <p className="text-sm font-semibold text-ink">
                    {activeConcept}
                  </p>
                  <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-muted">
                    {
                      concepts[activeConcept as keyof typeof concepts]
                        .description
                    }
                  </p>
                </div>

                {/* BOTTOM */}
                <div className="mt-10 grid grid-cols-2 gap-3">
                  {[
                    { title: "Innovation", subtitle: "Ideas into solutions" },
                    { title: "Collaboration", subtitle: "Working together" },
                    { title: "Technology", subtitle: "Building with purpose" },
                    { title: "Growth", subtitle: "Creating lasting value" },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl bg-slate-50 p-3"
                    >
                      <p className="text-xs font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[10px] text-muted">
                        {item.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  WHO WE ARE
                </p>

                <h2 className="mt-4 max-w-md text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                  A technology partner focused on useful solutions.
                </h2>

                <div className="mt-6 h-1 w-12 rounded-full bg-brand" />
              </div>

              <div className="space-y-5 lg:col-span-2">
                <p className="max-w-3xl text-sm leading-7 text-muted">
                  Businesses don't always need more technology. They need the
                  right technology to solve a specific problem.
                </p>

                <p className="max-w-3xl text-sm leading-7 text-muted">
                  At Vixit, we focus on understanding the business problem first
                  and then designing a solution around it. From a new website to
                  a custom internal system, dashboard, integration, or automated
                  workflow, our goal is to make technology practical and
                  valuable.
                </p>

                <p className="max-w-3xl text-sm leading-7 text-muted">
                  We work with growing businesses that want a technology partner
                  who can understand their requirements, build the solution, and
                  continue supporting it as their needs evolve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY VIXIT */}
        <section className="border-y border-border bg-surface">
          <div className="mx-auto max-w-[1400px] px-8 py-16 lg:px-12">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  WHY VIXIT
                </p>

                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                  Built around how your
                  <span className="text-brand"> business works.</span>
                </h2>
              </div>

              <p className="max-w-sm text-xs leading-5 text-muted">
                Practical technology, clear communication, and support beyond
                development.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {reasons.map((reason) => (
                <div
                  key={reason.number}
                  className="group min-h-[175px] rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div
                    className={`h-1 w-8 rounded-full ${reason.accent} transition-all duration-300 group-hover:w-12`}
                  />

                  <p className="mt-5 text-[10px] font-semibold tracking-wider text-subtle">
                    {reason.number}
                  </p>

                  <h3 className="mt-3 text-sm font-semibold text-ink">
                    {reason.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-muted">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WORKING PROCESS */}
        <section className="relative z-20 bg-white">
          {/* Decorative accent */}
          <div className="absolute -right-24 top-20 h-64 w-64 rounded-full bg-[#DDD6FE] opacity-40 blur-3xl" />

          <div className="relative mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            <div className="max-w-xl">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-brand">
                HOW WE WORK
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                From Idea to
                <span className="text-accent"> Working Solution.</span>
              </h2>

              <p className="mt-4 text-sm leading-6 text-muted">
                A clear and transparent process that keeps every stage focused
                on your business requirements.
              </p>
            </div>

            <div className="mt-10">
              <div className="relative">
                {/* Line */}
                <div className="absolute left-[7%] right-[7%] top-6 hidden h-px bg-[#BFDBFE] md:block" />

                {/* STEPS */}
                <div className="relative grid gap-8 sm:grid-cols-2 md:grid-cols-6 md:gap-0">
                  {processSteps.map((step, index) => (
                    <div
                      key={step.number}
                      className="group relative z-10 flex flex-col items-center text-center md:px-2"
                    >
                      {/* NUMBER */}
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full bg-white text-xs font-bold shadow-sm ring-4 ring-[#EEF4FF] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110 ${
                          index % 2 === 0
                            ? "text-brand group-hover:bg-brand group-hover:text-white"
                            : "text-accent group-hover:bg-accent group-hover:text-white"
                        }`}
                      >
                        {step.number}
                      </div>

                      {/* TITLE */}
                      <h3
                        className={`mt-4 text-xs font-semibold transition-colors duration-300 ${
                          index % 2 === 0
                            ? "text-[#475569] group-hover:text-brand"
                            : "text-[#475569] group-hover:text-accent"
                        }`}
                      >
                        {step.title}
                      </h3>

                      {/* HOVER DESCRIPTION */}
                      <div className="pointer-events-none absolute left-1/2 top-[78px] z-50 w-48 -translate-x-1/2 translate-y-2 rounded-xl border border-[#DDE5F0] bg-white p-4 text-left opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <p className="text-[11px] leading-5 text-muted">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CTA */}
        <section className="bg-[#EEF4FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-16 lg:px-12">
            <div className="relative overflow-hidden rounded-3xl bg-ink px-7 py-12 text-white lg:px-12 lg:py-14">
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand/20 blur-3xl" />

              <div className="relative grid gap-8 md:grid-cols-[1.5fr_0.5fr] md:items-center">
                {/* LEFT */}
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#94A3B8]">
                    LET&apos;S WORK TOGETHER
                  </p>

                  <h2 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight lg:text-3xl">
                    Have a business challenge
                    <span className="text-[#93C5FD]"> to solve?</span>
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-6 text-[#CBD5E1]">
                    Tell us what you&apos;re building and let&apos;s explore the
                    right technology solution for your business.
                  </p>
                </div>

                {/* RIGHT */}
                <div className="md:flex md:justify-end">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:bg-accent hover:text-white hover:shadow-lg"
                  >
                    Start a Conversation
                    <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default About;
