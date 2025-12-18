'use client';

import {Container} from '../ui/Container';
import {Section} from '../ui/Section';

interface ChallengeItem {
  title: string;
  desc: string; // Problem
  solution: string; // Solution
}

interface ChallengeListProps {
  title?: string;
  items: ChallengeItem[];
}

export default function ChallengeList({title, items}: ChallengeListProps) {
  return (
    <Section className="bg-white">
      <Container>
         { title && (
             <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">{title}</h2>
             </div>
         )}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((item, idx) => (
                <div key={idx} className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="p-6 bg-red-50 border-b border-red-100">
                        <div className="flex items-center gap-3 mb-2">
                             <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold">!</div>
                             <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                        </div>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                    <div className="p-6 bg-brand-50">
                        <div className="flex items-center gap-3 mb-2">
                             <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold">✓</div>
                             <h3 className="font-bold text-lg text-brand-800">Use UltimateBox</h3>
                        </div>
                        <p className="text-brand-900 text-sm">{item.solution}</p>
                    </div>
                </div>
            ))}
         </div>
      </Container>
    </Section>
  );
}
