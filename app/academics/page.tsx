import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { SCHOOL } from "@/lib/school";

export const metadata = {
  title: "Academics",
  description: `Nursery, primary and secondary education at ${SCHOOL.name}, ${SCHOOL.city}, combining modern subjects with Islamic and Quranic studies.`,
};

// TODO: confirm subjects with the school.
const levels = [
  {
    title: "Nursery",
    subtitle: "The early years",
    items: ["Letters, numbers and early reading", "Short surahs and daily duas", "Good manners and play-based learning"],
  },
  {
    title: "Primary",
    subtitle: "Building strong foundations",
    items: ["English, mathematics and basic science", "Quran recitation and memorisation", "Arabic and Islamic studies", "Civic and social studies"],
  },
  {
    title: "Secondary",
    subtitle: "Preparing for the future",
    items: ["Core subjects: English, mathematics, sciences", "Arts, commercial and social subjects", "Advanced Islamic studies and Arabic", "Guidance towards national examinations"],
  },
];

export default function AcademicsPage() {
  return (
    <main className="bg-[#F4F8EC] text-[#04150B]">
      <NavBar />
      <PageHero
        eyebrow="Academics"
        title="Modern and Islamic knowledge, together"
        text="A full curriculum from nursery to secondary, with Quran and Islamic studies woven through every level."
      />

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {levels.map((l, i) => (
            <Reveal key={l.title} delay={i * 120}>
              <div className="h-full rounded-2xl bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D4A526]">{l.subtitle}</p>
                <h2 className="mt-1 font-serif text-2xl text-[#02722E]">{l.title}</h2>
                <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-sm text-[#04150B]/70">
                  {l.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#04150B] px-4 py-14 text-center text-[#F4F8EC] sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="font-serif text-2xl sm:text-3xl">Character comes first</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#F4F8EC]/75 sm:text-base">
            Alongside academic results we pay close attention to behaviour and discipline, so that every
            pupil leaves {SCHOOL.name} as a knowledgeable and well-mannered person.
          </p>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
