import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/layout/navbar/navbar";
import Footer from "@/component/layout/footer/Footer";
import Toaster from "@/component/shared/toast/Toaster";

// The site font. next/font downloads it at build time and serves it from this site,
// so no request goes to Google when a visitor loads a page. globals.css reads the variable.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: {
    default: "Online Taxation | Accounting and Tax Services for UK Businesses",
    template: "%s | Online Taxation",
  },
  description:
    "Online Taxation Ltd provides fixed-fee accounting, bookkeeping, payroll, VAT and tax return services for UK sole traders, limited companies, contractors and small businesses.",
};

// Colours the phone browser's address bar to match the brand navy.
export const viewport = {
  themeColor: "#1F3F66",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      {/* Browser extensions (ColorZilla, Grammarly and others) add attributes to <body>
          before React loads. This ignores those on this one element only, not its children. */}
      <body className="antialiased" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
