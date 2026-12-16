"use client";

import Link from "next/link";
{
  /* ctrl+ . <- 링크먹이기 */
}

export default function ErrorPage() {
  return (
    //프래그먼트 태그:Dom 에 포함되지 않는다.
    // JSX 전용 문법
    <>
      <h1>오류가 발생했습니다.</h1>
      <Link href="/">홈으로 돌아가기</Link>
      <p></p>
    </>
  );
}

// Form 태그
/**
 * <Form>
 * <input name="userId" value="" />
 * <input name="email" value="" />
 * <input name="userName" value="" />
 * <button type"submit" onClick="자바스크립트">저장</button>
 * </form>
 * GET / POST
 * GET  http//kant-shop.com/userId=zack&email=my@gmail.com&userName=HHJ
 * POST http//kant-shop.com
 *  */
