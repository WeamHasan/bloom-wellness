import type { DefaultSession } from "next-auth"
declare module "next-auth" {
  // 1. Extend the User object to include 'role'
  interface User {
    id: string
    role: string
  }

  // 2. Extend the Session object
  interface Session {
    user: {
      id: string
      role: string
    } & DefaultSession["user"] // This keeps name, email, and image
  }
}

declare module "next-auth/jwt" {
  // 3. Extend the JWT token itself
  interface JWT {
    id: string
    role: string
  }
}


/* interface DefaultSession {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}
  
Then:

DefaultSession["user"]

means:

{
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

{
  id: string;
  role: string;
} & DefaultSession["user"]


Our session user now contains:

{
  id: string;
  role: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
}


*/