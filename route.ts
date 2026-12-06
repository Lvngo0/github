import { NextResponse } from "next/server";
import { QUESTIONS } from "@/data/questions";

export async function POST(req: Request) {
  let body: { name?: string; studentId?: string; answers?: number[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const name = (body.name ?? "").toString().trim().slice(0, 50);
  const studentId = (body.studentId ?? "").toString().trim().slice(0, 30);
  const answers = body.answers;

  if (
    !name ||
    !studentId ||
    !Array.isArray(answers) ||
    answers.length !== QUESTIONS.length ||
    answers.some((a) => !Number.isInteger(a) || a < 0 || a > 3)
  ) {
    return NextResponse.json({ ok: false, error: "입력값을 확인해 주세요." }, { status: 400 });
  }

  // 점수는 서버에서 다시 계산합니다.
  const score = answers.reduce((sum, a, i) => sum + (a === QUESTIONS[i].ans ? 1 : 0), 0);

  const scriptUrl = process.env.SCRIPT_URL;
  if (!scriptUrl) {
    return NextResponse.json(
      { ok: false, error: "SCRIPT_URL 환경변수가 설정되지 않았습니다." },
      { status: 500 }
    );
  }

  try {
    await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        name,
        studentId,
        score,
        total: QUESTIONS.length,
        answers: answers.map((a) => a + 1).join(","),
      }),
      redirect: "follow",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "구글 시트 저장에 실패했습니다." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, score, total: QUESTIONS.length });
}
