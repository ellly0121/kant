import MemberForm from "@/components/MemberForm";
import { getMember, isValidMemberId } from "@/lib/members";
import { notFound } from "next/navigation";
import { updateMember } from "../../actions";

export default async function EditMemberPage({
  params,
}: PageProps<"/members/[id]/edit">) {
  const { id } = await params;
  const memberId = Number(id);
  if (!isValidMemberId(memberId)) notFound();
  const member = await getMember(Number(id));
  if (!member) notFound();

  return (
    <>
      <h1>회원 수정</h1>
      <MemberForm action={updateMember} member={member} />
    </>
  );
}
