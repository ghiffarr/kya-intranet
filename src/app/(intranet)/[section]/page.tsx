import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { sections } from "@/lib/content";
import { SectionContent } from "@/components/section-content";
export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  await requireUser();
  const { section } = await params;
  const info = sections.find(
    (s) => s.slug === section && s.slug !== "dashboard",
  );
  if (!info) notFound();
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR CONNECTED STUDIO</p>
          <h1>{info.title}</h1>
          <p>{info.description}</p>
        </div>
        <span className="sample-tag">SAMPLE CONTENT</span>
      </div>
      <SectionContent section={section} />
    </>
  );
}
