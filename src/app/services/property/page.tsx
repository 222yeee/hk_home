import { CustomerServicePage } from "@/components/sections/services/CustomerServicePage";
import { getCustomer } from "@/data/customers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "건물주·개인 철거",
  description: getCustomer("property")!.page.metaDescription,
  path: "/services/property",
});

/** PG-005 건물주·개인 */
export default function Page() {
  return <CustomerServicePage slug="property" />;
}
