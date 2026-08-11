import { supabase } from '@/utils/supabase';
import type { UserSessionRow, UserSessionStatsRow } from '@/types/database';

export async function createSession(userId: string): Promise<UserSessionRow | null> {
  const { data, error } = await supabase
    .from('user_sessions')
    .insert({
      user_id: userId,
      logged_in_at: new Date().toISOString(),
      last_active_at: new Date().toISOString(),
      is_active: true,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function endSession(sessionId: string): Promise<void> {
  await supabase
    .from('user_sessions')
    .update({
      logged_out_at: new Date().toISOString(),
      is_active: false,
    })
    .eq('id', sessionId);
}

export async function closeActiveSessions(userId: string): Promise<void> {
  await supabase
    .from('user_sessions')
    .update({
      logged_out_at: new Date().toISOString(),
      is_active: false,
    })
    .eq('user_id', userId)
    .eq('is_active', true);
}

export async function updateLastActive(sessionId: string): Promise<void> {
  await supabase
    .from('user_sessions')
    .update({
      last_active_at: new Date().toISOString(),
    })
    .eq('id', sessionId);
}

export async function fetchSessions(userId: string): Promise<UserSessionRow[]> {
  const { data, error } = await supabase
    .from('user_sessions')
    .select('id, user_id, ip_address, user_agent, logged_in_at, last_active_at, logged_out_at, is_active')
    .eq('user_id', userId)
    .order('logged_in_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function fetchSessionStats(userId: string): Promise<UserSessionStatsRow | null> {
  const { data, error } = await supabase
    .from('user_session_stats')
    .select('user_id, total_sessions, last_login, avg_session_minutes')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}
