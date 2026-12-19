import { notFound } from "next/navigation";
import { pageMetadata } from "../seo";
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
  if (!Object.hasOwn(sections, section)) notFound();
  return pageMetadata(section);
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
