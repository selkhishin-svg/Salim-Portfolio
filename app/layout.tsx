import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
import { Header } from "../components/Interactive";
import { linkedin } from "../components/content";
import { origin, portrait } from "./seo";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  authors: [{ name: "Salim El Khishin", url: origin + "/" }],
  icons: { icon: "/mark.svg" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="dark") document.documentElement.dataset.theme="dark"}catch{}',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Salim El Khishin",
              "@id": origin + "/#person",
              url: origin + "/",
              image: portrait,
              sameAs: [linkedin],
              knowsAbout: [
                "Outbound sales",
                "Lead qualification",
                "Business development",
                "Market analysis",
                "Project management",
              ],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "University of California San Diego",
              },
              jobTitle: "Outbound Sales Specialist",
            }),
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="wrap flex items-center justify-between">
          <span>© {new Date().getFullYear()} Salim El Khishin</span>
          <a href="/#home">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
