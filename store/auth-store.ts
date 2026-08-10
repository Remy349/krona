import { create } from 'zustand';

import {
  signInWithEmail,
  signOut,
  signUpWithEmail,
  updateEmail,
  updatePassword,
} from '@/services/auth-service';
import { fetchProfile, updateProfileFullName } from '@/services/profile-service';
import { createSession, endSession } from '@/services/session-service';
import { supabase } from '@/utils/supabase';

type AuthResult =
  | { ok: true }
  | { ok: false; error: string };

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

type AuthState = {
  user: AuthUser | null;
  isHydrated: boolean;
  currentSessionId: string | null;
  login: (input: { email: string; password: string }) => Promise<AuthResult>;
  register: (input: { name: string; email: string; password: string }) => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (input: { name: string; email: string }) => Promise<AuthResult>;
  changePassword: (input: { currentPassword: string; newPassword: string }) => Promise<AuthResult>;
  initialize: () => Promise<void>;
};

async function resolveUser(): Promise<AuthUser | null> {
  const { data } = await supabase.auth.getUser();
  const authUser = data.user;

  if (!authUser) {
    return null;
  }

  const profile = await fetchProfile(authUser.id).catch(() => null);

  return {
    id: authUser.id,
    name: profile?.full_name ?? authUser.user_metadata?.full_name ?? 'Usuario Krona',
    email: authUser.email ?? '',
  };
}

async function registerSession(userId: string): Promise<string | null> {
  try {
    const session = await createSession(userId);
    return session?.id ?? null;
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isHydrated: false,
  currentSessionId: null,

  initialize: async () => {
    const { data } = await supabase.auth.getSession();
    const hasSession = data.session !== null;

    let user: AuthUser | null = null;
    let sessionId: string | null = null;

    if (hasSession) {
      user = await resolveUser();
      if (user) {
        sessionId = await registerSession(user.id);
      }
    }

    set({
      user,
      currentSessionId: sessionId,
      isHydrated: true,
    });

    supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        set({ user: null, currentSessionId: null });
      } else if (event === 'SIGNED_IN') {
        resolveUser().then((nextUser) => {
          if (nextUser) {
            registerSession(nextUser.id).then((id) =>
              set({ user: nextUser, currentSessionId: id }),
            );
          }
        });
      }
    });
  },

  login: async ({ email, password }) => {
    const result = await signInWithEmail({ email, password });
    if (!result.ok) {
      return result;
    }

    const user = await resolveUser();
    if (!user) {
      return { ok: false, error: 'No se pudo cargar tu perfil.' };
    }

    const sessionId = await registerSession(user.id);
    set({ user, currentSessionId: sessionId });
    return { ok: true };
  },

  register: async ({ name, email, password }) => {
    const result = await signUpWithEmail({ name, email, password });
    if (!result.ok) {
      return result;
    }

    const user = await resolveUser();
    if (user) {
      const sessionId = await registerSession(user.id);
      set({ user, currentSessionId: sessionId });
    }

    return { ok: true };
  },

  logout: async () => {
    const sessionId = get().currentSessionId;
    if (sessionId) {
      await endSession(sessionId).catch(() => {});
    }
    await signOut();
    set({ user: null, currentSessionId: null });
  },

  updateProfile: async ({ name, email }) => {
    const currentUser = get().user;
    if (!currentUser) {
      return { ok: false, error: 'No hay una sesión activa.' };
    }

    try {
      await updateProfileFullName(currentUser.id, name);
    } catch {
      return { ok: false, error: 'No se pudo actualizar tu nombre.' };
    }

    if (email !== currentUser.email) {
      const emailResult = await updateEmail(email);
      if (!emailResult.ok) {
        return emailResult;
      }
    }

    set((state) => ({
      user: state.user ? { ...state.user, name: name.trim() } : state.user,
    }));

    return { ok: true };
  },

  changePassword: async ({ currentPassword, newPassword }) => {
    // Supabase Auth valida la sesión actual; no requiere la contraseña previa.
    if (newPassword.length < 6) {
      return { ok: false, error: 'La contraseña debe tener al menos 6 caracteres.' };
    }

    const result = await updatePassword(newPassword);
    if (!result.ok) {
      return result;
    }

    return { ok: true };
  },
}));
