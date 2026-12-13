"use server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Prisma } from "../../../generated/prisma/client";
import { signIn, signOut } from "../auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

export type SignUpState = {
  error?: string;
  success?: string;
} | null;

export type LoginState = {
  error?: string;
} | null;

export async function signupAction(
  _previousState: SignUpState,
  formdata: FormData,
): Promise<SignUpState> {
  const nameValue = formdata.get("name");
  const emailValue = formdata.get("email");
  const passwordValue = formdata.get("password");

  if (
    typeof nameValue !== "string" ||
    typeof emailValue !== "string" ||
    typeof passwordValue !== "string"
  ) {
    return { error: "Please enter a value in each field." };
  }

  const name = nameValue.trim();
  const email = emailValue.trim().toLowerCase();
  const password = passwordValue;

  if (name.length < 2 || name.length > 100) {
    return {
      error: "Name must be between 2 and 100 characters.",
    };
  }
  if (!email) {
    return { error: "Email is required." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    return { error: "Password must be no longer than 72 bytes." };
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { error: "An account with this email already exists." };
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        hashedPassword,
        role: "CLIENT",
      },
    });
  } catch (error) {
    // The database unique rule also protects against simultaneous signups.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { error: "An account with this email already exists." };
    }

    throw error;
  }

  return { success: "Account created. You can now log in." };
}

export async function signinAction(
  _previousState: LoginState,
  formdata: FormData,
): Promise<LoginState> {
  const email = formdata.get("email");
  const password = formdata.get("password");

  if (typeof email !== "string" || typeof password !== "string") {
    return { error: "Please enter a value in each field." };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError && error.type === "CredentialsSignin") {
      return { error: "Invalid email or password." };
    }
    throw error;
  }

  redirect("/schedule");
}

export async function logoutAction() {
  await signOut({
    redirectTo: "/login"
  })
}
