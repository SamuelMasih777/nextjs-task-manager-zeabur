import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Task Manager",
<<<<<<< HEAD
  description: "A simple task manager with categories, filters, sorting, and local persistence."
=======
  description: "A dark-themed task manager with categories, filtering, sorting, and local persistence."
>>>>>>> b29ae4e (Initial commit from Madeline Vibe Coding Platform)
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
<<<<<<< HEAD
      <body className="min-h-screen bg-bg text-slate-100 antialiased">
=======
      <body className="min-h-dvh bg-surface-1 text-slate-100 antialiased">
>>>>>>> b29ae4e (Initial commit from Madeline Vibe Coding Platform)
        {children}
      </body>
    </html>
  );
}
