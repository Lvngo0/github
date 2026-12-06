import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "파이썬 함수, 쉽게 이해하기",
  description: "초보자를 위한 파이썬 함수 입문: 정의, 매개변수, 반환값, swap, 디폴트 매개변수",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
