'use client';

import {useState} from 'react';
import {Container} from '../ui/Container';
import {Section} from '../ui/Section';
import { motion } from 'framer-motion';

interface SolutionItem {
  title: string;
  subtitle: string;
  desc: string;
}

interface SolutionListProps {
  title: string;
  items: SolutionItem[];
  videoSrc?: string;
}

export default function SolutionList({title, items, videoSrc}: SolutionListProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <Section className="bg-white">
      <Container>
         <h2 className="text-3xl font-bold mb-12 text-center">{title}</h2>
         
         <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
             {/* Left List */}
             <div className="lg:w-1/2 space-y-12">
                {items.map((item, idx) => (
                   <motion.div 
                     key={idx}
                     initial={{opacity: 0.5}}
                     whileInView={{opacity: 1}}
                     viewport={{ margin: "-20% 0px -20% 0px" }} // Highlight when in center view
                     onViewportEnter={() => setActiveIdx(idx)}
                     className={`transition-all duration-500 ${idx === activeIdx ? 'opacity-100 scale-105 origin-left' : 'opacity-40'}`}
                   >
                      <div className="flex items-center gap-4 mb-2">
                         <span className="px-3 py-1 bg-brand-100 text-brand-700 rounded-full text-xs font-semibold uppercase">
                            {item.subtitle}
                         </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3 text-gray-900">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-lg">{item.desc}</p>
                   </motion.div>
                ))}
             </div>

             {/* Right Sticky Media */}
             <div className="lg:w-1/2 hidden lg:block">
                 <div className="sticky top-32 w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-gray-900">
                    {/* In a real app, you might change the video based on activeIdx */}
                    {videoSrc && (
                       <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                          <source src={videoSrc} type="video/mp4" />
                       </video>
                    )}
                 </div>
             </div>
         </div>
      </Container>
    </Section>
  );
}
