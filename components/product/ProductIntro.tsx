'use client';

import {Container} from '../ui/Container';
import {Section} from '../ui/Section';

interface ProductIntroProps {
  title: string;
  desc: string;
  videoSrc?: string;
  imageSrc?: string;
  reverse?: boolean;
}

export default function ProductIntro({title, desc, videoSrc, imageSrc, reverse = false}: ProductIntroProps) {
  return (
    <Section className="bg-white">
      <Container>
         <div className={`flex flex-col lg:flex-row gap-12 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
             <div className="flex-1">
                <h2 className="text-3xl font-bold mb-6 text-gray-900 border-l-4 border-brand-600 pl-4">
                  {title}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">{desc}</p>
             </div>
             
             <div className="flex-1 w-full relative aspect-video rounded-xl overflow-hidden shadow-lg bg-gray-100">
                {videoSrc && (
                   <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                      <source src={videoSrc} type="video/mp4" />
                   </video>
                )}
                {imageSrc && !videoSrc && (
                    <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
                )}
             </div>
         </div>
      </Container>
    </Section>
  );
}
