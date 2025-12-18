'use client';

import {Container} from '../ui/Container';
import {Section} from '../ui/Section';

interface PolicyItem {
  title: string;
  content: string;
  source: string;
}

interface PolicyCardListProps {
  title?: string;
  items: PolicyItem[];
}

export default function PolicyCardList({title, items}: PolicyCardListProps) {
  return (
    <Section className="bg-white">
      <Container>
         { title && (
             <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">{title}</h2>
             </div>
         )}

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item, idx) => (
                <div key={idx} className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow flex flex-col justify-between">
                    <div>
                        <h3 className="font-bold text-lg mb-3 text-brand-700">{item.title}</h3>
                        <p className="text-gray-600 text-sm mb-4">{item.content}</p>
                    </div>
                    <div>
                       <div className="w-8 h-1 bg-brand-200 mb-2"></div>
                       <p className="text-xs text-gray-400">{item.source}</p>
                    </div>
                </div>
            ))}
         </div>
      </Container>
    </Section>
  );
}
