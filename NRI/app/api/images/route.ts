import { NextRequest, NextResponse } from 'next/server';
import { createRouteSupabase } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const supabase = createRouteSupabase(request, NextResponse.next());

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError || !session?.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, role, status')
    .eq('id', session.user.id)
    .single();

  if (profileError || !profile || profile.status !== 'active') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const { data, error } = await supabase
    .from('images')
    .select('id, title, description, image_url, uploaded_by, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ message: 'Failed to fetch images' }, { status: 500 });
  }

  return NextResponse.json({ images: data ?? [] });
}
