import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-bold text-white tracking-tight">
              Bus<span className="text-accent">Marketing</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              Efficient marketing that moves. We help brands grow with
              data-driven strategies and creative execution.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>hello@busmarketing.com</li>
              <li>(555) 123-4567</li>
              <li>123 Marketing Lane, Suite 100</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm">
          &copy; {new Date().getFullYear()} Bus Marketing Agency. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
