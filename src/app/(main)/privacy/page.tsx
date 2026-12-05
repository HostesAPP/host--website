import PolicyPage from "@/components/legal/PolicyPage";
import { highlights, sections } from "./privacy-data";

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      description="How Hosté collects, uses, shares, and protects personal data when you use the Platform."
      highlights={highlights}
      sections={sections}
      contactTitle="Questions about your privacy?"
      contactDescription="Contact our team to ask about this Policy or to exercise your data protection rights."
    />
  );
}
