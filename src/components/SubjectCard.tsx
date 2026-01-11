import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SubjectCardProps {
  id: string;
  nameAr: string;
  nameEn: string;
  color?: string;
  href: string;
}

export function SubjectCard({ id, nameAr, nameEn, color, href }: SubjectCardProps) {
  return (
    <Link href={href} className="block transition-transform hover:-translate-y-1">
      <Card className="glass-card overflow-hidden h-full border-slate-700/50 hover:border-blue-500/50 text-wrap break-words">
        <div className={cn("h-2 w-full", color || "bg-blue-500")} />
        <CardHeader>
          <CardTitle className="flex flex-col gap-1">
            <span className="text-xl font-bold text-slate-100">{nameAr}</span>
            <span className="text-sm font-normal text-slate-400 font-mono tracking-tight">{nameEn}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
           <div className="text-xs text-slate-500 flex justify-between items-center">
              <span>Materials: 0</span>
              <span>Announcements: 0</span>
           </div>
        </CardContent>
      </Card>
    </Link>
  );
}
