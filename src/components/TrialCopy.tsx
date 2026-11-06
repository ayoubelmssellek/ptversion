import type { ReactNode } from "react";
import { SHOW_24H_TRIAL } from "@/lib/features";

type TrialCopyProps = {
  /** Trial wording — only rendered visibly when SHOW_24H_TRIAL is true. */
  children: ReactNode;
  /** What visitors see while ads mode is on. */
  fallback?: ReactNode;
};

/**
 * Ads mode (`SHOW_24H_TRIAL === false`): users only see `fallback`.
 * Trial text for Google lives in `<SeoTrialText />` (one hidden block), not duplicated here.
 */
export default function TrialCopy({ children, fallback }: TrialCopyProps) {
  if (SHOW_24H_TRIAL) return <>{children}</>;
  return <>{fallback ?? null}</>;
}
