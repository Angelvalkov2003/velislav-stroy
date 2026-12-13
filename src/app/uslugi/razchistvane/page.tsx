import { ServicePage } from "@/components/services/service-page";
import { buildMetadata } from "@/lib/seo";
import { getService } from "@/lib/services";

const service = getService("razchistvane");

export const metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
});

export default function Page() {
  return <ServicePage slug="razchistvane" />;
}