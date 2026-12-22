import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageHero from "../components/PageHero";
import PhotoSlot from "../components/PhotoSlot";
import Reveal from "../components/Reveal";
import { EVENTS, NEWS } from "@/lib/news";
import { SCHOOL } from "@/lib/school";

export default function NewsEventsPage() {
  return (
    <main className="bg-[#F4F8EC] text-[#04150B]">
      <NavBar />
      <PageHero
        eyebrow="From the school"
        title="News & Events"
        text={`What is happening at ${SCHOOL.name}: announcements, ceremonies and key dates.`}
      />

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 className="mb-8 font-serif text-2xl text-[#02722E] sm:text-3xl">Upcoming events</h2>
          </Reveal>
          <div className="flex flex-col gap-4">
            {EVENTS.map((e, i) => (
              <Reveal key={e.title} delay={i * 100}>
                <div className="flex items-center gap-5 rounded-2xl bg-[#F4F8EC] p-5 transition hover:shadow-md">
                  <div className="flex h-16 w-16 flex-shrink-0 flex-col items-center justify-center rounded-xl bg-[#02722E] text-[#F4F8EC]">
                    <span className="text-xl font-bold leading-none">{e.day}</span>
                    <span className="text-xs uppercase tracking-widest text-[#D4A526]">{e.month}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg">{e.title}</h3>
                    <p className="text-sm text-[#04150B]/70">{e.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="mb-8 font-serif text-2xl text-[#02722E] sm:text-3xl">Latest news</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {NEWS.map((n, i) => (
              <Reveal key={n.title} delay={i * 100}>
                <article className="h-full rounded-2xl bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <PhotoSlot aspect="aspect-[16/9]" label="News photo" />
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#D4A526]">{n.date}</p>
                  <h3 className="mt-1 font-serif text-xl">{n.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#04150B]/70">{n.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-[#04150B]/60">
            More updates on our{" "}
            <a href={SCHOOL.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#02722E] underline">
              Facebook page
            </a>
            .
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
