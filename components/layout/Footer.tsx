import Image from "next/image";
import Link from "next/link";
import Container from "components/shared/Container";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-100 pt-14 sm:pt-16 pb-8 text-slate-600 relative z-10">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-10 sm:mb-12">
          {/* Logo & Description */}
          <div className="flex flex-col gap-4">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/images/logo.png"
                alt="Believers Software"
                width={200}
                height={60}
                className="h-8 sm:h-14 w-auto object-contain"
                priority
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
              A full-service digital agency offering JavaScript &amp; WordPress development, website maintenance, SEO, digital &amp; social media marketing, and WordPress security under one roof.
            </p>
          </div>

          {/* Services Links */}
          <div>
            <h5 className="font-mono text-xs font-bold text-slate-800 uppercase tracking-widest mb-4">
              Services
            </h5>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/services/website-design-development-company" className="hover:text-primary transition-colors duration-150">
                  Website Design &amp; Development
                </Link>
              </li>
              <li>
                <Link href="/services/website-maintenance-services" className="hover:text-primary transition-colors duration-150">
                  Website Maintenance
                </Link>
              </li>
              <li>
                <Link href="/services/seo-services" className="hover:text-primary transition-colors duration-150">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing-services" className="hover:text-primary transition-colors duration-150">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/wordpress-security-malware-removal-service" className="hover:text-primary transition-colors duration-150">
                  Security &amp; Malware Removal
                </Link>
              </li>
              <li>
                <Link href="/services/software-development-company" className="hover:text-primary transition-colors duration-150">
                  Software Development
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development" className="hover:text-primary transition-colors duration-150">
                  Mobile App Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h5 className="font-mono text-xs font-bold text-slate-800 uppercase tracking-widest mb-4">
              Company
            </h5>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              <li>
                <Link href="/portfolio" className="hover:text-primary transition-colors duration-150">
                  Our Work
                </Link>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-primary transition-colors duration-150">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-primary transition-colors duration-150">
                  Process
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-primary transition-colors duration-150">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-primary transition-colors duration-150">
                  Industries
                </a>
              </li>
              <li>
                <a href="#engagement" className="hover:text-primary transition-colors duration-150">
                  Work Models
                </a>
              </li>
              <li>
                <a href="#guarantee" className="hover:text-primary transition-colors duration-150">
                  Guarantee
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary transition-colors duration-150">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h5 className="font-mono text-xs font-bold text-slate-800 uppercase tracking-widest mb-4">
              Contact
            </h5>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href="mailto:hello@believerssoftware.com"
                  className="hover:text-primary transition-colors font-semibold text-slate-800"
                >
                  hello@believerssoftware.com
                </a>
              </li>
              <li className="text-slate-500">
                House No 1787, Merul Badda, Dhaka 1212
              </li>
              <li className="text-slate-500">
                Available for remote projects worldwide
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-200 text-xs text-slate-400">
          <span>© {currentYear} Believers Software. All rights reserved.</span>
          <span className="text-center md:text-right">
            Web Design &amp; Development · Maintenance · SEO · Social Media &amp; Digital Marketing · Security
          </span>
        </div>
      </Container>
    </footer>
  );
}
