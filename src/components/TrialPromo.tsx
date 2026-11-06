import type { ReactNode } from "react";
import { SHOW_24H_TRIAL } from "@/lib/features";

/** Trial buttons / banner only — fully removed from UI while ads mode is on. */
export default function TrialPromo({ children }: { children: ReactNode }) {
  if (!SHOW_24H_TRIAL) return null;
  return <>{children}</>;
}
