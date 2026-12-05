import { allDemos, getDemoBySlug } from "@/data/invitation-template";
import { InvitationExperience } from "@/components/karsa/invitation/invitation-experience";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return allDemos.map((d) => ({ slug: d.slug }));
}

export default async function InvitationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getDemoBySlug(slug);
  if (!data) notFound();
  return <InvitationExperience data={data} />;
}
