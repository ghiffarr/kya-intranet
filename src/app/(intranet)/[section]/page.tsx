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
        <h1>{info.title}</h1>
      </div>
      <SectionContent section={section} />
    </>
  );
}
