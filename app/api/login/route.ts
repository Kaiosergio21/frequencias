import { db } from "@/lib/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const [rows]: any = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  if (!rows.length) {
    return Response.json({ error: "Usuário não encontrado" }, { status: 401 });
  }

  const user = rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    return Response.json({ error: "Senha inválida" }, { status: 401 });
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, {
    expiresIn: "1d"
  });

  return Response.json({ token, name: user.name });
}