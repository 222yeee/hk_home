import { CustomerServicePage } from "@/components/sections/services/CustomerServicePage";
import { getCustomer } from "@/data/customers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "건설사·기업 철거",
  description: getCustomer("business")!.page.metaDescription,
  path: "/services/business",
});

/** PG-004 건설사·기업 */
export default function Page() {
  return <CustomerServicePage slug="business" />;
}
