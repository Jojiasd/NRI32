import { NextRequest, NextResponse } from 'next/server';
import { createRouteSupabase } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const supabase = createRouteSupabase(
    request,
    NextResponse.next()
  );

  const { data, error } = await supabase
    .from('images')
    .select(`
      id,
      title,
      description,
      category,
      image_url,
      uploaded_by,
      created_at
    `)
    .order('created_at', {
      ascending: false,
    });

  if (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch images',
      },
      {
        status: 500,
      }
    );
  }

  return NextResponse.json({
    success: true,
    images: data ?? [],
  });
}
