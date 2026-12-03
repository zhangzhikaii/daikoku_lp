import { ActivityView, activityMetadata, activityStaticParams } from "@/views";

type Props = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export const generateStaticParams = activityStaticParams;

export async function generateMetadata({ params }: Props) {
  return activityMetadata((await params).id, "en");
}

export default async function ActivityPage({ params }: Props) {
  return <ActivityView id={(await params).id} locale="en" />;
}
