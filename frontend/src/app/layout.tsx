import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

import { AuthProvider } from "@/context/auth-context";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TaskFlow — Task Management",
  description: "A full-stack task management application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.className} min-h-screen bg-gray-50 text-gray-900 antialiased`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
