import Image from "next/image";
import Link from "next/link";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import PrayerTimesWidget from "./components/PrayerTimesWidget";
import HeroSlideshow from "./components/HeroSlideshow";
import Reveal from "./components/Reveal";
import { SCHOOL, whatsappLink } from "@/lib/school";

const quickLinks = [
  { href: "/our-story", label: "Our Story" },
  { href: "/leadership-legacy", label: "Leadership & Legacy" },
  { href: "/academics", label: "Academics" },
  { href: "/islamic-studies", label: "Islamic Studies" },
  { href: "/alumni", label: "Alumni" },
  { href: "/campus-life", label: "Campus Life" },
  { href: "/admissions", label: "Admissions" },
];

const heroStats = [
  { value: "3", label: "Levels: nursery, primary and secondary" },
  { value: "2", label: "Pathways: modern and Islamic knowledge" },
  { value: "1", label: "Aim: character and discipline" },
  { value: "∞", label: "Aspiration for excellence" },
];

const levels = [
  {
    title: "Nursery",
    text: "A warm, safe start where little ones learn letters, numbers, short surahs and good manners.",
  },
  {
    title: "Primary",
    text: "A strong base in English, mathematics and science, alongside Quran, Arabic and Islamic studies.",
  },
  {
    title: "Secondary",
    text: "Preparation for national examinations and higher education, guided by faith and discipline.",
  },
];

const pillars = [
  { title: "Modern and Islamic Knowledge", text: "General subjects taught together with Islamic studies, so a child never has to choose between the two." },
  { title: "Quranic Instruction", text: "Daily recitation and memorisation, taught with patience and care." },
  { title: "Moral Upbringing", text: "We take character seriously and work to inculcate discipline in every pupil and student." },
  { title: "School Life", text: "Speech days, prize-giving and walimah ceremonies that celebrate our children's progress." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F4F8EC] text-[#04150B]">
      <NavBar />

      <section className="relative overflow-hidden px-4 py-24 text-center sm:px-6 md:py-40">
        <HeroSlideshow />

        <div className="relative z-10">
          <div className="animate-fade-up">
            <Image
              src="/logo.png"
              alt="Al-Mumtaz Academy crest"
              width={120}
              height={127}
              priority
              className="mx-auto mb-6 h-28 w-auto animate-float drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            />
          </div>
          <p
            className="animate-fade-up mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#D4A526] sm:text-sm"
            style={{ animationDelay: "0.15s" }}
          >
            {SCHOOL.fullName}
          </p>
          <p
            className="arabic animate-fade-up mb-5 text-2xl text-[#EAF7C2] sm:text-3xl"
            style={{ animationDelay: "0.25s" }}
          >
            {SCHOOL.mottoArabic}
          </p>
          <h1
            className="animate-fade-up mb-6 text-3xl font-bold leading-tight text-[#F4F8EC] sm:text-4xl md:text-6xl"
            style={{ animationDelay: "0.35s" }}
          >
            Islamic and Modern Education,
            <br className="hidden md:block" />{" "}
            <span className="shimmer-text">Built on Character</span>
          </h1>
          <p
            className="animate-fade-up mx-auto mb-10 max-w-2xl px-2 text-base text-[#F4F8EC]/85 sm:text-lg"
            style={{ animationDelay: "0.5s" }}
          >
            From nursery through secondary school, {SCHOOL.name} teaches modern subjects
            alongside Quranic and Islamic knowledge, and raises pupils with discipline and good morals.
          </p>

          <div
            className="animate-fade-up mb-14 flex flex-col flex-wrap justify-center gap-3 px-4 sm:flex-row sm:gap-4"
            style={{ animationDelay: "0.65s" }}
          >
            <Link
              href="/admissions"
              className="rounded-full bg-[#D4A526] px-8 py-3.5 text-center font-semibold text-[#04150B] transition hover:-translate-y-0.5 hover:bg-[#D4A526]/90 hover:shadow-[0_10px_30px_rgba(212,165,38,0.45)]"
            >
              Admissions
            </Link>
            <a
              href={whatsappLink("Assalamu alaikum, I would like to enquire about admission into Al-Mumtaz Academy.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] px-8 py-3.5 text-center font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1fba58]"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/our-story"
              className="rounded-full border border-[#F4F8EC]/30 px-8 py-3.5 text-center font-semibold text-[#F4F8EC] transition hover:-translate-y-0.5 hover:border-[#F4F8EC]/70"
            >
              Our Story
            </Link>
          </div>

          <div
            className="animate-fade-up mx-auto grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4"
            style={{ animationDelay: "0.8s" }}
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-[#D4A526] sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs leading-snug text-[#F4F8EC]/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex justify-center px-4 py-16 sm:px-6">
        <Reveal className="w-full max-w-md">
          <PrayerTimesWidget />
        </Reveal>
      </section>

      <section className="bg-[#EAF7C2]/50 px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="mb-3 text-center text-xl font-bold text-[#02722E] sm:text-2xl md:text-3xl">
            Learning for Every Stage
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-center text-[#04150B]/70">
            Three levels, one purpose: raising confident, disciplined and knowledgeable children.
          </p>
        </Reveal>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {levels.map((level, i) => (
            <Reveal key={level.title} delay={i * 120}>
              <div className="h-full rounded-2xl border-t-4 border-[#02722E] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <h3 className="mb-2 text-lg font-bold text-[#02722E]">{level.title}</h3>
                <p className="text-sm leading-relaxed text-[#04150B]/70">{level.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="mb-10 text-center text-xl font-bold text-[#02722E] sm:text-2xl md:text-3xl">
            Why Al-Mumtaz
          </h2>
        </Reveal>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <div className="group flex h-full gap-4 rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg">
                <span className="mt-1 h-3 w-3 flex-shrink-0 rounded-full bg-[#D4A526] transition group-hover:scale-150" />
                <div>
                  <h3 className="mb-1 font-semibold text-[#04150B]">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-[#04150B]/70">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6">
        <h2 className="mb-8 text-center text-xl font-bold text-[#02722E] sm:mb-10 sm:text-2xl md:text-3xl">
          Explore Al-Mumtaz
        </h2>
        <div className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-[#D4A526]/40 bg-[#F4F8EC] px-6 py-3 text-sm font-medium text-[#04150B] transition-all hover:-translate-y-0.5 hover:border-[#D4A526] hover:bg-[#D4A526]/10 sm:text-base"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
