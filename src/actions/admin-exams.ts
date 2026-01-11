"use server";

import { db } from "@/lib/db";
import { QuestionType, Difficulty } from "@prisma/client";

export async function createMockExam() {
  // 1. Get Subject
  const subject = await db.subject.findFirst({ where: { code: "CS101" } });
  if (!subject) return { error: "Subject CS101 not found" };

  // 2. Create Topic
  const topic = await db.topic.create({
    data: {
      subjectId: subject.id,
      nameAr: "Variables",
      nameEn: "Variables"
    }
  });

  // 3. Create Questions
  const q1 = await db.question.create({
    data: {
      topicId: topic.id,
      type: QuestionType.MCQ,
      content: "What is the correct syntax to declare a variable in C++?",
      options: ["int x = 5;", "variable x = 5;", "x = 5;", "dim x as integer"],
      correctAnswer: "int x = 5;",
      difficulty: Difficulty.EASY
    }
  });

  const q2 = await db.question.create({
    data: {
      topicId: topic.id,
      type: QuestionType.TF,
      content: "Python is a compiled language?",
      options: [],
      correctAnswer: "False",
      difficulty: Difficulty.EASY
    }
  });

  // 4. Create Exam
  const exam = await db.exam.create({
    data: {
      subjectId: subject.id,
      title: "Programming Fundamentals - Midterm",
      durationMinutes: 45,
      isVisible: true,
      questions: {
        create: [
          { questionId: q1.id, order: 1 },
          { questionId: q2.id, order: 2 }
        ]
      }
    }
  });

  return { success: true, examId: exam.id };
}
