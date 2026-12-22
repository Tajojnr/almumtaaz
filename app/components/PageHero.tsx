import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#04150B] px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#02722E_0%,transparent_65%)] opacity-70" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 animate-ray-spin rounded-full opacity-20 [background:repeating-conic-gradient(from_0deg,#D4A526_0deg_3deg,transparent_3deg_15deg)] [mask-image:radial-gradient(circle,black_25%,transparent_70%)]" />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4A526] sm:text-sm">{eyebrow}</p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-[#F4F8EC] sm:text-5xl">{title}</h1>
          {text && <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F4F8EC]/75 sm:text-lg">{text}</p>}
        </Reveal>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#D4A526] to-transparent" />
    </section>
  );
}
