'use client';

import {Container} from '../ui/Container';
import {Section} from '../ui/Section';

interface ImageCardItem {
  title: string;
  desc: string;
  imageSrc?: string;
}

interface ImageCardListProps {
  title?: string;
  desc?: string;
  items: ImageCardItem[];
  alternate?: boolean; // If true, alternate image/text
}

export default function ImageCardList({title, desc, items, alternate = false}: ImageCardListProps) {
  return (
    <Section className="bg-white">
      <Container>
         { title && (
             <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">{title}</h2>
                {desc && <p className="text-gray-500 max-w-2xl mx-auto">{desc}</p>}
             </div>
         )}

         <div className="space-y-12">
            {items.map((item, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row gap-8 items-center ${alternate && idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="md:w-1/2 overflow-hidden rounded-xl shadow-lg aspect-video bg-gray-100">
                      {/* Using placeholder colors if no image, or real img */}
                      {item.imageSrc ? (
                          <img src={item.imageSrc} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                      ) : (
                          <div className="w-full h-full bg-brand-50 flex items-center justify-center text-brand-200 font-bold text-4xl">
                              {idx + 1}
                          </div>
                      )}
                    </div>
                    <div className="md:w-1/2 space-y-4">
                        <div className="flex items-center gap-3">
                             <span className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
                                {idx + 1}
                             </span>
                             <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                            {item.desc}
                        </p>
                    </div>
                </div>
            ))}
         </div>
      </Container>
    </Section>
  );
}
