'use client';

import {Container} from '../ui/Container';

interface ProductHeroProps {
  title: string;
  desc1: string;
  desc2?: string;
  bgImage?: string;
}

export default function ProductHero({title, desc1, desc2, bgImage}: ProductHeroProps) {
  return (
    <div className="relative w-full pt-32 pb-20 lg:pt-40 lg:pb-32 bg-brand-900 text-white overflow-hidden">
      {bgImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{backgroundImage: `url(${bgImage})`}}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 to-brand-900/40" />
      
      <Container className="relative z-10 text-center">
         <h1 className="text-4xl md:text-5xl font-bold mb-8">{title}</h1>
         <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-200 leading-relaxed">
            <p>{desc1}</p>
            {desc2 && <p>{desc2}</p>}
         </div>
      </Container>
    </div>
  );
}
