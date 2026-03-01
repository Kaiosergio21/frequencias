import { db } from "@/lib/db";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  const { token, password } = await req.json();

  const [rows]: any = await db.query(
    "SELECT * FROM password_resets WHERE token = ? AND expires_at > NOW()",
    [token]
  );

  if (!rows.length) {
    return Response.json({ error: "Token inválido" }, { status: 400 });
  }

  const hash = await bcrypt.hash(password, 10);

  await db.query("UPDATE users SET password_hash = ? WHERE id = ?", [
    hash,
    rows[0].user_id
  ]);

  await db.query("DELETE FROM password_resets WHERE user_id = ?", [
    rows[0].user_id
  ]);

  return Response.json({ message: "Senha alterada" });
}