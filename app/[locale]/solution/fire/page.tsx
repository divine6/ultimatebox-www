import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import FeatureGrid from '@/components/product/FeatureGrid';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function FirePage() {
  const t = useTranslations('Product.Solution.Fire');

  const policyItems = [0,1,2,3].map(i => ({
      year: t(`Policy.items.${i}.year`),
      title: t(`Policy.items.${i}.title`),
      desc: t(`Policy.items.${i}.desc`)
  }));

  const challengeItems = [0,1,2].map(i => ({
      title: t(`Challenges.items.${i}.title`),
      desc: t(`Challenges.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/icon_challenge_${i+1}.png`
  }));

  const cityPlatformItems = [0,1,2,3].map(i => ({
     title: t(`Capabilities.CityPlatform.items.${i}.title`),
     desc: t(`Capabilities.CityPlatform.items.${i}.desc`)
  }));
  
  const chemicalItems = [0,1,2,3].map(i => ({
     title: t(`Capabilities.Chemical.items.${i}.title`),
     desc: t(`Capabilities.Chemical.items.${i}.desc`)
  }));
  
  const iotItems = [0,1,2].map(i => ({
     title: t(`Capabilities.IoT.items.${i}.title`),
     desc: t(`Capabilities.IoT.items.${i}.desc`)
  }));


  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/image_banner.png"
      />
      
      {/* Policy Timeline */}
      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold text-center mb-16">{t('Policy.title')}</h2>
               <div className="relative">
                    {/* Line */}
                    <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-brand-100 md:left-1/2 md:-ml-[1px]"></div>
                    
                    <div className="space-y-12">
                        {policyItems.map((item, idx) => (
                             <div key={idx} className={`relative flex flex-col md:flex-row ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center`}>
                                  
                                  {/* Dot */}
                                  <div className="absolute left-0 w-4 h-4 rounded-full bg-brand-500 border-4 border-white shadow-sm z-10 md:left-1/2 md:-ml-2 mt-1.5 md:mt-0"></div>

                                  <div className="md:w-1/2"></div>
                                  <div className={`md:w-1/2 pl-8 md:pl-12 ${idx % 2 === 0 ? 'md:pr-12 md:pl-0 md:text-right' : ''}`}>
                                       <div className="inline-block px-3 py-1 bg-brand-100 text-brand-700 font-bold rounded-full mb-2 text-sm">
                                           {item.year}
                                       </div>
                                       <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                       <p className="text-gray-600 text-sm">{item.desc}</p>
                                  </div>
                             </div>
                        ))}
                    </div>
               </div>
          </Container>
      </Section>

      <FeatureGrid 
          title={t('Challenges.title')}
          items={challengeItems}
          cols={3}
      />

      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold text-center mb-16">{t('Capabilities.title')}</h2>
               
               {/* City Platform */}
               <div className="mb-24">
                    <div className="flex items-center gap-4 mb-8">
                         <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/icon_challenge_1.png" className="w-12 h-12" alt=""/>
                         <div>
                             <h3 className="text-2xl font-bold">{t('Capabilities.CityPlatform.title')}</h3>
                             <p className="text-brand-600 font-medium">{t('Capabilities.CityPlatform.point')}</p>
                         </div>
                    </div>
                    <p className="text-gray-600 mb-8 max-w-4xl">{t('Capabilities.CityPlatform.desc')}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {cityPlatformItems.map((item, idx) => (
                             <div key={idx} className="bg-gray-50 p-6 rounded-xl">
                                  <h4 className="font-bold mb-3">{item.title}</h4>
                                  <p className="text-sm text-gray-600">{item.desc}</p>
                             </div>
                        ))}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/image_ability_1_1.png" className="rounded-xl w-full" alt=""/>
                         <div className="grid grid-cols-2 gap-4">
                             <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/image_ability_1_2.png" className="rounded-lg w-full" alt=""/>
                             <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/image_ability_1_3.png" className="rounded-lg w-full" alt=""/>
                         </div>
                    </div>
               </div>

               {/* Chemical */}
               <div className="mb-24">
                    <div className="flex items-center gap-4 mb-8">
                         <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/icon_challenge_2.png" className="w-12 h-12" alt=""/>
                         <div>
                             <h3 className="text-2xl font-bold">{t('Capabilities.Chemical.title')}</h3>
                             <p className="text-brand-600 font-medium">{t('Capabilities.Chemical.point')}</p>
                         </div>
                    </div>
                    <p className="text-gray-600 mb-8 max-w-4xl">{t('Capabilities.Chemical.desc')}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {chemicalItems.map((item, idx) => (
                             <div key={idx} className="bg-gray-50 p-6 rounded-xl">
                                  <h4 className="font-bold mb-3">{item.title}</h4>
                                  <p className="text-sm text-gray-600">{item.desc}</p>
                             </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/image_ability_2_1.png" className="rounded-xl w-full" alt=""/>
                         <div className="grid grid-cols-2 gap-4">
                             <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/image_ability_2_2.png" className="rounded-lg w-full" alt=""/>
                             <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/image_ability_2_3.png" className="rounded-lg w-full" alt=""/>
                         </div>
                    </div>
               </div>

               {/* IoT */}
               <div>
                    <div className="flex items-center gap-4 mb-8">
                         <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/icon_challenge_3.png" className="w-12 h-12" alt=""/>
                         <div>
                             <h3 className="text-2xl font-bold">{t('Capabilities.IoT.title')}</h3>
                         </div>
                    </div>
                    <p className="text-gray-600 mb-8 max-w-4xl">{t('Capabilities.IoT.desc')}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {iotItems.map((item, idx) => (
                             <div key={idx} className="bg-gray-50 p-6 rounded-xl">
                                  <h4 className="font-bold mb-3">{item.title}</h4>
                                  <p className="text-sm text-gray-600">{item.desc}</p>
                             </div>
                        ))}
                    </div>

                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/fire/image_ability_3_1.png" className="rounded-xl w-full" alt=""/>
               </div>

          </Container>
      </Section>
    </>
  );
}
