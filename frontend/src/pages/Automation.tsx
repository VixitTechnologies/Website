import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";

const solutions = [
  {
    number: "01",
    title: "Excel Automation",
    description:
      "Automate repetitive spreadsheet operations, calculations, formatting, and data processing.",
    accent: "bg-brand",
    image: "/images/services/excel-automation.jpeg",
  },
  {
    number: "02",
    title: "Report Generation",
    description:
      "Generate recurring business reports without manually collecting and formatting data every time.",
    accent: "bg-accent",
    image: "/images/services/report-generation.jpeg",
  },
  {
    number: "03",
    title: "Data Processing",
    description:
      "Automate repetitive data cleaning, transformation, and processing tasks.",
    accent: "bg-cyan-500",
    image: "/images/services/data-processing.jpeg",
  },
  {
    number: "04",
    title: "PDF & Excel Generation",
    description:
      "Automatically generate structured documents, spreadsheets, and business outputs.",
    accent: "bg-brand",
    image: "/images/services/pdf-excel-generation.jpeg",
  },
  {
    number: "05",
    title: "Email Workflows",
    description:
      "Automate recurring email notifications, reports, and business communication workflows.",
    accent: "bg-accent",
    image: "/images/services/email-workflows.jpeg",
  },
  {
    number: "06",
    title: "API Automation",
    description:
      "Connect systems and automate data exchange through APIs and integrations.",
    accent: "bg-cyan-500",
    image: "/images/services/api-automation.jpeg",
  },
  {
    number: "07",
    title: "Scheduled Tasks",
    description: "Run recurring processes automatically on a defined schedule.",
    accent: "bg-brand",
    image: "/images/services/scheduled-tasks.jpeg",
  },
  {
    number: "08",
    title: "Business Workflows",
    description:
      "Replace manual multi-step processes with reliable automated workflows.",
    accent: "bg-accent",
    image: "/images/services/business-workflows.jpeg",
  },
];

const benefits = [
  {
    number: "01",
    title: "Save Time",
    description: "Reduce the time spent on repetitive manual tasks.",
  },
  {
    number: "02",
    title: "Reduce Errors",
    description: "Create consistent processes with less manual intervention.",
  },
  {
    number: "03",
    title: "Scale Processes",
    description:
      "Handle increasing workloads without increasing repetitive effort.",
  },
  {
    number: "04",
    title: "Improve Operations",
    description: "Give teams more time to focus on meaningful business work.",
  },
];

const Automation = () => {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="border-b border-border bg-[#F1F5FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-16 lg:px-12 lg:py-20">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
              AUTOMATION
            </p>

            <div className="mt-5 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              {/* LEFT */}
              <div>
                <h1 className="text-4xl font-semibold leading-tight tracking-tight text-ink lg:text-5xl">
                  Automate Repetitive Work.
                  <br />
                  <span className="text-brand">Focus on What Matters.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-muted lg:text-base">
                  We automate repetitive business processes, data operations,
                  reporting, and workflows to reduce manual effort and improve
                  operational efficiency.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/get-a-quote">
                    Get a Quote
                    <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Button>

                  <Button href="/work" variant="secondary">
                    View Our Work
                    <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Button>
                </div>
              </div>

              {/* IMAGE */}
              <div className="relative flex items-center justify-center lg:justify-end">
                <div className="group w-full max-w-[520px] overflow-hidden rounded-2xl">
                  <img
                    src="/images/services/automation.png"
                    alt="Business process automation"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="self-start lg:sticky lg:top-28">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  WHAT WE AUTOMATE
                </p>

                <h2 className="mt-4 max-w-md text-2xl font-semibold leading-tight tracking-tight text-ink lg:text-3xl">
                  Practical automation for
                  <span className="text-brand">
                    {" "}
                    everyday business processes.
                  </span>
                </h2>

                <div className="mt-7 flex items-center gap-2">
                  <div className="h-1 w-12 rounded-full bg-brand" />
                  <div className="h-1 w-5 rounded-full bg-accent" />
                </div>

                <p className="mt-6 max-w-md text-sm leading-7 text-muted">
                  From repetitive spreadsheet work to connected business
                  workflows, we build automation around how your teams already
                  operate, helping reduce manual effort and keep everyday
                  processes running smoothly.
                </p>

                <div className="mt-10 rounded-2xl border border-border bg-[#F8FAFC] p-6">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-accent">
                    MAKING WORK SIMPLER
                  </p>

                  <div className="mt-5 space-y-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-xs font-bold text-brand">
                        01
                      </span>
                      <div>
                        <h3 className="text-xs font-semibold text-ink">
                          Reduce Repetitive Tasks
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          Automate recurring spreadsheet, data, and document
                          operations.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-xs font-bold text-accent">
                        02
                      </span>
                      <div>
                        <h3 className="text-xs font-semibold text-ink">
                          Connect Business Workflows
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          Link systems and simplify multi-step business
                          processes.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-xs font-bold text-cyan-600">
                        03
                      </span>
                      <div>
                        <h3 className="text-xs font-semibold text-ink">
                          Keep Processes Running
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          Schedule recurring tasks and reduce the need for
                          manual follow-ups.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {solutions.map((solution) => (
                  <div
                    key={solution.number}
                    className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <img
                      src={solution.image}
                      alt={solution.title}
                      className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold tracking-[0.15em] text-subtle">
                          {solution.number}
                        </span>

                        <span
                          className={`h-2 w-2 rounded-full ${solution.accent}`}
                        />
                      </div>

                      <h3 className="mt-6 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                        {solution.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-muted">
                        {solution.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-y border-border bg-[#F5F7FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            <div className="max-w-xl">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                WHY AUTOMATE
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                Less manual work.
                <span className="text-brand"> More room to grow.</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.number}
                  className="group min-h-[170px] rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.15em] text-subtle">
                      {benefit.number}
                    </span>

                    <span
                      className={`h-2 w-2 rounded-full ${
                        index % 3 === 0
                          ? "bg-brand"
                          : index % 3 === 1
                            ? "bg-accent"
                            : "bg-cyan-500"
                      }`}
                    />
                  </div>

                  <h3 className="mt-6 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {benefit.description}
                  </p>
                </div>
              ))}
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
                    STILL DOING IT MANUALLY?
                  </p>

                  <h2 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight lg:text-3xl">
                    Let&apos;s Automate
                    <span className="text-brand"> What Matters.</span>
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-6 text-[#CBD5E1]">
                    Tell us about the repetitive process slowing your team down,
                    and we&apos;ll explore how it can be automated.
                  </p>
                </div>

                {/* RIGHT */}
                <div className="md:flex md:justify-end">
                  <Button href="/contact">
                    Start a Conversation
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

export default Automation;
