import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_VALUE,
  isValidAdminCredentials,
  sanitizeAdminRedirectPath,
} from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as {
    identifier?: string;
    password?: string;
    redirectTo?: string;
  };

  if (!body.identifier?.trim() || !body.password?.trim()) {
    return NextResponse.json(
      { error: "Username/email and password are required." },
      { status: 400 },
    );
  }

  if (!isValidAdminCredentials(body.identifier, body.password)) {
    return NextResponse.json(
      { error: "Invalid admin credentials." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({
    ok: true,
    redirectTo: sanitizeAdminRedirectPath(body.redirectTo),
  });

  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: ADMIN_SESSION_VALUE,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return response;
}
