import "./globals.css";

export const metadata = {
  title: "Investment Instructor",
  description: "Investment education, portfolio insights, and market news.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
