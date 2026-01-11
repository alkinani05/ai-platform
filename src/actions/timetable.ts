"use server";

import { db } from "@/lib/db";

// Default Entries from USER_REQUEST
// Sunday: 10:00–11:30 Labs, 11:30–01:00 Prog Fundamentals
// Monday: 08:30–10:00 Prob & Stat, 10:00–11:00 Prob & Stat, 11:00–12:00 Math
// Monday: 08:30–10:00 Democracy, 10:00–11:30 AI, 11:30–01:00 Labs (Note: Overlap in request? Need clarification or just insert all)
// The prompt says: "Monday: 08:30–10:00 ..., 10:00–11:00 ..., 11:00–12:00 ..."
// AND "(same day) 08:30–10:00 ..., 10:00–11:30 ..., 11:30–01:00 ..."
// This implies groups or parallel sessions. I will insert all.

export async function populateTimetable() {
  // Clear existing
  await db.timetableEntry.deleteMany({});

  const subjects = await db.subject.findMany();
  const getSub = (code: string) => subjects.find(s => s.code === code)?.id;

  // Entries
  await db.timetableEntry.createMany({
    data: [
      // Sunday
      { day: "Sunday", startTime: "10:00", endTime: "11:30", customLabel: "المعامل (Labs)", location: "Lab 1" },
      { day: "Sunday", startTime: "11:30", endTime: "13:00", subjectId: getSub("CS101"), location: "Hall A" },
      
      // Monday Group A?
      { day: "Monday", startTime: "08:30", endTime: "10:00", subjectId: getSub("STAT101") },
      { day: "Monday", startTime: "10:00", endTime: "11:00", subjectId: getSub("STAT101") }, 
      { day: "Monday", startTime: "11:00", endTime: "12:00", subjectId: getSub("MATH101") },

      // Monday Group B? (Adding overlapping entries)
      { day: "Monday", startTime: "08:30", endTime: "10:00", subjectId: getSub("HR101") },
      { day: "Monday", startTime: "10:00", endTime: "11:30", subjectId: getSub("AI101") },
      { day: "Monday", startTime: "11:30", endTime: "13:00", customLabel: "المعامل (Labs)", location: "Lab 2" },
    ]
  });
}

export async function getTimetable() {
  const entries = await db.timetableEntry.findMany({
    include: { subject: true }
  });

  return entries.map(e => ({
    id: e.id,
    day: e.day,
    startTime: e.startTime,
    endTime: e.endTime,
    subjectName: e.subject ? e.subject.nameAr : undefined,
    customLabel: e.customLabel ? e.customLabel : undefined,
    location: e.location
  }));
}
