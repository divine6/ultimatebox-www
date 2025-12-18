'use client';

import {useTranslations} from 'next-intl';
import {Container} from '../ui/Container';
import {Section} from '../ui/Section';
import {Link} from '../../i18n/routing';
import {useState} from 'react';

export default function Footer() {
  const t = useTranslations('Footer');
  const [showQRCode, setShowQRCode] = useState<string | null>(null);

  return (
    <>
      {/* 合作区域 */}
      <Section className="bg-brand-dark text-white py-16">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">{t('cooperate.title')}</h2>
            <p className="text-lg text-white/80">{t('cooperate.subtitle')}</p>
          </div>

          {/* 导航链接 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 pb-12 border-t border-white/10 pt-8">
            {/* 产品及服务 */}
            <div>
              <p className="text-sm font-medium mb-4">{t('cooperate.products.title')}</p>
              <ul className="space-y-2">
                {t.raw('cooperate.products.items').map((item: any, idx: number) => (
                  <li key={idx}>
                    <Link href={item.href} className="text-sm text-white/60 hover:text-white transition-colors block">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 解决方案 */}
            <div>
              <p className="text-sm font-medium mb-4">{t('cooperate.solutions.title')}</p>
              <ul className="space-y-2">
                {t.raw('cooperate.solutions.items').map((item: any, idx: number) => (
                  <li key={idx}>
                    <Link href={item.href} className="text-sm text-white/60 hover:text-white transition-colors block">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 案例展示 */}
            <div>
              <p className="text-sm font-medium mb-4">{t('cooperate.cases.title')}</p>
              <ul className="space-y-2">
                {t.raw('cooperate.cases.items').map((item: any, idx: number) => (
                  <li key={idx}>
                    <Link href={item.href} className="text-sm text-white/60 hover:text-white transition-colors block">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 了解悟匣 */}
            <div>
              <p className="text-sm font-medium mb-4">{t('cooperate.about.title')}</p>
              <ul className="space-y-2">
                {t.raw('cooperate.about.items').map((item: any, idx: number) => (
                  <li key={idx}>
                    {item.type === 'qrcode' ? (
                      <button
                        onClick={() => setShowQRCode(item.qrType)}
                        className="text-sm text-white/60 hover:text-white transition-colors text-left"
                      >
                        {item.label}
                      </button>
                    ) : item.external ? (
                      <a 
                        href={item.href} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-sm text-white/60 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className="text-sm text-white/60 hover:text-white transition-colors">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 联系信息和二维码 */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-8 border-b border-white/10">
            {/* 联系信息 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              <div>
                <p className="text-sm text-white mb-1">{t('cooperate.contact.phone.label')}</p>
                <p className="text-sm text-white/60">{t('cooperate.contact.phone.value')}</p>
              </div>
              <div>
                <p className="text-sm text-white mb-1">{t('cooperate.contact.email.label')}</p>
                <p className="text-sm text-white/60">{t('cooperate.contact.email.value')}</p>
              </div>
              <div>
                <p className="text-sm text-white mb-1">{t('cooperate.contact.address.label')}</p>
                <p className="text-sm text-white/60">{t('cooperate.contact.address.value')}</p>
              </div>
            </div>

            {/* 二维码 */}
            <div className="flex gap-6">
              {t.raw('cooperate.qrcodes').map((qr: any, idx: number) => (
                <div key={idx} className="flex items-center gap-3">
                  <img src={qr.img} alt={qr.label} className="w-12 h-12 md:w-16 md:h-16" />
                  <div>
                    <div className="text-sm font-medium text-white">{qr.label}</div>
                    <div className="text-xs text-white/60">{qr.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 版权信息 */}
      <footer className="bg-brand-dark text-white py-4">
        <Container>
          <div className="text-center text-sm text-white/60">
            {t('copyright')}
          </div>
        </Container>
      </footer>

      {/* 二维码弹窗 */}
      {showQRCode && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setShowQRCode(null)}
        >
          <div 
            className="bg-white rounded-lg p-8 max-w-sm mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {t.raw('cooperate.qrcodes').find((qr: any) => qr.type === showQRCode) && (
              <>
                <img 
                  src={t.raw('cooperate.qrcodes').find((qr: any) => qr.type === showQRCode)?.img}
                  alt={t.raw('cooperate.qrcodes').find((qr: any) => qr.type === showQRCode)?.label}
                  className="w-64 h-64 mx-auto mb-4"
                />
                <div className="text-center">
                  <div className="font-medium text-gray-900 mb-1">
                    {t.raw('cooperate.qrcodes').find((qr: any) => qr.type === showQRCode)?.label}
                  </div>
                  <div className="text-sm text-gray-600">
                    {t.raw('cooperate.qrcodes').find((qr: any) => qr.type === showQRCode)?.desc}
                  </div>
                </div>
              </>
            )}
            <button
              onClick={() => setShowQRCode(null)}
              className="mt-4 w-full py-2 bg-brand-600 text-white rounded hover:bg-brand-700 transition-colors"
            >
              {useTranslations('Common')('close')}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
