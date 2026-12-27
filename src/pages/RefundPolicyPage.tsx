import LegalPage, { type LegalSection } from '@/components/LegalPage';
import { SITE } from '@/constants/site';
import { usePageMeta } from '@/hooks/usePageMeta';

const SECTIONS: readonly LegalSection[] = [
  {
    title: 'How to cancel',
    content: [
      `Send your cancellation in writing, by email to ${SITE.email} or on WhatsApp to ${SITE.phone}, with your project name. The date we receive it is the cancellation date.`,
    ],
  },
  {
    title: 'Cancelling before work starts',
    content: [
      'If we have not started work, we refund your advance in full, minus anything we have already bought for you from a third party, such as a domain name.',
    ],
  },
  {
    title: 'Cancelling after work starts',
    content: [
      'You pay for the work completed up to the cancellation date. If you have paid more than that, we refund the difference. If you have paid less, the balance is due.',
      'We share a short summary of the completed work with the calculation, and hand over what you have paid for.',
    ],
  },
  {
    title: 'Monthly services',
    content: [
      'SEO, marketing, maintenance and other monthly services can be cancelled with 30 days’ written notice. Months already delivered are not refunded.',
    ],
  },
  {
    title: 'What cannot be refunded',
    content: [
      'Third-party costs that have already been paid on your behalf are not refundable. These include domains, hosting, licences, app store fees, SMS or WhatsApp charges and ad spend.',
      'A stage you have approved in writing is treated as completed work.',
    ],
  },
  {
    title: 'If we cancel or do not deliver',
    content: [
      'If we cannot complete your project, we refund the money you have paid for work we have not delivered.',
    ],
  },
  {
    title: 'How refunds are paid',
    content: [
      'We pay approved refunds to the original payment method or your bank account within 14 working days of agreeing the amount with you.',
    ],
  },
];

export default function RefundPolicyPage() {
  usePageMeta({
    title: 'Refund & Cancellation Policy',
    description: 'How to cancel an Achivora project or monthly service, what is refunded and how long a refund takes.',
    path: '/refund-policy',
  });

  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      updated="27 December 2026"
      intro="You can cancel a project or monthly service at any time. This page explains what you pay for, what we refund and how long it takes."
      sections={SECTIONS}
    />
  );
}
