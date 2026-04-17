import { NextRequest, NextResponse } from "next/server";

interface GoogleTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  id_token?: string;
}

interface GoogleUserInfo {
  id: string;
  email: string;
  verified_email: boolean;
  name: string;
  given_name: string;
  family_name: string;
  picture: string;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  // User denied access or other error
  if (error) {
    const errorParams = new URLSearchParams({ error });
    return NextResponse.redirect(
      new URL(`/?${errorParams.toString()}`, request.url)
    );
  }

  if (!code) {
    return NextResponse.redirect(new URL("/?error=no_code", request.url));
  }

  try {
    // Exchange authorization code for access token
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: process.env.REDIRECT_URI!,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenResponse.ok) {
      return NextResponse.redirect(
        new URL("/?error=token_exchange_failed", request.url)
      );
    }

    const tokenData: GoogleTokenResponse = await tokenResponse.json();

    // Fetch user info using the access token
    const userResponse = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      }
    );

    if (!userResponse.ok) {
      return NextResponse.redirect(
        new URL("/?error=user_info_failed", request.url)
      );
    }

    const userData: GoogleUserInfo = await userResponse.json();

    // Redirect back to home page with user info as query params
    const userParams = new URLSearchParams({
      name: userData.name,
      email: userData.email,
      picture: userData.picture,
    });

    return NextResponse.redirect(
      new URL(`/?${userParams.toString()}`, request.url)
    );
  } catch {
    return NextResponse.redirect(
      new URL("/?error=server_error", request.url)
    );
  }
}
