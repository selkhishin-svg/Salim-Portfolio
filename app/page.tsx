import { Hero, About, Experience, Contact } from "../components/Sections";
import { Work } from "../components/Interactive";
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
