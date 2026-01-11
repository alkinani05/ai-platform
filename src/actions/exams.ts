"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function submitExamAttempt(examId: string, studentId: string, answers: Record<string, string>) {
  // 1. Fetch Exam & Questions
  const exam = await db.exam.findUnique({
    where: { id: examId },
    include: { questions: { include: { question: true } } }
  });

  if (!exam) return { error: "Exam not found" };

  // 2. Calculate Score (Auto-grade)
  let score = 0;
  const totalQuestions = exam.questions.length;
  // Weight per question? Assuming equal weight for MVP.
  const pointPerQuestion = 100 / (totalQuestions || 1); 

  const attemptAnswers = [];

  for (const q of exam.questions) {
    const studentAns = answers[q.question.id];
    const correctAns = q.question.correctAnswer;
    
    let isCorrect = false;
    // Simple string match. For Multi-select or case-insensitive, need more logic.
    if (studentAns && studentAns.trim().toLowerCase() === correctAns?.trim().toLowerCase()) {
      isCorrect = true;
      score += pointPerQuestion;
    }

    attemptAnswers.push({
      questionId: q.question.id,
      answerText: studentAns,
      isCorrect,
      score: isCorrect ? pointPerQuestion : 0
    });
  }

  // 3. Save Attempt
  await db.examAttempt.create({
    data: {
      examId,
      studentId,
      score,
      completedAt: new Date(),
      answers: {
        create: attemptAnswers
      }
    }
  });

  revalidatePath("/student/exams");
  return { success: true, score };
}

export async function getActiveExams(studentId: string) {
  // Find exams that are visible and active
  const now = new Date();
  const exams = await db.exam.findMany({
    where: {
      isVisible: true,
      // startsAt: { lte: now }, // Optional: logic for window
      // endsAt: { gte: now }
    },
    include: { subject: true, attempts: { where: { studentId } } }
  });
  
  return exams.map(e => ({
    ...e,
    isTaken: e.attempts.length > 0,
    score: e.attempts[0]?.score
  }));
}
