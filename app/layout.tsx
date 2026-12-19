import type { Metadata } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";
import { Header } from "../components/Interactive";
import { linkedin } from "../components/content";

export const metadata: Metadata = {
  title: {
    default: "Salim El Khishin | Sales & Business Development",
    template: "%s | Salim El Khishin",
  },
  description:
    "Meet Salim El Khishin, a UC San Diego graduate whose leads generated $825K+ in closed revenue in 7 months. Explore outbound sales, recruiting and business strategy projects.",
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
              sameAs: [linkedin],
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
