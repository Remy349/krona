export type User = {
  id: string;
  name: string;
  email: string;
};

export type SessionRecord = {
  id: string;
  startedAt: string;
  endedAt: string | null;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

export type AuthResult =
  | { ok: true }
  | { ok: false; error: string };
