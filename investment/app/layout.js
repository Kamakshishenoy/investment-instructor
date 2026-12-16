import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Investment Instructor",
  description: "Investment education, portfolio insights, and market news.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
