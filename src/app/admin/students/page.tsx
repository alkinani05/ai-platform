import { db } from "@/lib/db";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"; // Will need to install table
import { Badge } from "@/components/ui/badge";

export default async function AdminStudentsPage() {
  const students = await db.user.findMany({
    where: { role: "STUDENT" },
    include: { studentProfile: true },
    orderBy: { username: 'asc' }
  });

  return (
    <div className="space-y-8 p-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-400">Student Management</h1>
        <Badge variant="outline">{students.length} Enrolled</Badge>
      </div>

      <div className="rounded-md border border-slate-800 bg-slate-950/50">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Username (Email)</TableHead>
              <TableHead>Full Name (Ar)</TableHead>
              <TableHead>Academic ID</TableHead>
              <TableHead className="text-right">Stage</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.username}</TableCell>
                <TableCell>{student.studentProfile?.fullNameAr || "N/A"}</TableCell>
                <TableCell>{student.studentProfile?.academicId || "N/A"}</TableCell>
                <TableCell className="text-right">{student.studentProfile?.stage || 1}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
