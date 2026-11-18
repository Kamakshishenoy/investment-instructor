import "./globals.css";
import { InsuranceProvider } from "@/context/InsuranceContext";

export const metadata = {
  title: "Investment Instructor",
  description: "Investment education, portfolio insights, and market news.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <InsuranceProvider>{children}</InsuranceProvider>
      </body>
    </html>
  );
}
