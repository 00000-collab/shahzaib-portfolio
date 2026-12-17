import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Shahzaib Sarwar | Full-Stack Blockchain Developer & Web3 Engineer",
  description:
    "Portfolio of Shahzaib Sarwar, Full-Stack Blockchain Developer and Solidity & Web3 Engineer building secure smart contracts, Ethereum protocols, and decentralized applications.",
  keywords: [
    "Shahzaib Sarwar",
    "Full-Stack Blockchain Developer",
    "Solidity & Web3 Engineer",
    "Ethereum",
    "Smart Contracts",
    "DApps",
    "Hardhat",
    "Next.js",
  ],
  authors: [{ name: "Shahzaib Sarwar" }],
  openGraph: {
    title: "Shahzaib Sarwar | Full-Stack Blockchain Developer & Web3 Engineer",
    description:
      "Building Secure Blockchain Solutions for the Decentralized Future.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shahzaib Sarwar | Full-Stack Blockchain Developer & Web3 Engineer",
    description:
      "Building Secure Blockchain Solutions for the Decentralized Future.",
  },
};

const themeInitScript = `
(function() {
  try {
    var raw = localStorage.getItem('shahzaib-portfolio-theme');
    var prefs = raw ? JSON.parse(raw) : {};
    var appearance = ['dark','light','system'].indexOf(prefs.appearance) !== -1 ? prefs.appearance : 'dark';
    var accent = ['cyan','emerald','blue','violet','orange'].indexOf(prefs.accent) !== -1 ? prefs.accent : 'cyan';
    var density = ['comfortable','compact'].indexOf(prefs.density) !== -1 ? prefs.density : 'comfortable';
    var resolved = appearance === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : appearance;
    var r = document.documentElement;
    r.setAttribute('data-theme', resolved);
    r.setAttribute('data-accent', accent);
    r.setAttribute('data-density', density);
    if (resolved === 'dark') r.classList.add('dark'); else r.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-accent="cyan"
      data-density="comfortable"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
