import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import ProductIntro from '@/components/product/ProductIntro';
import FeatureGrid from '@/components/product/FeatureGrid';
import ChallengeList from '@/components/product/ChallengeList';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function IotPage() {
  const t = useTranslations('Product.Solution.IoT');

  const challengeItems = [0,1,2,3].map(i => ({
      title: t(`Challenges.items.${i}.title`),
      desc: t(`Challenges.items.${i}.desc`),
      solution: t(`Challenges.items.${i}.solution`)
  }));

  const designItems = [0,1,2,3].map(i => ({
      title: t(`Services.Design.items.${i}.title`),
      desc: t(`Services.Design.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_${i+2}.png`
  }));

  const modelItems = [0,1,2,3].map(i => ({
      title: t(`Services.Model.items.${i}.title`),
      desc: t(`Services.Model.items.${i}.desc`)
  }));
  
  const accessItems = [0,1,2,3].map(i => ({
      title: t(`Services.Access.items.${i}.title`),
      desc: t(`Services.Access.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_${i+9}.png`
  }));

  const implementItems = [0,1,2].map(i => ({
      title: t(`Services.Implement.items.${i}.title`),
      desc: t(`Services.Implement.items.${i}.desc`),
      imageSrc: i === 0 
        ? "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_13.png"
        : "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_14.png"
  }));


  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_banner.png"
      />
      
      <ChallengeList 
         title={t('Challenges.title')}
         items={challengeItems}
      />

      <ProductIntro 
          title={t('Positioning.title')}
          desc={t('Positioning.desc')}
          imageSrc="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_1.png"
      />

      <FeatureGrid 
          title={t('Services.Design.title')}
          desc={t('Services.Design.desc')}
          items={designItems}
          cols={4}
      />

      <ProductIntro 
          title={t('Services.Platform.title')}
          desc={t('Services.Platform.desc')}
          imageSrc="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_6.png"
      />
      
      <Section className="bg-brand-50">
         <Container>
            <h2 className="text-3xl font-bold text-center mb-12">{t('Services.Model.title')}</h2>
            <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">{t('Services.Model.desc')}</p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                 <div className="space-y-6">
                    {modelItems.map((item, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-lg shadow-sm">
                            <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                            <p className="text-sm text-gray-500">{item.desc}</p>
                        </div>
                    ))}
                 </div>
                 <div>
                     <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_7.png" className="w-full rounded-xl shadow-lg" alt=""/>
                 </div>
             </div>
         </Container>
      </Section>

      <FeatureGrid 
          title={t('Services.Access.title')}
          desc={t('Services.Access.desc')}
          items={accessItems}
          cols={4}
      />

      <Section className="bg-gray-900 text-white text-center">
         <Container>
             <h2 className="text-3xl font-bold mb-8">{t('Services.Security.title')}</h2>
             <p className="text-gray-400 max-w-2xl mx-auto mb-12">{t('Services.Security.desc')}</p>
             <div className="grid grid-cols-4 gap-4">
                 <div className="p-4 bg-gray-800 rounded">Access Security</div>
                 <div className="p-4 bg-gray-800 rounded">Service Security</div>
                 <div className="p-4 bg-gray-800 rounded">Data Security</div>
                 <div className="p-4 bg-gray-800 rounded">Server Security</div>
             </div>
         </Container>
      </Section>

      <FeatureGrid 
          title={t('Services.Implement.title')}
          desc={t('Services.Implement.desc')}
          items={implementItems}
          cols={3}
      />

      <ProductIntro 
          title={t('Services.RuleEngine.title')}
          desc={t('Services.RuleEngine.desc')}
          imageSrc="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_20.png"
      />

      <ProductIntro 
          title={t('Services.DataSubs.title')}
          desc={t('Services.DataSubs.desc')}
          imageSrc="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/internetIntegration/image_warp_19.png"
          reverse={true}
      />
    </>
  );
}
