"use server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Prisma } from "../../../generated/prisma/client";

export type SignUpState = {
  error?: string;
  success?: string;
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
