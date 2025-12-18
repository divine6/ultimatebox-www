'use client';

import {useTranslations} from 'next-intl';
import {Container} from '../ui/Container';
import {Section} from '../ui/Section';
import { Play, Box, Wifi, Router, FileCode } from 'lucide-react';

export default function ServiceSection() {
  const t = useTranslations('Home.Service');

  const features = [
    { key: 'space', icon: Box },
    { key: 'iot', icon: Wifi },
    { key: 'gateway', icon: Router },
    { key: 'engine', icon: FileCode },
  ];

  return (
    <Section className="relative text-white overflow-hidden py-20 lg:py-32">
      {/* 背景视频覆盖整块区域，匹配老站“服务｜一站式技术方案”效果 */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover opacity-60"
          muted
          autoPlay
          loop
          playsInline
          poster="https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/home/image_serve_video_bg.png"
          src="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-video01.mov"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-xl">
           <h2 className="text-2xl md:text-3xl font-bold mb-4">
             {t('title')} <span className="font-light opacity-80">{t('subtitle')}</span>
           </h2>
           <p className="text-gray-300 text-lg mb-12">
             {t('desc')}
           </p>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {features.map((item) => (
                <div key={item.key} className="flex flex-col gap-3">
                   <div className="w-12 h-12 rounded-lg bg-white/10 backdrop-blur flex items-center justify-center">
                      <item.icon className="text-white w-6 h-6" />
                   </div>
                   <span className="text-sm font-medium">{t(`features.${item.key}`)}</span>
                </div>
              ))}
           </div>

           <a
             className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur rounded-full transition-colors group"
             href="https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/home-video02.mov"
             target="_blank"
             rel="noreferrer"
           >
              <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                 <Play className="w-4 h-4 text-brand-dark fill-brand-dark" />
              </span>
              <span className="font-medium group-hover:underline">{t('watchVideo')}</span>
           </a>
        </div>
      </Container>
    </Section>
  );
}
