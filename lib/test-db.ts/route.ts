import { db } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query("SELECT 1 AS ok");
    return Response.json({ success: true, rows });
  } catch (error) {
    console.error(error);
    return Response.json(
      { success: false, error: "Erro ao conectar no banco" },
      { status: 500 }
    );
  }
}