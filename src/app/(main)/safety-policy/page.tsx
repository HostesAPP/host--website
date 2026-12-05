import PolicyPage from "@/components/legal/PolicyPage";
import { highlights, sections } from "./data";

export default function SafetyPolicyPage() {
  return (
    <PolicyPage
      title="Safety Policy"
      description="How Hosté helps make the Platform safer, what we check, and what every user must do before, during, and after a booking."
      highlights={highlights}
      sections={sections}
      contactTitle="Need to report a safety concern?"
      contactDescription="For an immediate emergency, call 112 or your local police first. Then contact Hosté with the booking details and any evidence you can safely provide."
    />
  );
}
