import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import FeatureGrid from '@/components/product/FeatureGrid';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function SMBPage() {
  const t = useTranslations('Product.Solution.SMB');

  const challengeItems = [0,1,2].map(i => ({
      title: t(`Challenges.items.${i}.title`),
      desc: t(`Challenges.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_${i+1}.png`
  }));

  const valueItems = [0,1,2].map(i => ({
      title: t(`Value.items.${i}.title`),
      desc: t(`Value.items.${i}.sub`), // Using sub as desc for simple layout
      mobileImage: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_icon_${i+1}.png`
  }));

  const riskItems = [0,1,2].map(i => ({
      title: t(`RiskControl.items.${i}.title`),
      desc: t(`RiskControl.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_${i+5}.png`
  }));

  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc')}
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_banner.png"
      />
      
      <FeatureGrid 
         title={t('Challenges.title')}
         items={challengeItems}
         cols={3}
      />

      {/* Value Positioning - simplified version, mostly text or images */}
      <Section className="bg-gray-50">
          <Container>
               <h2 className="text-3xl font-bold mb-12 text-center">{t('Value.title')}</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {valueItems.map((item, idx) => (
                       <div key={idx} className="bg-white p-6 rounded-xl shadow-sm text-center">
                            <img src={item.mobileImage} className="w-16 h-16 mx-auto mb-4" alt=""/>
                            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                            <p className="text-brand-600 font-medium mb-4">{item.desc}</p>
                            {/* Detailed features could go here if needed, keeping it simple for now */}
                       </div>
                   ))}
               </div>
          </Container>
      </Section>

      {/* Product Matrix - Image */}
      <Section className="bg-white">
          <Container>
              <h2 className="text-3xl font-bold mb-12 text-center">03 Product Matrix</h2>
              <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_4.png" className="w-full max-w-4xl mx-auto rounded-xl shadow-lg" alt=""/>
          </Container>
      </Section>

      {/* Risk Control */}
      <Section className="bg-gray-50">
          <Container>
               <h2 className="text-3xl font-bold mb-12 text-center">{t('RiskControl.title')}</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {riskItems.map((item, idx) => (
                       <div key={idx} className="group">
                           <div className="overflow-hidden rounded-xl mb-4">
                                <img src={item.imageSrc} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" alt=""/>
                           </div>
                           <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                           <p className="text-gray-600 text-sm">{item.desc}</p>
                       </div>
                   ))}
               </div>
          </Container>
      </Section>

      {/* Energy Saving - Heavy on images as per legacy */}
      <Section className="bg-white">
          <Container>
               <h2 className="text-3xl font-bold mb-12 text-center">{t('EnergySaving.title')}</h2>
               
               <div className="space-y-16">
                   <div>
                       <h3 className="text-xl font-bold mb-6">{t('EnergySaving.Socket')}</h3>
                       <div className="flex flex-col md:flex-row gap-8 items-center">
                            <div className="md:w-1/2 space-y-6">
                                 <div className="flex gap-4">
                                     <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_icon_4.png" className="w-12 h-12 flex-shrink-0" alt=""/>
                                     <div>
                                         <h4 className="font-bold">Energy Management</h4>
                                         <p className="text-sm text-gray-600">Timed on/off specific devices.</p>
                                     </div>
                                 </div>
                                 <div className="flex gap-4">
                                     <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_icon_5.png" className="w-12 h-12 flex-shrink-0" alt=""/>
                                     <div>
                                         <h4 className="font-bold">Smart Control</h4>
                                         <p className="text-sm text-gray-600">Power off when idle, power on when used.</p>
                                     </div>
                                 </div>
                                 <div className="flex gap-4">
                                     <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_icon_6.png" className="w-12 h-12 flex-shrink-0" alt=""/>
                                     <div>
                                         <h4 className="font-bold">Simple Use</h4>
                                         <p className="text-sm text-gray-600">Flexible power-on periods to avoid abuse.</p>
                                     </div>
                                 </div>
                            </div>
                            <div className="md:w-1/2">
                                <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_8.png" className="w-full rounded-xl" alt=""/>
                            </div>
                       </div>
                   </div>

                   {/* More sections as images for simplified migration of complex layout */}
                   <div>
                       <h3 className="text-xl font-bold mb-6">{t('EnergySaving.Loop')}</h3>
                       <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_18.png" className="w-full rounded-xl" alt=""/>
                   </div>

                   <div>
                       <h3 className="text-xl font-bold mb-6">{t('EnergySaving.Auto')}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_19.png" className="w-full rounded-xl" alt=""/>
                            <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_20.png" className="w-full rounded-xl" alt=""/>
                        </div>
                   </div>
               </div>
          </Container>
      </Section>

      {/* ESG */}
      <Section className="bg-gray-50">
          <Container>
               <h2 className="text-3xl font-bold mb-12 text-center">{t('ESG.title')}</h2>
               <div className="space-y-12">
                   <div>
                        <h3 className="text-xl font-bold mb-4">1. Green Building Advantages</h3>
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_28.png" className="w-full rounded-xl" alt=""/>
                   </div>
                   <div>
                        <h3 className="text-xl font-bold mb-4">2. Certification Advantages</h3>
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_warp_29.png" className="w-full rounded-xl" alt=""/>
                   </div>
               </div>
          </Container>
      </Section>

      {/* Cases */}
      <Section className="bg-white">
          <Container>
              <h2 className="text-3xl font-bold mb-12 text-center">{t('Cases.title')}</h2>
              <div className="bg-gray-50 rounded-xl overflow-hidden shadow-lg flex flex-col md:flex-row">
                   <div className="md:w-1/2">
                        <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/solutionDetail/smb/image_case_1.png" className="w-full h-full object-cover" alt=""/>
                   </div>
                   <div className="md:w-1/2 p-8 flex flex-col justify-center">
                        <h3 className="text-2xl font-bold mb-4">{t('Cases.items.0.title')}</h3>
                        <p className="text-gray-600 leading-relaxed">{t('Cases.items.0.desc')}</p>
                   </div>
              </div>
          </Container>
      </Section>
    </>
  );
}
