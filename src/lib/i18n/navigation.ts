import { createNavigation } from 'next-intl/navigation';
import { locales, type Locale } from './config';

export const { Link, redirect, usePathname, useRouter } =
  createNavigation({
    locales: locales as readonly Locale[]
  });
