import { connection } from "next/server";
import { pool } from "@/lib/db";
import { Member } from "@/lib/types";

// 여러명
export async function getMembers(): Promise<Member[]> {
  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members ORDER BY id DESC",
  );
  return result.rows;
}

// 한명
export async function getMember(id: number): Promise<Member> {
  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members WHERE id =$1",
    [id],
  );
  return result.rows[0];
}

export function isValidMemberId(id: number): boolean {
  return id > 0 && id % 1 === 0;
}
