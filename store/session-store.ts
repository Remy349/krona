import { create } from 'zustand';

import {
  fetchSessions,
  fetchSessionStats,
  updateLastActive,
} from '@/services/session-service';
import type { UserSessionRow, UserSessionStatsRow } from '@/types/database';

type SessionState = {
  sessions: UserSessionRow[];
  stats: UserSessionStatsRow | null;
  isLoading: boolean;
  error: string | null;
  loadSessions: (userId: string) => Promise<void>;
  touchActiveSession: (sessionId: string) => Promise<void>;
};

export const useSessionStore = create<SessionState>((set) => ({
  sessions: [],
  stats: null,
  isLoading: false,
  error: null,

  loadSessions: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const [sessions, stats] = await Promise.all([
        fetchSessions(userId),
        fetchSessionStats(userId),
      ]);
      set({ sessions, stats, isLoading: false });
    } catch {
      set({ error: 'No se pudo cargar el historial de sesiones.', isLoading: false });
    }
  },

  touchActiveSession: async (sessionId) => {
    try {
      await updateLastActive(sessionId);
    } catch {
      // El registro de actividad es best-effort.
    }
  },
}));
