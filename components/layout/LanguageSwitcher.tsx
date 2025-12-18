'use client';

import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '../../i18n/routing';
import {ChangeEvent, useTransition} from 'react';

interface LanguageSwitcherProps {
  isTransparent?: boolean;
}

export default function LanguageSwitcher({isTransparent = false}: LanguageSwitcherProps) {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function onSelectChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value;
    startTransition(() => {
      router.replace(pathname, {locale: nextLocale});
    });
  }

  return (
    <select
      defaultValue={locale}
      disabled={isPending}
      onChange={onSelectChange}
      className={`bg-transparent rounded px-2 py-1 text-sm focus:outline-none ${
        isTransparent
          ? 'border border-white/30 text-white focus:border-white/50'
          : 'border border-gray-300 focus:border-brand-600'
      }`}
    >
      <option value="zh" className="bg-gray-900 text-white">中文</option>
      <option value="en" className="bg-gray-900 text-white">English</option>
    </select>
  );
}
