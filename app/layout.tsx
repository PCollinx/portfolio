import type { Metadata, Viewport } from "next";
import { Architects_Daughter, Public_Sans } from "next/font/google";
import { RoughFilter } from "@/components/paper/Ruled";
import { SheetTabs } from "@/components/paper/SheetTabs";
import { ThemeSwitch } from "@/components/paper/ThemeSwitch";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

const architects = Architects_Daughter({
  variable: "--font-architects",
  weight: "400",
  subsets: ["latin"],
});

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = "Collins Paul, mobile and frontend engineer";
const description =
  "Collins Paul builds apps for phones and the web with React Native, React and Next.js. Based in Abuja, Nigeria.";

export const metadata: Metadata = {
  metadataBase: new URL(
    productionHost ? `https://${productionHost}` : "http://localhost:3000"
  ),
  title: { default: title, template: "%s | Collins Paul" },
  description,
  authors: [{ name: "Collins Paul" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-16.svg", sizes: "16x16", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icon-192.svg", sizes: "192x192", type: "image/svg+xml" }],
  },
  manifest: "/manifest.json",
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d9d9d9" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Runs before paint so the saved paper colour never flashes.
const themeScript = `try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${publicSans.variable} ${architects.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <RoughFilter />
        <div className="mx-auto max-w-[1280px] px-2 pt-3.5 pb-14 sm:px-8 sm:pt-9 lg:px-14">
          <header className="relative z-10 flex flex-wrap-reverse items-end justify-between gap-x-6 gap-y-2 px-2 sm:px-9">
            <SheetTabs />
            <ThemeSwitch />
          </header>
          <main className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1.5 -bottom-2 -rotate-[0.8deg] bg-under shadow-[0_5px_14px_rgba(0,0,0,0.2)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1 -bottom-1 rotate-[0.5deg] bg-under shadow-[0_3px_10px_rgba(0,0,0,0.16)]"
            />
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
