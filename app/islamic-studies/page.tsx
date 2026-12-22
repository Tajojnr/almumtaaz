import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageHero from "../components/PageHero";
import PhotoSlot from "../components/PhotoSlot";
import Reveal from "../components/Reveal";

const areas = [
  { title: "Quran recitation and memorisation", text: "Pupils learn to recite correctly and are guided step by step in memorising the Quran." },
  { title: "Islamic studies", text: "Core beliefs, worship, the life of the Prophet ﷺ and everyday Islamic practice, taught at each pupil's level." },
  { title: "Arabic language", text: "Reading and understanding Arabic as the key to the Quran and Islamic knowledge." },
  { title: "Moral and character training", text: "Good manners, honesty, respect and discipline, taught daily and modelled by our teachers." },
];

export default function IslamicStudiesPage() {
  return (
    <main className="bg-[#F4F8EC] text-[#04150B]">
      <NavBar />
      <PageHero
        eyebrow="Islamic Studies"
        title="Quran, faith and character"
        text="Islamic knowledge is part of the school day, not an extra, so children grow in faith together with their studies."
      />

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
          {areas.map((a, i) => (
            <Reveal key={a.title} delay={i * 100}>
              <div className="h-full rounded-2xl border-l-4 border-[#02722E] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <h3 className="font-serif text-lg text-[#02722E]">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#04150B]/70">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          <PhotoSlot label="Quran class photo" />
          <PhotoSlot label="Quran class photo" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
