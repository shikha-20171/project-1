import { MobileNav } from "@/components/mobile-nav";

const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#programs", label: "Programmes" },
  { href: "#strengths", label: "Why JG" },
  { href: "#leaders", label: "Leadership" },
  { href: "#campus", label: "Campus" },
  { href: "#partners", label: "Partners" },
  { href: "#admissions", label: "Admissions" },
  { href: "#contact", label: "Contact" },
];

const programs = [
  {
    title: "Undergraduate Pathways",
    description:
      "BBA, B.Com, BCA, B.Tech, law, and future-focused science programmes designed around practical industry relevance.",
  },
  {
    title: "Postgraduate Acceleration",
    description:
      "MBA, MCA, M.Com, IT specialisations, and advanced programmes shaped for leadership, technology, and applied research.",
  },
  {
    title: "Doctoral and Certificate Tracks",
    description:
      "Ph.D. opportunities and emerging-skill certificates in AI-ML, blockchain, cybersecurity, digital marketing, and more.",
  },
];

const highlights = [
  "UGC-approved new-age university",
  "Knowledge beyond books",
  "Industry-relevant curriculum design",
  "Experiential and interdisciplinary learning",
];

const testimonials = [
  {
    quote:
      "The learning environment made every semester feel like building something meaningful, not just earning credits.",
    name: "Aarav Malhotra",
    role: "Computer Science Student",
  },
  {
    quote:
      "From mentorship to campus life, everything felt curated for growth. It was structured, but never rigid.",
    name: "Sana Iqbal",
    role: "School of Management",
  },
  {
    quote:
      "What stood out most was the confidence the ecosystem gave me to experiment, collaborate, and lead.",
    name: "Rhea Kapoor",
    role: "Entrepreneurship Fellow",
  },
];

const stats = [
  { value: "17", label: "colleges in the trust ecosystem" },
  { value: "3", label: "schools managed by ACT" },
  { value: "1965", label: "education legacy foundation" },
];

const strengths = [
  {
    title: "Interdisciplinary Approach",
    description:
      "Students learn across business, computing, law, science, and innovation to solve problems from multiple perspectives.",
  },
  {
    title: "Immersive Learning",
    description:
      "Project exposure, live briefs, and practical delivery help learners turn theory into confident execution.",
  },
  {
    title: "Whole Brain Pedagogy",
    description:
      "The academic environment is shaped to develop technical ability, creativity, and decision-making together.",
  },
  {
    title: "Faculty from Academia and Industry",
    description:
      "Mentorship blends scholarly depth with real-world experience, making learning more current and actionable.",
  },
];

const partnerLogos = [
  { name: "Coding Pro", src: "https://jguni.in/images/coding.png" },
  { name: "IBM", src: "https://jguni.in/images/ibm.png" },
  { name: "ISRO", src: "https://jguni.in/images/isro.png" },
  { name: "SAC", src: "https://jguni.in/images/sac.png" },
  { name: "Yudiz", src: "https://jguni.in/images/yudiz.png" },
  { name: "Aventure", src: "https://jguni.in/images/aventure.png" },
];

const leaders = [
  {
    name: "M.P Chandran",
    role: "President, JG University",
    description:
      "A leadership voice anchored in management, governance, and long-term educational institution building.",
    image: "https://jguni.in/images/m-p-chandran.jpg",
  },
  {
    name: "Dr. CA Achyut Dani",
    role: "Director-General and Provost",
    description:
      "An academic and industry leader with deep expertise in management, commerce, training, and global collaboration.",
    image: "https://jguni.in/images/achyut-dani.jpg",
  },
];

const campusMoments = [
  "Innovation-led classrooms",
  "Collaborative student commons",
  "Industry-facing workshops",
  "Events, clubs, and community life",
];

const campusImages = [
  "https://jguni.in/images/campus/3.jpg",
  "https://jguni.in/images/campus/4.jpg",
  "https://jguni.in/images/campus/5.jpg",
  "https://jguni.in/images/campus/6.jpg",
];

const heroSlides = [
  {
    type: "image" as const,
    src: "https://jguni.in/images/campus/4.jpg",
    alt: "JG University campus environment",
  },
  {
    type: "image" as const,
    src: "https://jguni.in/images/m-p-chandran.jpg",
    alt: "JG University leadership moment",
  },
  {
    type: "message" as const,
    title: "BE FUTURE READY",
    subtitle: "New-age learning, industry-aligned thinking, and a campus built for ambitious students.",
  },
  {
    type: "image" as const,
    src: "https://jguni.in/images/campus/3.jpg",
    alt: "JG University creative campus view",
  },
];

const admissionSteps = [
  "Application for admission",
  "Personal interaction and assessment",
  "Offer of admission",
  "Admission confirmation",
];

export default function Home() {
  return (
    <main id="top" className="overflow-x-hidden">
      <section className="relative isolate min-h-screen pb-20 pt-0">
        <div className="absolute inset-0 -z-30 overflow-hidden bg-ink">
          {heroSlides.map((slide, index) => (
            <div
              key={`${slide.type}-${index}`}
              className="animate-hero-slide absolute inset-0 opacity-0"
              style={{ animationDelay: `${index * 5}s` }}
            >
              {slide.type === "image" ? (
                <>
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.22),rgba(15,23,42,0.52))]" />
                </>
              ) : (
                <div className="relative flex h-full w-full items-center justify-center bg-white">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,0,0,0.1),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(255,0,0,0.1),transparent_24%)]" />
                  <div className="absolute left-0 top-0 h-56 w-56 border border-red-500/20 blur-[1px]" />
                  <div className="absolute bottom-0 right-0 h-56 w-56 border border-red-500/20 blur-[1px]" />
                  <div className="relative px-6 text-center">
                    <p className="font-display text-5xl font-bold tracking-tight text-black sm:text-7xl">
                      BE <span className="text-red-600">FUTURE</span> READY
                    </p>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-black/70">
                      {slide.subtitle}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.16),rgba(15,23,42,0.22)_28%,rgba(15,23,42,0.58))]" />
        </div>
        <div className="section-shell">
          <div className="flex items-center justify-between py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
            <div className="hidden items-center gap-5 md:flex">
              <span>Admission Open 2026</span>
              <span>Ahmedabad Campus</span>
              <span>UGC Approved</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="mailto:admission@jguni.in" className="transition hover:text-white">
                admission@jguni.in
              </a>
              <a
                href="https://jguni.in/contact-us.html"
                className="transition hover:text-white"
              >
                Visit Contact
              </a>
            </div>
          </div>
          <nav className="glass-panel sticky top-4 z-30 relative flex items-center justify-between rounded-full px-5 py-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
                JG
              </div>
              <div>
                <p className="font-display text-lg font-bold">JG University</p>
                <p className="text-sm text-ink/60">Knowledge beyond books</p>
              </div>
            </div>
            <div className="hidden items-center gap-5 text-sm font-medium text-ink/70 xl:flex">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-ink">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <a
                href="#apply"
                className="hidden rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90 md:inline-flex"
              >
                Book a Visit
              </a>
              <MobileNav />
            </div>
          </nav>

          <div className="grid min-h-[calc(100vh-9rem)] items-center gap-14 pb-8 pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:pt-24">
            <div className="max-w-4xl rounded-[2.2rem] border border-white/15 bg-[rgba(15,23,42,0.48)] p-6 shadow-[0_30px_80px_rgba(15,23,42,0.28)] backdrop-blur-md sm:p-8 lg:p-10">
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/90">
                Ahmedabad • Future-ready education
              </span>
              <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-[0.92] text-white sm:text-6xl lg:text-7xl">
                A modern digital home for a new-age university experience.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90 sm:text-xl">
                Reimagined from `jguni.in`, this landing page keeps JG University&apos;s
                academic ambition and tech-driven identity while upgrading the UI with a
                warmer, cleaner, and more engaging student-first experience.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#programs"
                  className="rounded-full bg-coral px-7 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-coral/20 transition hover:-translate-y-0.5"
                >
                  Explore Programs
                </a>
                <a
                  href="#about"
                  className="rounded-full border border-white/28 bg-white/10 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-white/18"
                >
                  Discover the Campus
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl font-bold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm text-white/78">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-10 hidden h-32 w-32 rounded-full bg-gold/30 blur-3xl lg:block" />
              <div className="absolute -right-10 bottom-10 hidden h-36 w-36 rounded-full bg-teal/40 blur-3xl lg:block" />
              <div className="relative rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-card backdrop-blur">
                <div className="relative overflow-hidden rounded-[1.6rem] bg-ink p-6 text-white">
                  <img
                    src="https://jguni.in/images/campus/3.jpg"
                    alt="JG University campus entrance"
                    className="absolute inset-0 h-full w-full object-cover opacity-[0.22]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(15,23,42,0.66),rgba(15,23,42,0.9))]" />
                  <div className="relative">
                  <div className="flex items-center justify-between">
                    <p className="text-sm uppercase tracking-[0.2em] text-white/60">
                      Campus Pulse
                    </p>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                      Live
                    </span>
                  </div>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-white/8 p-5">
                      <p className="text-sm text-white/60">Learning format</p>
                      <p className="mt-3 font-display text-2xl font-bold">
                        Projects, mentorship, exploration
                      </p>
                    </div>
                    <div className="rounded-3xl bg-coral p-5 text-white">
                      <p className="text-sm text-white/75">Admissions window</p>
                      <p className="mt-3 font-display text-2xl font-bold">
                        2026 applications open
                      </p>
                    </div>
                    <div className="rounded-3xl bg-white p-5 text-ink sm:col-span-2">
                      <p className="text-sm text-ink/50">Why it feels different</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {highlights.map((item) => (
                          <div
                            key={item}
                            className="rounded-2xl bg-sand px-4 py-3 text-sm font-medium transition duration-300 hover:-translate-y-1"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_0.9fr]">
                  <div className="rounded-[1.5rem] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/45">
                      Student Journey
                    </p>
                    <div className="mt-5 h-3 rounded-full bg-sand">
                      <div className="h-3 w-[78%] rounded-full bg-[linear-gradient(90deg,#ff6b57,#f6c453,#9fe3d7)]" />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm text-ink/60">
                      <span>Discover</span>
                      <span>Build</span>
                      <span>Launch</span>
                    </div>
                  </div>
                  <div className="animate-float rounded-[1.5rem] bg-gold p-5 text-ink shadow-sm transition duration-300 hover:rotate-[-1deg]">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/50">
                      Next Event
                    </p>
                    <p className="mt-3 font-display text-2xl font-bold">Open House</p>
                    <p className="mt-2 text-sm leading-6 text-ink/75">
                      Meet faculty, explore programmes, and experience a more human
                      admissions journey.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] bg-ink p-8 text-white shadow-card sm:p-10">
            <span className="eyebrow border-white/15 bg-white/10 text-white/75">
              About JG University
            </span>
            <h2 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
              A university brand that should feel ambitious, credible, and welcoming at once.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/72">
              JG University presents itself as a tech-driven, industry-aligned institution
              backed by a long educational legacy. This redesign translates that message
              into a more contemporary experience for prospective students.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              "Clearer visual hierarchy for admissions and programme discovery",
              "Premium typography and color direction for stronger recall",
              "Content blocks that feel lighter, faster, and easier to scan",
              "Responsive layouts that keep the brand expressive on mobile",
            ].map((point) => (
              <div
                key={point}
                className="rounded-[1.75rem] border border-white/70 bg-white/85 p-6 shadow-card"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/40">
                  Design upgrade
                </p>
                <p className="mt-4 text-lg font-semibold leading-8 text-ink">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="py-20">
        <div className="section-shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Programs and pathways</span>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
                Program discovery redesigned to feel sharper, simpler, and more aspirational.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-ink/70">
              The original site has strong breadth. Here, that range is translated into
              curated cards so students can understand the academic ecosystem faster.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {programs.map((program, index) => (
              <article
                key={program.title}
                className={`rounded-[2rem] p-8 shadow-card transition duration-300 hover:-translate-y-2 ${
                  index === 1
                    ? "bg-coral text-white"
                    : index === 2
                      ? "bg-ink text-white"
                      : "border border-white/70 bg-white/90 text-ink"
                }`}
              >
                <p
                  className={`text-sm font-semibold uppercase tracking-[0.18em] ${
                    index === 0 ? "text-ink/45" : "text-white/65"
                  }`}
                >
                  0{index + 1}
                </p>
                <h3 className="mt-6 font-display text-3xl font-bold leading-tight">
                  {program.title}
                </h3>
                <p
                  className={`mt-5 text-base leading-8 ${
                    index === 0 ? "text-ink/68" : "text-white/78"
                  }`}
                >
                  {program.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="strengths" className="py-20">
        <div className="section-shell">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Our strengths</span>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
                The value proposition is now easier to feel at a glance.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-ink/70">
              These strengths are adapted from the existing brand story and reshaped into a
              more contemporary visual system.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {strengths.map((strength) => (
              <article
                key={strength.title}
                className="rounded-[2rem] border border-white/70 bg-white/85 p-7 shadow-card transition duration-300 hover:-translate-y-2"
              >
                <div className="h-12 w-12 rounded-2xl bg-sand" />
                <h3 className="mt-6 font-display text-2xl font-bold leading-tight">
                  {strength.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-ink/68">
                  {strength.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="leaders" className="py-20">
        <div className="section-shell">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Leadership</span>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
                A stronger way to present institutional leadership and trust.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-ink/70">
              The original site features university leaders prominently. This redesign keeps
              that credibility while making the section more editorial and readable.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {leaders.map((leader, index) => (
              <article
                key={leader.name}
                className={`grid gap-6 rounded-[2rem] p-8 shadow-card transition duration-300 hover:-translate-y-2 md:grid-cols-[180px_1fr] ${
                  index === 0
                    ? "border border-white/70 bg-white/90"
                    : "bg-ink text-white"
                }`}
              >
                <div className="overflow-hidden rounded-[1.6rem]">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="h-full min-h-56 w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="font-display text-3xl font-bold">{leader.name}</h3>
                  <p
                    className={`mt-2 text-sm font-semibold uppercase tracking-[0.18em] ${
                      index === 0 ? "text-ink/45" : "text-white/60"
                    }`}
                  >
                    {leader.role}
                  </p>
                  <p
                    className={`mt-5 text-base leading-8 ${
                      index === 0 ? "text-ink/68" : "text-white/78"
                    }`}
                  >
                    {leader.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="stories" className="py-20">
        <div className="section-shell rounded-[2.5rem] border border-white/70 bg-white/85 px-6 py-10 shadow-card sm:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="eyebrow">Student voices</span>
              <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
                Testimonials that feel personal, not generic.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-ink/70">
              A warmer testimonial layout helps the brand feel credible while still staying
              approachable.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="rounded-[1.8rem] border border-ink/8 bg-sand/65 p-7"
              >
                <blockquote className="text-lg leading-8 text-ink/80">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-8">
                  <p className="font-display text-xl font-bold">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-ink/60">{testimonial.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="campus" className="py-20">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2.4rem] bg-ink p-8 text-white shadow-card sm:p-10">
            <span className="eyebrow border-white/15 bg-white/10 text-white/75">
              Campus life
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
              A campus section that feels alive even before real photography is added.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/72">
              This block is designed so real campus images can be plugged in later, while
              still presenting a strong visual story in the current assignment version.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {campusMoments.map((moment, index) => (
              <div
                key={moment}
                className={`group relative min-h-52 overflow-hidden rounded-[2rem] p-6 shadow-card ${
                  index % 2 === 0
                    ? "bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(248,239,229,0.95))]"
                    : "bg-[linear-gradient(180deg,rgba(159,227,215,0.45),rgba(255,255,255,0.9))]"
                }`}
              >
                <img
                  src={campusImages[index]}
                  alt={moment}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.18),rgba(15,23,42,0.68))]" />
                <div className="relative flex h-full flex-col justify-between rounded-[1.5rem] border border-white/20 p-5 text-white">
                  <span className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">
                    Campus highlight
                  </span>
                  <p className="max-w-xs font-display text-3xl font-bold leading-tight text-white">
                    {moment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/80 py-8 shadow-card">
          <div className="px-6 sm:px-10">
            <span className="eyebrow">Campus gallery</span>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
              Real JG University visuals, presented with motion and breathing space.
            </h2>
          </div>
          <div className="mt-10 flex gap-5 px-6 animate-marquee sm:px-10">
            {[...campusImages, ...campusImages].map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="h-64 min-w-[20rem] overflow-hidden rounded-[2rem] shadow-card sm:h-72 sm:min-w-[24rem]"
              >
                <img
                  src={image}
                  alt={`JG University gallery ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="partners" className="py-20">
        <div className="section-shell rounded-[2.4rem] border border-white/70 bg-white/80 p-8 shadow-card sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="eyebrow">Industry ecosystem</span>
              <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
                A cleaner showcase for academic and industry partners.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-ink/70">
              The original website highlights recognisable partner names. This treatment
              gives them more space and polish without visual clutter.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partnerLogos.map((partner) => (
              <div
                key={partner.name}
                className="flex min-h-24 items-center justify-center rounded-[1.5rem] border border-ink/8 bg-sand/70 px-4 transition duration-300 hover:-translate-y-1"
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="max-h-12 w-auto object-contain grayscale transition duration-300 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="admissions" className="py-20">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden rounded-[2.4rem] border border-white/70 bg-white/80 p-8 shadow-card sm:p-10">
            <img
              src="https://jguni.in/images/campus/5.jpg"
              alt="Admissions visual"
              className="absolute inset-0 h-full w-full object-cover opacity-[0.18]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(248,239,229,0.96))]" />
            <div className="relative">
              <span className="eyebrow">Admission process</span>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
                The admissions journey now feels guided instead of overwhelming.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-ink/72">
                Inspired by the process shared on `jguni.in`, this version turns admissions
                into a clear visual sequence that feels easier to trust and follow.
              </p>
            </div>
          </div>
          <div className="grid gap-4">
            {admissionSteps.map((step, index) => (
              <div
                key={step}
                className="group flex items-start gap-5 rounded-[1.8rem] border border-white/70 bg-white/85 p-6 shadow-card transition duration-300 hover:-translate-y-1"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-3xl bg-ink text-lg font-bold text-white transition duration-300 group-hover:bg-coral">
                  0{index + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/40">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">{step}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="pb-24 pt-4">
        <div className="section-shell">
          <div className="relative overflow-hidden rounded-[2.8rem] bg-ink px-6 py-12 text-white shadow-card sm:px-10 lg:px-14 lg:py-16">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,107,87,0.18),transparent_30%,rgba(246,196,83,0.14),transparent_72%,rgba(159,227,215,0.16))] bg-[length:200%_100%] animate-shimmer" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <span className="eyebrow border-white/15 bg-white/10 text-white/75">
                  Ready to apply
                </span>
                <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
                  Let the first digital impression feel as strong as the institution behind it.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/72">
                  The page is now positioned to support admissions, storytelling, programme
                  visibility, and university branding in a more modern way.
                </p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
                <div className="grid gap-4">
                  <input
                    type="text"
                    placeholder="Your name"
                    className="rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-sm text-ink outline-none placeholder:text-ink/35"
                  />
                  <input
                    type="email"
                    placeholder="Email address"
                    className="rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-sm text-ink outline-none placeholder:text-ink/35"
                  />
                  <select className="rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-sm text-ink outline-none">
                    <option>Interested programme</option>
                    <option>Undergraduate</option>
                    <option>Postgraduate</option>
                    <option>Doctoral</option>
                    <option>Certificate course</option>
                  </select>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href="mailto:admissions@example.edu"
                      className="rounded-full bg-white px-7 py-4 text-center text-sm font-semibold text-ink transition hover:bg-sand"
                    >
                      Start Your Application
                    </a>
                    <a
                      href="#top"
                      className="rounded-full border border-white/20 px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      Back to Top
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="pb-16 pt-4">
        <div className="section-shell grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-card">
            <span className="eyebrow">Contact</span>
            <h2 className="mt-5 font-display text-4xl font-bold">Connect with JG University</h2>
            <div className="mt-6 space-y-3 text-base leading-8 text-ink/72">
              <p>Main Campus: ASIA Campus, Drive In Rd, Thaltej, Ahmedabad-380054</p>
              <p>Email: admission@jguni.in</p>
              <p>General Queries: connect@jguni.in</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] shadow-card">
            <img
              src="https://jguni.in/images/campus/4.jpg"
              alt="JG University campus"
              className="h-full min-h-80 w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10 py-8">
        <div className="section-shell flex flex-col gap-3 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between">
          <p>JG University landing page concept built with Next.js and Tailwind CSS.</p>
          <p>Redesigned from jguni.in with a more modern, student-first visual experience.</p>
        </div>
      </footer>
    </main>
  );
}
