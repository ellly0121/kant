export default function MenuCard() {
  // 화면에 표시할 메뉴 이름
  const name: string = "아메리카노";

  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-4 rounded-xl bg-amber-100 p-8 text-center text-4xl">
        ☕
      </div>

      <h2 className="text-xl font-bold">{name}</h2>
      <p className="mt-2 text-stone-500">3,000원</p>

      <button
        type="button"
        className="mt-4 w-full rounded-xl bg-stone-900 p-3 font-semibold text-white hover:bg-stone-700"
      >
        담기
      </button>
    </article>
  );
}
