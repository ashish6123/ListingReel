import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { loginErrorUrl, safeNextPath } from "@/lib/auth-redirect";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"));

  // Google/Supabase report failures (e.g. user cancelled consent) as query params.
  const providerError = searchParams.get("error_description");
  if (providerError) {
    return NextResponse.redirect(loginErrorUrl(origin, providerError));
  }

  if (code) {
    const supabase = createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
    return NextResponse.redirect(loginErrorUrl(origin, error.message));
  }

  return NextResponse.redirect(loginErrorUrl(origin, "Sign-in failed. Please try again."));
}
