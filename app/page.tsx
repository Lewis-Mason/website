"use client";

import { FormEvent, useMemo, useState } from "react";

type ContactState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const services = [
  "Decks and integrated outdoor seating",
  "Pergolas and outdoor structures",
  "Picket fencing, gates and boundary details",
  "Landscape-plan carpentry and bespoke features",
  "Trim carpentry, doors, skirtings and renovation detail"
];

const highlights = [
  {
    title: "Outdoor spaces with architectural thinking",
    body:
      "Lewis approaches decks, pergolas and fences as part of the full landscape picture, not just standalone installs."
  },
  {
    title: "Twelve years across trades and site leadership",
    body:
      "With major-project supervision experience, a Cert III in Carpentry, a Cert IV in Building and Construction, and further study underway, every build is backed by real technical judgement."
  },
  {
    title: "Communication that keeps clients calm",
    body:
      "From first walkthrough to daily updates and end-of-job video handovers, clients stay clear on progress, options and next steps."
  }
];

const projectProof = [
  {
    name: "Decking and poolside upgrades",
    detail:
      "Merbau and spotted gum decks, integrated access panels, seating and carefully resolved edges.",
    href: "https://www.instagram.com/p/C0BJo1WrK1Z/"
  },
  {
    name: "Feature fencing and gates",
    detail:
      "Picket fencing, steel-framed gates and finishing details built for durability as much as street appeal.",
    href: "https://www.instagram.com/p/DJah24fzX90/"
  },
  {
    name: "Cladding and exterior detailing",
    detail:
      "Refined material selection, clean lines and thoughtful installation across landscape and renovation work.",
    href: "https://www.instagram.com/reel/C2OASxUhsAR/"
  }
];

const processSteps = [
  "Walk the site, hear the brief, and understand how the space needs to feel and function.",
  "Offer practical options that lift the end result, not just the minimum scope requested.",
  "Quote with detail, explain costs clearly, and work within a realistic budget.",
  "Keep communication consistent throughout the build, including progress updates and video wrap-ups."
];

export default function HomePage() {
  const [contactState, setContactState] = useState<ContactState>({ status: "idle" });

  const buttonLabel = useMemo(() => {
    if (contactState.status === "submitting") {
      return "Sending enquiry...";
    }

    return "Request a quote";
  }, [contactState.status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setContactState({ status: "submitting" });

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      event.currentTarget.reset();
      setContactState({
        status: "success",
        message: data.message || "Thanks, your enquiry has been sent."
      });
    } catch (error) {
      setContactState({
        status: "error",
        message:
          error instanceof Error ? error.message : "Something went wrong while sending your enquiry."
      });
    }
  }

  return (
    <main className="grain overflow-x-hidden">
      <section className="relative isolate px-5 pb-20 pt-6 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[color:var(--line)] pb-5">
          <a className="flex items-center gap-3" href="#top">
            <div className="flex size-14 items-center justify-center rounded-full border border-[color:var(--line)] bg-[color:var(--brand-soft)] text-[0.72rem] font-extrabold tracking-[0.22em] text-[color:var(--brand-deep)]">
              12T
            </div>
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold">12 Trees Carpentry</p>
              <p className="text-sm text-[color:var(--muted)]">Boutique outdoor carpentry for Melbourne homes</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-[color:var(--muted)] md:flex">
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Enquire</a>
          </nav>
        </div>

        <div
          className="mx-auto grid max-w-7xl gap-10 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end"
          id="top"
        >
          <div className="space-y-8">
            <p className="section-label">Trusted through referrals, detail and communication</p>
            <div className="max-w-4xl space-y-6">
              <h1 className="balanced-text font-[family-name:var(--font-display)] text-6xl leading-[0.92] font-semibold tracking-[-0.04em] text-[color:var(--brand-deep)] sm:text-7xl lg:text-[6.4rem]">
                Crafted outdoor carpentry for homes that deserve more than a quick quote.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)] sm:text-xl">
                12 Trees Carpentry creates decks, pergolas, fencing, gates and renovation details for Melbourne
                families who care about finish, feel and long-term quality. Every project is approached with the
                craftsmanship of a carpenter and the eye of a builder who sees the whole space.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                className="inline-flex items-center justify-center rounded-full bg-[color:var(--brand-deep)] px-7 py-4 text-sm font-extrabold uppercase tracking-[0.22em] text-white transition hover:-translate-y-0.5"
                href="#contact"
              >
                Request a quote
              </a>
              <a
                className="inline-flex items-center justify-center rounded-full border border-[color:var(--line)] bg-white/60 px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[color:var(--brand-deep)] transition hover:bg-[color:var(--brand-soft)]"
                href="https://www.instagram.com/twelvetrees.carpentry/"
                rel="noreferrer"
                target="_blank"
              >
                View Instagram
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="panel rounded-[2rem] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--muted)]">Service area</p>
                <p className="mt-3 text-lg font-semibold text-[color:var(--brand-deep)]">Melbourne bayside and surrounds</p>
              </div>
              <div className="panel rounded-[2rem] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--muted)]">Trust marker</p>
                <p className="mt-3 text-lg font-semibold text-[color:var(--brand-deep)]">$10M public liability cover</p>
              </div>
              <div className="panel rounded-[2rem] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--muted)]">ABN</p>
                <p className="mt-3 text-lg font-semibold text-[color:var(--brand-deep)]">87 289 445 119</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="panel relative overflow-hidden rounded-[2.5rem] p-6 sm:p-8">
              <div
                className="absolute inset-x-6 top-6 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, color-mix(in oklab, var(--brand) 28%, white), transparent)"
                }}
              />
              <div className="grid gap-8">
                <div>
                  <p className="section-label">Founder</p>
                  <p className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold text-[color:var(--brand-deep)]">
                    Lewis Mason
                  </p>
                  <p className="mt-3 text-base leading-7 text-[color:var(--muted)]">
                    Founded during COVID after stepping away from a site manager role, 12 Trees brings together
                    large-project experience, boutique craftsmanship and a genuine creative instinct for residential
                    spaces.
                  </p>
                </div>

                <div className="grid gap-3">
                  {highlights.map((item) => (
                    <article className="rounded-[1.6rem] border border-[color:var(--line)] bg-white/70 p-5" key={item.title}>
                      <h2 className="text-lg font-extrabold text-[color:var(--brand-deep)]">{item.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{item.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12" id="services">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="space-y-5">
            <p className="section-label">Services</p>
            <h2 className="balanced-text font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.04em] text-[color:var(--brand-deep)]">
              A boutique outdoor carpentry service, with renovation detail when it matters.
            </h2>
            <p className="max-w-xl text-lg leading-8 text-[color:var(--muted)]">
              The strongest fit is residential outdoor work for families renovating or improving their homes, with
              interior and renovation carpentry available where it supports the bigger picture.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <article className="panel rounded-[2rem] p-6" key={service}>
                <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-semibold text-[color:var(--brand-deep)]">
                  {service}
                </h3>
                <p className="mt-4 text-sm leading-6 text-[color:var(--muted)]">
                  Detail-led planning, quality material choices and solutions that suit the house, the site and the
                  way the family uses the space.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12" id="approach">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="panel rounded-[2.5rem] p-8 sm:p-10">
            <p className="section-label">Why clients choose 12 Trees</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.04em] text-[color:var(--brand-deep)]">
              The difference is in the detail, the context and the communication.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[color:var(--muted)]">
              Lewis is rarely the cheapest quote and that is intentional. The work is shaped by finish quality,
              creative thinking, site awareness and a process that keeps clients informed from first walkthrough to
              final handover.
            </p>
          </div>

          <div className="grid gap-4">
            {processSteps.map((step, index) => (
              <article className="rounded-[2rem] border border-[color:var(--line)] bg-white/65 p-6" key={step}>
                <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[color:var(--muted)]">
                  Step {index + 1}
                </p>
                <p className="mt-3 text-lg leading-7 text-[color:var(--brand-deep)]">{step}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12" id="projects">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-label">Project proof</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.04em] text-[color:var(--brand-deep)]">
                Work that already shows the standard.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
              The Instagram portfolio already tells the right story: durable decks, carefully resolved outdoor details,
              thoughtful cladding and polished fences and gates that elevate the whole frontage.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {projectProof.map((project) => (
              <a
                className="panel group rounded-[2.3rem] p-7 transition hover:-translate-y-1"
                href={project.href}
                key={project.name}
                rel="noreferrer"
                target="_blank"
              >
                <p className="section-label">Instagram feature</p>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-semibold text-[color:var(--brand-deep)]">
                  {project.name}
                </h3>
                <p className="mt-4 text-base leading-7 text-[color:var(--muted)]">{project.detail}</p>
                <p className="mt-8 text-sm font-extrabold uppercase tracking-[0.18em] text-[color:var(--brand)]">
                  View project
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-[2.8rem] border border-[color:var(--line)] bg-[color:var(--brand-deep)] px-8 py-10 text-[color:var(--brand-soft)] shadow-[var(--shadow)] lg:grid-cols-4">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-white/65">Qualifications</p>
            <p className="mt-3 text-xl font-semibold text-white">Cert III Carpentry, Cert IV Building & Construction</p>
          </div>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-white/65">Experience</p>
            <p className="mt-3 text-xl font-semibold text-white">12 years in construction, including site supervision</p>
          </div>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-white/65">Client fit</p>
            <p className="mt-3 text-xl font-semibold text-white">Residential renovations and outdoor improvements</p>
          </div>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-white/65">Working style</p>
            <p className="mt-3 text-xl font-semibold text-white">Refined detail, practical ideas and clear updates</p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 pt-8 sm:px-8 lg:px-12" id="contact">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="space-y-5">
            <p className="section-label">Enquire</p>
            <h2 className="balanced-text font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.04em] text-[color:var(--brand-deep)]">
              Start with the project idea. The right details can come next.
            </h2>
            <p className="text-lg leading-8 text-[color:var(--muted)]">
              Share your suburb, project type and what you are hoping to achieve. If the job is a fit, Lewis can walk
              the site, talk through options and put together a detailed quote that matches the outcome you are after.
            </p>
            <div className="space-y-2 text-base text-[color:var(--muted)]">
              <p>
                Email:{" "}
                <a className="font-bold text-[color:var(--brand-deep)]" href="mailto:Lewis@twelvetreescarpentry.com">
                  Lewis@twelvetreescarpentry.com
                </a>
              </p>
              <p>Bayside and surrounding Melbourne suburbs</p>
              <p>Fully insured with $10 million public liability cover</p>
            </div>
          </div>

          <form className="panel rounded-[2.5rem] p-6 sm:p-8" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-[color:var(--brand-deep)]">
                Name
                <input
                  className="rounded-2xl border border-[color:var(--line)] bg-white px-4 py-3 text-base outline-none transition focus:border-[color:var(--brand)]"
                  name="name"
                  required
                  type="text"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[color:var(--brand-deep)]">
                Suburb
                <input
                  className="rounded-2xl border border-[color:var(--line)] bg-white px-4 py-3 text-base outline-none transition focus:border-[color:var(--brand)]"
                  name="suburb"
                  required
                  type="text"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[color:var(--brand-deep)]">
                Email
                <input
                  className="rounded-2xl border border-[color:var(--line)] bg-white px-4 py-3 text-base outline-none transition focus:border-[color:var(--brand)]"
                  name="email"
                  required
                  type="email"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[color:var(--brand-deep)]">
                Phone
                <input
                  className="rounded-2xl border border-[color:var(--line)] bg-white px-4 py-3 text-base outline-none transition focus:border-[color:var(--brand)]"
                  name="phone"
                  type="tel"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[color:var(--brand-deep)] sm:col-span-2">
                Project type
                <select
                  className="rounded-2xl border border-[color:var(--line)] bg-white px-4 py-3 text-base outline-none transition focus:border-[color:var(--brand)]"
                  defaultValue=""
                  name="projectType"
                  required
                >
                  <option disabled value="">
                    Select a project type
                  </option>
                  <option value="Deck">Deck</option>
                  <option value="Pergola">Pergola</option>
                  <option value="Fencing or gate">Fencing or gate</option>
                  <option value="Landscape carpentry">Landscape carpentry</option>
                  <option value="Renovation carpentry">Renovation carpentry</option>
                  <option value="Something else">Something else</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[color:var(--brand-deep)]">
                Budget
                <input
                  className="rounded-2xl border border-[color:var(--line)] bg-white px-4 py-3 text-base outline-none transition focus:border-[color:var(--brand)]"
                  name="budget"
                  placeholder="Optional"
                  type="text"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[color:var(--brand-deep)]">
                Ideal timing
                <input
                  className="rounded-2xl border border-[color:var(--line)] bg-white px-4 py-3 text-base outline-none transition focus:border-[color:var(--brand)]"
                  name="timing"
                  placeholder="Optional"
                  type="text"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[color:var(--brand-deep)] sm:col-span-2">
                Tell us about the project
                <textarea
                  className="min-h-40 rounded-[1.6rem] border border-[color:var(--line)] bg-white px-4 py-3 text-base outline-none transition focus:border-[color:var(--brand)]"
                  name="message"
                  placeholder="What are you hoping to build, improve or repair?"
                  required
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-sm leading-6 text-[color:var(--muted)]">
                Form submissions are ready to connect to Resend. Once your API key and destination email are added,
                enquiries can land straight in the inbox you choose.
              </p>
              <button
                className="inline-flex items-center justify-center rounded-full bg-[color:var(--brand-deep)] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.2em] text-white disabled:cursor-not-allowed disabled:opacity-70"
                disabled={contactState.status === "submitting"}
                type="submit"
              >
                {buttonLabel}
              </button>
            </div>

            {contactState.status === "success" ? (
              <p className="mt-5 rounded-2xl bg-[color:var(--brand-soft)] px-4 py-3 text-sm font-semibold text-[color:var(--brand-deep)]">
                {contactState.message}
              </p>
            ) : null}

            {contactState.status === "error" ? (
              <p className="mt-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">
                {contactState.message}
              </p>
            ) : null}
          </form>
        </div>
      </section>
    </main>
  );
}
