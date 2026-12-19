import type { Metadata } from "next";

// Keep production URLs stable across preview builds and alternate deployments.
export const origin = "https://salim-el-khishin.vercel.app";
export const portrait = origin + "/salim.webp";

const pages = {
  home: {
    title: "Salim El Khishin | Sales & Business Development",
    description:
      "Explore Salim El Khishin’s work in sales, recruiting, and business strategy, including $825K+ in qualified pipeline generated over 7 months.",
  },
  projects: {
    title: "Sales & Business Strategy Case Studies | Salim El Khishin",
    description:
      "See how Salim El Khishin sourced solar leads, coached a new sales rep, managed a four-person Markstrat simulation solo, and analyzed over 100 companies.",
  },
  about: {
    title: "About Salim El Khishin | Sales & Business Development",
    description:
      "From a multilingual household in Dubai to UC San Diego and door-to-door sales, learn what shaped Salim El Khishin’s approach to business and customer relationships.",
  },
  experience: {
    title: "Experience & Education | Salim El Khishin",
    description:
      "Explore Salim El Khishin’s experience at Flex Power and MC Accounting, his double major at UC San Diego, and his year at the University of Barcelona.",
  },
  contact: {
    title: "Contact Salim El Khishin | Sales & Business Development",
    description:
      "Contact Salim El Khishin about sales and business development opportunities by email, phone, or LinkedIn, or download his résumé.",
  },
};

export function pageUrl(page: keyof typeof pages) {
  return page === "home" ? origin + "/" : origin + "/" + page + "/";
}

export function pageMetadata(page: keyof typeof pages): Metadata {
  const { title, description } = pages[page];
  const url = pageUrl(page);
  const images = [{ url: portrait, width: 1204, height: 1196, alt: "Salim El Khishin" }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Salim El Khishin",
      locale: "en_US",
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary", title, description, images },
  };
}
