import type { Metadata } from "next";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { DemoShell } from "@/components/demo/DemoShell";

export const metadata: Metadata = {
  title: "Console — Ownership-as-a-Service Demo",
  description:
    "Explore the TPAM Ownership-as-a-Service engine: assets, ownership timelines, transfers, royalties, attendee verification and an immutable audit trail.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnimatedBackground />
      <DemoShell>{children}</DemoShell>
    </>
  );
}
