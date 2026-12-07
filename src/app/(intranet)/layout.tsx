import { requireUser } from "@/lib/session";
import { Shell } from "@/components/shell";
export default async function IntranetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  return <Shell name={user.name ?? "Reviewer"}>{children}</Shell>;
}
