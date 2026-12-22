import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageHero from "../components/PageHero";
import PhotoSlot from "../components/PhotoSlot";
import Reveal from "../components/Reveal";
import { SCHOOL } from "@/lib/school";

// TODO: replace these placeholders with real names, titles and short bios.
const leaders = [
  { role: "Proprietor", name: "Name to be added", bio: "A short biography of the proprietor will appear here." },
  { role: "Director", name: "Name to be added", bio: "A short biography of the director will appear here." },
  { role: "Head of School", name: "Name to be added", bio: "A short biography of the head of school will appear here." },
];

const values = [
  { title: "Faith", text: "Teaching and living the Quran and the Sunnah." },
  { title: "Discipline", text: "High standards of conduct from the first day." },
  { title: "Knowledge", text: "A sound modern education alongside Islamic learning." },
  { title: "Excellence", text: `${SCHOOL.motto}, in everything we do.` },
];

export default function LeadershipPage() {
  return (
    <main className="bg-[#F4F8EC] text-[#04150B]">
      <NavBar />
      <PageHero
        eyebrow="Leadership & Legacy"
        title="The people behind the school"
        text={`The leaders and teachers who shape ${SCHOOL.name} every day.`}
      />

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {leaders.map((l, i) => (
            <Reveal key={l.role} delay={i * 120}>
              <article className="h-full overflow-hidden rounded-2xl bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <PhotoSlot aspect="aspect-[4/5]" label="Portrait coming soon" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#D4A526]">{l.role}</p>
                <h3 className="mt-1 font-serif text-lg">{l.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#04150B]/70">{l.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#04150B] px-4 py-14 text-[#F4F8EC] sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="mb-10 text-center font-serif text-2xl sm:text-3xl">Our guiding values</h2>
        </Reveal>
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 md:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-[#D4A526]/30 p-6 transition hover:border-[#D4A526] hover:bg-[#02722E]/30">
                <h3 className="font-serif text-lg text-[#D4A526]">{v.title}</h3>
                <p className="mt-2 text-sm text-[#F4F8EC]/75">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
