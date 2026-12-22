import type { Metadata } from "next";
import "./globals.css";
import { SCHOOL } from "@/lib/school";
import { SITE_URL } from "@/lib/site";
import ChatAssistant from "./components/ChatAssistant";

const DESCRIPTION = `${SCHOOL.name} in ${SCHOOL.city}, ${SCHOOL.state}: nursery, primary and secondary education that combines modern subjects with Islamic and Quranic studies.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SCHOOL.name}, ${SCHOOL.city}`,
    template: `%s | ${SCHOOL.name}`,
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SCHOOL.name,
    title: `${SCHOOL.name}, ${SCHOOL.city}`,
    description: DESCRIPTION,
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SCHOOL.name}, ${SCHOOL.city}`,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body">
        {children}
        <ChatAssistant />
      </body>
    </html>
  );
}
