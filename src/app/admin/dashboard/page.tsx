import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, GraduationCap, QrCode } from "lucide-react";
import Link from "next/link";

async function getStats() {
  const studentsCount = await db.user.count({ where: { role: "STUDENT" } });
  const subjectsCount = await db.subject.count();
  const examsCount = await db.exam.count();
  const activeSessions = await db.attendanceSession.count({ where: { isActive: true } });
  
  return { studentsCount, subjectsCount, examsCount, activeSessions };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const cards = [
    {
      title: "Students / الطلاب",
      value: stats.studentsCount,
      icon: Users,
      href: "/admin/students",
      color: "text-blue-500",
      description: "Manage enrolled students"
    },
    {
      title: "Subjects / المواد",
      value: stats.subjectsCount,
      icon: BookOpen,
      href: "/admin/subjects",
      color: "text-green-500",
      description: "Course materials & content"
    },
    {
      title: "Exams / الامتحانات",
      value: stats.examsCount,
      icon: GraduationCap,
      href: "/admin/exams",
      color: "text-purple-500",
      description: "Question Bank & Results"
    },
    {
      title: "Attendance / الحضور",
      value: `${stats.activeSessions} Active`,
      icon: QrCode,
      href: "/admin/attendance",
      color: "text-orange-500",
      description: "QR Sessions & Reports"
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
          Dashboard Overview
        </h1>
        <p className="text-muted-foreground mt-2">Welcome back, Doctor. Here is what's happening today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.href} href={card.href}>
            <Card className="hover:border-cyan-500/50 transition-all cursor-pointer bg-slate-950/50 border-slate-800 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {card.title}
                </CardTitle>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      {/* Recent Activity / Quick Actions could go here */}
    </div>
  );
}
