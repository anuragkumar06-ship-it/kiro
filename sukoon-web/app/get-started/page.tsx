import type { Metadata } from "next";
import { Suspense } from "react";
import { GetStartedFlow } from "@/components/get-started/flow";

export const metadata: Metadata = {
  title: "Get started — Find a Care Manager for your parents",
  description:
    "Five minutes to start. We don&rsquo;t ask for payment until you&rsquo;ve met your Care Manager and they&rsquo;ve been approved by you.",
};

export default function GetStartedPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <GetStartedFlow />
    </Suspense>
  );
}
