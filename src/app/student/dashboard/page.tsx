import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-blue-400 mb-6">Welcome, {session?.user.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {/* Quick Links */}
         <div className="glass-card p-6 rounded-xl hover:bg-slate-800/50 transition cursor-pointer">
            <h3 className="text-xl font-semibold mb-2">My Subjects</h3>
            <p className="text-sm text-slate-400">View materials and announcements</p>
         </div>
         <div className="glass-card p-6 rounded-xl hover:bg-slate-800/50 transition cursor-pointer">
            <h3 className="text-xl font-semibold mb-2">My Profile & QR</h3>
            <p className="text-sm text-slate-400">Show your ID for attendance</p>
         </div>
      </div>
    </div>
  );
}
