import {useTranslations} from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Link } from '@/i18n/routing';

export default function SolutionIndexPage() {
  const t = useTranslations('SolutionIndex');

  const items = [0,1,2,3,4,5,6,7,8].map(i => ({
      title: t(`items.${i}.title`),
      desc: t(`items.${i}.desc`),
      href: t(`items.${i}.href`),
      img: t(`items.${i}.img`)
  }));

  return (
    <>
      <Section className="relative py-32 bg-gray-900 text-white overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-brand-900 to-gray-900 opacity-90 z-0"></div>
         <div className="absolute inset-0 bg-[url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/banner/banner01.png')] bg-cover bg-center opacity-20 mix-blend-overlay z-0"></div>
         <Container className="relative z-10 text-center">
             <h1 className="text-4xl md:text-5xl font-bold mb-6 whitespace-pre-line leading-tight">{t('heroTitle')}</h1>
             <p className="text-xl text-gray-300 max-w-2xl mx-auto">{t('desc')}</p>
         </Container>
      </Section>

      <Section className="bg-gray-50 py-20">
          <Container>
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold mb-4">{t('title')} <span className="text-gray-400 font-light"> | {t('subtitle')}</span></h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((item, idx) => (
                      <Link href={item.href} key={idx} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                          <div className="h-48 overflow-hidden relative">
                              <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"/>
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                          </div>
                          <div className="p-6 flex-1 flex flex-col">
                              <h3 className="text-xl font-bold mb-3 group-hover:text-brand-600 transition-colors">{item.title}</h3>
                              <p className="text-gray-500 text-sm mb-6 flex-1">{item.desc}</p>
                              <div className="flex items-center text-brand-600 font-medium">
                                  <span>{t.raw('learnMore') || 'Learn More'}</span> {/* Fallback if key missing */}
                                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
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
