import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { ClassCategory } from "../generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Same numbers JavaScript's getDay() uses, but readable
const WEEKDAY = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
} as const;

// Returns a Date 1-7 days from now, on the given weekday, at hour:minute
function nextWeekday(weekday: number, hour: number, minute = 0): Date {
  const date = new Date();
  date.setHours(hour, minute, 0, 0); // zero seconds/ms so re-runs produce identical values
  const daysAhead = ((weekday - date.getDay() + 6) % 7) + 1;
  date.setDate(date.getDate() + daysAhead);
  return date;
}

async function main() {
  // 1. Users (hash once, reuse for everyone)
  const hashedPassword = await bcrypt.hash("password123", 10);

  async function upsertUser(
    name: string,
    email: string,
    role: "ADMIN" | "INSTRUCTOR" | "CLIENT",
  ) {
    return prisma.user.upsert({
      where: { email },
      update: {},
      create: { name, email, hashedPassword, role },
    });
  }

  await upsertUser("Sarah", "sarah@bloom.test", "ADMIN");
  const maya = await upsertUser("Maya", "maya@bloom.test", "INSTRUCTOR");
  const liam = await upsertUser("Liam", "liam@bloom.test", "INSTRUCTOR");
  const noor = await upsertUser("Noor", "noor@bloom.test", "INSTRUCTOR");
  await upsertUser("Test Client", "client@bloom.test", "CLIENT");

  // 2. Packages (prices are placeholders)
  await prisma.package.upsert({
    where: { name: "5-Class Pack" },
    update: {},
    create: {
      name: "5-Class Pack",
      type: "CLASS_PACK",
      price: "90.00",
      classCount: 5,
    },
  });

  await prisma.package.upsert({
    where: { name: "Monthly Unlimited" },
    update: {},
    create: {
      name: "Monthly Unlimited",
      type: "UNLIMITED_SUBSCRIPTION",
      price: "150.00",
    },
  });

  // 3. Classes
  // Remove past classes nobody booked. Past classes WITH bookings are kept as history.
  await prisma.class.deleteMany({
    where: {
      startTime: { lt: new Date() },
      bookings: { none: {} },
    },
  });

  const classes = [
    {
      title: "Vinyasa Yoga",
      category: "YOGA",
      weekday: WEEKDAY.TUESDAY,
      hour: 18,
      minute: 0,
      capacity: 15,
      instructorId: maya.id,
    },
    {
      title: "Pilates",
      category: "PILATES",
      weekday: WEEKDAY.WEDNESDAY,
      hour: 9,
      minute: 30,
      capacity: 10,
      instructorId: liam.id,
    },
    {
      title: "HIIT Fitness",
      category: "FITNESS",
      weekday: WEEKDAY.THURSDAY,
      hour: 18,
      minute: 0,
      capacity: 12,
      instructorId: noor.id,
    },
    {
      title: "Morning Yoga",
      category: "YOGA",
      weekday: WEEKDAY.SATURDAY,
      hour: 9,
      minute: 0,
      capacity: 15,
      instructorId: maya.id,
    },
  ] satisfies {
    title: string;
    category: ClassCategory;
    weekday: number;
    hour: number;
    minute: number;
    capacity: number;
    instructorId: string;
  }[];

  for (const c of classes) {
    const startTime = nextWeekday(c.weekday, c.hour, c.minute);
    await prisma.class.upsert({
      where: { title_startTime: { title: c.title, startTime } },
      update: {},
      create: {
        title: c.title,
        category: c.category,
        description: `${c.title} at Bloom Wellness Studio`,
        startTime,
        durationMins: 60,
        capacity: c.capacity,
        instructorId: c.instructorId,
      },
    });
  }

  console.log("Seed complete");

  const c = await prisma.class.findFirst({ where: { title: "Morning Yoga" } });
  console.log(c?.startTime.toISOString()); // the real UTC value
  console.log(c?.startTime.toString()); // the same moment in your local time
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
