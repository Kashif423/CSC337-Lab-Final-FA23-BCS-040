import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { login } from "./api";
export const authOptions: NextAuthOptions = {
  providers: [CredentialsProvider({
    name: "Campus account",
    credentials: { username: { label: "Username", type: "text" }, password: { label: "Password", type: "password" } },
    async authorize(credentials) {
      if (!credentials?.username || !credentials.password) return null;
      try {
        const result = await login(credentials.username, credentials.password);
        return { id: String(result.user.id), name: result.user.name, email: result.user.email, role: result.user.role, accessToken: result.accessToken };
      } catch { return null; }
    }
  })],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    async jwt({ token, user }) { if (user) { token.role = user.role; token.accessToken = user.accessToken; } return token; },
    async session({ session, token }) { session.user.role = token.role as string; session.accessToken = token.accessToken as string; return session; }
  }
};

