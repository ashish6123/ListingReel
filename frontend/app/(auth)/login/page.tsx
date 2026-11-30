"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";

import { createClient } from "@/lib/supabase/client";
import { GoogleAuthButton, AuthDivider } from "@/components/google-auth-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [mode, setMode] = useState<"password" | "magic">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [linkSent, setLinkSent] = useState(false);

  // The auth callback/confirm routes redirect here with ?error=... on failure.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");
    if (!error) return;
    // Defer one tick: this effect runs before the root layout's <Toaster>
    // subscribes, so an immediate toast would be dropped.
    const id = setTimeout(() => {
      toast.error(error === "oauth_failed" ? "Sign-in failed. Please try again." : error);
      window.history.replaceState(null, "", window.location.pathname);
    });
    return () => clearTimeout(id);
  }, []);

  async function handlePasswordLogin() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Welcome back!");
    router.push("/dashboard");
    router.refresh();
  }

  async function handleMagicLink() {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    setLinkSent(true);
    toast.success("Check your email for a login link.");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    if (mode === "magic") {
      await handleMagicLink();
    } else {
      await handlePasswordLogin();
    }
  }

  function toggleMode() {
    setMode(mode === "password" ? "magic" : "password");
    setLinkSent(false);
  }

  const submitLabel =
    mode === "magic"
      ? loading
        ? "Sending link..."
        : linkSent
          ? "Resend login link"
          : "Email me a login link"
      : loading
        ? "Logging in..."
        : "Log in";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log in</CardTitle>
        <CardDescription>
          {mode === "magic"
            ? "We'll email you a link that logs you in, no password needed."
            : "Enter your email and password to access your dashboard."}
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>
          {mode === "password" && (
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
          )}
          {mode === "magic" && linkSent && (
            <p className="text-sm text-muted-foreground">
              Link sent to <span className="font-medium">{email}</span>. It
              expires in 1 hour.
            </p>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" disabled={loading}>
            {submitLabel}
          </Button>
          <button
            type="button"
            onClick={toggleMode}
            className="text-sm text-muted-foreground underline underline-offset-4"
          >
            {mode === "password"
              ? "Log in with an email link instead"
              : "Log in with a password instead"}
          </button>
          <AuthDivider />
          <GoogleAuthButton label="Sign in with Google" />
          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="underline underline-offset-4">
              Sign up
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
