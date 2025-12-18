'use client';

import {useTranslations} from 'next-intl';
import {Container} from '../ui/Container';
import {Section} from '../ui/Section';

const logos = [
  'home-logo01.png','home-logo02.png','home-logo03.png','home-logo04.png','home-logo05.png',
  'home-logo06.png','home-logo07.png','home-logo08.png','home-logo09.png','home-logo10.png',
  'home-logo11.png','home-logo12.png','home-logo13.png','home-logo14.png','home-logo15.png',
  'home-logo16.png','home-logo17.png','home-logo18.png','home-logo19.png','home-logo20.png',
  'home-logo21.png','home-logo22.png','home-logo23.png','home-logo24.png'
].map(name => `https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/${name}`);

export default function PartnerSection() {
  const tHome = useTranslations('Home.Partner');

  return (
    <Section className="bg-white">
      <Container>
         <div className="text-center mb-12">
           <h2 className="text-2xl font-bold mb-2" style={{color: '#333333'}}>{tHome('title')}</h2>
           <p className="text-gray-500">{tHome('desc')}</p>
         </div>
         
         <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
           {logos.map((logo, i) => (
             <div key={i} className="h-16 bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-center">
                <img src={logo} alt={`partner-${i+1}`} className="max-h-12 max-w-[90%] object-contain" />
             </div>
           ))}
         </div>
      </Container>
    </Section>
  );
}
