import Link from "next/link";
import Image from "next/image";
import { SCHOOL, whatsappLink } from "@/lib/school";

const aboutLinks = [
  { href: "/our-story", label: "Our Story" },
  { href: "/leadership-legacy", label: "Leadership & Legacy" },
  { href: "/alumni", label: "Alumni" },
];

const exploreLinks = [
  { href: "/academics", label: "Academics" },
  { href: "/islamic-studies", label: "Islamic Studies" },
  { href: "/campus-life", label: "Campus Life" },
  { href: "/admissions", label: "Admissions" },
  { href: "/news-events", label: "News & Events" },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-ink px-6 py-12 text-cream/80">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald via-gold to-emerald" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:text-left md:grid-cols-4">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <Image src="/logo.png" alt="Al-Mumtaz Academy crest" width={64} height={68} className="h-16 w-auto" />
          <p className="max-w-xs text-sm text-cream/60">{SCHOOL.fullName}</p>
          <p className="arabic text-sm text-gold/80">{SCHOOL.mottoArabic}</p>
          <a
            href={whatsappLink("Assalamu alaikum, I would like to know more about Al-Mumtaz Academy.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/90 transition-colors hover:border-gold hover:text-gold"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="mb-1 text-xs uppercase tracking-widest text-gold">About</h4>
          {aboutLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-cream/70 transition-colors hover:text-gold">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="mb-1 text-xs uppercase tracking-widest text-gold">Explore</h4>
          {exploreLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-cream/70 transition-colors hover:text-gold">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 sm:items-start">
          <h4 className="mb-1 text-xs uppercase tracking-widest text-gold">Contact</h4>
          <p className="text-sm text-cream/60">{SCHOOL.addressShort}</p>
          <a href={`tel:${SCHOOL.phoneTel}`} className="text-sm text-cream/70 transition-colors hover:text-gold">
            {SCHOOL.phone}
          </a>
          <a href={`mailto:${SCHOOL.email}`} className="break-all text-sm text-cream/70 transition-colors hover:text-gold">
            {SCHOOL.email}
          </a>
          <Link href="/contact" className="text-sm text-cream/70 transition-colors hover:text-gold">
            Contact Us
          </Link>
          <a
            href={SCHOOL.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="mt-2 text-cream/60 transition-colors hover:text-gold"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-gold/20 pt-6 text-center">
        <p className="text-xs text-cream/50">
          © {SCHOOL.year} {SCHOOL.company}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
