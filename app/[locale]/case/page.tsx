import {useTranslations} from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Link } from '@/i18n/routing';

export default function CaseIndexPage() {
  const t = useTranslations('CaseIndex');

  // Hardcoded index list since we can't iterate objects easily without keys
  // We added 19 items in zh.json (0-18)
  const items = Array.from({length: 19}, (_, i) => i).map(i => {
      try {
          return {
              id: i,
              title: t(`items.${i}.title`),
              desc: t(`items.${i}.desc`),
              slug: t(`items.${i}.slug`),
              img: t(`items.${i}.img`),
              active: t(`items.${i}.active`) === 'true' // t returning string for boolean potentially if not configured
          };
      } catch (e) {
          return null;
      }
  }).filter(item => item !== null);

  return (
    <>
      <Section className="relative py-32 bg-gray-900 text-white overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-gray-900 opacity-90 z-0"></div>
         <div className="absolute inset-0 bg-[url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/banner/banner01.png')] bg-cover bg-center opacity-20 mix-blend-overlay z-0"></div>
         <Container className="relative z-10 text-center">
             <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('title')}</h1>
             <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">{t('desc')}</p>
             <p className="text-lg text-gray-400 font-light max-w-2xl mx-auto">{t('subtitle')}</p>
         </Container>
      </Section>

      <Section className="bg-gray-50 py-20">
          <Container>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((item, idx) => (
                      <Link 
                        href={item.active ? `/case/${item.slug}` : '#'} 
                        key={idx} 
                        className={`group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full ${!item.active ? 'cursor-default opacity-80' : 'hover:-translate-y-1'}`}
                        onClick={(e) => !item.active && e.preventDefault()}
                      >
                          <div className="h-48 overflow-hidden relative">
                              <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"/>
                              {!item.active && (
                                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                                      Running Soon
                                  </div>
                              )}
                          </div>
                          <div className="p-6 flex-1 flex flex-col">
                              <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">{item.title}</h3>
                              <p className="text-gray-500 text-sm mb-6 flex-1 line-clamp-3">{item.desc}</p>
                              {item.active && (
                                  <div className="flex items-center text-blue-600 font-medium mt-auto">
                                      <span>View Case</span>
                                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                  </div>
                              )}
                          </div>
                      </Link>
                  ))}
              </div>
          </Container>
      </Section>
    </>
  );
}
