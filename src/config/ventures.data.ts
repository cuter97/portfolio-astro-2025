import type { TranslationKey } from '@/i18n';
import { store } from '@/lib/const';

interface Venture {
  name: string;
  href: string;
  icon: string;
  kind: TranslationKey;
}

export const ventures: Venture[] = [{ name: 'CuterDev', href: store, icon: 'store', kind: 'ventures.store' }];
