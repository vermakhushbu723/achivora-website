import LegalPage, { type LegalSection } from '@/components/LegalPage';
import { SITE } from '@/constants/site';
import { usePageMeta } from '@/hooks/usePageMeta';

const SECTIONS: readonly LegalSection[] = [
  {
    title: 'What we collect',
    content: [
      'Enquiry form: your name, phone number, the service you need, your budget range and your message.',
      'Job applications: your name, email, phone number, experience, portfolio link and cover note.',
      'With each form we also record the page it was sent from, your IP address and your browser type, to stop spam and misuse.',
      'If you call, email or message us on WhatsApp, we have the details you share there.',
    ],
  },
  {
    title: 'How we use it',
    content: [
      'We use your details to reply to you, prepare a quote, deliver the work you ask for, or consider your job application. We do not sell your personal data.',
      'By sending a form you agree to us using your details for these purposes. You can withdraw that consent at any time by contacting us.',
    ],
  },
  {
    title: 'Who can see it',
    content: [
      'Your details are seen by our team and by the service providers that run our systems: our website hosting, our database hosting, and WhatsApp (Meta), which delivers new-enquiry alerts to our team. Some of these providers may store data outside India.',
      'We also share information when Indian law requires it.',
    ],
  },
  {
    title: 'Cookies and other services',
    content: [
      'This website uses the Meta Pixel, an advertising and analytics tool from Meta (Facebook and Instagram). It uses cookies and sends Meta information such as the pages you visit, your IP address, your browser type and the fact that you sent an enquiry form, along with the service you chose. We use it to measure our ads and show them to relevant people.',
      'You can block or delete cookies in your browser settings, and manage the ads you see in your Facebook or Instagram ad settings. Your browser also remembers your light or dark theme choice on your own device.',
      'The office map comes from Google Maps, so Google receives your IP address when it loads. Links to WhatsApp, Facebook and Instagram open those services, which have their own privacy policies.',
    ],
  },
  {
    title: 'How long we keep it',
    content: [
      'We keep your details for as long as we need them to answer you, work with you or meet legal and tax requirements, and then delete them.',
    ],
  },
  {
    title: 'Security',
    content: [
      'The website uses HTTPS and submitted forms can be opened only by signed-in staff. No system is completely secure, but if a breach affects your personal data we will inform you as the law requires.',
    ],
  },
  {
    title: 'Your rights',
    content: [
      'Under India’s data protection law, including the Digital Personal Data Protection Act, 2023, you can ask to see, correct or delete your personal data, or complain about how we handled it.',
      `Email ${SITE.email} or call ${SITE.phone}. If you are not satisfied with our answer, you can approach the Data Protection Board of India.`,
    ],
  },
  {
    title: 'Children',
    content: ['Our services are for businesses and adults. We do not knowingly collect personal data from anyone under 18.'],
  },
  {
    title: 'Changes to this policy',
    content: ['When we change this policy we update this page and the date at the top.'],
  },
];

export default function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy',
    description: 'What personal data Achivora collects through this website, how it is used, and your rights under Indian law.',
    path: '/privacy-policy',
  });

  return (
    <LegalPage
      title="Privacy Policy"
      updated="28 December 2026"
      intro="This policy explains what personal data this website collects, why, and what you can ask us to do with it."
      sections={SECTIONS}
    />
  );
}
