"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { createMockExam } from "@/actions/admin-exams";

export default function AdminExamsPage() {
  const [loading, setLoading] = useState(false);

  const handleCreateMock = async () => {
    setLoading(true);
    await createMockExam();
    alert("Created 'Programming Midterm' with 3 questions.");
    setLoading(false);
  };

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold text-blue-400">Exam Management</h1>
      
      <div className="glass-card p-6">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <Button onClick={handleCreateMock} disabled={loading} className="bg-purple-600 hover:bg-purple-700">
           {loading ? <Loader2 className="animate-spin mr-2" /> : null}
           Generate Mock Exam (Demo)
        </Button>
      </div>
      
      <p className="text-slate-400">Full Exam Builder UI is pending... (Use Mock for Demo)</p>
    </div>
  );
}
