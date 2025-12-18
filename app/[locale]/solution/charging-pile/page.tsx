import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import FeatureGrid from '@/components/product/FeatureGrid';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function ChargingPilePage() {
  const t = useTranslations('Product.Solution.ChargingPile');
  
  const challengeItems = [0,1,2].map(i => ({
      title: t(`Challenges.items.${i}.title`),
      desc: t(`Challenges.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/chargingPile/image_cover${i === 0 ? '' : '0'+i}.png`
  }));

  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/chargingPile/image_banner.png"
      />
      
      <FeatureGrid 
          title={t('Challenges.title')}
          items={challengeItems}
          cols={3}
      />

      <Section className="bg-gray-50">
          <Container>
              <h2 className="text-3xl font-bold text-center mb-12">{t('SmartCharging.title')}</h2>
              <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/chargingPile/image_content.png" 
                   className="w-full rounded-xl shadow-lg" alt="Smart Charging"/>
          </Container>
      </Section>

      <Section className="bg-white">
           <Container>
               <h2 className="text-3xl font-bold text-center mb-12">{t('Architecture.title')}</h2>
               <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/chargingPile/image_graphic.png" 
                    className="w-full max-w-5xl mx-auto" alt="Architecture"/>
           </Container>
      </Section>

      <Section className="bg-gray-50">
          <Container>
              <h2 className="text-3xl font-bold text-center mb-12">{t('Cases.title')}</h2>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
                   <div className="md:w-1/2 relative h-64 md:h-auto">
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/chargingPile/AEG.png" 
                             className="absolute inset-0 w-full h-full object-cover" alt="AEG Case"/>
                   </div>
                   <div className="md:w-1/2 p-8 flex flex-col justify-center">
                        <h3 className="text-2xl font-bold mb-4">{t('Cases.AEG.title')}</h3>
                        <p className="text-gray-600 leading-relaxed">{t('Cases.AEG.desc')}</p>
                   </div>
              </div>
          </Container>
      </Section>
    </>
  );
}
