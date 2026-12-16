// 클라이언트 컴포넌트
"use client";

import { useActionState } from "react";
import { deleteMember } from "@/app/members/actions";

// 상세 페이지에 삭제할 회원 id 를 props 전달
export default function DeleteMemberForm({ id }: { id: number }) {
  const [state, formAction, pending] = useActionState(deleteMember, "");

  return (
    <form action={formAction}>
      {/*삭제 대상 회원번호 서버로 전달*/}
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending}>
        {pending ? "삭제 중..." : "삭제"}
      </button>
      <p>{state}</p>
    </form>
  );
}
