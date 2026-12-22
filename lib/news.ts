// Edit this file to add news and events. Newest first.
// Dates are written as plain text so nothing breaks if you change them.
export type NewsItem = { title: string; date: string; summary: string };
export type EventItem = { day: string; month: string; title: string; detail: string };

export const NEWS: NewsItem[] = [
  {
    title: "Welcome to the new Al-Mumtaz Academy website",
    date: "December 2026",
    summary: "Our new website is live. Follow our Facebook page for the latest school updates and photos.",
  },
  {
    title: "Speech and prize-giving day",
    date: "Add date",
    summary: "Replace this with a short report from the school's speech and prize-giving ceremony.",
  },
];

export const EVENTS: EventItem[] = [
  { day: "--", month: "TBA", title: "Walimah ceremony", detail: "Celebrating pupils who complete Quran memorisation. Date to be announced." },
  { day: "--", month: "TBA", title: "Speech and prize-giving day", detail: "Parents and guardians are welcome. Date to be announced." },
  { day: "--", month: "TBA", title: "New session resumption", detail: "Nursery, primary and secondary return. Confirm the date with the school office." },
];
