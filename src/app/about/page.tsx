import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Bus Marketing Agency",
  description:
    "Learn about Bus Marketing Agency — our story, our values, and the team behind the results.",
};

const team = [
  {
    name: "Jordan Ellis",
    role: "Founder & CEO",
    bio: "15+ years in brand strategy. Previously led marketing at two Y Combinator startups before founding Bus Marketing.",
  },
  {
    name: "Maya Okonkwo",
    role: "Creative Director",
    bio: "Award-winning designer with a passion for visual storytelling. Leads our branding and design practice.",
  },
  {
    name: "Liam Park",
    role: "Head of Digital",
    bio: "SEO and paid media specialist who has managed over $20M in ad spend across B2B and DTC brands.",
  },
  {
    name: "Aisha Rahman",
    role: "Content Strategist",
    bio: "Former journalist turned marketer. Crafts content strategies that educate, engage, and convert.",
  },
];

const values = [
  {
    title: "Results First",
    description:
      "Every decision is backed by data and tied to a measurable outcome. We don't do vanity metrics.",
  },
  {
    title: "Radical Transparency",
    description:
      "You'll always know where your budget goes and what it's doing. No black boxes.",
  },
  {
    title: "Partnership Mindset",
    description:
      "We succeed when you succeed. We treat your brand like our own and your goals like our mission.",
  },
  {
    title: "Relentless Improvement",
    description:
      "Markets change fast. We test, learn, and optimize continuously so you stay ahead.",
  },
];

export default function About() {
  return (
    <>
      {/* Page header */}
      <section className="bg-primary text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">About Us</h1>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg">
            The people and principles behind Bus Marketing Agency.
          </p>
        </div>
      </section>

      {/* Our story */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Bus Marketing Agency was founded in 2019 with a simple belief:
              marketing should be efficient, measurable, and built for growth —
              not just noise.
            </p>
            <p>
              Too many agencies hide behind jargon and vanity metrics. We saw an
              opportunity to do things differently — to be the agency that
              actually ties every campaign to real business outcomes.
            </p>
            <p>
              Today we work with startups, scale-ups, and established brands
              across industries, providing full-service marketing that moves the
              needle. Our team combines deep expertise with genuine curiosity,
              and we treat every client&apos;s success as our own.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">
            Meet the Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="text-center"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-accent">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <h3 className="font-semibold text-primary">{member.name}</h3>
                <p className="text-sm text-accent font-medium">{member.role}</p>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold">Want to Work With Us?</h2>
          <p className="mt-4 text-white/90">
            We&apos;d love to hear about your project.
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
