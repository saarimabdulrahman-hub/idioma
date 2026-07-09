import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "./db";
import { verifyPassword } from "./password";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const email = credentials.email as string;

        // Rate limit: 5 login attempts per minute per email
        const { rateLimit } = await import("./rate-limit");
        const rl = rateLimit(`login:${email}`, 5, 60000);
        if (!rl.allowed) return null;

        // Demo credentials — only active with explicit opt-in via ALLOW_DEMO_LOGIN env var
        if (
          process.env.ALLOW_DEMO_LOGIN === "true" &&
          email === "demo@idioma.dev" &&
          credentials.password === "password123"
        ) {
          const demoUser = await prisma.user.findUnique({
            where: { email: "demo@idioma.dev" },
          });
          if (demoUser) {
            return {
              id: demoUser.id,
              email: demoUser.email,
              name: demoUser.name,
              image: demoUser.image,
              role: demoUser.role,
            } as any;
          }
        }

        // DB lookup
        try {
          const user = await prisma.user.findUnique({
            where: { email },
          });

          if (!user) return null;

          const valid = verifyPassword(
            credentials.password as string,
            user.passwordHash
          );

          if (!valid) return null;

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
            role: user.role,
          } as any;
        } catch {
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
});
