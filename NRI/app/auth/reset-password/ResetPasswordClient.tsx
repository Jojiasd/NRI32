"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { createClientSupabase } from "@/lib/supabase/client";

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<"ready" | "pending" | "success" | "error">("pending");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const type = searchParams.get("type");
    const accessToken = searchParams.get("access_token");

    if (type !== "recovery" || !accessToken) {
      setMessage("Invalid password reset link.");
      setStatus("ready");
      return;
    }

    setStatus("ready");
  }, [searchParams]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Passwords must match.");
      return;
    }

    setStatus("pending");
    const supabase = createClientSupabase();
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError || !sessionData.session) {
      setMessage("Unable to verify password reset session.");
      setStatus("ready");
      return;
    }

    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setMessage(error.message);
      setStatus("ready");
      return;
    }

    setMessage("Password has been reset. Redirecting to login...");
    setStatus("success");
    setTimeout(() => router.push("/auth/login"), 1200);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-premium p-8 border border-gray-100">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-heading font-bold text-gray-900">
              Reset Password
            </h1>
            <p className="text-gray-600 mt-2">
              Choose a new password for your account
            </p>
          </div>

          <form className="space-y-6" onSubmit={onSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {message && (
              <div className="bg-primary-50 border border-primary-200 text-primary-700 px-4 py-3 rounded-xl text-sm">
                {message}
              </div>
            )}

            <Button type="submit" disabled={status === "pending" || status === "success"}>
              {status === "pending" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Resetting...
                </>
              ) : (
                "Reset Password"
              )}
            </Button>

            <p className="text-center text-sm text-gray-600">
              Back to{" "}
              <a href="/auth/login" className="font-semibold text-primary-500 hover:underline">
                Login
              </a>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function ResetPasswordClient() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        Loading...
      </div>
    }>
      <ResetPasswordContent />
    </Suspense>
  );
}