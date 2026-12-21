import Hero from '@/components/home/Hero';
import ValueProp from '@/components/home/ValueProp';
import ServicesGrid from '@/components/home/ServicesGrid';
import PortfolioCarousel from '@/components/home/PortfolioCarousel';
import Industries from '@/components/home/Industries';
import ProcessSteps from '@/components/home/ProcessSteps';
import FaqSection from '@/components/home/FaqSection';
import ReachOut from '@/components/home/ReachOut';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: 'Web, App & Software Development Company in India',
    description:
      'Achivora builds websites, mobile apps, AI tools and business software for businesses across India. Get a written estimate in two working days.',
    path: '/',
  });

  return (
    <div>
      <Hero />
      <ValueProp />
      <ServicesGrid />
      <PortfolioCarousel />
      <Industries />
      <ProcessSteps />
      <FaqSection />
      <ReachOut />
    </div>
  );
}
