import type { Locale } from '@/i18n';

declare global {
  namespace App {
    interface Locals {
      locale: Locale;
    }
  }
}
