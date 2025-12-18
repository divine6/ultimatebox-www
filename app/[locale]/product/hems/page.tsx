import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import ProductIntro from '@/components/product/ProductIntro';
import FeatureGrid from '@/components/product/FeatureGrid';
import ImageCardList from '@/components/product/ImageCardList';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function HemsPage() {
  const t = useTranslations('Home.Product.HEMS');

  const managementItems = [0,1,2,3,4,5].map(i => ({
      title: t(`Management.items.${i}.title`),
      desc: t(`Management.items.${i}.desc`),
      icon: 'icon' 
  }));

  // Using alternating layout for "AI Smart Iteration" features
  const smartItems = [0,1,2].map(i => ({
      title: t(`SmartIter.items.${i}.title`),
      desc: t(`SmartIter.items.${i}.desc`),
      // Placeholder images based on legacy
      imageSrc: i === 0 
        ? "https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/HEMS/small-banner02.png" 
        : i === 1 
        ? "https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/HEMS/small-banner03.png"
        : "https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/HEMS/small-banner04.png"
  }));
  
  const subProductItems = [0,1,2,3,4,5].map(i => ({
      title: t(`SubProducts.items.${i}.title`),
      desc: t(`SubProducts.items.${i}.desc`),
      // Placeholder images roughly mapped
      imageSrc: `https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/HEMS/small-banner${String(i+5).padStart(2, '0')}.png`
  }));


  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc1')}
         desc2={t('Hero.desc2')}
         bgImage="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/HEMS/small-banner01.png"
      />
      
      <ProductIntro 
         title={t('Intro.title')}
         desc={t('Intro.desc')}
         imageSrc="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/HEMS/small-banner01.png"
      />

      <FeatureGrid 
         title={t('Management.title')}
         desc={t('Management.desc')}
         items={managementItems}
         cols={3}
      />

      <ImageCardList 
         items={smartItems}
         alternate={true}
      />

      <Section className="bg-brand-50">
        <Container className="text-center">
            <h2 className="text-3xl font-bold mb-4">{t('CloudPlatform.title')}</h2>
            <p className="text-gray-600 max-w-3xl mx-auto mb-8">{t('CloudPlatform.desc')}</p>
            <div className="rounded-xl overflow-hidden shadow-xl">
               <img src="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/HEMS/home-server-banner.png" className="w-full" alt="Cloud Platform" />
            </div>
        </Container>
      </Section>

      <ImageCardList 
         items={subProductItems}
         alternate={false} // List style
      />
      
      <Section className="bg-brand-900 text-white text-center">
         <Container>
            <h2 className="text-3xl font-bold mb-4">{t('Support.title')}</h2>
            <p className="text-brand-100 max-w-2xl mx-auto">{t('Support.desc')}</p>
         </Container>
      </Section>
    </>
  );
}
