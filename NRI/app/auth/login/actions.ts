'use server';

import { createServerSupabase } from '@/lib/supabase/server';

export async function getUserRole(userId: string) {
  const supabase = await createServerSupabase();

  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .single();

  if (error || !data) {
    return 'student'; // Default to student if role not found
  }

  return data.role || 'student';
}
