import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import QRCode from "react-qr-code";

export default async function StudentProfilePage() {
  const session = await getServerSession(authOptions);
  
  if (!session) redirect("/login");

  const student = await db.studentProfile.findUnique({
    where: { userId: session.user.id },
    include: { user: true }
  });

  if (!student) {
    return <div className="p-8 text-red-500">Profile not found. You might be an admin?</div>;
  }

  // QR Content: For now, just the academic ID. 
  // In Mode B secure, this would be a signed JWT or rotating code.
  // We seeded qrCodeData with a hash, but scanner expects ID lookup in our MVP implementation.
  // We'll display Academic ID as QR for scanning.
  const qrValue = student.academicId;

  return (
    <div className="p-8 space-y-8 flex flex-col items-center">
       <h1 className="text-3xl font-bold text-blue-400">My Identity / هويتي</h1>

       <Card className="glass-card w-full max-w-md border-blue-500/30">
          <CardHeader className="text-center">
             <CardTitle className="text-2xl">{student.user.name}</CardTitle>
             <p className="text-slate-400 font-mono">{student.academicId}</p>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
             <div className="bg-white p-4 rounded-xl shadow-lg">
                <QRCode value={qrValue} size={250} />
             </div>
             <p className="text-sm text-slate-500 text-center">
                Show this QR code to the doctor for attendance scanning.
                <br/>
                افتح هذا الرمز عند طلب الحضور
             </p>
          </CardContent>
       </Card>
    </div>
  );
}
