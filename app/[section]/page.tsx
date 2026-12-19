import { notFound } from "next/navigation";
import { Work } from "../../components/Interactive";
import { About, Experience, Contact } from "../../components/Sections";

const sections = {
  projects: Work,
  about: About,
  experience: Experience,
  contact: Contact,
};
type Props = { params: Promise<{ section: keyof typeof sections }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}
export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  return { title: section[0].toUpperCase() + section.slice(1) };
}
export default async function Page({ params }: Props) {
  const { section } = await params;
  const Section = sections[section];
  if (!Section) notFound();
  return (
    <>
      <h1 className="sr-only">Salim El Khishin — {section}</h1>
      <Section />
      {section !== "contact" && <Contact />}
    </>
  );
}
