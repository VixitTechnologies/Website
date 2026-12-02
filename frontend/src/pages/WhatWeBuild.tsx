import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";
import { useState } from "react";
import {
  Code2,
  Database,
  Workflow,
  BarChart3,
  Cloud,
  Headset,
  Layers3,
  CheckCircle2,
} from "lucide-react";

const solutions = [
  {
    number: "01",
    title: "Business Websites",
    description: "Responsive websites and digital experiences for businesses.",
    service: "Web Development",
    accent: "bg-brand",
    image: "/images/services/web_development.png",
  },
  {
    number: "02",
    title: "Custom Business Software",
    description:
      "Internal tools and applications built around business workflows.",
    service: "Custom Software",
    accent: "bg-accent",
    image: "/images/services/custom_software.png",
  },
  {
    number: "03",
    title: "Dashboards & Reporting",
    description:
      "Interactive dashboards and reporting systems for business data.",
    service: "Data & BI",
    accent: "bg-cyan-500",
    image: "/images/services/data_and_bi.png",
  },
  {
    number: "04",
    title: "Workflow Automation",
    description:
      "Automate repetitive processes, reports, and operational tasks.",
    service: "Automation",
    accent: "bg-brand",
    image: "/images/services/automation.png",
  },
  {
    number: "05",
    title: "System Integrations",
    description:
      "Connect APIs, business platforms, databases, and third-party services.",
    service: "Cloud & Integrations",
    accent: "bg-accent",
    image: "/images/services/cloud_and_integrations.png",
  },
  {
    number: "06",
    title: "Ongoing Technology Support",
    description:
      "Maintenance, improvements, troubleshooting, and technical support.",
    service: "Support & Maintenance",
    accent: "bg-cyan-500",
    image: "/images/services/support_and_maintenance.png",
  },
];

const OurWork = () => {
  const [selectedNode, setSelectedNode] = useState("Vixit Core");

  const nodeDetails: Record<string, string> = {
    "Vixit Core": "Digital solutions designed to work together.",
    Web: "Modern websites and responsive digital experiences.",
    "Data & BI": "Dashboards and reporting that make business data useful.",
    Software: "Custom software built around business requirements.",
    Cloud: "Cloud services and integrations for connected systems.",
    Automation: "Automate repetitive tasks and workflows.",
    Databases: "Structured data storage and reliable data access.",
    Support: "Ongoing maintenance and technical support.",
  };
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="border-b border-border bg-[#F1F5FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-16 lg:px-12 lg:py-20">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
              {/* LEFT */}
              <div className="max-w-2xl">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  WHAT WE BUILD
                </p>

                <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-ink lg:text-5xl">
                  Practical Technology.
                  <br />
                  <span className="text-brand">
                    Business-Focused Solutions.
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-6 text-muted lg:text-base">
                  Our work is currently focused on building practical digital
                  solutions across web, software, data, and automation. Here are
                  the types of systems and platforms we design and build for
                  growing businesses.
                </p>
              </div>

              {/* RIGHT — TECHNOLOGY VISUAL */}
              <div className="relative mx-auto w-full max-w-[560px]">
                {/* Decorative glow */}
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand/10 blur-3xl" />

                <div className="relative overflow-hidden rounded-3xl border border-[#DDE5F0] bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-7">
                  {/* Dashboard header */}
                  <div className="flex items-center justify-between border-b border-border pb-5">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.16em] text-muted">
                        VIXIT TECHNOLOGIES
                      </p>

                      <h2 className="mt-2 text-sm font-semibold text-ink">
                        Solution Architecture
                      </h2>
                    </div>
                  </div>
                  {/* Connected nodes */}
                  <div className="relative mt-6">
                    {/* Connection lines */}
                    <svg
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      viewBox="0 0 300 300"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M150 150 L50 50 M150 150 L250 50 M150 150 L50 150 M150 150 L250 150 M150 150 L50 250 M150 150 L250 250 M150 150 L150 250"
                        stroke="#BFDBFE"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                    </svg>

                    <div className="relative grid grid-cols-3 grid-rows-3 gap-3">
                      {/* Web */}
                      <button
                        type="button"
                        onClick={() => setSelectedNode("Web")}
                        aria-pressed={selectedNode === "Web"}
                        className={`col-start-1 row-start-1 flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 ${
                          selectedNode === "Web"
                            ? "border-brand bg-[#DBEAFE] shadow-md"
                            : "border-[#DBEAFE] bg-[#EFF6FF]"
                        }`}
                      >
                        <Code2 className="h-5 w-5 text-brand" />
                        <span className="mt-2 text-[10px] font-semibold text-ink">
                          Web
                        </span>
                      </button>

                      {/* Data & BI */}
                      <button
                        type="button"
                        onClick={() => setSelectedNode("Data & BI")}
                        aria-pressed={selectedNode === "Data & BI"}
                        className={`col-start-3 row-start-1 flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                          selectedNode === "Data & BI"
                            ? "border-accent bg-[#EDE9FE] shadow-md"
                            : "border-[#EDE9FE] bg-[#F5F3FF]"
                        }`}
                      >
                        <BarChart3 className="h-5 w-5 text-accent" />
                        <span className="mt-2 text-[10px] font-semibold text-ink">
                          Data & BI
                        </span>
                      </button>

                      {/* Custom Software */}
                      <button
                        type="button"
                        onClick={() => setSelectedNode("Software")}
                        aria-pressed={selectedNode === "Software"}
                        className={`col-start-1 row-start-2 flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 ${
                          selectedNode === "Software"
                            ? "border-slate-500 bg-slate-100 shadow-md"
                            : "border-[#DDE5F0] bg-[#F8FAFC]"
                        }`}
                      >
                        <Layers3 className="h-5 w-5 text-slate-600" />
                        <span className="mt-2 text-[10px] font-semibold text-ink">
                          Software
                        </span>
                      </button>

                      {/* Central core */}
                      <button
                        type="button"
                        onClick={() => setSelectedNode("Vixit Core")}
                        aria-pressed={selectedNode === "Vixit Core"}
                        className={`col-start-2 row-start-2 flex min-h-[84px] flex-col items-center justify-center rounded-xl p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 ${
                          selectedNode === "Vixit Core"
                            ? "bg-[#1D4ED8] shadow-lg ring-2 ring-[#93C5FD]"
                            : "bg-ink shadow-lg"
                        }`}
                      >
                        <Workflow className="h-6 w-6 text-[#93C5FD]" />
                        <span className="mt-2 text-[9px] font-semibold tracking-wider text-white">
                          VIXIT CORE
                        </span>
                      </button>

                      {/* Cloud */}
                      <button
                        type="button"
                        onClick={() => setSelectedNode("Cloud")}
                        aria-pressed={selectedNode === "Cloud"}
                        className={`col-start-3 row-start-2 flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                          selectedNode === "Cloud"
                            ? "border-emerald-500 bg-[#D1FAE5] shadow-md"
                            : "border-[#D1FAE5] bg-[#ECFDF5]"
                        }`}
                      >
                        <Cloud className="h-5 w-5 text-emerald-600" />
                        <span className="mt-2 text-[10px] font-semibold text-ink">
                          Cloud
                        </span>
                      </button>

                      {/* Automation */}
                      <button
                        type="button"
                        onClick={() => setSelectedNode("Automation")}
                        aria-pressed={selectedNode === "Automation"}
                        className={`col-start-1 row-start-3 flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 ${
                          selectedNode === "Automation"
                            ? "border-cyan-500 bg-[#CFFAFE] shadow-md"
                            : "border-[#CFFAFE] bg-[#ECFEFF]"
                        }`}
                      >
                        <Workflow className="h-5 w-5 text-cyan-600" />
                        <span className="mt-2 text-[10px] font-semibold text-ink">
                          Automation
                        </span>
                      </button>

                      {/* Databases */}
                      <button
                        type="button"
                        onClick={() => setSelectedNode("Databases")}
                        aria-pressed={selectedNode === "Databases"}
                        className={`col-start-3 row-start-3 flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                          selectedNode === "Databases"
                            ? "border-amber-500 bg-[#FEF3C7] shadow-md"
                            : "border-[#FDE68A] bg-[#FFFBEB]"
                        }`}
                      >
                        <Database className="h-5 w-5 text-amber-600" />
                        <span className="mt-2 text-[10px] font-semibold text-ink">
                          Databases
                        </span>
                      </button>

                      {/* Support */}
                      <button
                        type="button"
                        onClick={() => setSelectedNode("Support")}
                        aria-pressed={selectedNode === "Support"}
                        className={`col-start-2 row-start-3 flex min-h-[84px] flex-col items-center justify-center rounded-xl border p-2 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 ${
                          selectedNode === "Support"
                            ? "border-slate-500 bg-slate-100 shadow-md"
                            : "border-[#E2E8F0] bg-white"
                        }`}
                      >
                        <Headset className="h-5 w-5 text-slate-500" />
                        <span className="mt-2 text-[10px] font-semibold text-ink">
                          Support
                        </span>
                      </button>
                    </div>
                  </div>
                  {/* Selected node details */}
                  <div className="mt-6 rounded-xl border border-border bg-[#F8FAFC] p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE]">
                        <CheckCircle2 className="h-4 w-4 text-brand" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-semibold text-ink">
                            {selectedNode}
                          </p>
                        </div>

                        <p className="mt-1 text-xs leading-5 text-muted">
                          {nodeDetails[selectedNode]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WE BUILD */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            {/* HEADER */}
            <div className="mb-12">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                OUR CAPABILITIES
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                What We Build for
                <span className="text-brand"> Growing Businesses.</span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                Explore the types of digital solutions we can develop to address
                business needs, improve workflows, and support growth.
              </p>
            </div>

            {/* SOLUTION CARDS */}
            <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
              {solutions.map((solution) => (
                <article
                  key={solution.number}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-md lg:p-7"
                >
                  {/* BACKGROUND IMAGE */}
                  <img
                    src={solution.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover opacity-25 transition-all duration-500 group-hover:scale-105 group-hover:opacity-35"
                  />

                  {/* LIGHT OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/75 via-white/65 to-white/55" />
                  {/* CARD CONTENT */}
                  <div className="relative">
                    {/* TOP */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold tracking-[0.15em] text-subtle">
                        {solution.number}
                      </span>

                      <span className="rounded-full border border-border bg-white/80 px-3 py-1.5 text-[9px] font-semibold tracking-[0.1em] text-muted">
                        SOLUTION AREA
                      </span>
                    </div>

                    {/* CONTENT */}
                    <div className="mt-7">
                      <div
                        className={`mb-4 h-1 w-9 rounded-full ${solution.accent}`}
                      />

                      <h3 className="text-lg font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-brand">
                        {solution.title}
                      </h3>

                      <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                        {solution.description}
                      </p>
                    </div>

                    {/* BOTTOM */}
                    <div className="mt-6 border-t border-border pt-4">
                      <p className="text-[10px] font-semibold tracking-[0.12em] text-subtle">
                        SERVICE
                      </p>

                      <p className="mt-1 text-xs font-medium text-ink">
                        {solution.service}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Note */}
        <section className="border-y border-border bg-[#F5F7FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-14 lg:px-12">
            <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-center">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  ABOUT THIS PAGE
                </p>

                <div className="mt-4 h-1 w-10 rounded-full bg-brand" />
              </div>

              <p className="max-w-2xl text-sm leading-7 text-muted">
                These are the solution areas Vixit designs and builds — not
                completed client projects. As we deliver real client work, this
                page will grow to include detailed case studies.
              </p>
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
                    HAVE A PROJECT IN MIND?
                  </p>

                  <h2 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight lg:text-3xl">
                    Let&apos;s build your next solution.
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-6 text-[#CBD5E1]">
                    Tell us about your business challenge, idea, or project and
                    let&apos;s explore what we can build together.
                  </p>
                </div>

                {/* RIGHT */}
                <div className="md:flex md:justify-end">
                  <Button href="/contact">
                    Start a Project
                    <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Button>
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

export default OurWork;
