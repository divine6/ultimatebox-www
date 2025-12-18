import {useTranslations} from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Link } from '@/i18n/routing';

export default function ProductIndexPage() {
  const t = useTranslations('ProductIndex');

  const items = [0,1,2,3,4].map(i => ({
      title: t(`items.${i}.title`),
      desc: t(`items.${i}.desc`),
      href: t(`items.${i}.href`),
      img: t(`items.${i}.img`)
  }));

  return (
    <>
      <Section className="relative py-32 bg-brand-900 text-white overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-black to-brand-800 opacity-90 z-0"></div>
         <div className="absolute inset-0 bg-[url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/banner/banner01.png')] bg-cover bg-center opacity-30 mix-blend-overlay z-0"></div>
         <Container className="relative z-10 text-center">
             <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('title')}</h1>
             <p className="text-xl text-gray-300 max-w-2xl mx-auto">{t('desc')}</p>
         </Container>
      </Section>

      <Section className="bg-white py-20">
          <Container>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((item, idx) => (
                      <Link href={item.href} key={idx} className="group border border-gray-100 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
                          <div className="h-56 overflow-hidden relative">
                              <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"/>
                          </div>
                          <div className="p-8 flex-1 flex flex-col">
                              <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-600 transition-colors">{item.title}</h3>
                              <p className="text-gray-500 mb-8 flex-1 leading-relaxed">{item.desc}</p>
                              <div className="flex items-center text-brand-600 font-bold tracking-wide uppercase text-sm">
                                  <span>View Product</span>
                                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                              </div>
                          </div>
                      </Link>
                  ))}
              </div>
          </Container>
      </Section>
    </>
  );
}
