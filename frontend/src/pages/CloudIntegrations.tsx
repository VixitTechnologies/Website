import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";

import {
  MdCloud,
  MdApi,
  MdHub,
  MdPayment,
  MdMessage,
  MdAutoAwesome,
} from "react-icons/md";

const solutions = [
  {
    number: "01",
    title: "Cloud Deployment",
    description:
      "Deploy and configure applications in cloud environments with a focus on reliability and scalability.",
    accent: "bg-brand",
    image: "/images/services/cloud-deployment.jpeg",
  },
  {
    number: "02",
    title: "REST APIs",
    description:
      "Build APIs that allow applications and business systems to communicate securely and efficiently.",
    accent: "bg-accent",
    image: "/images/services/rest-apis.jpeg",
  },
  {
    number: "03",
    title: "Third-Party Integrations",
    description:
      "Connect your applications with the external platforms and services your business depends on.",
    accent: "bg-cyan-500",
    image: "/images/services/third-party-integrations.jpeg",
  },
  {
    number: "04",
    title: "Payment Integration",
    description:
      "Integrate payment providers into websites and applications to support online transactions.",
    accent: "bg-brand",
    image: "/images/services/payment-integration.jpeg",
  },
  {
    number: "05",
    title: "WhatsApp Integration",
    description:
      "Connect business workflows with WhatsApp-based communication and notifications.",
    accent: "bg-accent",
    image: "/images/services/whatsapp-integration.jpeg",
  },
  {
    number: "06",
    title: "AI API Integration",
    description:
      "Integrate AI capabilities into applications through external AI APIs where they provide practical value.",
    accent: "bg-cyan-500",
    image: "/images/services/ai-api-integration.jpeg",
  },
];

const technologies = [
  {
    name: "AWS",
    icon: MdCloud,
    color: "#FF9900",
  },
  {
    name: "Azure",
    icon: MdCloud,
    color: "#0078D4",
  },
  {
    name: "REST APIs",
    icon: MdApi,
    color: "#2563EB",
  },
  {
    name: "Third-Party APIs",
    icon: MdHub,
    color: "#7C3AED",
  },
  {
    name: "Payment Gateways",
    icon: MdPayment,
    color: "#0891B2",
  },
  {
    name: "WhatsApp",
    icon: MdMessage,
    color: "#25D366",
  },
  {
    name: "AI APIs",
    icon: MdAutoAwesome,
    color: "#7C3AED",
  },
  {
    name: "Cloud Deployment",
    icon: MdCloud,
    color: "#2563EB",
  },
  {
    name: "API Integration",
    icon: MdApi,
    color: "#0891B2",
  },
  {
    name: "System Integration",
    icon: MdHub,
    color: "#7C3AED",
  },
];

const CloudIntegrations = () => {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="border-b border-border bg-[#F1F5FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-16 lg:px-12 lg:py-20">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
              CLOUD & INTEGRATIONS
            </p>

            <div className="mt-5 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              {/* LEFT */}
              <div>
                <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-ink lg:text-5xl">
                  Connect Your Systems.
                  <br />
                  <span className="text-brand">
                    Run Your Business Anywhere.
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-muted lg:text-base">
                  We help businesses deploy applications, connect different
                  systems, and integrate the tools they already use through
                  reliable APIs and cloud services.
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
                    src="/images/services/cloud_and_integrations.png"
                    alt="Cloud deployment and system integrations"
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
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="self-start lg:sticky lg:top-28">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  WHAT WE DO
                </p>

                <h2 className="mt-4 max-w-md text-2xl font-semibold leading-tight tracking-tight text-ink lg:text-3xl">
                  Infrastructure and integrations that
                  <span className="text-brand"> keep systems connected.</span>
                </h2>

                <div className="mt-7 flex items-center gap-2">
                  <div className="h-1 w-12 rounded-full bg-brand" />
                  <div className="h-1 w-5 rounded-full bg-accent" />
                </div>

                <p className="mt-6 max-w-md text-sm leading-7 text-muted">
                  We connect applications, cloud environments, payment
                  providers, communication tools, and external services into
                  reliable business workflows, helping your systems work
                  together seamlessly.
                </p>

                <div className="mt-10 rounded-2xl border border-border bg-[#F8FAFC] p-6">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-accent">
                    CONNECTING YOUR BUSINESS
                  </p>

                  <div className="mt-5 space-y-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-xs font-bold text-brand">
                        01
                      </span>
                      <div>
                        <h3 className="text-xs font-semibold text-ink">
                          Reliable Cloud Deployment
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          Deploy applications in cloud environments built around
                          your needs.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-xs font-bold text-accent">
                        02
                      </span>
                      <div>
                        <h3 className="text-xs font-semibold text-ink">
                          Seamless System Integration
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          Connect applications, APIs, and third-party services.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-xs font-bold text-cyan-600">
                        03
                      </span>
                      <div>
                        <h3 className="text-xs font-semibold text-ink">
                          Connected Business Operations
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-muted">
                          Bring business tools and workflows together through
                          integrations.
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

        {/* Technology */}
        <section className="border-y border-border bg-[#F5F7FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            <div className="max-w-xl">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                TECHNOLOGY
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                Tools for building
                <span className="text-brand"> connected systems.</span>
              </h2>

              <p className="mt-4 text-sm leading-6 text-muted">
                We choose cloud platforms, APIs, and integrations based on the
                requirements of the business and the systems involved.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {technologies.map((technology) => {
                const Icon = technology.icon;

                return (
                  <div
                    key={technology.name}
                    className="group flex min-h-[100px] items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className="text-2xl transition-transform duration-300 group-hover:scale-110"
                        color={technology.color}
                      />

                      <span className="text-sm font-medium text-ink transition-colors duration-300 group-hover:text-brand">
                        {technology.name}
                      </span>
                    </div>

                    <span className="h-2 w-2 rounded-full bg-brand transition-transform duration-300 group-hover:scale-125" />
                  </div>
                );
              })}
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
                    LET'S CONNECT YOUR SYSTEMS
                  </p>

                  <h2 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight lg:text-3xl">
                    Make Your Technology
                    <span className="text-brand"> Work Together.</span>
                  </h2>

                  <p className="mt-4 max-w-xl text-sm leading-6 text-[#CBD5E1]">
                    Tell us what systems or services you need to connect, and
                    we'll explore the right integration approach for your
                    business.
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

export default CloudIntegrations;
