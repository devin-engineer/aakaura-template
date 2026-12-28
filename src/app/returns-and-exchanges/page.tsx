import { PolicyPage, policyMetadata } from "@/components/PolicyPage";

export const metadata = policyMetadata("returns-and-exchanges");

export default function Page() {
  return <PolicyPage slug="returns-and-exchanges" />;
}
