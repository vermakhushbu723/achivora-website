import { Link } from '@tanstack/react-router';
import LegalPage, { type LegalSection } from '@/components/LegalPage';
import { SITE } from '@/constants/site';
import { usePageMeta } from '@/hooks/usePageMeta';

const SECTIONS: readonly LegalSection[] = [
  {
    title: 'Who we are',
    content: [
      `These terms are between you and ${SITE.legalName} ("Achivora", "we", "us"), a company based in Noida, Uttar Pradesh, India. They apply to this website and to the services we provide.`,
      'Every project also has its own written quote or agreement. If that document and these terms say different things, the quote or agreement applies.',
    ],
  },
  {
    title: 'Our services',
    content: [
      'We design, build and maintain websites, mobile apps and business software, and provide SEO and digital marketing services.',
      'The scope, price, timeline and support period for your project are the ones written in your quote. Work outside that scope is quoted separately and starts only after you approve it.',
    ],
  },
  {
    title: 'What we need from you',
    content: [
      'Please give us accurate information, content, access and feedback on time. Delays on your side can move the delivery date.',
      'You confirm that you have the right to use any text, images, logos or data you give us, and that your project is lawful.',
    ],
  },
  {
    title: 'Fees, taxes and payment',
    content: [
      'Fees and payment stages are set out in your quote, in Indian rupees unless it says otherwise. GST is charged where it applies.',
      'If a payment is late, we may pause work until it is received.',
      <>
        Cancellations and refunds are covered by our{' '}
        <Link to="/refund-policy" className="text-primary font-semibold hover:underline">
          refund and cancellation policy
        </Link>
        .
      </>,
    ],
  },
  {
    title: 'Ownership',
    content: [
      'Once you have paid in full, the custom code and designs we made for you belong to you. Your domain and hosting accounts are yours throughout.',
      'We keep ownership of tools and components we had before your project, and you may use them as part of the finished work. Open-source and third-party software stays under its own licence.',
      'We may show the finished work in our portfolio unless you ask us in writing not to.',
    ],
  },
  {
    title: 'Confidentiality',
    content: [
      'We each keep the other side’s confidential information private, during the project and for three years after it ends, unless the law requires it to be disclosed.',
    ],
  },
  {
    title: 'Bug fixes and warranty',
    content: [
      'We do our work with reasonable skill and care. If something we built does not work as described in the agreed scope, we fix it free of charge during the support period in your quote.',
      'This does not cover changes made by others, new features, or failures in third-party services such as hosting, payment gateways or messaging platforms.',
      'We cannot promise a specific search ranking, number of leads or amount of sales.',
    ],
  },
  {
    title: 'Limit of liability',
    content: [
      'As far as Indian law allows, neither side is liable for indirect losses such as lost profit or lost data, and our total liability for a project is limited to the fees you paid us for it.',
      'Nothing in these terms limits liability that cannot be limited by law, including your rights under the Consumer Protection Act, 2019 where it applies.',
    ],
  },
  {
    title: 'Ending a project',
    content: [
      'Either of us can end a project in writing. For ongoing monthly services the notice period is 30 days unless your agreement says otherwise.',
      'You pay for work done up to that date, and we hand over the work you have paid for.',
    ],
  },
  {
    title: 'Governing law and disputes',
    content: [
      'These terms are governed by the laws of India.',
      'If there is a dispute, we will first try to settle it by talking. If that does not work, the courts at Gautam Buddha Nagar (Noida), Uttar Pradesh have exclusive jurisdiction, except where the law gives you the right to go to another court or consumer forum.',
    ],
  },
  {
    title: 'Changes to these terms',
    content: [
      'We may update these terms. The date at the top shows the latest version. A project that has already started continues under the terms agreed at its start.',
    ],
  },
];

export default function TermsConditionsPage() {
  usePageMeta({
    title: 'Terms & Conditions',
    description: 'The terms for using the Achivora website and services, under the laws of India.',
    path: '/terms-conditions',
  });

  return (
    <LegalPage
      title="Terms & Conditions"
      updated="27 December 2026"
      intro="These are the terms for using this website and working with us. By using the site or approving a quote, you agree to them."
      sections={SECTIONS}
    />
  );
}
