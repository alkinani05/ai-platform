import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { getActiveExams } from "@/actions/exams";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default async function StudentExamsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const exams = await getActiveExams(session.user.id);

  return (
    <div className="p-8 space-y-8">
       <h1 className="text-3xl font-bold text-blue-400">Exams / الامتحانات</h1>
       
       <div className="grid grid-cols-1 gap-4">
          {exams.length === 0 && <p className="text-slate-500">No active exams found.</p>}
          {exams.map(exam => (
             <Card key={exam.id} className="glass-card">
                <CardHeader className="flex flex-row justify-between items-start">
                   <div>
                     <CardTitle className="text-xl mb-1">{exam.title}</CardTitle>
                     <p className="text-slate-400">{exam.subject.nameEn}</p>
                   </div>
                   {exam.isTaken ? <Badge variant="secondary" className="bg-green-900 text-green-200">Completed</Badge> : <Badge className="bg-blue-600">Active</Badge>}
                </CardHeader>
                <CardContent>
                   <p className="text-sm text-slate-300">Duration: {exam.durationMinutes} minutes</p>
                   {exam.isTaken && <p className="text-lg font-bold text-green-400 mt-2">Score: {exam.score?.toFixed(1)} / 100</p>}
                </CardContent>
                <CardFooter>
                   {!exam.isTaken && (
                     <Link href={`/student/exams/${exam.id}`}>
                       <Button className="w-full bg-blue-600">Start Exam</Button>
                     </Link>
                   )}
                </CardFooter>
             </Card>
          ))}
       </div>
    </div>
  );
}
