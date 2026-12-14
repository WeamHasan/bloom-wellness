import "server-only";
import { prisma } from "../prisma";

export async function getActivePackages() {
  const activePackages = await prisma.package.findMany({
    where: {
      active: true,
    },
    select: {
      id: true,
      name: true,
      type: true,
      price: true,
      classCount: true,
    },
    orderBy: [{ type: "asc" }, { name: "asc" }],
  });

  return activePackages;
}
