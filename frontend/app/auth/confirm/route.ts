import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";
import { loginErrorUrl, safeNextPath } from "@/lib/auth-redirect";

// Landing route for magic-link emails. The token_hash flow (needs the email
// template pointed here) works even when the link is opened on another
// device; the code flow is a fallback for the default Supabase template and
// only works in the browser that requested the link.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"));

  const providerError = searchParams.get("error_description");
  if (providerError) {
    return NextResponse.redirect(loginErrorUrl(origin, providerError));
  }

  const supabase = createClient();

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
    return NextResponse.redirect(loginErrorUrl(origin, error.message));
  }

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
    return NextResponse.redirect(
      loginErrorUrl(origin, "Open the login link in the same browser you requested it from, or request a new one.")
    );
  }

  return NextResponse.redirect(loginErrorUrl(origin, "This login link is invalid or has expired."));
}
