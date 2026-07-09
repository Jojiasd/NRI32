import type { CookieOptionsWithName, CookieMethodsServer } from '@supabase/ssr';

export type SupabaseCookieMethods = CookieMethodsServer & {
  getAll: (name: string) => string[];
};

export type SupabaseCookieSetter = (cookies: Array<{
  name: string;
  value: string;
  path?: string;
  domain?: string;
  httpOnly?: boolean;
  secure?: boolean;
  maxAge?: number;
  sameSite?: 'lax' | 'strict' | 'none';
  expires?: Date;
}>) => void;
