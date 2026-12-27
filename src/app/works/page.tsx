import type { Metadata } from "next";
import { Redirect } from "@/components/Redirect";

export const metadata: Metadata = { robots: { index: false } };

export default function WorksPage() {
  return <Redirect to="/#portfolio" label="Portfolio" />;
}
