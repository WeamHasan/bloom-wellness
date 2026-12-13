import "server-only";

import { redirect } from "next/navigation";
import { auth } from "./auth";
import { prisma } from "./prisma";

export async function requireUser() {
    const session = await auth();

    if (!session || !session.user?.id) {
        redirect("/login")
    }

    return session.user

}

export async function requireInstructor() {
    const user = await requireUser();
    
    const currentUser = await prisma.user.findUnique({
        where: {
            id: user.id
        },
        select: {
            role: true
        }
    });

    if (!currentUser) {
        redirect("/login")
    }

    if (currentUser.role !== "INSTRUCTOR") {
        redirect("/account")
    }

    return {
        ...user,
        role: currentUser.role
    }
}

export async function requireAdmin() {
    const user = await requireUser();

    const currentUser = await prisma.user.findUnique({
        where: {
            id: user.id
        },
        select: {
            role: true
        }
    });

    if (!currentUser) {
        redirect("/login")
    }

    if (currentUser.role !== "ADMIN") {
        redirect("/account")
    }

    return {
        ...user,
        role: currentUser.role
    }
}