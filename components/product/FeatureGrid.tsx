'use client';

import {Container} from '../ui/Container';
import {Section} from '../ui/Section';

interface FeatureItem {
  title: string;
  desc: string;
  icon?: string; 
  imageSrc?: string;
}

interface FeatureGridProps {
  title: string;
  desc?: string;
  items: FeatureItem[];
  cols?: 2 | 3 | 4;
}

export default function FeatureGrid({title, desc, items, cols = 3}: FeatureGridProps) {
  return (
    <Section className="bg-gray-50">
      <Container>
         <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">{title}</h2>
            {desc && <p className="text-gray-500 max-w-2xl mx-auto">{desc}</p>}
         </div>

         <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${cols} gap-8`}>
            {items.map((item, idx) => (
               <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 h-full">
                  <div className="mb-6">
                      {item.imageSrc ? (
                         <div className="w-16 h-16 rounded-lg overflow-hidden">
                            <img src={item.imageSrc} alt={item.title} className="w-full h-full object-contain" />
                         </div>
                      ) : (
                         <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center text-brand-600 font-bold">
                            {/* Use first letter if no icon provided yet */}
                            {item.title.charAt(0)}
                         </div>
                      )}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
               </div>
            ))}
         </div>
      </Container>
    </Section>
  );
}
