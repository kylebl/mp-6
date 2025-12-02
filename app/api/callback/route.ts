import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");

    if (!code) {
        return NextResponse.json({ error: "No code given" }, { status: 400 });
    }

    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            client_id: process.env.GITHUB_CLIENT_ID,
            client_secret: process.env.GITHUB_CLIENT_SECRET,
            code,
            redirect_uri: process.env.GITHUB_REDIRECT_URI,
        }),
    });

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    const userRes = await fetch("https://api.github.com/user", {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/json",
        },
    });

    const user = await userRes.json();

    const html = `
    <!DOCTYPE html>
    <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>GitHub Profile | MP-6 </title>
        </head>
        <body style="font-family: sans-serif; padding: 40px;">
          <h1 style="font-size: 22px;">Welcome, ${user.name || user.login}</h1>
          <img src="${user.avatar_url}" alt="profile picture" width="100px" style="border-radius: 50%" />
          <p><strong>Username:</strong> ${user.login}</p>
          <a href="/">Back to homepage</a>
        </body>
    </html>
    `;

    return new Response(html, {
        headers: { "Content-Type": "text/html" },
    });
}
