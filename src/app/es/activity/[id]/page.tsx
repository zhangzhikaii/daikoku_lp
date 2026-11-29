import { ActivityView, activityMetadata, activityStaticParams } from "@/views";

type Props = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export const generateStaticParams = activityStaticParams;

export async function generateMetadata({ params }: Props) {
  return activityMetadata((await params).id, "es");
}

export default async function ActivityPage({ params }: Props) {
  return <ActivityView id={(await params).id} locale="es" />;
}
