"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid username or password / اسم المستخدم أو كلمة المرور غير صحيحة");
      setLoading(false);
    } else {
      router.push("/dashboard"); // We will create a middleware to redirect based on role later if needed
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-slate-950 -z-10" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-40 -left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />

      <Card className="w-full max-w-md glass-card border-slate-700/50 text-slate-100">
        <CardHeader className="text-center space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-blue-400">جامعة المصطفى / Almustafa University</h1>
            <div className="h-px w-24 bg-blue-500/50 mx-auto my-2" />
            <h2 className="text-xl font-semibold">منصة طلاب المرحلة الاولى <br/> علوم الذكاء الاصطناعي</h2>
            <p className="text-sm text-slate-400 font-mono tracking-wider">first Year AI department Platform</p>
          </div>
          <div className="text-xs text-slate-500 pt-2">
             بإشراف دكتور حسام صلاح مهدي
             <br/>
             Supervised by Dr. Husam Salah Mahdi
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6 text-right" dir="rtl">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-slate-200">
                اسم المستخدم / Username <span className="text-xs text-slate-500">(LX00x)</span>
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="EX: LX001"
                className="bg-slate-900/50 border-slate-700 focus:border-blue-500 text-left placeholder:text-right"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" >كلمة المرور / Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="********"
                className="bg-slate-900/50 border-slate-700 focus:border-blue-500 text-left"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <p className="text-xs text-slate-500 mt-1">
                Contact your doctor / اطلبها من الدكتور
              </p>
            </div>

            {error && (
              <div className="p-3 bg-red-900/30 border border-red-800 rounded text-red-200 text-sm text-center">
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" /> : "تسجيل الدخول / Login"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="absolute bottom-4 text-center text-xs text-slate-600">
        &copy; 2026 Almustafa University - AI Dept
      </div>
    </div>
  );
}
