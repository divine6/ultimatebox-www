import {useTranslations} from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

// Define the keys we expect to access dynamically
type CaseKeys = 'jinko' | 'ji-an-fire' | 'tongji' | 'vpp' | 'test-center' | 'winter-olympics' | 'carbon';

export default function CaseDetailPage({params}: {params: {slug: string}}) {
  const t = useTranslations('CaseDetail');
  const slug = params.slug;

  // Simple validation or fallback could be handled here or in middleware
  // We assume valid slug if routing works, but let's check content existence
  // Note: next-intl doesn't easily support checking if a key exists without try/catch or knowing keys beforehand
  // For now we rely on the slug matching the key in JSON.

  // Helper to safely get array content
  const getSections = () => {
      try {
          const rawSections = t.raw(`${slug}.Sections`);
          if (Array.isArray(rawSections)) return rawSections;
          return [];
      } catch (e) {
          return [];
      }
  };

  const sections = getSections();

  return (
    <>
      <Section className="relative py-28 bg-gray-900 text-white overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 z-0"></div>
         <Container className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1">
                 <div className="flex flex-wrap gap-2 mb-6">
                     {t.raw(`${slug}.Hero.tags`)?.map((tag: string, i: number) => (
                         <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium border border-white/10 backdrop-blur-sm shadow-sm">{tag}</span>
                     ))}
                 </div>
                 <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{t(`${slug}.Hero.title`)}</h1>
                 <p className="text-lg text-gray-300 mb-8">{t(`${slug}.Hero.desc`)}</p>
                 <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                     {t(`${slug}.Hero.year`)}
                 </div>
            </div>
            <div className="w-full md:w-1/3 border-l border-white/10 pl-0 md:pl-12 hidden md:block">
                 <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">Project Background</p>
                 <p className="text-gray-300 italic">
                     "{t(`${slug}.Hero.desc`).substring(0, 100)}..."
                 </p>
            </div>
         </Container>
      </Section>

      <Section className="py-20 bg-white">
          <Container>
              <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-20 border border-gray-100 shadow-sm">
                  <h2 className="text-2xl font-bold mb-4">{t(`${slug}.Intro.title`)}</h2>
                  <p className="text-gray-600 leading-relaxed max-w-4xl">{t(`${slug}.Intro.desc`)}</p>
              </div>

              <div className="space-y-32">
                  {sections.map((section: any, idx: number) => (
                      <div key={idx} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16`}>
                          <div className="w-full md:w-1/2">
                              <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-100">
                                  <img src={section.img} alt={section.title} className="w-full h-auto transform hover:scale-105 transition-transform duration-700"/>
                              </div>
                          </div>
                          <div className="w-full md:w-1/2">
                              <h3 className="text-3xl font-bold mb-8 text-gray-900 border-l-4 border-blue-600 pl-6">{section.title}</h3>
                              <div className="space-y-8 pl-6">
                                  {section.items?.map((item: any, i: number) => (
                                      <div key={i}>
                                          <h4 className="text-lg font-bold text-gray-900 mb-2 flex items-center">
                                              <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                              {item.title}
                                          </h4>
                                          <p className="text-gray-500 text-sm leading-relaxed pl-5">{item.desc}</p>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </Container>
      </Section>
    </>
  );
}
