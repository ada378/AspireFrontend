import React from 'react';
import { companyInfo } from '../data/companyInfo';

// If the site starts collecting something new, or adds a tool such as Meta Pixel,
// update this page and the date below.
const UPDATED = '27 December 2026';

const link = 'text-blue-700 font-semibold underline underline-offset-2';

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <div className="bg-white">
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-12 pb-24 space-y-10 text-slate-700 text-base sm:text-lg leading-relaxed">
        <header className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-slate-600">Last updated: {UPDATED}</p>
          <p>
            This policy explains what information Aspire MediaTech Solutions ("we") collects on www.aspiremediatechsolution.in, why we collect it, and what you can ask us to do with it.
          </p>
        </header>

        <Section title="Information you give us">
          <p>We receive only what you type into our forms:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Call back form: your name, phone number, the service you need and an optional message.</li>
            <li>Contact form: your name, phone number, email address, the service you need, your budget and your message.</li>
            <li>Quote form in the catalogue: your name, phone number, email address, the services you selected and your notes.</li>
          </ul>
          <p>If you call, email or WhatsApp us, we also receive what you share there. Please do not send passwords or card details through our forms.</p>
        </Section>

        <Section title="Information collected automatically">
          <p>
            We use Google Analytics to understand how visitors use the website. It records details such as the pages you open, your device and browser type, your approximate location, how you reached us, and whether you clicked our call or WhatsApp button or submitted a form. We do not send your name, phone number, email address or message to Google Analytics.
          </p>
          <p>
            Google Analytics uses cookies. You can block or delete cookies in your browser settings, or install the{' '}
            <a className={link} href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a>. The website will still work. You can also read{' '}
            <a className={link} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.
          </p>
          <p>Our site also remembers in your browser that you closed the call back form, so that it does not open again during the same visit.</p>
        </Section>

        <Section title="How we use your information">
          <ul className="list-disc pl-6 space-y-2">
            <li>To call, message or email you about your enquiry</li>
            <li>To prepare quotes and deliver the services you ask for</li>
            <li>To understand which pages are useful and improve the website</li>
          </ul>
          <p>We do not sell your information.</p>
        </Section>

        <Section title="Who else handles your information">
          <p>
            We use other companies to run the website. Vercel hosts the website, Render runs our server, and form entries are stored in a MongoDB database. Google provides analytics, maps and fonts, and some images load from Unsplash. These companies may process information, such as your IP address, on servers outside India.
          </p>
          <p>
            Links to WhatsApp, Instagram, Facebook, LinkedIn and Google open those services, which have their own privacy policies. We may also share information if the law requires it.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep your enquiry for as long as we need it to reply to you, provide our services and keep business records. You can ask us to delete it sooner.
          </p>
        </Section>

        <Section title="Your choices">
          <p>
            You can ask us what information we hold about you, ask us to correct or delete it, or tell us to stop contacting you. Email{' '}
            <a className={link} href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a> from the address you used, or call us on {companyInfo.phone}. We may ask for details to confirm the request is yours. We may need to keep some records if the law requires it.
          </p>
        </Section>

        <Section title="Children">
          <p>Our services are for businesses. We do not knowingly collect information from anyone under 18. If you think a child has sent us their details, email us and we will delete them.</p>
        </Section>

        <Section title="Changes to this policy">
          <p>If we change this policy, we will update this page and the date at the top.</p>
        </Section>

        <Section title="Contact us">
          <p>
            For privacy questions or complaints, contact Aspire MediaTech Solutions:<br />
            {companyInfo.address}<br />
            Email: <a className={link} href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a><br />
            Phone: <a className={link} href={`tel:${companyInfo.phoneClean}`}>{companyInfo.phone}</a>
          </p>
        </Section>
      </div>
    </div>
  );
}
