"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createAttendanceSession } from "@/actions/attendance";
import { Loader2, QrCode, Link as LinkIcon } from "lucide-react";
import QRCode from "react-qr-code";

// Mock subjects for now, in real app pass as props or fetch
const SUBJECTS = [
  { id: "cs101", name: "Prog. Fundamentals" },
  { id: "math101", name: "Mathematics" },
  // ... fetched from DB
];

export default function AdminAttendancePage() {
  const [loading, setLoading] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [sessionData, setSessionData] = useState<{ sessionId: string, token: string } | null>(null);
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const handleStartSession = async (method: "LINK" | "QR") => {
    if (!selectedSubject) return;
    setLoading(true);
    
    try {
      // @ts-ignore
      const res = await createAttendanceSession(selectedSubject, method);
      if (res.error) {
        alert(res.error);
      } else {
        setSessionData({ sessionId: res.sessionId, token: res.token });
      }
    } catch (e) {
      console.error(e);
      alert("Error starting session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold text-blue-400">Attendance Manager</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Start New Session</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Select Subject</label>
              <Select onValueChange={setSelectedSubject}>
                <SelectTrigger className="bg-slate-900 border-slate-700">
                  <SelectValue placeholder="Choose subject..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CS101">Prog. Fundamentals</SelectItem>
                  <SelectItem value="MATH101">Mathematics</SelectItem>
                  {/* Map real subjects */}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <Button 
                onClick={() => handleStartSession("LINK")} 
                disabled={loading || !selectedSubject}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <LinkIcon className="mr-2" />}
                Start Link Mode
              </Button>
              <Button 
                onClick={() => handleStartSession("QR")} 
                disabled={loading || !selectedSubject}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <QrCode className="mr-2" />}
                Scan Mode
              </Button>
            </div>
          </CardContent>
        </Card>

        {sessionData && origin && (
          <Card className="glass-card border-green-500/50">
             <CardHeader>
               <CardTitle className="text-green-400">Session Active</CardTitle>
             </CardHeader>
             <CardContent className="flex flex-col items-center space-y-4">
                <div className="bg-white p-4 rounded-lg">
                  <QRCode value={`${origin}/attend/${sessionData.token}`} size={200} />
                </div>
                <p className="text-lg font-mono text-blue-300">
                  {origin}/attend/{sessionData.token}
                </p>
                <p className="text-sm text-slate-400">Expires in 10 minutes</p>
             </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
