// Auth.js catch-all route: /api/auth/session, /api/auth/signin, /api/auth/callback/* ...
import { handlers } from "@/auth";

export const { GET, POST } = handlers;
