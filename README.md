# test2

Next.js(App Router) + TypeScript로 만든 아주 간단한 to-do 웹 앱.

## 기능

- 할 일 추가
- 완료 체크
- 삭제

## 특징

- 데이터는 브라우저 `localStorage`에만 저장 (로그인 / DB / 백엔드 없음)
- 새로고침해도 목록이 유지됨
- 페이지는 `app/page.tsx` 하나뿐이며 `"use client"` 컴포넌트
- `localStorage` 읽기는 `useEffect` 안에서만 수행해 hydration 에러가 발생하지 않음
- 스타일은 Tailwind CSS 최소 구성

## 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 프로덕션 빌드
```

## 배포

Vercel에 저장소를 연결하면 추가 설정 없이 그대로 배포된다.
(환경변수, 빌드 커맨드 커스터마이징 불필요)
