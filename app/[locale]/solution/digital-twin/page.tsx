import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import ProductIntro from '@/components/product/ProductIntro';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function DigitalTwinPage() {
  const t = useTranslations('Product.Solution.DigitalTwin');

  const advantageItems = [0,1,2].map(i => ({
      title: t(`Value.Advantage.items.${i}.title`),
      desc: t(`Value.Advantage.items.${i}.desc`),
      iconSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_icon_${i+1}.png`
  }));

  const typeItems = [0,1,2,3].map(i => ({
      title: t(`Value.Types.items.${i}.title`),
      desc: t(`Value.Types.items.${i}.desc`),
      iconSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_icon_${i+2}.png`
  }));

  const scopeItems = [0,1,2,3,4,5].map(i => ({
      title: t(`Visualization.scopes.${i}.title`),
      iconSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_icon_${i+22}.png`
  }));
  
  const perceptionSteps = [0,1,2,3].map(i => ({
      title: t(`Perception.steps.${i}.title`),
      desc: t(`Perception.steps.${i}.desc`)
  }));

  const measureSteps = [0,1,2].map(i => t(`Measure.steps.${i}`));

  const MeasureExamples = [0,1].map(i => ({
        title: t(`Measure.examples.${i}.title`),
        desc: t(`Measure.examples.${i}.desc`)
  }));


  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_banner.png"
      />
      
      {/* 01 Value Definition */}
      <Section className="bg-white">
        <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                 <div>
                     <h2 className="text-3xl font-bold mb-8">{t('Value.title')}</h2>
                     <h3 className="text-xl font-bold mb-4">{t('Value.Principle.title')}</h3>
                     <p className="text-gray-600 mb-8">{t('Value.Principle.desc')}</p>
                     
                     <h3 className="text-xl font-bold mb-4">{t('Value.Advantage.title')}</h3>
                     <div className="space-y-6">
                         {advantageItems.map((item, idx) => (
                             <div key={idx} className="flex gap-4">
                                 {/* <img src={item.iconSrc} className="w-8 h-8 flex-shrink-0" alt=""/> */}
                                 <div>
                                     <h4 className="font-bold">{item.title}</h4>
                                     <p className="text-sm text-gray-600">{item.desc}</p>
                                 </div>
                             </div>
                         ))}
                     </div>
                 </div>
                 <div className="flex items-center justify-center">
                      <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_warp_1.png" className="max-w-full rounded-xl" alt="Digital Twin Principle"/>
                 </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
                <h3 className="text-xl font-bold mb-6 text-center">{t('Value.Types.title')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {typeItems.map((item, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-lg shadow-sm">
                             <img src={item.iconSrc} className="w-12 h-12 mb-4" alt=""/>
                             <h4 className="font-bold mb-2">{item.title}</h4>
                             <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Container>
      </Section>

      {/* 02 Visualization */}
      <Section className="bg-gray-50">
           <Container>
               <div className="text-center mb-12">
                   <h2 className="text-3xl font-bold mb-4">{t('Visualization.title')}</h2>
                   <p className="text-gray-600 max-w-3xl mx-auto">{t('Visualization.desc')}</p>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
                   {scopeItems.map((item, idx) => (
                       <div key={idx} className="flex flex-col items-center bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                           <img src={item.iconSrc} className="w-8 h-8 mb-2 object-contain" alt=""/>
                           <span className="text-sm font-medium">{item.title}</span>
                       </div>
                   ))}
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[4,5,6,7].map(i => (
                         <img key={i} src={`https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_warp_${i}.png`} className="w-full rounded-lg shadow-md" alt=""/>
                    ))}
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <video src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/videos/pc/solutionDetail/digitalTwin/video_1.mp4" className="w-full rounded-xl shadow-lg" muted loop controls poster="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_icon_7.png"></video>
                    <video src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/videos/pc/solutionDetail/digitalTwin/video_2.mov" className="w-full rounded-xl shadow-lg" muted loop controls poster="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_icon_8.png"></video>
               </div>
           </Container>
      </Section>

      {/* 03 Perception */}
      <ProductIntro 
          title={t('Perception.title')}
          desc={t('Perception.desc')}
          imageSrc="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_warp_8.png"
          reverse
      />
      <Section className="bg-white pt-0">
          <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {perceptionSteps.map((item, idx) => (
                        <div key={idx} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                             <div className="text-brand-600 font-bold text-lg mb-2">0{idx+1}</div>
                             <h4 className="font-bold mb-2">{item.title}</h4>
                             <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
          </Container>
      </Section>

       {/* 04 Measure */}
       <Section className="bg-gray-50">
           <Container>
                <div className="text-center mb-12">
                     <h2 className="text-3xl font-bold mb-4">{t('Measure.title')}</h2>
                     <p className="text-gray-600 max-w-3xl mx-auto mb-8">{t('Measure.desc')}</p>
                     
                     <div className="flex justify-center gap-8 mb-12">
                         {measureSteps.map((step, idx) => (
                             <div key={idx} className="bg-white px-6 py-3 rounded-full shadow-sm font-bold text-brand-700">
                                 {step}
                             </div>
                         ))}
                     </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {MeasureExamples.map((item, idx) => (
                        <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden">
                             <div className="p-8">
                                 <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                                 <p className="text-gray-600">{item.desc}</p>
                             </div>
                             <div className="h-64 bg-gray-200 relative">
                                  {/* Using images from analysis: warp_12 for 1, warp_13 for 2 approx? Or just generic placeholders as the original had multiple images stacked */}
                                  <img src={`https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/digitalTwin/image_warp_${idx+12}.png`} className="absolute inset-0 w-full h-full object-cover" alt=""/>
                             </div>
                        </div>
                    ))}
                </div>
           </Container>
       </Section>

    </>
  );
}
