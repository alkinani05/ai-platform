import { db } from "@/lib/db";
import { SubjectCard } from "@/components/SubjectCard";

export default async function StudentSubjectsPage() {
  const subjects = await db.subject.findMany();

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold text-blue-400">My Subjects / موادي الدراسية</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            id={subject.id}
            nameAr={subject.nameAr}
            nameEn={subject.nameEn}
            color={subject.color || "bg-blue-600"}
            href={`/student/subjects/${subject.id}`}
          />
        ))}
      </div>
    </div>
  );
}
