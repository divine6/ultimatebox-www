'use client';

import {useState, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {motion, AnimatePresence} from 'framer-motion';
import {Button} from '../ui/Button';
import {Container} from '../ui/Container';

const slides = [
  {
    id: 1,
    bg: "url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/banner/banner04_max.png')",
    key: "slide1"
  },
  {
    id: 2,
    bg: "url('https://ultimatebox.oss-cn-shanghai.aliyuncs.com/public/ultimatebox-www/202506/HEMS/banner_max.png')",
    key: "slide2"
  },
  {
    id: 3,
    bg: "url('https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/agencyOperationService/banner_max.png')",
    key: "slide3"
  }
];

export default function HeroSection() {
  const t = useTranslations('Home.Hero');
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[600px] md:h-[800px] w-full overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
           key={current}
           className="absolute inset-0 bg-cover bg-center"
           style={{backgroundImage: slides[current].bg}}
           initial={{opacity: 0}}
           animate={{opacity: 1}}
           exit={{opacity: 0}}
           transition={{duration: 1}}
        />
      </AnimatePresence>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      <Container className="relative z-10 flex h-full items-center">
         <div className="max-w-2xl text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{y: 20, opacity: 0}}
                animate={{y: 0, opacity: 1}}
                exit={{y: -20, opacity: 0}}
                transition={{duration: 0.5, delay: 0.2}}
              >
                 <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{color: '#ffffff'}}>
                    {t(`${slides[current].key}.title`)}
                 </h1>
                 <p className="text-lg md:text-xl mb-8 whitespace-pre-line leading-relaxed" style={{color: '#ffffff'}}>
                    {t(`${slides[current].key}.desc`)}
                 </p>
                 <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black">
                    {useTranslations('Common')('more')}
                 </Button>
              </motion.div>
            </AnimatePresence>
         </div>
         
         {/* Pagination Dots */}
         <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === idx ? 'w-8 bg-white' : 'w-2 bg-white/50'
                }`}
              />
            ))}
         </div>
      </Container>
    </div>
  );
}
