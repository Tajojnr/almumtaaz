import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { SCHOOL, whatsappLink } from "@/lib/school";

// TODO: confirm each step, requirement, fee and date with the school office.
const steps = [
  { label: "Make an enquiry", body: "Call, send a WhatsApp message or visit the school to ask about available places and the current session." },
  { label: "Collect the application form", body: "Get the form from the school office and fill it in carefully." },
  { label: "Submit your documents", body: "Return the form with the documents listed for your child's level." },
  { label: "Assessment and meeting", body: "Older applicants may take a short assessment, and parents or guardians meet the school team." },
  { label: "Receive your admission offer", body: "Successful applicants are told directly, with details of resumption and what to bring." },
];

const requirements = [
  { level: "Nursery", points: ["Completed application form", "Birth certificate or age declaration", "Recent passport photographs"] },
  { level: "Primary", points: ["Completed application form", "Birth certificate", "Previous school report or transfer letter, if any"] },
  { level: "Secondary", points: ["Completed application form", "Primary school certificate or last results", "Assessment and interview"] },
];

export default function AdmissionsPage() {
  return (
    <main className="bg-[#F4F8EC] text-[#04150B]">
      <NavBar />
      <PageHero
        eyebrow="Admissions"
        title="Join the Al-Mumtaz family"
        text="Admission is open for nursery, primary and secondary. Fees and session dates are given by the school office."
      />

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="mb-10 text-center font-serif text-2xl text-[#02722E] sm:text-3xl">How to apply</h2>
          </Reveal>
          <ol className="flex flex-col gap-4">
            {steps.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <li className="flex gap-4 rounded-2xl bg-[#F4F8EC] p-5 transition hover:shadow-md">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#02722E] font-semibold text-[#F4F8EC]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg">{s.label}</h3>
                    <p className="mt-1 text-sm text-[#04150B]/70">{s.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="mb-10 text-center font-serif text-2xl text-[#02722E] sm:text-3xl">What you will need</h2>
        </Reveal>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {requirements.map((r, i) => (
            <Reveal key={r.level} delay={i * 120}>
              <div className="h-full rounded-2xl border-t-4 border-[#D4A526] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <h3 className="font-serif text-lg text-[#02722E]">{r.level}</h3>
                <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-sm text-[#04150B]/70">
                  {r.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#04150B] px-4 py-14 text-center sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="font-serif text-2xl text-[#F4F8EC] sm:text-3xl">Ready to enrol your child?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#F4F8EC]/70">
            Ask about fees, the current session and available places.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink("Assalamu alaikum, I would like to enquire about admission into Al-Mumtaz Academy.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1fba58]"
            >
              WhatsApp {SCHOOL.phone}
            </a>
            <a
              href={`tel:${SCHOOL.phoneTel}`}
              className="rounded-full border border-[#D4A526] px-8 py-3.5 text-sm font-semibold text-[#D4A526] transition hover:-translate-y-0.5 hover:bg-[#D4A526]/10"
            >
              Call the school
            </a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
