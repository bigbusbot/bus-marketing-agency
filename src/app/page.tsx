import Link from "next/link";

const services = [
  {
    title: "Digital Strategy",
    description:
      "Data-driven marketing plans tailored to your business goals and audience.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Brand Identity",
    description:
      "Logos, visual systems, and brand guidelines that make you unforgettable.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: "SEO & Content",
    description:
      "Rank higher and attract the right customers with optimized content.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    title: "Social Media",
    description:
      "Engage your audience with compelling social campaigns across every platform.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    quote:
      "Bus Marketing transformed our online presence. Within three months our leads doubled and our brand finally felt cohesive.",
    name: "Sarah Chen",
    role: "CEO, Bloom & Co",
  },
  {
    quote:
      "Professional, responsive, and genuinely invested in our success. They feel like an extension of our own team.",
    name: "Marcus Rivera",
    role: "Founder, Apex Fitness",
  },
  {
    quote:
      "Their SEO strategy took us from page five to the top three results. The ROI has been incredible.",
    name: "Priya Patel",
    role: "Director, TerraVerde Foods",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Efficient Marketing
            <br />
            <span className="text-accent">That Moves</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            We help ambitious brands grow through data-driven strategy, bold
            creative, and relentless execution.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-3 rounded-md transition-colors"
            >
              Start Your Project
            </Link>
            <Link
              href="/services"
              className="border border-white/30 hover:border-white text-white font-semibold px-8 py-3 rounded-md transition-colors"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              What We Do
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              From strategy to execution, we provide everything your brand needs
              to stand out and scale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-accent mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="text-accent hover:text-accent-dark font-semibold transition-colors"
            >
              View all services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Real results from real partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="border border-gray-200 rounded-lg p-6"
              >
                <p className="text-gray-600 italic leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-semibold text-primary">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-accent py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Grow Your Brand?
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Let&apos;s talk about what we can achieve together.
          </p>
          <Link
            href="/contact"
            className="inline-block mt-8 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-3 rounded-md transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
