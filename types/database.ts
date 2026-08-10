export type TransactionType = 'income' | 'expense';

export type Profile = {
  id: string;
  full_name: string;
  created_at: string;
  updated_at: string;
};

export type CategoryRow = {
  id: string;
  user_id: string | null;
  name: string;
  type: TransactionType;
  is_custom: boolean;
  created_at: string;
};

export type TransactionRow = {
  id: string;
  user_id: string;
  category_id: string | null;
  title: string;
  amount: number;
  type: TransactionType;
  transaction_date: string;
  note: string | null;
  created_at: string;
};

export type UserSessionRow = {
  id: string;
  user_id: string;
  ip_address: string | null;
  user_agent: string | null;
  logged_in_at: string;
  last_active_at: string;
  logged_out_at: string | null;
  is_active: boolean;
};

export type UserSessionStatsRow = {
  user_id: string;
  total_sessions: number;
  last_login: string | null;
  avg_session_minutes: number | null;
};
