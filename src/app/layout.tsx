import type { Metadata } from "next";
import { Mulish, Raleway, Roboto } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/lib/data/profile";
import "./globals.css";

const roboto = Roboto({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mulish = Mulish({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-nav", display: "swap" });

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  metadataBase: new URL("https://mizanur.info"),
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.heroLead,
    url: "https://mizanur.info",
    siteName: profile.name,
    type: "website",
    images: [{ url: profile.photo }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=null;try{t=localStorage.getItem('theme')}catch(e){}var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.setAttribute('data-theme',d?'dark':'light');r.setAttribute('data-theme-mode',t==='dark'||t==='light'?t:'system')})();`,
          }}
        />
      </head>
      <body
        className={`${roboto.variable} ${mulish.variable} ${raleway.variable}`}
        suppressHydrationWarning
      >
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
