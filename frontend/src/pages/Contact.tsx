import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import type { CSSProperties } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MdPhone, MdEmail } from "react-icons/md";

const Contact = () => {
  const [phone, setPhone] = useState("");
  const formRef = useRef<HTMLDivElement>(null);
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    setSubmissionStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/xrpqaebw", {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        setPhone("");
        setSubmissionStatus("success");
      } else {
        setSubmissionStatus("error");
      }
    } catch {
      setSubmissionStatus("error");
    }
  };

  const inputStyles =
    "mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/10";

  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="border-b border-border bg-[#F1F5FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-16 lg:px-12 lg:py-20">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
              CONTACT
            </p>

            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-ink lg:text-5xl">
              Let's Start
              <span className="text-brand"> a Conversation.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted lg:text-base">
              Have a question, an early idea, or a business challenge? Tell us
              what's on your mind. Our team is happy to help.
            </p>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1400px] px-8 py-20 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-3">
              {/* INFORMATION */}
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  START A CONVERSATION
                </p>

                <h2 className="mt-4 max-w-md text-2xl font-semibold tracking-tight text-ink lg:text-3xl">
                  We're here to listen and help.
                </h2>

                <div className="mt-6 h-1 w-12 rounded-full bg-brand" />

                <p className="mt-6 max-w-sm text-sm leading-7 text-muted">
                  Whether you're exploring an idea, looking for guidance, or
                  simply have a question, reach out to us. Let's talk about how
                  we can help.
                </p>

                <div className="mt-10 space-y-4">
                  {/* EMAIL */}
                  <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5">
                    <MdEmail className="mt-0.5 text-lg text-brand" />

                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.15em] text-subtle">
                        EMAIL
                      </p>

                      <a
                        href="mailto:vixittechnologies@gmail.com"
                        className="mt-2 block text-sm font-medium text-ink transition-colors hover:text-brand"
                      >
                        vixittechnologies@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* PHONE */}
                  <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5">
                    <MdPhone className="mt-0.5 text-lg text-brand" />

                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.15em] text-subtle">
                        PHONE
                      </p>

                      <a
                        href="tel:+918920319138"
                        className="mt-2 block text-sm font-medium text-ink transition-colors hover:text-brand"
                      >
                        +91 89203 19138
                      </a>
                    </div>
                  </div>

                  {/* RESPONSE */}
                  <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5">
                    <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />

                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.15em] text-subtle">
                        RESPONSE
                      </p>

                      <p className="mt-2 text-sm leading-6 text-muted">
                        We&apos;ll review your requirements and get in touch.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FORM */}
              <div ref={formRef} className="lg:col-span-2">
                {submissionStatus === "success" ? (
                  <div
                    className="flex min-h-[450px] flex-col justify-center rounded-3xl border border-border bg-surface p-8 shadow-sm lg:p-10"
                    role="status"
                    aria-live="polite"
                  >
                    <h2 className="text-2xl font-semibold text-ink">
                      Message sent successfully!
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-muted">
                      Thank you for reaching out to Vixit Technologies. We've
                      received your message and will get back to you soon.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmissionStatus("idle");
                        setPhone("");

                        formRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        });
                      }}
                      className="mt-6 rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent"
                    >
                      Send another message →
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl border border-border bg-surface p-6 shadow-sm lg:p-8"
                  >
                    {/* NAME */}
                    <div>
                      <label
                        htmlFor="name"
                        className="text-xs font-medium text-ink"
                      >
                        Name
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        className={inputStyles}
                      />
                    </div>

                    {/* EMAIL + PHONE */}
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="text-xs font-medium text-ink"
                        >
                          Email
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          className={inputStyles}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="text-xs font-medium text-ink"
                        >
                          Phone
                        </label>

                        <PhoneInput
                          defaultCountry="in"
                          preferredCountries={["in", "us", "gb", "ae"]}
                          value={phone}
                          onChange={setPhone}
                          name="phone"
                          placeholder="Phone number"
                          className="mt-2 w-full"
                          style={
                            {
                              width: "100%",
                              "--react-international-phone-height": "46px",
                              "--react-international-phone-border-radius":
                                "12px",
                              "--react-international-phone-border-color":
                                "#e2e8f0",
                              "--react-international-phone-font-size": "14px",
                            } as CSSProperties
                          }
                          inputClassName="!w-full !text-sm !text-ink"
                        />
                      </div>
                    </div>

                    {/* MESSAGE */}
                    <div className="mt-6">
                      <label
                        htmlFor="message"
                        className="text-xs font-medium text-ink"
                      >
                        Your Message
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        required
                        placeholder="Tell us what's on your mind. How can we help you?"
                        className={`${inputStyles} resize-none`}
                      />
                    </div>

                    {/* SUBMIT */}
                    <div className="mt-7">
                      <button
                        type="submit"
                        disabled={submissionStatus === "sending"}
                        className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-accent hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submissionStatus === "sending"
                          ? "Sending..."
                          : "Send Message →"}
                      </button>
                    </div>

                    {/* ERROR */}
                    {submissionStatus === "error" && (
                      <div
                        role="alert"
                        className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4"
                      >
                        <p className="text-sm text-red-600">
                          Something went wrong. Please try again.
                        </p>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="bg-[#EEF4FF]">
          <div className="mx-auto max-w-[1400px] px-8 py-14 lg:px-12">
            <div className="flex flex-col gap-5 rounded-3xl border border-white/80 bg-white/60 p-7 shadow-sm backdrop-blur-xl md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-accent">
                  VIXIT TECHNOLOGIES
                </p>

                <p className="mt-2 text-sm text-muted">
                  Your Technology Partner for Web, Data & Automation.
                </p>
              </div>

              <Link
                to="/work"
                className="text-sm font-medium text-brand transition-colors hover:text-accent"
              >
                Explore Our Work →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Contact;
