import type { Metadata } from "next";
import "./globals.css";
import { SCHOOL } from "@/lib/school";
import ChatAssistant from "./components/ChatAssistant";

export const metadata: Metadata = {
  title: {
    default: `${SCHOOL.name}, ${SCHOOL.city}`,
    template: `%s | ${SCHOOL.name}`,
  },
  description: `${SCHOOL.name} in ${SCHOOL.city}, ${SCHOOL.state}: nursery, primary and secondary education that combines modern subjects with Islamic and Quranic studies.`,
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
