"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { populateTimetable, getTimetable } from "@/actions/timetable";

// Types
type TimetableEntry = {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  subjectName?: string;
  customLabel?: string;
  location?: string;
}

export default function TimetablePage() {
  const [entries, setEntries] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTimetable = async () => {
    setLoading(true);
    const data = await getTimetable();
    setEntries(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTimetable();
  }, []);

  const handlePopulate = async () => {
    if(!confirm("Reset and populate default timetable?")) return;
    await populateTimetable();
    await fetchTimetable();
  };

  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-400">Weekly Timetable</h1>
        <Button variant="outline" onClick={handlePopulate} className="border-slate-700 hover:bg-slate-800">
           Reset / Populate Defaults
        </Button>
      </div>

      {loading ? <Loader2 className="animate-spin" /> : (
        <div className="grid gap-6">
          {days.map(day => {
            const dayEntries = entries.filter(e => e.day === day).sort((a,b) => a.startTime.localeCompare(b.startTime));
            if (dayEntries.length === 0) return null;
            
            return (
              <div key={day} className="glass-card p-6 rounded-xl">
                 <h2 className="text-xl font-bold text-slate-200 mb-4 border-b border-slate-700 pb-2">{day}</h2>
                 <div className="space-y-4">
                    {dayEntries.map(e => (
                      <div key={e.id} className="flex justify-between items-center bg-slate-900/50 p-3 rounded border border-slate-800">
                         <div>
                            <div className="text-blue-400 font-bold">{e.subjectName || e.customLabel}</div>
                            <div className="text-xs text-slate-500">{e.location || "Main Hall"}</div>
                         </div>
                         <div className="text-slate-300 font-mono">
                            {e.startTime} - {e.endTime}
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
            );
          })}
          {entries.length === 0 && <p className="text-slate-500">No timetable entries found. Click Populate.</p>}
        </div>
      )}
    </div>
  );
}
