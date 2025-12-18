import {useTranslations} from 'next-intl';
import ProductHero from '@/components/product/ProductHero';
import ProductIntro from '@/components/product/ProductIntro';
import FeatureGrid from '@/components/product/FeatureGrid';
import ImageCardList from '@/components/product/ImageCardList';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';

export default function OperationPage() {
  const t = useTranslations('Product.Operation');

  const benefitItems = [0,1].map(i => ({
      title: t(`Benefits.items.${i}.title`),
      desc: t(`Benefits.items.${i}.desc`),
      imageSrc: i === 0 
          ? "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/agencyOperationService/imgae_second_introduce.png"
          : "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/agencyOperationService/imgae_third_introduce.png"
  }));
  
  const costItems = [0,1].map(i => ({
      title: t(`Cost.items.${i}.title`),
      desc: t(`Cost.items.${i}.desc`),
      imageSrc: i === 0 
          ? "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/agencyOperationService/imgae_fourth_introduce_1.png"
          : "https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/agencyOperationService/imgae_fourth_introduce_2.png"
  }));

  const sceneItems = [0,1,2,3].map(i => ({
      title: t(`Scenes.items.${i}.title`),
      desc: t(`Scenes.items.${i}.desc`),
      imageSrc: `https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/agencyOperationService/imgae_fifth_introduce_${i+1}.png`
  }));


  return (
    <>
      <ProductHero 
         title={t('Hero.title')}
         desc1={t('Hero.desc1')}
         desc2={t('Hero.desc2')}
         bgImage="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/banner/banner03.png"
      />
      
      <ProductIntro 
         title={t('Intro.title')}
         desc={t('Intro.desc')}
         videoSrc="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/agencyOperationService/video.mp4"
      />

      <ImageCardList 
         items={benefitItems}
         alternate={false}
      />

      <ImageCardList 
         title={t('Cost.title')}
         desc={t('Cost.desc')}
         items={costItems}
         alternate={true}
      />
      
      <FeatureGrid 
         title={t('Scenes.title')}
         desc={t('Scenes.desc')}
         items={sceneItems}
         cols={4}
      />
      
      <Section className="bg-brand-900 text-white text-center">
         <Container>
            <h2 className="text-3xl font-bold mb-4">{t('Footer.title')}</h2>
            <p className="text-brand-100 max-w-2xl mx-auto">{t('Footer.desc')}</p>
         </Container>
      </Section>
    </>
  );
}
