"use client";

import { useState } from "react";
import { QUESTIONS } from "@/data/questions";

export default function Quiz() {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(QUESTIONS.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const select = (qi: number, oi: number) => {
    if (submitted) return;
    setAnswers((prev) => prev.map((v, i) => (i === qi ? oi : v)));
  };

  const handleSubmit = async () => {
    if (!name.trim() || !studentId.trim()) {
      alert("이름과 학번을 입력해 주세요.");
      return;
    }
    const firstEmpty = answers.findIndex((a) => a === null);
    if (firstEmpty !== -1) {
      alert(`${firstEmpty + 1}번 문제에 답해 주세요.`);
      return;
    }

    const score = answers.reduce<number>(
      (sum, a, i) => sum + (a === QUESTIONS[i].ans ? 1 : 0),
      0
    );

    setSubmitted(true);
    setLoading(true);
    setMessage(`점수: ${score} / ${QUESTIONS.length} · 저장 중...`);

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, studentId, answers }),
      });
      const data = await res.json();
      if (data.ok) {
        setMessage(
          `점수: ${score} / ${QUESTIONS.length} ✅ 결과가 저장되었습니다. 수고하셨습니다!`
        );
      } else {
        setMessage(`점수: ${score} / ${QUESTIONS.length} ⚠️ 저장 실패: ${data.error ?? "알 수 없는 오류"}`);
        setSubmitted(false);
      }
    } catch {
      setMessage(`점수: ${score} / ${QUESTIONS.length} ⚠️ 저장에 실패했습니다. 다시 시도해 주세요.`);
      setSubmitted(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="quiz">
      <h2>🎯 퀴즈 (5문제)</h2>
      <p>이름과 학번을 입력하고 문제를 풀어 보세요. 제출하면 결과가 자동으로 저장돼요.</p>

      <label className="field">
        이름
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="홍길동"
          disabled={submitted}
        />
      </label>
      <label className="field">
        학번
        <input
          type="text"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="20260000"
          disabled={submitted}
        />
      </label>

      {QUESTIONS.map((item, qi) => (
        <div className="q" key={qi}>
          <h4>
            Q{qi + 1}. {item.q}
          </h4>
          {item.code && (
            <pre>
              <code>{item.code}</code>
            </pre>
          )}
          {item.opts.map((opt, oi) => {
            let cls = "opt";
            if (submitted) {
              if (oi === item.ans) cls += " correct";
              else if (answers[qi] === oi) cls += " wrong";
            }
            return (
              <label className={cls} key={oi}>
                <input
                  type="radio"
                  name={`q${qi}`}
                  checked={answers[qi] === oi}
                  onChange={() => select(qi, oi)}
                  disabled={submitted}
                />
                {opt}
              </label>
            );
          })}
          {submitted && <div className="explain">💡 {item.exp}</div>}
        </div>
      ))}

      <button className="submit" onClick={handleSubmit} disabled={submitted || loading}>
        제출하기
      </button>
      <div className="result">{message}</div>
    </section>
  );
}
