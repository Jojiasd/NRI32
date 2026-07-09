import { createServerSupabase } from './supabase/server';

export async function createProfile(profile: {
  id: string;
  username: string;
  full_name: string;
  email: string;
  phone?: string;
  role: 'student' | 'admin';
}) {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase.from('profiles').insert([
    {
      id: profile.id,
      username: profile.username,
      full_name: profile.full_name,
      email: profile.email,
      phone: profile.phone || null,
      role: profile.role,
      status: 'active',
    },
  ]);

  if (error) {
    console.error('Error inserting profile', error);
    throw error;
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

export async function getProfileById(id: string) {
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username, full_name, email, role, phone, status')
    .eq('id', id)
    .single();

  if (error) {
    return null;
  }

  return data;
}
