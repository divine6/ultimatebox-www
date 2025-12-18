import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function AboutPage() {
  const t = useTranslations('About');

  const valueItems = [0,1,2,3].map(i => ({
      title: t(`Organization.Values.items.${i}.title`),
      desc: t(`Organization.Values.items.${i}.desc`),
      iconSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/icon_org_${i+1}.png`
  }));

  const historyItems = [0,1,2,3,4,5,6,7].map(i => {
      const year = t(`History.items.${i}.year`);
      const events = [0,1,2,3,4].map(j => {
          try {
             return t(`History.items.${i}.events.${j}`);
          } catch(e) { return null; }
      }).filter(Boolean);
      return { year, events };
  });

  const atmosphereImages = [
      "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/image_atmosphere_1.jpg",
      "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/image_atmosphere_2.jpg",
      "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/image_atmosphere_3.png",
      "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/image_atmosphere_4.jpg",
      "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/image_atmosphere_5.png"
  ];

  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1=""
         bgImage="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/image_banner.png"
      />
      
      {/* What We Do */}
      <Section className="bg-white">
          <Container>
               <div className="flex flex-col lg:flex-row items-center gap-12">
                   <div className="lg:w-1/2">
                       <h2 className="text-3xl font-bold mb-8">{t('WhatWeDo.title')}</h2>
                       <div className="space-y-6 text-gray-600 leading-relaxed">
                           <p>{t('WhatWeDo.desc1')}</p>
                           <p className="bg-brand-50 p-4 rounded-lg border-l-4 border-brand-500 text-brand-900">
                               {t('WhatWeDo.desc2')}
                           </p>
                           <p>{t('WhatWeDo.desc3')}</p>
                       </div>
                   </div>
                   <div className="lg:w-1/2">
                       <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/image_weDo.png" className="w-full rounded-xl shadow-lg" alt="What We Do"/>
                   </div>
               </div>
               <div className="mt-12">
                   <img src="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/about/image_wodo_2.png" className="w-full" alt="" />
               </div>
          </Container>
      </Section>

      {/* Organization & Values */}
      <Section className="bg-gray-50">
          <Container>
               <div className="text-center mb-16 max-w-4xl mx-auto">
                   <h2 className="text-3xl font-bold mb-6">{t('Organization.title')}</h2>
                   <p className="text-gray-600 leading-relaxed text-lg">{t('Organization.desc')}</p>
               </div>
               
               <h3 className="text-xl font-bold mb-8 text-center">{t('Organization.Values.title')}</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                   {valueItems.map((item, idx) => (
                       <div key={idx} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                            <div className="h-32 mb-6 flex items-center justify-center bg-gray-50 rounded-lg">
                                <img src={item.iconSrc} className="w-16 h-16" alt=""/>
                            </div>
                            <h4 className="font-bold text-lg mb-4 text-center">{item.title}</h4>
                            <p className="text-sm text-gray-600 text-center">{item.desc}</p>
                       </div>
                   ))}
               </div>
          </Container>
      </Section>

      {/* History */}
      <Section className="bg-gray-900 text-white">
          <Container>
               <div className="mb-12">
                   <h2 className="text-3xl font-bold mb-4">{t('History.title')}</h2>
                   <p className="text-gray-400">{t('History.desc1')}</p>
                   <p className="text-gray-400">{t('History.desc2')}</p>
               </div>
               
               <div className="space-y-8 relative border-l-2 border-gray-700 ml-4 pl-8 py-4">
                   {historyItems.map((item, idx) => (
                       <div key={idx} className="relative">
                           <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-brand-500 border-4 border-gray-900"></div>
                           <h3 className="text-2xl font-bold mb-4 text-brand-400">{item.year}</h3>
                           <ul className="space-y-3">
                               {item.events.map((event, eIdx) => (
                                   <li key={eIdx} className="text-gray-300 flex items-start">
                                       <span className="mr-2 text-gray-500">•</span>
                                       <span>{event}</span>
                                   </li>
                               ))}
                           </ul>
                       </div>
                   ))}
               </div>
          </Container>
      </Section>

      {/* Join Us */}
      <Section className="bg-white">
          <Container>
               <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
                   <div className="md:w-1/2">
                       <h2 className="text-3xl font-bold mb-6">{t('JoinUs.title')}</h2>
                       <p className="text-gray-600 mb-8 text-lg">{t('JoinUs.desc')}</p>
                       <a href="https://www.zhipin.com/gongsir/32ea6dfbb96da44b1XV63Ny1EQ~~.html?ka=company-jobs" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-3 bg-brand-600 text-white font-bold rounded-lg hover:bg-brand-700 transition-colors">
                           {t('JoinUs.action')}
                       </a>
                   </div>
                   <div className="md:w-1/2 overflow-hidden rounded-xl shadow-lg">
                       {/* Carousel or Grid of images */}
                       <div className="grid grid-cols-2 gap-2">
                           {atmosphereImages.slice(0, 4).map((src, i) => (
                               <img key={i} src={src} className="w-full h-32 object-cover" alt="Atmosphere"/>
                           ))}
                       </div>
                   </div>
               </div>
          </Container>
      </Section>

      {/* Contact Section (from Cooperate) */}
      <Section className="bg-gray-50 border-t border-gray-200" id="contact">
          <Container>
               <div className="text-center mb-12">
                   <h2 className="text-3xl font-bold mb-2">{t('Contact.title')}</h2>
                   <p className="text-brand-600 font-medium tracking-widest">{t('Contact.subtitle')}</p>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                   <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                       <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                       </div>
                       <h3 className="font-bold text-gray-900 mb-1">{t('Contact.Phone.label')}</h3>
                       <p className="text-gray-600 text-lg">{t('Contact.Phone.value')}</p>
                   </div>
                   <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                       </div>
                       <h3 className="font-bold text-gray-900 mb-1">{t('Contact.Email.label')}</h3>
                       <p className="text-gray-600 text-lg">{t('Contact.Email.value')}</p>
                   </div>
                   <div className="bg-white p-8 rounded-xl shadow-sm text-center">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                       </div>
                       <h3 className="font-bold text-gray-900 mb-1">{t('Contact.Address.label')}</h3>
                       <p className="text-gray-600 text-sm">{t('Contact.Address.value')}</p>
                   </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   <div className="flex flex-col items-center">
                        <img src="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/WeChat-QR.png" className="w-32 h-32 mb-4" alt="WeChat"/>
                        <h4 className="font-bold">{t('Contact.WeChat.label')}</h4>
                        <p className="text-sm text-gray-500">{t('Contact.WeChat.desc')}</p>
                   </div>
                   <div className="flex flex-col items-center">
                        <img src="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/gonghao.png" className="w-32 h-32 mb-4" alt="Official Account"/>
                        <h4 className="font-bold">{t('Contact.OfficialAccount.label')}</h4>
                        <p className="text-sm text-gray-500">{t('Contact.OfficialAccount.desc')}</p>
                   </div>
                   <div className="flex flex-col items-center">
                        <img src="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/WeChatOfficialAccount-QR.png" className="w-32 h-32 mb-4" alt="Video Account"/>
                        <h4 className="font-bold">{t('Contact.Video.label')}</h4>
                        <p className="text-sm text-gray-500">{t('Contact.Video.desc')}</p>
                   </div>
               </div>
          </Container>
      </Section>
    </>
  );
}
