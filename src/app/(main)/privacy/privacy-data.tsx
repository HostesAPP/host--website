import type { PolicySection } from "@/components/legal/PolicyPage";

export const highlights = [
  "We collect account, profile, verification, payment, booking, and technical data needed to operate the marketplace.",
  "Public profile content may be visible to other users; identity documents, NIN, and bank details are not shown publicly.",
  "We do not sell personal data or track users during events.",
  "The Platform is for people aged 18 and over only.",
  "You can contact us to exercise rights available under the Nigeria Data Protection Act 2023.",
];

const tableClassName = "w-full min-w-150 text-left text-sm";
const headingClassName = "bg-surface-soft text-foreground";
const cellClassName = "border-t border-border-subtle px-4 py-3 align-top";

export const sections: PolicySection[] = [
  {
    title: "1. Who we are and what this Policy covers",
    content: (
      <>
        <p>
          This Privacy Policy explains how Hosté Technology Limited ("Hosté", "we", "us") collects, uses, shares, and protects personal data when you use our website, apps, and related services (the "Platform"). We are the data controller of the personal data described here.
        </p>
        <p>
          Hosté is a marketplace and technology platform that connects Brands with independent professionals ("Hostés"). We are not an employer, agency, venue, or event organiser. This Policy forms part of our Terms of Use.
        </p>
        <p>
          We process personal data under the Nigeria Data Protection Act 2023 ("NDPA"), its regulations, and other applicable Nigerian law.
        </p>
      </>
    ),
  },
  {
    title: "2. 18 and over only",
    content: (
      <>
        <p>
          The Platform is not for anyone under 18. We do not knowingly collect personal data from persons under 18, and users confirm their age at sign-up.
        </p>
        <p>
          We may ask for proof of age and identity at any time. If we learn that an under-18 person has registered or appeared in content, we will remove the account and related data as soon as practicable, subject to records we must retain for legal, safety, or reporting purposes.
        </p>
      </>
    ),
  },
  {
    title: "3. Personal data we collect",
    content: (
      <>
        <p>We collect the following categories of data when needed to provide and protect the Platform.</p>
        <div className="overflow-x-auto border border-border-subtle">
          <table className={tableClassName}>
            <thead className={headingClassName}>
              <tr>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Examples</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Account data", "Name, email, phone number, hashed password, role, and referral code."],
                ["Profile data", "Photos, videos, category, rate, availability, bio, experience, city, and area."],
                ["Business data", "Company details, contact person, social pages, address, venue details, and references."],
                ["Identity and verification data", "NIN, identity document, residential address, proof of age, and identity matching results."],
                ["Financial and booking data", "Bank details, payouts, booking amounts, payment references, event details, messages, ratings, reviews, and reports."],
                ["Location, technical, and communications data", "Venue address, map pin, approximate IP location, device and log data, support messages, Ask Lade chats, and referral activity."],
              ].map(([category, examples]) => (
                <tr key={category}>
                  <td className={cellClassName}>{category}</td>
                  <td className={cellClassName}>{examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          You are responsible for the accuracy of information you provide. Some information is optional, but without necessary details we may be unable to approve an account or process a payment. Please do not add sensitive information such as health, religion, politics, sexual life, or criminal-record information to profiles, messages, or Ask Lade chats.
        </p>
      </>
    ),
  },
  {
    title: "4. How and why we use personal data",
    content: (
      <>
        <p>We use personal data to create and manage accounts, display profiles, run bookings, process payments and payouts, verify identity, prevent fraud, handle reports and disputes, provide support, send service notices, improve the Platform, and comply with legal obligations.</p>
        <p>
          Our legal bases under the NDPA include performance of a contract, legitimate interests, legal obligations, vital interests, and consent where required. We do not sell personal data or make fully automated decisions with legal or similarly significant effects without human review.
        </p>
      </>
    ),
  },
  {
    title: "5. What other people can see",
    content: (
      <>
        <p>
          A Hosté profile may publicly show a name or display name, photos, video, category, rate, availability, badge status, ratings, reviews, and completed-booking count. Booking participants see the information needed to carry out the booking, such as relevant contact channels, venue, time, dress code, and role.
        </p>
        <p>
          NIN, identity documents, residential address, bank details, proof of age, and Brand KYC details are not shown to other users. Once information is public or shared with another user, we cannot control how they copy or share it.
        </p>
      </>
    ),
  },
  {
    title: "6. How we share personal data",
    content: (
      <>
        <p>We share data only where needed to operate, secure, or lawfully administer the Platform.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Payment and banking partners, including Paystack and banks involved in a transaction.</li>
          <li>Identity-verification providers and, where lawful, government identity databases such as NIMC.</li>
          <li>Hosting, storage, database, messaging, email, analytics, and notification providers.</li>
          <li>AI service providers supporting Ask Lade, matching, and profile suggestions; we aim not to send identity documents or bank details to them.</li>
          <li>Professional advisers, auditors, insurers, and parties to a restructuring, sale, or merger.</li>
          <li>Authorities, courts, regulators, and other parties where required by law or needed to protect safety, prevent crime, or enforce our rights.</li>
        </ul>
        <p>We require service providers to protect data and use it only for the services they perform for us.</p>
      </>
    ),
  },
  {
    title: "7. International transfers",
    content: <p>Our providers may store or process data outside Nigeria. Where we transfer personal data abroad, we use safeguards required by the NDPA, such as contracts, adequacy findings, or consent where required.</p>,
  },
  {
    title: "8. NIN and identity data",
    content: (
      <>
        <p>We use NIN and identity data only to verify identity, match names to bank accounts, help prevent fraud and underage use, and meet legal duties. Access is limited to authorised staff and providers, and this information is not public.</p>
        <p>Verification confirms only that information matched a record at the time of the check. It is not a criminal, safety, or background check and is not a guarantee about any person.</p>
      </>
    ),
  },
  {
    title: "9. Safety, locations, and events",
    content: (
      <>
        <p>Hosté does not monitor, track, or supervise users during events. Venue addresses and map pins are entered by Brands and are not verified by us. Distance and travel estimates are indicative only.</p>
        <p>If you choose to share a live location with a friend or contact, that arrangement is outside the Platform and we have no access to it. Each user remains responsible for their own safety and decisions before, during, and after an event.</p>
      </>
    ),
  },
  {
    title: "10. How long we keep data",
    content: (
      <div className="overflow-x-auto border border-border-subtle">
        <table className={tableClassName}>
          <thead className={headingClassName}>
            <tr>
              <th className="px-4 py-3 font-semibold">Data</th>
              <th className="px-4 py-3 font-semibold">Retention</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Account and profile data", "While active, then deleted or anonymised within 30 days of closure unless a longer period is needed."],
              ["Identity and verification records", "Up to 6 years after closure, or longer where law, fraud prevention, or a dispute requires."],
              ["Payment, booking, tax, reports, disputes, and suspensions", "At least 6 years, or until a claim is resolved where applicable."],
              ["Support messages and Ask Lade chats", "Up to 24 months."],
              ["Technical logs", "Up to 12 months unless needed for a security investigation."],
            ].map(([data, retention]) => (
              <tr key={data}>
                <td className={cellClassName}>{data}</td>
                <td className={cellClassName}>{retention}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    title: "11. Your rights",
    content: (
      <>
        <p>Subject to conditions and exceptions under the NDPA, you may ask us to confirm or provide a copy of your data, correct inaccurate information, delete data no longer needed, restrict or object to certain processing, withdraw consent, request a portable copy, or ask for human review of automated decisions.</p>
        <p>To make a request, email hello@bookhostes.com from the address on your account. We may ask for proof of identity and aim to respond within 30 days. You may complain to the Nigeria Data Protection Commission if you are unhappy with our response.</p>
      </>
    ),
  },
  {
    title: "12. Security and cookies",
    content: (
      <>
        <p>We use reasonable technical and organisational measures, including encryption in transit, access controls, hashed passwords, and monitoring. No system is completely secure; keep your password confidential and tell us promptly about suspected unauthorised access.</p>
        <p>We use cookies and similar technologies to keep you signed in, remember preferences, measure usage, and improve performance. You can control cookies through browser or device settings, although some features may not work without them.</p>
      </>
    ),
  },
  {
    title: "13. Third-party sites, content, and other users' data",
    content: (
      <>
        <p>Third-party websites, ticket pages, social media, Brands, Venues, and Hostés have their own practices. Users receiving information through a booking must use it only for that booking and keep it confidential.</p>
        <p>By uploading content, you confirm that you own it or have permission to use it, that everyone shown is 18 or over and has agreed to appear, and that it is lawful and not misleading. You grant Hosté a non-exclusive, royalty-free licence to host, display, resize, and distribute that content so the Platform works.</p>
      </>
    ),
  },
  {
    title: "14. Rules for using other people's data",
    content: (
      <>
        <p>Data visible on the Platform is for using the Platform only. You must not copy, scrape, harvest, sell, publish, or use it for another purpose.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Do not bulk-collect profiles, images, rates, ratings, or contact details.</li>
          <li>Do not publicly share another user's details, images, or messages without consent.</li>
          <li>Do not use booking information to pressure, pursue, or contact someone outside the booking or bypass Platform payments.</li>
          <li>Do not impersonate Hosté, its team, or any user, or use our name or marks to imply an endorsement.</li>
        </ul>
      </>
    ),
  },
  {
    title: "15. Ask Lade and automated tools",
    content: <p>Ask Lade, smart matching, and profile suggestions use automated processing and may involve third-party AI services. Outputs can be incomplete or wrong and are not legal, financial, professional, or safety advice. Do not enter sensitive information, ID numbers, or bank details into Ask Lade chats.</p>,
  },
  {
    title: "16. Changes and contact",
    content: (
      <>
        <p>We may update this Policy and will publish the revised version. For material changes, we may notify you in the app or by email where appropriate.</p>
        <p>Contact Hosté Technology Limited in Lagos, Nigeria at hello@bookhostes.com for privacy questions or requests.</p>
      </>
    ),
  },
];
