// ── Auth ─────────────────────────────────────────────────────────────────────

export interface AuthBody {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

// ── Designs ──────────────────────────────────────────────────────────────────

export interface GenerateBody {
  prompt: string;
  color?: string;
}

export interface GenerateResponse {
  message: string;
  payload: {
    userId: string;
    prompt: string;
    color: string;
  };
}

export interface DesignListResponse {
  userId: string;
  designs: unknown[];
}
