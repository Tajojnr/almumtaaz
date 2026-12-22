// Single source of truth for school details. Edit here and the whole site updates.
export const SCHOOL = {
  name: "Al-Mumtaz Academy",
  fullName: "Al-Mumtaz Academy, Keffi",
  company: "Al-Mumtaz Educational Services Ltd",
  arabicName: "الممتاز للخدمات التربوية",
  motto: "Aspiring for Excellence",
  mottoArabic: "نطمح للتميز",
  tagline: "Islamic and modern education, built on character.",
  city: "Keffi",
  state: "Nasarawa State",
  addressLines: ["Tudun Wada, beside Masallacin Idi", "Nasarawa Road, Keffi (961101)", "Nasarawa State, Nigeria"],
  addressShort: "Tudun Wada, Nasarawa Road, Keffi, Nasarawa State",
  phone: "+234 803 561 8331",
  phoneTel: "+2348035618331",
  phone2: "+234 803 840 6941",
  phone2Tel: "+2348038406941",
  whatsappNumber: "2348035618331", // international format, digits only
  email: "almumtazeduservices@gmail.com",
  facebook: "https://www.facebook.com/p/AL-Mumtaz-Academy-Keffi-61557791193768/",
  // Keffi, Nasarawa State (used for prayer times)
  latitude: 8.8465,
  longitude: 7.8736,
  year: 2026,
  timezone: "Africa/Lagos",
  mapQuery: "Al-Mumtaz Academy, Tudun Wada, Nasarawa Road, Keffi, Nasarawa State, Nigeria",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${SCHOOL.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body: string) {
  return `mailto:${SCHOOL.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
