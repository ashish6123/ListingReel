import { redirect } from "next/navigation";

import { Brand } from "@/components/brand";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "./logout-button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b bg-background">
        <div className="container flex h-14 items-center justify-between">
          <Brand href="/dashboard" />
          <nav className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {data.user.email}
            </span>
            <LogoutButton />
          </nav>
        </div>
      </header>
      <main className="container py-8">{children}</main>
    </div>
  );
}
