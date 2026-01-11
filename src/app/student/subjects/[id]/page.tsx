import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Props {
  params: { id: string }
}

export default async function SubjectDetailPage({ params }: Props) {
  const subject = await db.subject.findUnique({
    where: { id: params.id },
    include: {
      announcements: { orderBy: { createdAt: 'desc' } },
      materials: { orderBy: { createdAt: 'desc' } }
    }
  });

  if (!subject) return notFound();

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2 border-b border-slate-700 pb-4">
        <h1 className="text-3xl font-bold text-blue-400">{subject.nameAr}</h1>
        <h2 className="text-xl text-slate-400 font-mono">{subject.nameEn}</h2>
      </div>

      <Tabs defaultValue="materials" className="w-full" dir="rtl">
        <TabsList className="bg-slate-900 border border-slate-700 w-full justify-start">
          <TabsTrigger value="materials">المحاضرات (Materials)</TabsTrigger>
          <TabsTrigger value="announcements">التبليغات (Announcements)</TabsTrigger>
          <TabsTrigger value="exams">الامتحانات (Exams)</TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="mt-6">
          <div className="grid gap-4">
             {subject.materials.length === 0 && <p className="text-slate-500">لا توجد محاضرات حالياً</p>}
             {subject.materials.map(m => (
               <Card key={m.id} className="glass-card">
                 <CardHeader>
                   <CardTitle className="text-lg">{m.title}</CardTitle>
                 </CardHeader>
                 <CardContent>
                    <a href={m.fileUrl} target="_blank" className="text-blue-400 hover:underline">Download / View</a>
                 </CardContent>
               </Card>
             ))}
          </div>
        </TabsContent>

        <TabsContent value="announcements" className="mt-6">
           <div className="space-y-4">
             {subject.announcements.length === 0 && <p className="text-slate-500">لا توجد تبليغات</p>}
             {subject.announcements.map(a => (
               <div key={a.id} className="p-4 rounded bg-slate-800/50 border border-l-4 border-l-yellow-500 border-slate-700">
                  <h3 className="font-bold text-lg mb-1">{a.title}</h3>
                  <p className="text-slate-300 whitespace-pre-wrap">{a.content}</p>
                  <span className="text-xs text-slate-500 block mt-2">{new Date(a.createdAt).toLocaleDateString("ar-EG")}</span>
               </div>
             ))}
           </div>
        </TabsContent>

        <TabsContent value="exams" className="mt-6">
           <p className="text-slate-500">الامتحانات ستظهر هنا</p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
