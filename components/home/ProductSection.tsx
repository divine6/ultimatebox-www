'use client';

import {useTranslations} from 'next-intl';
import {Container} from '../ui/Container';
import {Section} from '../ui/Section';
import {Button} from '../ui/Button';
import {Link} from '../../i18n/routing';
import { ArrowRight, Server, Database, Activity, Cpu } from 'lucide-react';

export default function ProductSection() {
  const t = useTranslations('Home.Product');

  const features = [
    { key: 'access', icon: Server },
    { key: 'iot', icon: Database },
    { key: 'ops', icon: Activity },
    { key: 'algo', icon: Cpu },
  ];

  return (
    <Section className="bg-gray-50">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12 lg:items-center">
          {/* Left Content */}
          <div className="lg:w-1/2">
             <div className="mb-8">
               <h2 className="text-xl md:text-2xl font-bold mb-2" style={{color: '#333333'}}>
                 {t('title')} <span className="text-brand-600 font-normal">{t('subtitle')}</span>
               </h2>
               <p className="text-gray-600 leading-relaxed mb-6" style={{color: '#333333'}}>
                 {t('desc')}
               </p>
               <Link href="/product/ubess">
                 <Button variant="link" className="p-0 h-auto text-brand-600 font-semibold group">
                   {useTranslations('Common')('more')}
                   <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                 </Button>
               </Link>
             </div>

             <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {features.map((item) => (
                  <div key={item.key} className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-3 text-brand-600">
                      <item.icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <span className="text-sm font-medium text-gray-800">{t(`features.${item.key}`)}</span>
                  </div>
                ))}
             </div>
          </div>

          {/* Right Image */}
          <div className="lg:w-1/2 h-64 lg:h-96 rounded-2xl overflow-hidden shadow-xl relative order-first lg:order-last">
             <div 
               className="absolute inset-0 bg-cover bg-center"
               style={{backgroundImage: "url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-server-banner.png')"}}
             />
          </div>
        </div>
      </Container>
    </Section>
  );
}
