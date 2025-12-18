'use client';

import {useState} from 'react';
import {Link} from '../../i18n/routing';
import {useTranslations} from 'next-intl';
import {Menu, X} from 'lucide-react';
import {Container} from '../ui/Container';
import LanguageSwitcher from './LanguageSwitcher';
import {usePathname} from '../../i18n/routing';

export default function Header() {
  const t = useTranslations('Navigation');
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { key: 'home', href: '/' },
    { key: 'products', href: '/product' },
    { key: 'solutions', href: '/solution' },
    { key: 'cases', href: '/case' },
    { key: 'about', href: '/about' },
  ];

  // 所有页面都使用透明Header，匹配老站样式
  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent">
      <Container>
        <div className="flex h-20 items-center justify-between">
           {/* Logo - 使用老站logo，尺寸匹配老站 */}
           <Link href="/" className="flex items-center">
              <div 
                className="bg-contain bg-no-repeat bg-center cursor-pointer"
                style={{
                  width: '192px',
                  height: '41px',
                  backgroundImage: 'url(https://highlands.oss-cn-shanghai.aliyuncs.com/prod/ultimatebox/images/pc/common/logo.png)',
                  backgroundSize: '100%'
                }}
              />
           </Link>
           
           {/* Desktop Nav */}
           <nav className="hidden md:flex gap-8 items-center">
             {navItems.map(item => {
               const isActive = pathname === item.href;
               return (
                 <Link 
                   key={item.key} 
                   href={item.href} 
                   className={`text-sm font-medium transition-colors ${
                     isActive ? 'text-white font-semibold' : 'text-white/60 hover:text-white'
                   }`}
                 >
                   {t(item.key)}
                 </Link>
               );
             })}
             <div className="ml-4 pl-4 border-l border-white/20">
               <LanguageSwitcher isTransparent={true} />
             </div>
           </nav>

           {/* Mobile Menu Button */}
           <button 
             className="md:hidden p-2 text-white" 
             onClick={() => setIsOpen(!isOpen)}
           >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
           </button>
        </div>
      </Container>
      
      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 p-4 bg-white shadow-lg absolute w-full left-0 top-20">
          <nav className="flex flex-col space-y-4">
             {navItems.map(item => (
                <Link key={item.key} href={item.href} className="block py-2 text-base font-medium text-gray-700 hover:text-brand-600" onClick={() => setIsOpen(false)}>
                  {t(item.key)}
                </Link>
             ))}
             <div className="pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-500 mr-2">{t('language')}:</span>
                <LanguageSwitcher />
             </div>
          </nav>
        </div>
      )}
    </header>
  )
}
