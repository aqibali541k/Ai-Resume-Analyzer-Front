import { defineMiddleware } from 'astro:middleware';
import { TOKEN_COOKIE_NAME } from './utils/constants';

// Define protected paths
const PROTECTED_PREFIX = '/dashboard';
const AUTH_ROUTES = ['/login', '/register'];

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const token = context.cookies.get(TOKEN_COOKIE_NAME)?.value;

  // 1. If path is a protected dashboard route and user is NOT authenticated
  if (url.pathname.startsWith(PROTECTED_PREFIX)) {
    if (!token) {
      return context.redirect('/login');
    }
  }

  // 2. If user IS authenticated and trying to access /login or /register
  if (AUTH_ROUTES.includes(url.pathname)) {
    if (token) {
      return context.redirect('/dashboard');
    }
  }

  // Allow standard request to execute
  return next();
});
