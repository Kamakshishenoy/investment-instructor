import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Investment Instructor",
  description: "Beginner-friendly financial education and insurance guides.",
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/insurance", label: "Insurance" },
  { href: "/newsletter", label: "Newsletter" },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[var(--background)] text-[var(--text)]">
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-[var(--border)] bg-white/90 backdrop-blur-sm">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
              <Link href="/" className="text-xl font-bold tracking-tight text-[var(--text)]">
                Investment Instructor
              </Link>
              <div className="hidden items-center gap-6 md:flex">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--primary)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-[var(--border)] bg-white">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
              <div>
                <p className="text-lg font-semibold text-[var(--text)]">Investment Instructor</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Simple, clear, and beginner-friendly financial education.</p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
                <Link href="/insurance" className="hover:text-[var(--primary)]">Insurance</Link>
                <Link href="/newsletter" className="hover:text-[var(--primary)]">Newsletter</Link>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
