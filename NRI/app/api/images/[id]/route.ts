import { NextRequest, NextResponse } from 'next/server';
import { createRouteSupabase } from '@/lib/supabase/server';

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const supabase = createRouteSupabase(request, NextResponse.next());
  const { id } = await params;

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

  if (profileError || !profile || profile.status !== 'active' || profile.role !== 'admin') {
    return NextResponse.json({ message: 'Only admins can delete images' }, { status: 403 });
  }

  const { data: image, error: fetchError } = await supabase
    .from('images')
    .select('id, image_url')
    .eq('id', id)
    .single();

  if (fetchError || !image) {
    return NextResponse.json({ message: 'Image not found' }, { status: 404 });
  }

  const objectPath = image.image_url.split('/').pop();
  if (objectPath) {
    await supabase.storage.from('images').remove([objectPath]);
  }

  const { error } = await supabase.from('images').delete().eq('id', id);

  if (error) {
    return NextResponse.json({ message: 'Failed to delete image' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const supabase = createRouteSupabase(request, NextResponse.next());
  const { id } = await params;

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

  if (profileError || !profile || profile.status !== 'active' || profile.role !== 'admin') {
    return NextResponse.json({ message: 'Only admins can edit images' }, { status: 403 });
  }

  const payload = await request.json();
  const title = String(payload.title ?? '').trim();
  const description = String(payload.description ?? '').trim();

  if (!title || !description) {
    return NextResponse.json({ message: 'Title and description are required' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('images')
    .update({ title, description })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ message: 'Failed to update image' }, { status: 500 });
  }

  return NextResponse.json({ image: data });
}
