import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function IOCPage() {
  const t = useTranslations('Product.Solution.IOC');

  const trendItems = [0,1,2].map(i => ({
      title: t(`Trends.items.${i}.title`),
      desc: t(`Trends.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/ioc/image_warp_${i+1}.png`
  }));

  const connectionItems = [0,1,2,3].map(i => ({
      tag: t(`Intro.Connection.items.${i}.tag`),
      title: t(`Intro.Connection.items.${i}.title`),
      features: [0,1,2].map(j => {
          try {
              return t(`Intro.Connection.items.${i}.features.${j}`);
          } catch(e) {
              return null;
          }
      }).filter(Boolean),
      iconSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/ioc/image_icon_${i+2}.png`
  }));

  const benefitItems = [0,1,2,3].map(i => ({
    rate: t(`Intro.Benefits.items.${i}.rate`),
    title: t(`Intro.Benefits.items.${i}.title`),
    features: [0,1,2].map(j => {
        try {
            return t(`Intro.Benefits.items.${i}.features.${j}`);
        } catch(e) {
            return null;
        }
    }).filter(Boolean),
    iconSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/ioc/image_icon_${i+6}.png`
  }));

  const domainModelItems = [0,1,2].map(i => ({
      title: t(`Intro.DomainModel.items.${i}.title`),
      desc: t(`Intro.DomainModel.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/ioc/image_warp_${i+7}.png`
  }));
  
  const caseItems = [0,1].map(i => ({
      title: t(`Cases.items.${i}.title`),
      desc: t(`Cases.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/ioc/image_case_${i+1}.png`
  }));

  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/ioc/image_banner.png"
      />
      
      {/* 01 Trends */}
      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold mb-12">{t('Trends.title')}</h2>
               <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
                   {/* Arrows are hard to replicate exactly without custom SVGs, using simplified layout */}
                   {trendItems.map((item, idx) => (
                       <div key={idx} className="flex-1 text-center relative z-10">
                            <img src={item.imageSrc} className="w-full mb-4 rounded-lg shadow-md" alt=""/>
                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-600">{item.desc}</p>
                       </div>
                   ))}
               </div>
          </Container>
      </Section>

      {/* 02 Value Positioning - Image only as per legacy */}
      <Section className="bg-gray-50">
          <Container>
               <h2 className="text-3xl font-bold mb-12">02 Value Positioning</h2>
               <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/ioc/image_warp_4.png" className="w-full" alt="Value Positioning"/>
          </Container>
      </Section>

      {/* 03 Product Intro */}
      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold mb-12">{t('Intro.title')}</h2>
               
               {/* Product Architecture */}
               <div className="mb-16">
                   <h3 className="text-xl font-bold mb-6">Product Architecture</h3>
                   <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/ioc/image_warp_5.png" className="w-full max-w-4xl mx-auto" alt="Architecture"/>
               </div>

               {/* Connection */}
               <div className="mb-16">
                   <h3 className="text-xl font-bold mb-6">{t('Intro.Connection.title')}</h3>
                   <p className="text-gray-600 mb-8">{t('Intro.Connection.desc')}</p>
                   
                   <div className="space-y-6">
                       {connectionItems.map((item, idx) => (
                           <div key={idx} className="flex flex-col md:flex-row bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <div className="md:w-1/4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-200 pb-4 md:pb-0 md:pr-4">
                                     <img src={item.iconSrc} className="h-12 w-auto mb-2" alt=""/>
                                     <span className="text-brand-600 font-bold text-xl">{item.tag}</span>
                                </div>
                                <div className="md:w-3/4 md:pl-8 pt-4 md:pt-0">
                                     <h4 className="text-lg font-bold mb-4">{item.title}</h4>
                                     <ul className="space-y-2">
                                         {item.features.map((feat, fIdx) => (
                                             <li key={fIdx} className="flex items-start">
                                                 <span className="text-brand-500 mr-2">•</span>
                                                 <span className="text-gray-600 text-sm">{feat}</span>
                                             </li>
                                         ))}
                                     </ul>
                                </div>
                           </div>
                       ))}
                   </div>
               </div>

               {/* Benefits */}
               <div className="mb-16">
                   <h3 className="text-xl font-bold mb-6">{t('Intro.Benefits.title')}</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefitItems.map((item, idx) => (
                             <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-brand-500">
                                  <div className="flex items-center gap-2 mb-4">
                                      <img src={item.iconSrc} className="w-8 h-8" alt=""/>
                                      <span className="text-2xl font-bold text-brand-600">{item.rate}</span>
                                  </div>
                                  <h4 className="font-bold text-lg mb-4">{item.title}</h4>
                                  <ul className="space-y-2">
                                      {item.features.map((feat, fIdx) => (
                                          <li key={fIdx} className="text-xs text-gray-600 border-b border-gray-100 pb-2 last:border-0">{feat}</li>
                                      ))}
                                  </ul>
                             </div>
                        ))}
                   </div>
               </div>

               {/* Domain Model */}
               <div>
                   <h3 className="text-xl font-bold mb-4">{t('Intro.DomainModel.title')}</h3>
                   <p className="text-gray-600 mb-8">{t('Intro.DomainModel.desc')}</p>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {domainModelItems.map((item, idx) => (
                            <div key={idx} className="text-center">
                                 <img src={item.imageSrc} className="w-full mb-4 rounded-lg shadow-sm" alt=""/>
                                 <h4 className="font-bold mb-2">{item.title}</h4>
                                 <p className="text-sm text-gray-600">{item.desc}</p>
                            </div>
                        ))}
                   </div>
               </div>

          </Container>
      </Section>

      {/* 04 Cases */}
      <Section className="bg-gray-50">
          <Container>
               <h2 className="text-3xl font-bold mb-12">{t('Cases.title')}</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {caseItems.map((item, idx) => (
                       <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-lg group hover:shadow-xl transition-shadow">
                            <div className="h-48 overflow-hidden">
                                <img src={item.imageSrc} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt=""/>
                            </div>
                            <div className="p-6">
                                <h4 className="font-bold text-lg mb-3">{item.title}</h4>
                                <p className="text-sm text-gray-600">{item.desc}</p>
                            </div>
                       </div>
                   ))}
               </div>
          </Container>
      </Section>
    </>
  );
}
