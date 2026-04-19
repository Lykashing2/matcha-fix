import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    // Notify the owner
    await resend.emails.send({
      from: "Matcha Fix <onboarding@resend.dev>",
      to: [process.env.NOTIFY_EMAIL ?? ""],
      subject: `🍵 New subscriber: ${email}`,
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px">
          <h2 style="color:#1F2419">New newsletter signup</h2>
          <p style="color:#4A5D3A;font-size:18px"><strong>${email}</strong></p>
          <p style="color:#7A8F5E;font-size:14px">via matchafix.web.app</p>
        </div>
      `,
    });

    // Welcome the subscriber
    await resend.emails.send({
      from: "Matcha Fix <onboarding@resend.dev>",
      to: [email],
      subject: "Welcome to Matcha Fix 🍵",
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px;background:#F7F3E9">
          <h1 style="font-size:28px;color:#1F2419;margin-bottom:8px">You're in.</h1>
          <p style="color:#4A5D3A;font-size:16px;line-height:1.6">
            Thanks for joining the Matcha Fix list. You'll hear from us first when
            new drinks drop, events are announced, or something special is brewing.
          </p>
          <div style="margin:32px 0;border-left:4px solid #4A5D3A;padding-left:16px">
            <p style="color:#7A8F5E;font-size:14px;margin:0">
              Real matcha. Made right.<br/>
              <strong style="color:#1F2419">Phnom Penh, Cambodia.</strong>
            </p>
          </div>
          <p style="color:#7A8F5E;font-size:12px">
            Three locations — TK · Factory · Santhormuk<br/>
            Order on Foodpanda or visit us anytime.
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
