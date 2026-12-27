import Hero from '@/components/home/Hero';
import ValueProp from '@/components/home/ValueProp';
import ServicesGrid from '@/components/home/ServicesGrid';
import PortfolioGrid from '@/components/home/PortfolioGrid';
import OfferSection from '@/components/offer/OfferSection';
import Industries from '@/components/home/Industries';
import ProcessSteps from '@/components/home/ProcessSteps';
import Reviews from '@/components/home/Reviews';
import FaqSection from '@/components/home/FaqSection';
import ReachOut from '@/components/home/ReachOut';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: 'Website & App Development Company in Noida',
    description:
      'Achivora builds websites, mobile apps, WhatsApp CRM and custom software from Sector 62, Noida. Get a written estimate in two working days.',
    path: '/',
  });

  return (
    <div>
      <Hero />
      <OfferSection />
      <ValueProp />
      <ServicesGrid />
      <PortfolioGrid />
      <Industries />
      <ProcessSteps />
      <Reviews />
      <FaqSection />
      <ReachOut />
    </div>
  );
}
