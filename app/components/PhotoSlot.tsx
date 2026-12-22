// Placeholder frame. To add a real photo later, replace this component with
// <Image src="/your-photo.jpg" ... /> and put the file in the public/ folder.
export default function PhotoSlot({
  label = "Photo coming soon",
  aspect = "aspect-[4/3]",
}: {
  label?: string;
  aspect?: string;
}) {
  return (
    <div
      className={`${aspect} flex w-full items-center justify-center rounded-2xl border-2 border-dashed border-[#02722E]/30 bg-gradient-to-br from-[#EAF7C2]/60 to-white p-4 text-center text-sm text-[#02722E]/70 transition hover:border-[#02722E]/60`}
    >
      {label}
    </div>
  );
}
