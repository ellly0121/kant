"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { DatabaseError } from "pg";
import { isValidMemberId } from "@/lib/members";

// UNIQUE 제약 조건 위반(같은 이메일이 이미 있음)인지 확인합니다.
function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}

export async function createMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const email = String(formData.get("email")).trim();
  const name = String(formData.get("name")).trim();
  const password = String(formData.get("password")).trim();
  const passwordConfirm = String(formData.get("passwordConfirm")).trim();

  if (!email || !name || !password || !passwordConfirm) {
    return "모든항목을 입력하세요.";
  }
  if (password !== passwordConfirm) {
    return "비밀번호를 다시 입력해주세요";
  }
  // createMember · updateMember의 catch 블록에서 사용합니다.
  try {
    await pool.query(
      "INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)",
      [email, name, password],
    );
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원가입에 실패했습니다.";
  }
  revalidatePath("/members");
  redirect("/members");
}
export async function updateMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const email = String(formData.get("email")).trim();
  const name = String(formData.get("name")).trim();

  if (!email || !name) {
    return "이메일과 이름을 입력하세요.";
  }
  if (!isValidMemberId(id)) {
    return "잘못된 회원 번호 입니다.";
  }

  try {
    const result = await pool.query(
      "UPDATE public.members SET email = $1, name = $2 WHERE id = $3",
      [email, name, id],
    );
    if (result.rowCount === 0) return "없는 회원입니다.";
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원 수정 실패";
  }
  revalidatePath("/members");
  redirect("/members");
}

export async function deleteMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  if (!isValidMemberId(id)) {
    return "잘못된 회원 번호 입니다.";
  }
  try {
    const result = await pool.query(
      "DELETE FROM public.members WHERE id = $1",
      [id],
    );
    if (result.rowCount === 0) return "삭제할 회원이 없습니다.";
  } catch (error) {
    console.error(error);
    return "회원 삭제에 실패했습니다.";
  }
  revalidatePath("/members");
  redirect("/members");
}
