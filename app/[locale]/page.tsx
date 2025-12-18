import {useTranslations} from 'next-intl';
import HeroSection from '@/components/home/HeroSection';
import IndustrySection from '@/components/home/IndustrySection';
import ProductSection from '@/components/home/ProductSection';
import ServiceSection from '@/components/home/ServiceSection';
import PartnerSection from '@/components/home/PartnerSection';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <IndustrySection />
      <ProductSection />
      <ServiceSection />
      <PartnerSection />
    </div>
  );
}
