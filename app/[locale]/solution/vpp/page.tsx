import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import ProductIntro from '@/components/product/ProductIntro';
import FeatureGrid from '@/components/product/FeatureGrid';
import ImageCardList from '@/components/product/ImageCardList';
import PolicyCardList from '@/components/product/PolicyCardList';
import TrendList from '@/components/product/TrendList';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function VppPage() {
  const t = useTranslations('Product.Solution.VPP');

  const policyItems = [0,1,2,3].map(i => ({
      title: t(`Policy.items.${i}.title`),
      content: t(`Policy.items.${i}.content`),
      source: t(`Policy.items.${i}.source`)
  }));

  const govFeatures = [0,1,2,3].map(i => ({
      title: t(`GovPlatform.features.${i}.title`),
      desc: t(`GovPlatform.features.${i}.desc`)
  }));

  const aggregatorItems = [0,1,2].map(i => ({
      title: t(`Aggregator.items.${i}.title`),
      desc: t(`Aggregator.items.${i}.desc`)
  }));

  const componentItems = [0,1].map(i => ({
      title: t(`Component.items.${i}.title`),
      desc: t(`Component.items.${i}.desc`)
  }));

  const trendItems = [0,1,2].map(i => ({
      title: t(`Trends.items.${i}.title`),
      desc: t(`Trends.items.${i}.desc`)
  }));

  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/solution/bg01.png"
      />
      
      <PolicyCardList 
         title={t('Policy.title')}
         items={policyItems}
      />

      <Section className="bg-gray-50">
          <Container>
              <div className="text-center">
                  <h2 className="text-3xl font-bold mb-8">{t('GovPlatform.title')}</h2>
                  <p className="text-gray-600 max-w-3xl mx-auto mb-12">{t('GovPlatform.desc')}</p>
                  <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/vpp/image_platform_bg.png" className="w-full mb-12 rounded-xl shadow-lg" alt=""/>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                     {govFeatures.map((item, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-lg shadow-sm">
                            <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                            <p className="text-sm text-gray-500">{item.desc}</p>
                        </div>
                     ))}
                  </div>
              </div>
          </Container>
      </Section>

      <ProductIntro 
         title={t('Aggregator.title')}
         desc={t('Aggregator.desc')}
         imageSrc="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/vpp/image_system_1.png"
      />

      <FeatureGrid 
         title=""
         items={aggregatorItems}
         cols={3}
      />

      <Section>
         <Container>
            <h2 className="text-3xl font-bold text-center mb-12">{t('Component.title')}</h2>
            <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">{t('Component.desc')}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div>
                  {componentItems.map((item, idx) => (
                     <div key={idx} className="mb-8">
                        <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.desc}</p>
                     </div>
                  ))}
               </div>
               <div>
                   <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/vpp/image_component_1.png" className="w-full rounded-xl shadow-lg" alt="" />
               </div>
            </div>
         </Container>
      </Section>

      <TrendList 
          title={t('Trends.title')}
          items={trendItems}
      />

    </>
  );
}
