import { PolicyPage, policyMetadata } from "@/components/PolicyPage";

export const metadata = policyMetadata("shipping-and-delivery");

export default function Page() {
  return <PolicyPage slug="shipping-and-delivery" />;
}
