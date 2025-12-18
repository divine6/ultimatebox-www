import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import ProductIntro from '@/components/product/ProductIntro';
import FeatureGrid from '@/components/product/FeatureGrid';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function DoubleCarbonPage() {
  const t = useTranslations('Product.Solution.DoubleCarbon');

  const challengeItems = [0,1,2].map(i => ({
      title: t(`Challenges.items.${i}.title`),
      desc: t(`Challenges.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/doubleCarbon/image_warp_${i+1}.png`
  }));

  const experienceItems = [0,1,2,3].map(i => ({
      title: t(`Experience.items.${i}.title`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/doubleCarbon/image_warp_${i+8}.png`
  }));

  const iotItems = [0,1,2].map(i => ({
      title: t(`IoT.items.${i}.title`),
      desc: t(`IoT.items.${i}.desc`)
  }));


  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/doubleCarbon/image_banner.png"
      />
      
      <FeatureGrid 
          title={t('Challenges.title')}
          items={challengeItems}
          cols={3}
      />

      <ProductIntro 
          title={t('Positioning.title')}
          desc={t('Positioning.desc')}
          imageSrc="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/doubleCarbon/image_warp_4.png"
      />

      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold text-center mb-8">{t('CIM.title')}</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
                   <div>
                       <p className="text-gray-600 leading-relaxed whitespace-pre-line mb-8">{t('CIM.desc')}</p>
                   </div>
                   <div>
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/doubleCarbon/image_warp_5.png" className="w-full rounded-xl shadow-lg" alt=""/>
                   </div>
               </div>
               <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl">
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/doubleCarbon/image_warp_7.png" className="w-full h-full object-cover" alt="Video cover"/>
                    {/* Placeholder for video player interaction */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group cursor-pointer hover:bg-black/40 transition-colors">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                             <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                        </div>
                    </div>
               </div>
          </Container>
      </Section>

      <Section className="bg-gray-50">
           <Container>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">{t('Experience.title')}</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">{t('Experience.desc')}</p>
                </div>
                
                <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/doubleCarbon/image_warp_6.png" className="w-full max-w-4xl mx-auto mb-12 rounded-xl shadow-lg" alt=""/>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {experienceItems.map((item, idx) => (
                        <div key={idx} className="bg-white rounded-lg p-4 shadow-sm text-center hover:shadow-md transition-shadow">
                            <img src={item.imageSrc} className="w-16 h-16 mx-auto mb-4 object-contain" alt=""/>
                            <h4 className="font-bold">{item.title}</h4>
                        </div>
                    ))}
                </div>
           </Container>
      </Section>

      <Section className="bg-white">
          <Container>
              <h2 className="text-3xl font-bold text-center mb-12">{t('IoT.title')}</h2>
              <div className="max-w-3xl mx-auto text-center mb-12">
                   <p className="text-gray-600 mb-4">{t('IoT.desc')}</p>
                   <p className="font-bold text-brand-900">{t('IoT.subDesc')}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                  {iotItems.map((item, idx) => (
                      <div key={idx} className="bg-gray-50 p-6 rounded-xl">
                          <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                  ))}
              </div>

              <div className="flex justify-center">
                  <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/doubleCarbon/image_warp_13.png" className="max-w-full rounded-xl" alt=""/>
              </div>
          </Container>
      </Section>

    </>
  );
}
