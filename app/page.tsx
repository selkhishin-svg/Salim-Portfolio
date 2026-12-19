import { Hero, About, Experience, Contact } from "../components/Sections";
import { Work } from "../components/Interactive";
import { pageMetadata } from "./seo";

export const metadata = pageMetadata("home");

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Contact />
    </>
  );
}
