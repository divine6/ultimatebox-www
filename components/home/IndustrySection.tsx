'use client';

import {useTranslations} from 'next-intl';
import {Container} from '../ui/Container';
import {Section} from '../ui/Section';
import {Link} from '../../i18n/routing';

const mainItems = [
  { key: 'ubess', img: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-banner01.png', href: '/product/ubess' },
  { key: 'hems', img: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-banner02.png', href: '/product/hems' },
  { key: 'operation', img: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-banner03.png', href: '/product/c-and-i' },
  { key: 'charging', img: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-banner04.png', href: '/solution/charging-pile' },
  { key: 'iot', img: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-banner05.png', href: '/product/iot' },
];

const miniItems = [
  { key: 'vpp', icon: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-icon-01.png', href: '/solution/vpp' },
  { key: 'integration', icon: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-icon-02.png', href: '/solution/iot' },
  { key: 'carbon', icon: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-icon-03.png', href: '/solution/double-carbon' },
  { key: 'digitalTwin', icon: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-icon-04.png', href: '/solution/digital-twin' },
  { key: 'smb', icon: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-icon-05.png', href: '/solution/smb' },
  { key: 'ioc', icon: 'https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-product-icon-06.png', href: '/solution/ioc' },
];

export default function IndustrySection() {
  const t = useTranslations('Home.Industry');

  return (
    <Section className="bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4" style={{color: '#333333'}}>{t('title')}</h2>
          <p className="text-gray-500 max-w-3xl mx-auto">{t('desc')}</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {mainItems.map((item) => (
            <Link key={item.key} href={item.href} className="group relative h-48 md:h-64 rounded-xl overflow-hidden block">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{backgroundImage: `url(${item.img})`}}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <p className="text-white font-bold text-lg text-center whitespace-pre-line">
                  {t(`items.${item.key}`)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Mini Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {miniItems.map((item) => (
            <Link key={item.key} href={item.href} className="flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all">
               <img src={item.icon} alt={t(`miniItems.${item.key}`)} className="w-10 h-10 mb-3 object-contain" />
               <p className="text-sm font-medium text-gray-800 text-center">{t(`miniItems.${item.key}`)}</p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
