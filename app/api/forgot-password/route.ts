import { db } from "@/lib/db";
import { resend } from "@/lib/resend";
import { v4 as uuid } from "uuid";

export async function POST(req: Request) {
  const { email } = await req.json();

  const [rows]: any = await db.query("SELECT id FROM users WHERE email = ?", [email]);
  if (!rows.length) {
    return Response.json({ message: "Se existir, enviaremos email" });
  }

  const token = uuid();
  const expires = new Date(Date.now() + 60 * 60 * 1000);

  await db.query(
    "INSERT INTO password_resets (user_id, token, expires_at) VALUES (?, ?, ?)",
    [rows[0].id, token, expires]
  );

  const link = `http://localhost:3000/reset-password/${token}`;

  const link2 = `http://localhost:3000/auth/reset-password?token=${token}`;

  await resend.emails.send({
    from: "Gerador <onboarding@resend.dev>",
    to: email,
    subject: "Redefinir senha",
    html: `<a href="${link}">${link}</a>`
  });

  return Response.json({ message: "Email enviado" });
}