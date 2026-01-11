import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect, notFound } from "next/navigation";
import { ExamRunner } from "@/components/ExamRunner";

interface Props {
  params: { id: string }
}

export default async function TopLevelExamPage({ params }: Props) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const exam = await db.exam.findUnique({
    where: { id: params.id },
    include: { questions: { include: { question: true } } }
  });

  if (!exam) return notFound();

  // Check if already taken
  const attempt = await db.examAttempt.findFirst({
    where: { examId: exam.id, studentId: session.user.id }
  });

  if (attempt) {
    return <div className="p-8 text-center text-xl text-yellow-500">You have already completed this exam.</div>;
  }

  // Transform questions for Runner
  const runnerQuestions = exam.questions.sort((a,b) => a.order - b.order).map(q => ({
    id: q.question.id,
    content: q.question.content,
    type: q.question.type === "MCQ" ? "MCQ" as const : "TF" as const, // Cast
    options: q.question.options
  }));

  return (
    <div className="p-8">
      <ExamRunner 
        examId={exam.id}
        title={exam.title}
        questions={runnerQuestions}
        studentId={session.user.id}
      />
    </div>
  );
}
