// Tiny offline "AI" matcher: no network, no API. It reads the visitor's
// question, forgives typos and word endings, and picks the best entry from
// lib/knowledge.ts. Rare words count for more than common ones.
import { KNOWLEDGE, type KnowledgeEntry } from "./knowledge";

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function stem(word: string): string {
  if (word.length > 6 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

function tokens(text: string): string[] {
  const n = normalize(text);
  return n ? n.split(" ").map(stem) : [];
}

function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let last = i;
    let rowMin = last;
    for (let j = 1; j <= b.length; j++) {
      const cur = Math.min(prev[j] + 1, last + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev[j - 1] = last;
      last = cur;
      if (cur < rowMin) rowMin = cur;
    }
    prev[b.length] = last;
    if (rowMin > max) return max + 1;
  }
  return prev[b.length];
}

type Compiled = { entry: KnowledgeEntry; units: { text: string; words: number; weight: number }[] };

// Count how many entries use each keyword so common words weigh less.
const df = new Map<string, number>();
const compiled: Compiled[] = KNOWLEDGE.map((entry) => {
  const seen = new Set<string>();
  const units = entry.keywords
    .map((k) => {
      const t = tokens(k);
      return { text: t.join(" "), words: t.length, weight: 0 };
    })
    .filter((u) => u.text && !seen.has(u.text) && (seen.add(u.text), true));
  units.forEach((u) => df.set(u.text, (df.get(u.text) ?? 0) + 1));
  return { entry, units };
});
compiled.forEach((c) =>
  c.units.forEach((u) => {
    const d = df.get(u.text) ?? 1;
    u.weight = u.words > 1 ? 2.6 * u.words : 2.4 / Math.sqrt(d);
  })
);

export type Answer = KnowledgeEntry;

export function findAnswer(question: string): { entry: Answer; score: number } | null {
  const q = tokens(question);
  if (q.length === 0) return null;
  const qJoined = " " + q.join(" ") + " ";
  const qSet = new Set(q);

  let best: { entry: KnowledgeEntry; score: number } | null = null;
  for (const c of compiled) {
    let score = 0;
    for (const u of c.units) {
      if (u.words > 1) {
        if (qJoined.includes(" " + u.text + " ")) score += u.weight;
      } else if (qSet.has(u.text)) {
        score += u.weight;
      } else if (u.text.length >= 5) {
        const max = u.text.length >= 8 ? 2 : 1;
        if (q.some((t) => t.length >= 5 && distance(t, u.text, max) <= max)) score += u.weight * 0.7;
      }
    }
    if (score > 0 && (!best || score > best.score)) best = { entry: c.entry, score };
  }
  return best && best.score >= 1.5 ? best : null;
}
