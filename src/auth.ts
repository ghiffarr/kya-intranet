import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";

interface ReviewAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: "/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  providers: [
    Credentials({
      credentials: { email: { type: "email" }, password: { type: "password" } },
      async authorize(credentials) {
        if (
          typeof credentials.email !== "string" ||
          typeof credentials.password !== "string" ||
          credentials.email.length > 254 ||
          credentials.password.length > 128
        )
          return null;
        const accounts: ReviewAccount[] = JSON.parse(
          Buffer.from(process.env.REVIEW_ACCOUNTS ?? "W10=", "base64").toString(
            "utf8",
          ),
        );
        const account = accounts.find(
          (a) => a.email === (credentials.email as string).trim().toLowerCase(),
        );
        // Always perform the password comparison, including for unknown accounts.
        const hash =
          account?.passwordHash ??
          "$2b$12$C6UzMDM.H6dfI/f/IKcEe.8vQwY/1d1VvJ5lXHPEBsHhR3mjyG0rK";
        const valid = await compare(credentials.password, hash);
        if (!account || !valid) return null;
        return { id: account.id, name: account.name, email: account.email };
      },
    }),
  ],
});
