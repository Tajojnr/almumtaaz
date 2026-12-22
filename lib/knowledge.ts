// ---------------------------------------------------------------------------
// AL-MUMTAZ ASSISTANT: KNOWLEDGE BASE
//
// This is the only file you need to edit to teach the assistant new things.
//
// To add an answer, copy any entry below and change:
//   id        a short unique name
//   keywords  words or phrases a visitor might type (lowercase). Add many,
//             including common spellings and Hausa words. Phrases of two or
//             more words count for more than single words.
//   answer    what the assistant replies. Plain text; use \n for a new line.
//   links     optional buttons that open a page of the website
//   chips     optional follow-up questions shown as quick buttons
//
// Entries marked "CONFIRM" contain general information only. Replace the
// text with the school's real details when you have them.
// ---------------------------------------------------------------------------
import { SCHOOL } from "./school";

export type KnowledgeLink = { label: string; href: string };

export type KnowledgeEntry = {
  id: string;
  keywords: string[];
  answer: string;
  links?: KnowledgeLink[];
  chips?: string[];
};

const callLine = `Call ${SCHOOL.phone} (or ${SCHOOL.phone2}) or email ${SCHOOL.email}.`;

export const GREETING =
  "Assalamu alaikum! 👋 I'm the Al-Mumtaz Academy assistant. Ask me about admissions, our programmes, location or contact details.";

export const STARTER_CHIPS = [
  "How do I apply?",
  "Where are you located?",
  "What classes do you offer?",
  "Contact details",
];

export const FALLBACK =
  "I don't have a confident answer to that yet. The quickest way to get one is to ask the school directly. I can send your question to our WhatsApp.";

export const KNOWLEDGE: KnowledgeEntry[] = [
  // ---------------------------------------------------------- conversation
  {
    id: "greeting",
    keywords: ["salam", "salaam", "assalamu", "assalamualaikum", "alaikum", "hello", "hi", "hey", "sannu", "good morning", "good afternoon", "good evening", "peace be upon you"],
    answer: "Wa alaikum assalam wa rahmatullah! 🌿 Welcome to Al-Mumtaz Academy. How can I help you today?",
    chips: ["How do I apply?", "Where are you located?", "What classes do you offer?"],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thank", "jazakallah", "jazakallahu khairan", "barakallahu", "godiya", "na gode", "appreciate"],
    answer: "Wa iyyakum! Barakallahu feekum. Is there anything else I can help you with?",
  },
  {
    id: "bye",
    keywords: ["bye", "goodbye", "see you", "sai an jima", "ma'a salama", "masalama"],
    answer: "Ma'a salama! Please visit us anytime or message us on WhatsApp if you need anything.",
  },
  {
    id: "who-are-you",
    keywords: ["who are you", "are you a bot", "are you human", "are you real", "your name", "what are you"],
    answer: "I'm the website assistant for Al-Mumtaz Academy. I'm an automated helper, not a person, so for fees, dates and special requests please confirm with the school office.",
    chips: ["Contact details"],
  },

  // -------------------------------------------------------------- the school
  {
    id: "about",
    keywords: ["about", "about the school", "tell me about", "who is al-mumtaz", "what is al-mumtaz", "about al mumtaz", "school information", "overview", "describe the school", "makaranta"],
    answer: `${SCHOOL.fullName} is an Islamic and modern school in ${SCHOOL.city}, ${SCHOOL.state}. We offer nursery, primary and secondary education alongside moral and Quranic instruction, and we work hard to build discipline and good character in our pupils and students.\n\nOur motto: "${SCHOOL.motto}".`,
    links: [{ label: "Our Story", href: "/our-story" }],
    chips: ["What classes do you offer?", "Islamic studies"],
  },
  {
    id: "motto",
    keywords: ["motto", "slogan", "aspiring for excellence", "vision", "mission", "values", "core values", "aim", "goal", "philosophy"],
    answer: `Our motto is "${SCHOOL.motto}" (${SCHOOL.mottoArabic}). We aim to raise knowledgeable, disciplined and well-mannered children by combining modern education with Islamic learning.`,
    links: [{ label: "Leadership & values", href: "/leadership-legacy" }],
  },
  {
    id: "company",
    keywords: ["al-mumtaz educational services", "educational services", "company", "owner", "who owns", "ownership", "ltd", "registered", "proprietor"],
    answer: `The school is associated with ${SCHOOL.company}. For details about the proprietor and management, please see our Leadership page or contact the school office.`,
    links: [{ label: "Leadership", href: "/leadership-legacy" }],
  },
  {
    id: "history",
    keywords: ["history", "founded", "founder", "established", "when was", "started", "how old", "since when", "year founded", "began"],
    answer: `I don't have the founding date and full history yet. Please check our Story page, or ask the school directly. ${callLine}`,
    links: [{ label: "Our Story", href: "/our-story" }],
  },

  // -------------------------------------------------------------- location
  {
    id: "location",
    keywords: ["where", "location", "located", "address", "find you", "directions", "direction", "how to get", "how do i get", "where is the school", "where are you", "map", "landmark", "tudun wada", "keffi", "nasarawa road", "masallacin idi", "idi mosque", "kubwa", "wuri", "adireshi"],
    answer: `We are at ${SCHOOL.addressLines.join(", ")}.\n\nLandmark: beside Masallacin Idi (the Eid prayer ground) on Nasarawa Road, Tudun Wada, Keffi.`,
    links: [{ label: "See the map", href: "/contact" }],
    chips: ["Contact details", "How do I apply?"],
  },

  // -------------------------------------------------------------- contact
  {
    id: "contact",
    keywords: ["contact", "contact details", "phone", "phone number", "number", "call", "email", "mail", "whatsapp", "reach", "talk to", "speak to", "get in touch", "office", "lamba", "waya", "tuntuba"],
    answer: `You can reach the school on:\n📞 ${SCHOOL.phone}\n📞 ${SCHOOL.phone2}\n✉️ ${SCHOOL.email}\n\nYou can also message us on WhatsApp from the Contact page.`,
    links: [{ label: "Contact page", href: "/contact" }],
  },
  {
    id: "social",
    keywords: ["facebook", "social media", "instagram", "twitter", "youtube", "tiktok", "follow", "page", "updates", "latest news"],
    answer: "We share school updates and photos on our Facebook page: AL-Mumtaz Academy Keffi.",
    links: [{ label: "Open Facebook page", href: SCHOOL.facebook }],
  },
  {
    id: "hours",
    keywords: ["hours", "opening", "opening hours", "open", "closing", "closing time", "time", "what time", "visit", "visiting", "when can i come", "resumption time", "school time", "school hours"],
    answer: `I don't have the official office and school hours loaded yet. Please confirm before you visit. ${callLine}`,
    links: [{ label: "Contact page", href: "/contact" }],
  },

  // -------------------------------------------------------------- admissions
  {
    id: "admission",
    keywords: ["admission", "admissions", "apply", "application", "how do i apply", "how to apply", "enrol", "enroll", "enrolment", "enrollment", "register", "registration", "join", "get admission", "places", "vacancy", "vacancies", "shiga", "neman gurbin shiga", "form"],
    answer: `Here is how admission usually works (CONFIRM details with the school office):\n1. Make an enquiry by call or WhatsApp.\n2. Collect and fill in the application form.\n3. Submit the documents for your child's level.\n4. Older applicants may sit a short assessment and meet the school team.\n5. Receive your admission offer and resumption details.\n\n${callLine}`,
    links: [{ label: "Admissions page", href: "/admissions" }],
    chips: ["What documents do I need?", "School fees", "What classes do you offer?"],
  },
  {
    id: "documents",
    keywords: ["documents", "document", "requirements", "requirement", "what do i need", "what documents", "birth certificate", "passport", "photographs", "transfer", "result", "report card", "needed", "bring"],
    answer: "Typical documents (CONFIRM with the school office):\n• Nursery: completed form, birth certificate or age declaration, recent passport photographs.\n• Primary: completed form, birth certificate, previous school report or transfer letter if any.\n• Secondary: completed form, primary school certificate or last results; assessment and interview.",
    links: [{ label: "Admissions page", href: "/admissions" }],
  },
  {
    id: "fees",
    keywords: ["fee", "fees", "school fees", "tuition", "cost", "price", "how much", "payment", "pay", "charges", "amount", "installment", "instalment", "kudi", "kudin makaranta", "farashi", "nawa"],
    answer: `School fees depend on the class and the current session, and I don't want to give you a wrong figure. Please ask the school office for the current fee schedule. ${callLine}`,
    links: [{ label: "Contact the school", href: "/contact" }],
    chips: ["How do I apply?", "Contact details"],
  },
  {
    id: "session",
    keywords: ["session", "term", "calendar", "resume", "resumption", "when does school", "new session", "academic year", "start date", "date", "holiday", "vacation", "break"],
    answer: `I don't have the current session dates loaded yet. For resumption and holiday dates, please ask the school office. ${callLine}`,
    links: [{ label: "News & Events", href: "/news-events" }],
  },
  {
    id: "age",
    keywords: ["age", "how old", "minimum age", "age limit", "age requirement", "years old", "shekaru"],
    answer: `The minimum age for each level is set by the admissions office, so please ask them for the exact figure. ${callLine}`,
    links: [{ label: "Admissions page", href: "/admissions" }],
  },
  {
    id: "transfer",
    keywords: ["transfer", "change school", "leaving another school", "mid-term", "mid term", "switch", "come from another school", "new student"],
    answer: `Transfers are welcome subject to available places. Bring the previous school report or transfer letter. For availability in a particular class, please contact the school. ${callLine}`,
    links: [{ label: "Admissions page", href: "/admissions" }],
  },

  // -------------------------------------------------------------- academics
  {
    id: "levels",
    keywords: ["classes", "class", "levels", "level", "what classes", "what do you offer", "sections", "section", "nursery", "primary", "secondary", "junior", "senior", "jss", "sss", "kindergarten", "creche", "pre-school", "preschool", "grades", "programmes", "programs"],
    answer: "We offer three levels: Nursery, Primary and Secondary. Each level combines the general curriculum with Quran and Islamic studies.",
    links: [{ label: "Academics", href: "/academics" }],
    chips: ["Islamic studies", "How do I apply?"],
  },
  {
    id: "curriculum",
    keywords: ["curriculum", "subjects", "subject", "syllabus", "what do you teach", "what is taught", "modern", "english", "mathematics", "maths", "science", "western education", "general subjects", "exams", "waec", "neco", "jamb", "national examination", "examination"],
    answer: "We teach modern subjects such as English, mathematics and the sciences together with Islamic studies, Arabic and Quran. Secondary students are guided towards national examinations. For the exact subject list and exam arrangements, please check with the school.",
    links: [{ label: "Academics", href: "/academics" }],
  },
  {
    id: "islamic",
    keywords: ["islamic", "islamic studies", "quran", "qur'an", "koran", "hifz", "hifdh", "memorise", "memorize", "memorisation", "memorization", "tahfeez", "tahfiz", "tajweed", "arabic", "deen", "religion", "religious", "walimah", "nazarin", "karatun alkur'ani", "alkur'ani"],
    answer: "Islamic knowledge is part of our school day. Pupils study Quran recitation and memorisation, Islamic studies, Arabic and good character. We hold walimah ceremonies to celebrate pupils' Quran achievements.",
    links: [{ label: "Islamic Studies", href: "/islamic-studies" }],
    chips: ["Moral upbringing", "What classes do you offer?"],
  },
  {
    id: "moral",
    keywords: ["moral", "morals", "character", "discipline", "behaviour", "behavior", "manners", "tarbiyyah", "tarbiya", "akhlaq", "upbringing", "conduct", "rules", "values", "ladabi", "tarbiya"],
    answer: "Character comes first at Al-Mumtaz. We work hard to inculcate discipline and good manners in every pupil and student, teaching and modelling honesty, respect and good conduct every day.",
    links: [{ label: "Our values", href: "/leadership-legacy" }],
  },
  {
    id: "teachers",
    keywords: ["teachers", "teacher", "staff", "qualified", "qualification", "ustaz", "ustadh", "malam", "malamai", "who teaches", "teaching staff", "malami"],
    answer: `Our teaching staff are led by the school leadership team. For details about teacher qualifications and the pupil-to-teacher ratio, please ask the office. ${callLine}`,
    links: [{ label: "Leadership", href: "/leadership-legacy" }],
  },

  // -------------------------------------------------------------- school life
  {
    id: "events",
    keywords: ["events", "event", "ceremony", "ceremonies", "prize giving", "prize-giving", "speech day", "speech", "graduation", "celebration", "programme", "activities", "competition", "walimah"],
    answer: "Our school calendar includes speech days, prize-giving ceremonies and walimah ceremonies that celebrate our children's progress. See the News & Events page for what's coming up.",
    links: [{ label: "News & Events", href: "/news-events" }],
  },
  {
    id: "photos",
    keywords: ["photos", "pictures", "gallery", "campus", "facilities", "classrooms", "tour", "see the school", "what does the school look like", "hotuna"],
    answer: "Photos of our classrooms, activities and ceremonies are being added to the Campus Life page. You are also welcome to visit the school, or follow our Facebook page for photos.",
    links: [{ label: "Campus Life", href: "/campus-life" }, { label: "Facebook", href: SCHOOL.facebook }],
  },
  {
    id: "uniform",
    keywords: ["uniform", "uniforms", "dress", "dress code", "hijab", "clothes", "school wear", "wear", "kaya", "kayan makaranta"],
    answer: `I don't have the uniform details loaded yet. Please ask the school office about the uniform, where to get it and the dress code. ${callLine}`,
  },
  {
    id: "transport",
    keywords: ["transport", "bus", "school bus", "pickup", "pick up", "drop off", "dropoff", "commute", "motar makaranta", "mota"],
    answer: `I don't have information about school transport yet. Please ask the school office. ${callLine}`,
  },
  {
    id: "boarding",
    keywords: ["boarding", "hostel", "dormitory", "accommodation", "stay", "boarder", "day school", "day student", "live in"],
    answer: `I don't have boarding or hostel details loaded yet. Please ask the school office for the current arrangement. ${callLine}`,
  },
  {
    id: "feeding",
    keywords: ["feeding", "food", "lunch", "meal", "meals", "canteen", "snack", "abinci"],
    answer: `I don't have information on meals and feeding yet. Please ask the school office. ${callLine}`,
  },
  {
    id: "prayer",
    keywords: ["prayer", "prayer times", "salah", "salat", "prayer time", "adhan", "fajr", "dhuhr", "asr", "maghrib", "isha", "sallah", "sallah time", "lokacin sallah"],
    answer: "Our home page shows today's prayer times for Keffi, so you can check them there.",
    links: [{ label: "Prayer times (Home)", href: "/" }],
  },

  // -------------------------------------------------------------- people
  {
    id: "jobs",
    keywords: ["job", "jobs", "vacancy", "recruitment", "hiring", "career", "careers", "work with you", "work for you", "teaching job", "employment", "apply for job", "staff recruitment", "aiki", "neman aiki"],
    answer: `The school has advertised teacher recruitment on its Facebook page before. For current openings and how to apply, please check Facebook or contact the school directly. ${callLine}`,
    links: [{ label: "Facebook page", href: SCHOOL.facebook }, { label: "Contact", href: "/contact" }],
  },
  {
    id: "alumni",
    keywords: ["alumni", "old students", "old pupils", "graduates", "former students", "past students", "ex-student", "alumna", "alumnus"],
    answer: "Former pupils can share their stories with us through the Alumni page, by WhatsApp or by email.",
    links: [{ label: "Alumni page", href: "/alumni" }],
  },
  {
    id: "complaint",
    keywords: ["complain", "complaint", "feedback", "suggestion", "problem", "issue", "report", "concern", "parent meeting", "see the principal", "see the head", "head teacher", "principal", "headmaster", "proprietor"],
    answer: `Your feedback matters. To share a concern or ask to meet the school leadership, please call ${SCHOOL.phone} or email ${SCHOOL.email}.`,
    links: [{ label: "Contact", href: "/contact" }],
  },
  {
    id: "partnership",
    keywords: ["partnership", "partner", "sponsor", "sponsorship", "donate", "donation", "support the school", "collaborate", "collaboration", "advert", "advertise"],
    answer: `Thank you for your interest in supporting Al-Mumtaz. Please send the details through our Contact page, choosing "Partnership Opportunity", or email ${SCHOOL.email}.`,
    links: [{ label: "Contact page", href: "/contact" }],
  },
];
