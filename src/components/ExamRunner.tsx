"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { submitExamAttempt } from "@/actions/exams";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

// Mock Question Type
type Question = {
  id: string;
  content: string;
  type: "MCQ" | "TF";
  options?: any;
}

interface Props {
  examId: string;
  title: string;
  questions: Question[];
  studentId: string;
}

export function ExamRunner({ examId, title, questions, studentId }: Props) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!confirm("Are you sure you want to submit?")) return;
    setSubmitting(true);
    await submitExamAttempt(examId, studentId, answers);
    router.push("/student/exams");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-slate-700">
        <h1 className="text-2xl font-bold text-blue-400">{title}</h1>
        <div className="text-xl font-mono text-red-400">Time Left: --:--</div>
      </div>

      {questions.map((q, idx) => (
         <Card key={q.id} className="glass-card">
           <CardHeader>
             <CardTitle className="text-lg">Q{idx+1}: {q.content}</CardTitle>
           </CardHeader>
           <CardContent>
             {q.type === "MCQ" && Array.isArray(q.options) && (
               <RadioGroup onValueChange={(val) => setAnswers(p => ({...p, [q.id]: val}))}>
                  {q.options.map((opt: string) => (
                    <div key={opt} className="flex items-center space-x-2 space-x-reverse">
                      <RadioGroupItem value={opt} id={`${q.id}-${opt}`} />
                      <Label htmlFor={`${q.id}-${opt}`}>{opt}</Label>
                    </div>
                  ))}
               </RadioGroup>
             )}
             {q.type === "TF" && (
                <RadioGroup onValueChange={(val) => setAnswers(p => ({...p, [q.id]: val}))}>
                   <div className="flex items-center space-x-2 space-x-reverse">
                      <RadioGroupItem value="True" id={`${q.id}-T`} />
                      <Label htmlFor={`${q.id}-T`}>True / صح</Label>
                   </div>
                   <div className="flex items-center space-x-2 space-x-reverse">
                      <RadioGroupItem value="False" id={`${q.id}-F`} />
                      <Label htmlFor={`${q.id}-F`}>False / خطأ</Label>
                   </div>
                </RadioGroup>
             )}
           </CardContent>
         </Card>
      ))}

      <Button onClick={handleSubmit} className="w-full bg-green-600 hover:bg-green-700 py-6 text-lg" disabled={submitting}>
         {submitting ? <Loader2 className="animate-spin" /> : "Submit Exam / تسليم الإجابة"}
      </Button>
    </div>
  );
}
