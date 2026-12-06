# 파이썬 함수 쉽게 이해하기 (기말과제, Next.js)

초보자를 위한 파이썬 함수 설명 웹앱 + 5문제 객관식 퀴즈. 제출한 결과는 Google Sheets에 저장됩니다.

## 구조
- `app/page.tsx` : 함수 설명 페이지
- `app/components/Quiz.tsx` : 퀴즈 (이름·학번 입력, 채점, 해설)
- `app/api/submit/route.ts` : 점수를 서버에서 다시 계산하고 Google Sheets로 전달
- `data/questions.ts` : 문제 5개
- `apps-script.gs` : Google Sheets에 붙여넣을 스크립트 (GitHub에 올려도 되고 안 올려도 됩니다)

## 1. Google Sheets 연결
1. 새 Google 스프레드시트를 만들고 1행에 `시간, 이름, 학번, 점수, 총점, 답안`을 입력합니다.
2. **확장 프로그램 → Apps Script** 를 열고 `apps-script.gs` 내용을 붙여넣어 저장합니다.
3. **배포 → 새 배포 → 유형: 웹 앱** (실행 계정: 나 / 액세스: 모든 사용자)
4. 나온 **웹 앱 URL**을 복사해 둡니다.

## 2. GitHub 업로드
1. 새 저장소(Public)를 만듭니다.
2. 이 폴더의 파일 전체를 올립니다. `node_modules`, `.next`, `.env`는 올리지 않습니다.
   - 웹에서 올릴 때: **Add file → Upload files** 로 폴더째 드래그
3. 저장소 주소를 복사합니다. → **제출물 1**

## 3. Vercel 배포
1. vercel.com 에서 GitHub로 로그인 → **Add New → Project** → 저장소 Import
2. **Environment Variables** 에 추가
   - Name: `SCRIPT_URL`
   - Value: 위에서 복사한 Apps Script 웹 앱 URL
3. **Deploy** 클릭 (Framework는 Next.js로 자동 인식)
4. 생성된 `https://xxx.vercel.app` 주소를 복사합니다. → **제출물 2**

## 4. 제출물
1. GitHub 주소
2. Vercel 배포 주소
3. Google Sheets 링크 (공유: 링크가 있는 모든 사용자 → 보기)

## 로컬에서 실행 (선택)
```bash
npm install
cp .env.example .env.local   # SCRIPT_URL 수정
npm run dev
```
