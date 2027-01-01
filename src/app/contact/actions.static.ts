/**
 * Stand-in for actions.ts in the static GitHub Pages build, which cannot
 * contain server actions. next.config.ts swaps it in only for that build.
 * The form uses its own check-only action there, so this is never called.
 */
import { notConnectedMessage, type EnquiryState } from "./enquiry";

export async function sendEnquiry(): Promise<EnquiryState> {
  return { status: "error", message: notConnectedMessage() };
}
