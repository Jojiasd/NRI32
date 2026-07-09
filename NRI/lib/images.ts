import { NextRequest } from 'next/server';
import { createRouteSupabase } from './supabase/server';

export interface GalleryImage {
  id: string;
  title: string;
  description: string;
  image_url: string;
  uploaded_by: string;
  created_at: string;
  uploader_name?: string | null;
}

export async function getAuthenticatedUserContext(request: NextRequest) {
  const supabase = createRouteSupabase(request, new (await import('next/server')).NextResponse());

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError || !session?.user) {
    return { session: null, profile: null, error: { status: 401, message: 'Unauthorized' } };
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, role, status')
    .eq('id', session.user.id)
    .single();

  if (profileError || !profile) {
    return { session: null, profile: null, error: { status: 401, message: 'Profile not found' } };
  }

  if (profile.status !== 'active') {
    return { session: null, profile: null, error: { status: 403, message: 'Account is inactive' } };
  }

  return { session, profile, error: null };
}

export function getStorageObjectPath(imageUrl: string) {
  try {
    const url = new URL(imageUrl);
    const path = url.pathname.replace(/^\/storage\/v1\/object\/public\/images\//, '');
    return decodeURIComponent(path);
  } catch {
    return null;
  }
}
