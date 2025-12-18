import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function ControlCenterPage() {
  const t = useTranslations('Product.Solution.ControlCenter');

  const matrixItems = [0,1,2].map(i => ({
      title: t(`Matrix.items.${i}.title`),
      desc: t(`Matrix.items.${i}.desc`)
  }));

  const caseItems = [0,1,2,3].map(i => ({
      title: t(`Cases.items.${i}.title`),
      desc: t(`Cases.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/image_case_${i+1}.png`
  }));

  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/banner.png"
      />
      
      {/* Product Matrix */}
      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold mb-4 text-center">{t('Matrix.title')}</h2>
               <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">{t('Matrix.desc')}</p>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {matrixItems.map((item, idx) => (
                       <div key={idx} className="bg-gray-50 p-8 rounded-xl text-center border border-gray-100 hover:shadow-md transition-shadow">
                            <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                            <p className="text-sm text-gray-600">{item.desc}</p>
                       </div>
                   ))}
               </div>
          </Container>
      </Section>

      {/* 01 Panorama */}
      <Section className="bg-gray-50">
          <Container>
               <h2 className="text-3xl font-bold mb-6">{t('Panorama.title')}</h2>
               <p className="text-gray-600 mb-8 max-w-4xl">{t('Panorama.desc')}</p>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {/* Using a few sample images from the legacy carousel */}
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/01_01img.png" className="w-full rounded-lg shadow-sm" alt=""/>
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/01-02.png" className="w-full rounded-lg shadow-sm" alt=""/>
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/01-03.png" className="w-full rounded-lg shadow-sm" alt=""/>
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/01-04.png" className="w-full rounded-lg shadow-sm" alt=""/>
               </div>
               
               <div className="bg-white p-6 rounded-xl flex items-center gap-6">
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/image_warp_03.png" className="w-24 h-auto" alt=""/>
                    <div>
                         <h4 className="font-bold mb-2">CMS System</h4>
                         <p className="text-sm text-gray-600">
                             Strong combination of mobile and large screen, full control of visit experience, quick creation, editing, publishing and management of content.
                         </p>
                    </div>
               </div>
          </Container>
      </Section>

      {/* 02 Decision */}
      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold mb-6">{t('Decision.title')}</h2>
               <p className="text-gray-600 mb-8 max-w-4xl">{t('Decision.desc')}</p>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/04-01.png" className="w-full rounded-lg shadow-sm" alt=""/>
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/04-02.png" className="w-full rounded-lg shadow-sm" alt=""/>
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/04-03.png" className="w-full rounded-lg shadow-sm" alt=""/>
                    <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/04-04.png" className="w-full rounded-lg shadow-sm" alt=""/>
               </div>
          </Container>
      </Section>

      {/* 03 IoT */}
      <Section className="bg-gray-50">
          <Container>
               <h2 className="text-3xl font-bold mb-6">{t('IoT.title')}</h2>
               <p className="text-gray-600 mb-12 max-w-4xl">{t('IoT.desc')}</p>
               
               <div className="space-y-12">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                         <div className="md:w-1/2">
                              <h3 className="text-xl font-bold mb-4">Edge Computing</h3>
                              <p className="text-gray-600">
                                  Runs fewer processes in the control center, moving them to station edge servers to minimize bandwidth and resource consumption while ensuring real-time data processing.
                              </p>
                         </div>
                         <div className="md:w-1/2">
                              <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/image_warp_01.png" className="w-full rounded-xl shadow-md" alt=""/>
                         </div>
                    </div>

                    <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                         <div className="md:w-1/2">
                              <h3 className="text-xl font-bold mb-4">Domain Model</h3>
                              <p className="text-gray-600">
                                  Jointly establish quantifiable, assessable and transmittable domain models with industry partners, allowing vertical industry experience to be accumulated and reused.
                              </p>
                         </div>
                         <div className="md:w-1/2">
                              <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/energyCenter/image_warp_02.png" className="w-full rounded-xl shadow-md" alt=""/>
                         </div>
                    </div>
               </div>
          </Container>
      </Section>

      {/* 04 Cases */}
      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold mb-12 text-center">{t('Cases.title')}</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                   {caseItems.map((item, idx) => (
                       <div key={idx} className="group cursor-pointer">
                           <div className="overflow-hidden rounded-xl mb-4 shadow-md">
                                <img src={item.imageSrc} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" alt=""/>
                           </div>
                           <h4 className="font-bold text-lg mb-2 group-hover:text-brand-600 transition-colors">{item.title}</h4>
                           <p className="text-sm text-gray-600 line-clamp-3">{item.desc}</p>
                       </div>
                   ))}
               </div>
          </Container>
      </Section>
    </>
  );
}
