'use client';

import {Container} from '../ui/Container';
import {Section} from '../ui/Section';

interface TrendItem {
  title: string;
  desc: string;
}

interface TrendListProps {
  title?: string;
  items: TrendItem[];
}

export default function TrendList({title, items}: TrendListProps) {
  return (
    <Section className="bg-brand-50">
      <Container>
         { title && (
             <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">{title}</h2>
             </div>
         )}

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl p-8 shadow-sm hover:translate-y-[-5px] transition-transform duration-300">
                    <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 font-bold text-xl mb-6">
                        0{idx+1}
                    </div>
                    <h3 className="font-bold text-xl mb-4 text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                </div>
            ))}
         </div>
      </Container>
    </Section>
  );
}
