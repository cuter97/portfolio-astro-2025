import { defineMiddleware } from 'astro:middleware';
import { localeOf } from '@/i18n';

export const onRequest = defineMiddleware((context, next) => {
  context.locals.locale = localeOf(context.url.pathname);
  return next();
});
