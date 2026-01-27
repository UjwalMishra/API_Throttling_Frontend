export type UserTier = "FREE" | "PREMIUM";

export interface User {
    id: string;
    email: string;
    name: string;
    tier: UserTier;
}

export interface AuthResponse {
    accessToken: string;
}

export interface MessageResponse {
    message: string;
}

export interface TestRateLimitResponse {
    message: string;
}
