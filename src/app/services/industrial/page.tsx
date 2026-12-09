import { CustomerServicePage } from "@/components/sections/services/CustomerServicePage";
import { getCustomer } from "@/data/customers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "공장·산업시설 철거",
  description: getCustomer("industrial")!.page.metaDescription,
  path: "/services/industrial",
});

/** PG-006 공장·산업시설 */
export default function Page() {
  return <CustomerServicePage slug="industrial" />;
}
