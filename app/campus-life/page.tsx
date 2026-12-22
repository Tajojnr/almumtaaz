import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageHero from "../components/PageHero";
import PhotoSlot from "../components/PhotoSlot";
import Reveal from "../components/Reveal";

// TODO: replace each slot with real photos from the school.
const sections = [
  { title: "Classrooms", count: 4 },
  { title: "Quran and Islamic studies", count: 4 },
  { title: "Ceremonies and events", count: 4 },
];

const rhythm = [
  { time: "Morning", text: "Assembly, du'a and the start of lessons." },
  { time: "Midday", text: "Lessons, Quran time, and prayer." },
  { time: "Afternoon", text: "Activities, clubs and closing." },
];

export default function CampusLifePage() {
  return (
    <main className="bg-[#F4F8EC] text-[#04150B]">
      <NavBar />
      <PageHero
        eyebrow="A day at Al-Mumtaz"
        title="Campus life"
        text="Learning, worship and friendship in one place. Photos from the school will be added here."
      />

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
          {rhythm.map((r, i) => (
            <Reveal key={r.time} delay={i * 100}>
              <div className="h-full rounded-2xl bg-[#EAF7C2]/50 p-6 text-center transition hover:shadow-lg">
                <h3 className="font-serif text-lg text-[#02722E]">{r.time}</h3>
                <p className="mt-2 text-sm text-[#04150B]/70">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {sections.map((s) => (
        <section key={s.title} className="px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <h2 className="mb-6 font-serif text-2xl text-[#02722E]">{s.title}</h2>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {Array.from({ length: s.count }).map((_, i) => (
                <Reveal key={i} delay={i * 80}>
                  <PhotoSlot aspect="aspect-square" label="Photo coming soon" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <Footer />
    </main>
  );
}
