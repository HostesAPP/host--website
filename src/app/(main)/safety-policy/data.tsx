import type { PolicySection } from "@/components/legal/PolicyPage";

export const highlights = [
  "You decide which bookings you accept. Decline or leave if an event feels unsafe.",
  "Hosté checks Brands and Hostés, but checks reduce risk and do not guarantee safety.",
  "Confirm the venue, organiser, role, hours, pay, and transport plan before accepting a booking.",
  "Late-night events carry extra risk. Follow the additional precautions in this Policy.",
  "In an emergency, call 112 or your local police first, then report the incident to Hosté.",
];

const tableClassName = "w-full min-w-150 text-left text-sm";
const headingClassName = "bg-surface-soft text-foreground";
const cellClassName = "border-t border-border-subtle px-4 py-3 align-top";

export const sections: PolicySection[] = [
  {
    title: "1. Purpose and scope",
    content: (
      <>
        <p>This Safety Policy explains how Hosté Technology Limited ("Hosté", "we", "us") approaches safety on the Platform, the checks we run, what we expect from each user, and where our responsibility ends. It applies to Hostés, Brands, and Event Planners.</p>
        <p>Events and nightlife can involve crowds, alcohol, late hours, travel, and people you do not know. Following this Policy is part of using Hosté and forms part of our Terms of Use.</p>
      </>
    ),
  },
  {
    title: "2. Our role",
    content: (
      <>
        <p>Hosté is a marketplace and technology platform that connects Brands with independent professionals. We are not an employer, agency, venue, security provider, or event organiser.</p>
        <p>We do not monitor, track, supervise, or control events, venues, Brands, or Hostés. We are not present at events and cannot protect anyone physically. Information on the Platform may be incomplete, out of date, or inaccurate.</p>
      </>
    ),
  },
  {
    title: "3. You are responsible for your own safety",
    content: (
      <>
        <p>Each user is responsible for their own safety, decisions, and conduct. By accepting or making a booking, you confirm that you have judged the event, venue, and people involved to be acceptable to you.</p>
        <p>Nobody can make you take a booking, stay at an event, drink alcohol, travel with someone, or do anything you are not comfortable with. Do not go to or remain in a place where you feel unsafe.</p>
      </>
    ),
  },
  {
    title: "4. You can always say no",
    content: (
      <>
        <p>A Hosté may decline, cancel, or leave a booking at any time because they feel unsafe or uncomfortable. Use the "Safety concern" reason in the app and add a brief note where possible.</p>
        <p>A cancellation or early departure for a genuine safety reason will not count as a cancellation strike or affect a rating, subject to review. Brands may also cancel for safety reasons; refunds follow the Terms of Use and Refund Policy.</p>
      </>
    ),
  },
  {
    title: "5. How we verify Brands",
    content: (
      <>
        <p>Before a Brand or Event Planner can book, we may complete the following checks.</p>
        <div className="overflow-x-auto border border-border-subtle">
          <table className={tableClassName}>
            <thead className={headingClassName}>
              <tr>
                <th className="px-4 py-3 font-semibold">Check</th>
                <th className="px-4 py-3 font-semibold">What it involves</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Identity of the contact person", "NIN and valid ID matched to the account name."],
                ["Business bank account", "A traditional bank account in the business or contact person's name. Fintech wallets are not accepted."],
                ["Reference person and business details", "A person who can confirm the Brand, plus company, location, social, and CAC details where applicable."],
                ["Manual review and ongoing signals", "Team review before approval, then ratings, reports, and fraud-pattern monitoring."],
              ].map(([check, detail]) => (
                <tr key={check}>
                  <td className={cellClassName}>{check}</td>
                  <td className={cellClassName}>{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Verification confirms only that information matched a record at the time of the check. It is not a criminal record check, safety inspection, or guarantee that a Brand, venue, or event is safe.</p>
      </>
    ),
  },
  {
    title: "6. How we verify Hostés",
    content: <p>Hostés are approved before going live. We check NIN and identity, bank-account name matching, profile photos and video, and basic profile details. A Verified badge or Circle membership shows that these checks and, where applicable, a badge purchase were completed. It is not a guarantee of conduct, skills, or suitability.</p>,
  },
  {
    title: "7. Your own checks before accepting or booking",
    content: (
      <>
        <p>Our checks are one layer. Every Hosté should confirm the Brand and event before accepting, and every Brand should check the Hosté it books.</p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-border-subtle p-5">
            <h3 className="font-semibold">Before accepting, a Hosté should</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Read the Brand profile, ratings, reviews, and booking history.</li>
              <li>Search the Brand and venue online and confirm the venue on a map.</li>
              <li>Confirm the role, dress code, hours, and pay in writing.</li>
              <li>Tell a trusted person the venue, times, and transport plan.</li>
              <li>Plan safe transport and food for late shifts.</li>
            </ul>
          </div>
          <div className="border border-border-subtle p-5">
            <h3 className="font-semibold">Before booking, a Brand should</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Read the Hosté profile, ratings, reviews, and completed bookings.</li>
              <li>Confirm role, dress code, hours, and pay clearly in the booking.</li>
              <li>Meet or call the Hosté where possible, especially for large or late events.</li>
              <li>Give honest venue, crowd, hours, alcohol-service, and contact details.</li>
            </ul>
          </div>
        </div>
        <p>Keep communication and payment on the Platform. A request to move changes, messages, or payment off the Platform is a warning sign and removes the protection of escrow, records, and reporting.</p>
      </>
    ),
  },
  {
    title: "8. Nightclubs, bars, and late-night events",
    content: (
      <ul className="list-disc space-y-2 pl-6">
        <li>Accept bookings only at real, identifiable venues and check the venue name and map pin before accepting.</li>
        <li>Be wary of private residences, unnamed or changing locations, or a Brand that will not identify the venue.</li>
        <li>Know your role before arriving. Hosté bookings are for professional hospitality, promotion, and hosting work only.</li>
        <li>You are never required to drink alcohol, use substances, or accept open drinks from anyone.</li>
        <li>Stay in public areas, avoid private rooms or cars alone with guests or staff, and do not share personal contact or location details with guests.</li>
        <li>Keep your phone charged, know exits and security staff, arrange your own trusted transport home, and leave if you feel pressured, threatened, or unwell.</li>
      </ul>
    ),
  },
  {
    title: "9. Before, during, and after a booking",
    content: (
      <div className="overflow-x-auto border border-border-subtle">
        <table className={tableClassName}>
          <thead className={headingClassName}>
            <tr>
              <th className="px-4 py-3 font-semibold">Stage</th>
              <th className="px-4 py-3 font-semibold">What to do</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Before", "Verify the Brand and venue, confirm role, hours, pay, and dress code, tell someone the details, plan transport, and charge your phone."],
              ["On arrival", "Find your named contact, check that the venue matches the booking, note exits and security, and confirm hours and breaks."],
              ["During", "Stay in public areas, keep your own drink, do not leave with guests, keep to the agreed role, and leave if unsafe."],
              ["If something goes wrong", "Move to a safe place, call 112 if in danger, contact security or your Brand contact, tell someone you trust, and report it in the app."],
              ["After", "Get home safely, confirm with your trusted person, rate honestly, and report a concern within 24 hours."],
            ].map(([stage, action]) => (
              <tr key={stage}>
                <td className={cellClassName}>{stage}</td>
                <td className={cellClassName}>{action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    title: "10. Warning signs: decline and report",
    content: (
      <ul className="list-disc space-y-2 pl-6">
        <li>A user refuses verification, avoids the Platform, or asks to move to WhatsApp, cash, or direct transfer.</li>
        <li>The venue is unclear, private, changing, or impossible to find.</li>
        <li>The role changes on arrival, or someone requests sexual favours, companionship, or anything outside the agreed role.</li>
        <li>There is pressure to drink, use drugs, stay late, attend an after-party, or leave with a guest.</li>
        <li>There is unusually high pay for little work, or any threat, harassment, groping, isolation, or intimidation.</li>
      </ul>
    ),
  },
  {
    title: "11. What is not allowed",
    content: (
      <ul className="list-disc space-y-2 pl-6">
        <li>Sexual services, escorting, or any similar arrangement.</li>
        <li>Anyone under 18 being booked, listed, photographed, or present as staff.</li>
        <li>Drugs, intimidation, violence, harassment, discrimination, or exploitation.</li>
        <li>Forcing, pressuring, or tricking anyone into something they did not agree to.</li>
        <li>Taking bookings or payments off the Platform to avoid its checks.</li>
      </ul>
    ),
  },
  {
    title: "12. Brand and Event Planner duties",
    content: (
      <ul className="list-disc space-y-2 pl-6">
        <li>Provide accurate venue, hours, role, dress code, and crowd details.</li>
        <li>Name a responsible on-site contact and have security or management at the venue.</li>
        <li>Do not pressure a Hosté to drink, go beyond the agreed role, or stay beyond agreed hours.</li>
        <li>Provide or arrange safe transport, or allow enough time and a safe exit, for late finishes where agreed.</li>
        <li>Provide water, rest breaks, and a reasonable safe place for belongings.</li>
        <li>Stop harassment by guests, staff, or contractors and cooperate with reports and authorities.</li>
      </ul>
    ),
  },
  {
    title: "13. Reporting and what we do",
    content: (
      <>
        <p>In an emergency, call 112 or your local police first. Hosté is not an emergency service and cannot send help.</p>
        <p>Report an incident in the app or by email to hello@bookhostes.com. Include the booking, what happened, and relevant evidence such as messages or screenshots.</p>
        <p>We may review the booking and messages, contact those involved, suspend or remove accounts, withhold payouts as our Terms allow, and share information with authorities where appropriate. We aim to protect a reporter's identity as far as law and fair process allow.</p>
      </>
    ),
  },
  {
    title: "14. Limitation of liability",
    content: (
      <p>To the fullest extent permitted by law, Hosté Technology Limited, its directors, staff, and partners are not liable for loss, injury, harm, theft, damage, death, or claims arising at, during, before, or after an event or booking, or from the acts or omissions of a Brand, Hosté, guest, venue, or other third party. Nothing in this Policy excludes liability that cannot be excluded by law.</p>
    ),
  },
  {
    title: "15. Acknowledgement and updates",
    content: <p>By creating an account, accepting a booking, or making a booking, you confirm that you have read and understood this Policy and accept the risks of attending events. We may update this Policy and will notify users in the app about material changes.</p>,
  },
  {
    title: "16. Contact",
    content: <p>For safety concerns, contact Hosté Technology Limited in Lagos, Nigeria at hello@bookhostes.com. In an emergency, contact 112 or your local police before contacting us.</p>,
  },
];
