import { supabase } from '@/utils/supabase';

export type AuthServiceResult =
  | { ok: true }
  | { ok: false; error: string };

function extractErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'message' in error) {
    return String((error as { message: string }).message);
  }
  return 'Ocurrió un error inesperado. Intenta de nuevo.';
}

export async function signUpWithEmail(input: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthServiceResult> {
  const { error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        full_name: input.name,
      },
    },
  });

  if (error) {
    return { ok: false, error: extractErrorMessage(error) };
  }

  return { ok: true };
}

export async function signInWithEmail(input: {
  email: string;
  password: string;
}): Promise<AuthServiceResult> {
  const { error } = await supabase.auth.signInWithPassword({
    email: input.email,
    password: input.password,
  });

  if (error) {
    return { ok: false, error: extractErrorMessage(error) };
  }

  return { ok: true };
}

export async function signOut(): Promise<AuthServiceResult> {
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { ok: false, error: extractErrorMessage(error) };
  }

  return { ok: true };
}

export async function updatePassword(newPassword: string): Promise<AuthServiceResult> {
  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    return { ok: false, error: extractErrorMessage(error) };
  }

  return { ok: true };
}

export async function updateEmail(email: string): Promise<AuthServiceResult> {
  const { error } = await supabase.auth.updateUser({
    email,
  });

  if (error) {
    return { ok: false, error: extractErrorMessage(error) };
  }

  return { ok: true };
}
