import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageHero from "../components/PageHero";
import PhotoSlot from "../components/PhotoSlot";
import Reveal from "../components/Reveal";
import AlumniForm from "./components/AlumniForm";
import { SCHOOL } from "@/lib/school";

// TODO: add real alumni (with their permission) as the school collects stories.
const alumni = [
  { name: "Alumni name", field: "Field or profession", quote: "A short story from a former pupil will appear here." },
  { name: "Alumni name", field: "Field or profession", quote: "A short story from a former pupil will appear here." },
  { name: "Alumni name", field: "Field or profession", quote: "A short story from a former pupil will appear here." },
];

export default function AlumniPage() {
  return (
    <main className="bg-[#F4F8EC] text-[#04150B]">
      <NavBar />
      <PageHero
        eyebrow="Alumni"
        title="Our graduates"
        text={`Former pupils of ${SCHOOL.name} carry its values into every field they enter.`}
      />

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="mb-10 text-center font-serif text-2xl text-[#02722E] sm:text-3xl">Voices from our alumni</h2>
        </Reveal>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {alumni.map((a, i) => (
            <Reveal key={i} delay={i * 120}>
              <figure className="h-full rounded-2xl bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <PhotoSlot aspect="aspect-square" label="Photo coming soon" />
                <figcaption className="mt-4">
                  <p className="font-serif text-lg">{a.name}</p>
                  <p className="text-xs uppercase tracking-widest text-[#D4A526]">{a.field}</p>
                </figcaption>
                <blockquote className="mt-3 text-sm leading-relaxed text-[#04150B]/70">{a.quote}</blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#EAF7C2]/50 px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="text-center font-serif text-2xl text-[#02722E] sm:text-3xl">
              Are you an Al-Mumtaz graduate?
            </h2>
            <p className="mt-3 text-center text-sm text-[#04150B]/70 sm:text-base">
              Share your story with us by WhatsApp or email.
            </p>
            <AlumniForm />
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
