import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";

const services = [
  {
    number: "01",
    title: "Website Updates",
    description:
      "Keep website content, features, and dependencies updated as your business evolves.",
    accent: "bg-brand",
    image: "/images/services/website-redesign.jpeg",
  },
  {
    number: "02",
    title: "Bug Fixes",
    description:
      "Identify and resolve technical issues affecting your website or application.",
    accent: "bg-accent",
    image: "/images/services/bug-fixes.jpeg",
  },
  {
    number: "03",
    title: "Performance Improvements",
    description:
      "Improve application performance, responsiveness, and reliability over time.",
    accent: "bg-cyan-500",
    image: "/images/services/performance-improvements.jpeg",
  },
  {
    number: "04",
    title: "Monitoring",
    description:
      "Monitor applications and help identify issues before they become larger operational problems.",
    accent: "bg-brand",
    image: "/images/services/monitoring.jpeg",
  },
  {
    number: "05",
    title: "Technical Support",
    description:
      "Get technical assistance when your team needs help with existing systems.",
    accent: "bg-accent",
    image: "/images/services/technical-support.jpeg",
  },
  {
    number: "06",
    title: "Post-Launch Support",
    description:
      "Continue improving and maintaining your technology after the initial launch.",
    accent: "bg-cyan-500",
    image: "/images/services/post-launch-support.jpeg",
  },
];

const supportModel = [
  {
    number: "01",
    title: "Identify",
    description: "Understand the issue, requirement, or improvement needed.",
  },
  {
    number: "02",
    title: "Resolve",
    description: "Implement the fix, update, or technical improvement.",
  },
  {
    number: "03",
    title: "Maintain",
    description: "Keep the system reliable and ready for future changes.",
  },
];

const SupportMaintenance = () => {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="border-b border-border bg-[#F1F5FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-16 lg:px-12 lg:py-20">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
              SUPPORT & MAINTENANCE
            </p>

            <div className="mt-5 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              {/* LEFT */}
              <div>
                <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-ink lg:text-5xl">
                  Technology That Continues to Work
                  <br />
                  <span className="text-brand">After Launch.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-muted lg:text-base">
                  We provide ongoing technical support, updates, fixes, and
                  maintenance to keep your websites and applications reliable as
                  your business grows.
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
                    src="/images/services/support_and_maintenance.png"
                    alt="Ongoing website and application support and maintenance"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="self-start lg:sticky lg:top-28">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  WHAT WE SUPPORT
                </p>

                <h2 className="mt-4 max-w-md text-2xl font-semibold leading-tight tracking-tight text-ink lg:text-3xl">
                  Ongoing technical support when your business needs it.
                </h2>

                <div className="mt-7 flex items-center gap-2">
                  <div className="h-1 w-12 rounded-full bg-brand" />
                  <div className="h-1 w-5 rounded-full bg-accent" />
                </div>

                <p className="mt-6 max-w-md text-sm leading-7 text-muted">
                  Technology needs attention after launch too. We help keep your
                  websites and applications stable, updated, and ready for what
                  comes next through ongoing maintenance, troubleshooting, and
                  technical assistance.
                </p>

                <div className="mt-10 rounded-2xl border border-border bg-[#F8FAFC] p-6">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-accent">
                    HOW WE KEEP THINGS RUNNING
                  </p>

                  <div className="mt-5 space-y-5">
                    <div className="flex gap-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-sm font-semibold text-brand">
                        01
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-ink">
                          Fix What Needs Attention
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-muted">
                          Identify and resolve bugs, errors, and technical
                          issues.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-sm font-semibold text-accent">
                        02
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-ink">
                          Keep Systems Updated
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-muted">
                          Maintain websites, applications, and dependencies as
                          requirements evolve.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-sm font-semibold text-cyan-600">
                        03
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-ink">
                          Improve Over Time
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-muted">
                          Support performance, reliability, and future
                          improvements.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {services.map((service) => (
                  <div
                    key={service.number}
                    className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold tracking-[0.15em] text-subtle">
                          {service.number}
                        </span>

                        <span
                          className={`h-2 w-2 rounded-full ${service.accent}`}
                        />
                      </div>

                      <h3 className="mt-6 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-muted">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Support Model */}
        <section className="border-y border-border bg-[#F5F7FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            <div className="max-w-xl">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                SUPPORT MODEL
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                A simple approach to
                <span className="text-brand"> ongoing support.</span>
              </h2>

              <p className="mt-4 text-sm leading-6 text-muted">
                From identifying an issue to maintaining the solution, we keep
                the support process straightforward.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {supportModel.map((step, index) => (
                <div
                  key={step.number}
                  className="group min-h-[180px] rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-[0.15em] text-subtle">
                      {step.number}
                    </span>

                    <span
                      className={`h-2 w-2 rounded-full ${
                        index === 0
                          ? "bg-brand"
                          : index === 1
                            ? "bg-accent"
                            : "bg-cyan-500"
                      }`}
                    />
                  </div>

                  <h3 className="mt-7 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {step.description}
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
                    NEED TECHNICAL SUPPORT?
                  </p>

                  <h2 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight lg:text-3xl">
                    Keep your technology running smoothly.
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-6 text-[#CBD5E1]">
                    Tell us what you need help with, and we&apos;ll explore the
                    right support or maintenance approach for your system.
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

export default SupportMaintenance;
