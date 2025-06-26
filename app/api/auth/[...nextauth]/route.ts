import NextAuth, { User } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Extend User to include the custom token
interface ExtendedUser extends User {
  token?: string;
}

// Extend the JWT interface to include the custom token
declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    email: string;
  }
}

// Extend the Session interface to include the custom token
declare module "next-auth" {
  interface Session {
    user: {
      email: string;
      accessToken?: string;
    };
  }
}

const handler = NextAuth({
  debug: true,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "your-email@example.com" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
        });

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.error || "Invalid credentials");
        }

        const user = await res.json();
        // console.log(user)

        if (user) {
          // Ensure the returned user has the token property
          return { ...user, token: user.token } as ExtendedUser;
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/auth/signin", // Custom sign-in page (optional)
  },
  session: {
    strategy: "jwt", // Use JWT for session handling
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email ?? "";
        token.accessToken = (user as ExtendedUser).token; // Safely access custom token
      }
      return token;
    },
    async session({ session, token }) {
      session.user = {
        email: token.email,
        accessToken: token.accessToken,
      };
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };