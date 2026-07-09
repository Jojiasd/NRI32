import { createServerSupabase } from './supabase/server';

export async function getSession() {
  const supabase = await createServerSupabase();
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    console.error('Supabase session error', error);
    return null;
  }

  return session;
}

export async function getProfileById(userId: string) {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, full_name, email, role, phone, status')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Supabase profile fetch failed', error);
    return null;
  }

  return data;
}

export async function getProfileByUsername(username: string) {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, full_name, email, role, phone, status')
    .eq('username', username)
    .single();

  if (error) {
    return null;
  }

  return data;
}

export async function getProfileByEmail(email: string) {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, full_name, email, role, phone, status')
    .eq('email', email)
    .single();

  if (error) {
    return null;
  }

  return data;
}
