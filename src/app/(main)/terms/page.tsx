import PolicyPage from "@/components/legal/PolicyPage";
import { sections } from "../privacy/data";

const highlights = [
  "You must be at least 18 years old to use Hosté.",
  "Hosté is a marketplace, not an employer or staffing agency.",
  "Verification does not guarantee a booking, income, safety, or a user's conduct.",
  "Bookings, payment, cancellations, and disputes are governed by these Terms.",
  "Users are responsible for their own safety and for checking brands, venues, and booking details.",
];

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Use"
      description="The rules and responsibilities that apply when you use Hosté to arrange professional event-staffing bookings."
      highlights={highlights}
      sections={sections}
      contactTitle="Questions about our Terms?"
      contactDescription="Contact our team if you need clarification or want to report a concern about these Terms."
    />
  );
}
