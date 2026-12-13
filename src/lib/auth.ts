import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        const bcrypt = await import("bcryptjs");
        const { prisma } = await import("@/lib/prisma");

        const emailValue = credentials?.email;
        const passwordValue = credentials?.password;

        // These values came from a request, so check them at runtime.
        if (
          typeof emailValue !== "string" ||
          typeof passwordValue !== "string"
        ) {
          return null;
        }

        const email = emailValue.trim().toLowerCase();
        const password = passwordValue; // Keep the password exactly as entered.

        if (!email || !password) return null;

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user) return null;

        const passwordMatch = await bcrypt.compare(
          password,
          user.hashedPassword,
        );

        if (!passwordMatch) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
});
