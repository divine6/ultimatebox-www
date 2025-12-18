import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import ProductIntro from '@/components/product/ProductIntro';
import FeatureGrid from '@/components/product/FeatureGrid';
import SolutionList from '@/components/product/SolutionList';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function UbessPage() {
  const t = useTranslations('Home.Product.UBESS');

  const cloudBrainItems = [0,1,2,3,4,5].map(i => ({
      title: t(`CloudBrain.items.${i}.title`),
      desc: t(`CloudBrain.items.${i}.desc`),
      icon: 'icon' // placeholder
  }));

  const solutionItems = [0,1,2,3,4,5,6].map(i => ({
      title: t(`Solution.items.${i}.title`),
      subtitle: t(`Solution.items.${i}.subtitle`),
      desc: t(`Solution.items.${i}.desc`)
  }));
  
  const growthItems = [0,1,2,3,4,5,6,7,8,9].map(i => ({
      title: t(`BusinessGrowth.items.${i}.title`),
      desc: t(`BusinessGrowth.items.${i}.desc`),
  }));


  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc1')}
         desc2={t('Hero.desc2')}
         bgImage="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/banner/banner01.png"
      />
      
      <ProductIntro 
         title={t('Intro.title')}
         desc={t('Intro.desc')}
         videoSrc="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/video/%E6%96%B0%E8%83%BD%E6%BA%90-%E5%B7%A5%E5%95%86%E4%B8%9A%E5%82%A8%E8%83%BD4.mp4"
      />
      
      {/* Service Object - Simple 3 Cards */}
      <Section className="bg-gray-50">
        <Container>
            <div className="text-center mb-16">
                 <h2 className="text-3xl font-bold mb-4">{t('ServiceObject.title')}</h2>
                 <p className="text-gray-500 max-w-2xl mx-auto">{t('ServiceObject.desc')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="h-64 rounded-xl bg-cover bg-center shadow" style={{backgroundImage: "url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/item-bg01.png')"}} />
                <div className="h-64 rounded-xl bg-cover bg-center shadow" style={{backgroundImage: "url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/item-bg03.png')"}} />
                <div className="h-64 rounded-xl bg-cover bg-center shadow" style={{backgroundImage: "url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/item-bg02.png')"}} />
            </div>
        </Container>
      </Section>

      <FeatureGrid 
         title={t('CloudBrain.title')}
         items={cloudBrainItems}
         cols={3}
      />

      <SolutionList 
         title={t('Solution.title')}
         items={solutionItems}
         videoSrc="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/video/%E8%BF%9E%E6%8E%A5.mp4"
      />

      <FeatureGrid 
         title={t('BusinessGrowth.title')}
         desc={t('BusinessGrowth.desc')}
         items={growthItems}
         cols={4} // 5 items per row ideally, but reusable grid supports 4
      />
    </>
  );
}
