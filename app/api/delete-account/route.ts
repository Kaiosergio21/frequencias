import { db } from "@/lib/db";
import jwt from "jsonwebtoken";

export async function DELETE(req: Request) {
  const token = req.headers.get("authorization")?.split(" ")[1];
  if (!token) {
    return Response.json({ error: "Sem token" }, { status: 401 });
  }

  const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

  await db.query("DELETE FROM users WHERE id = ?", [decoded.id]);

  return Response.json({ message: "Conta excluída" });
}