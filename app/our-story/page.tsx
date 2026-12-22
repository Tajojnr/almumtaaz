import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageHero from "../components/PageHero";
import PhotoSlot from "../components/PhotoSlot";
import Reveal from "../components/Reveal";
import { SCHOOL } from "@/lib/school";

// TODO: replace with the school's real history and dates once supplied.
const milestones = [
  { year: "Our beginning", title: "A school with a clear purpose", text: `${SCHOOL.name} was set up in ${SCHOOL.city} to offer families a school where modern education and Islamic knowledge are taught side by side.` },
  { year: "Our growth", title: "Nursery, primary and secondary", text: "The school serves children from their earliest years through secondary school, so a pupil can grow within one caring environment." },
  { year: "Our life", title: "Celebrating our children", text: "Speech days, prize-giving and walimah ceremonies bring parents, teachers and pupils together to mark achievement, including Quran memorisation." },
  { year: "Our promise", title: "Aspiring for excellence", text: "Our motto guides everything we do: to aspire for excellence in knowledge, in conduct and in faith." },
];

export default function OurStoryPage() {
  return (
    <main className="bg-[#F4F8EC] text-[#04150B]">
      <NavBar />
      <PageHero
        eyebrow={`${SCHOOL.city} · ${SCHOOL.state}`}
        title="Our story"
        text="A school that teaches both modern and Islamic knowledge, with moral upbringing at its heart."
      />

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <div className="mx-auto flex max-w-2xl flex-col gap-5 text-sm leading-relaxed text-[#04150B]/80 sm:text-base">
            <p>
              {SCHOOL.fullName} is an Islamic and modern school offering nursery, primary and secondary education,
              alongside moral and Quranic instruction. It operates under {SCHOOL.company}.
            </p>
            <p>
              We care deeply about character. That is why we work hard to inculcate discipline in our pupils and
              students, and why Islamic studies and Quran memorisation sit beside the general curriculum rather than
              after it.
            </p>
            <p className="rounded-xl border-l-4 border-[#D4A526] bg-[#EAF7C2]/40 p-4 text-[#04150B]/70">
              Note for the school: add the founding year, founder&rsquo;s name and key dates here. Edit
              <code className="mx-1">app/our-story/page.tsx</code>.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="mb-10 text-center font-serif text-2xl text-[#02722E] sm:text-3xl">What we stand for</h2>
          </Reveal>
          <ol className="relative flex flex-col gap-8 border-l-2 border-[#D4A526]/50 pl-6">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 100}>
                <li className="relative">
                  <span className="absolute -left-[2.15rem] top-1 h-4 w-4 rounded-full border-2 border-[#D4A526] bg-[#02722E]" />
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#D4A526]">{m.year}</p>
                  <h3 className="mt-1 font-serif text-lg text-[#04150B]">{m.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#04150B]/70">{m.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3">
          <PhotoSlot label="School photo" />
          <PhotoSlot label="School photo" />
          <PhotoSlot label="School photo" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
