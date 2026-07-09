import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";
import { cookies as nextCookies } from "next/headers";
import type { NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set."
  );
}

const createCookieHandlers = (
  cookieStore: {
    getAll: () =>
      | Array<{ name: string; value: string }>
      | Promise<Array<{ name: string; value: string }>>;
  },
  setCallback?: (
    cookies: Array<{
      name: string;
      value: string;
      options: Record<string, any>;
    }>,
    headers: Record<string, string>
  ) => void
): CookieMethodsServer => ({
  getAll: () => cookieStore.getAll(),
  setAll: (cookies, headers) => {
    setCallback?.(cookies, headers ?? {});
  },
});

export async function createServerSupabase() {
  const cookieStore = await nextCookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: createCookieHandlers(cookieStore),
  });
}

export function createRouteSupabase(
  request: NextRequest,
  response: NextResponse
) {
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: createCookieHandlers(request.cookies, (cookies, headers) => {
      cookies.forEach((cookie) => {
        response.cookies.set(cookie.name, cookie.value, cookie.options);
      });

      Object.entries(headers).forEach(([key, value]) => {
        response.headers.set(key, value);
      });
    }),
  });
}