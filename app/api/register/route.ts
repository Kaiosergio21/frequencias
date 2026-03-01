import { db } from "@/lib/db";
import { resend } from "@/lib/resend";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  const { name, email, password } = await req.json();

  const hash = await bcrypt.hash(password, 10);

  await db.query(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, hash]
  );

  await resend.emails.send({
    from: "Gerador <onboarding@resend.dev>",
    to: email,
    subject: "Conta criada",
    html: `<h2>Bem-vindo ao Gerador de Frequências</h2>`
  });

  return Response.json({ message: "Conta criada" });
}