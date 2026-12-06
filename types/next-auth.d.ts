// Tell TypeScript that our session and JWT carry the user's id and role.
import type { DefaultSession } from "next-auth";

type AppRole = "USER" | "ADMIN" | "STAFF";

declare module "next-auth" {
  interface Session {
    user: { id: string; role: AppRole } & DefaultSession["user"];
  }
  interface User {
    role?: AppRole;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id?: string;
    role?: AppRole;
  }
}
