import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { registerAttendanceByLink } from "@/actions/attendance";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";

interface Props {
  params: { token: string }
}

export default async function AttendanceLinkPage({ params }: Props) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect(`/login?callbackUrl=/attend/${params.token}`);
  }

  const result = await registerAttendanceByLink(params.token, session.user.id);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950">
      <Card className="w-full max-w-md glass-card text-center">
        <CardHeader>
           <CardTitle>Attendance Confirmation</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
           {result.success ? (
             <>
               <CheckCircle2 className="w-16 h-16 text-green-500" />
               <div className="space-y-2">
                 <h2 className="text-2xl font-bold text-green-400">Success!</h2>
                 <p className="text-slate-300">
                   Attendance recorded for <br/>
                   <span className="font-bold text-blue-400">{result.subjectName}</span>
                 </p>
                 {result.alreadyRegistered && (
                   <p className="text-yellow-500 text-sm">(You were already marked present)</p>
                 )}
               </div>
             </>
           ) : (
             <>
               <XCircle className="w-16 h-16 text-red-500" />
               <h2 className="text-2xl font-bold text-red-400">Failed</h2>
               <p className="text-slate-300">{result.error}</p>
             </>
           )}
        </CardContent>
      </Card>
    </div>
  );
}
