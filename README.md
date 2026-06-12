# Reborn Meal 🍚

위암 환자를 위한 **치료 단계·증상별 맞춤 식단 추천** 웹앱입니다.
치료 단계와 현재 증상, 하루 식사·간식 횟수, 알레르기를 입력하면 3일치 식단을 추천하고
필요한 재료를 장보기 목록으로 모아줍니다.

Next.js(App Router) 기반이며 GitHub + Vercel로 바로 배포할 수 있습니다.

## 주요 기능

- 치료 단계(수술 전 / 수술 후 초기 / 회복기 / 장기 관리기)별 식단 구성
- 증상에 맞는 메뉴 가중 추천 및 회피 음식 자동 제외
- 3일치 식단 · 메뉴 교체(셔플) · 다른 식단 다시 추천
- 식단 재료 → 장보기 목록 담기/체크/삭제
- 테마(그린 / 뉴트럴 / 다크) 전환
- 입력값·장바구니·테마 자동 저장 (브라우저 localStorage)

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 접속.

## 프로젝트 구조

```
reborn-meal/
├── app/
│   ├── layout.js          # 루트 레이아웃 (메타데이터, lang="ko")
│   └── page.js            # 홈 페이지
├── components/
│   └── GastricDietApp.jsx # 메인 앱 컴포넌트 (클라이언트)
├── lib/
│   └── storage.js         # localStorage 기반 영속 저장소 어댑터
├── next.config.mjs
├── package.json
└── .gitignore
```

## GitHub에 올리기

```bash
git init
git add .
git commit -m "Initial commit: Reborn Meal"
git branch -M main
git remote add origin https://github.com/<사용자명>/reborn-meal.git
git push -u origin main
```

## Vercel 배포

1. [vercel.com](https://vercel.com) 로그인 후 **Add New → Project**
2. 위에서 만든 GitHub 저장소를 **Import**
3. Framework Preset이 **Next.js**로 자동 인식됩니다 — 별도 설정 없이 **Deploy**
4. 빌드가 끝나면 배포 URL이 발급됩니다.

> 별도 환경 변수나 빌드 명령 설정이 필요 없습니다. (`next build` 자동 사용)

## 데이터 저장 방식 안내

원본 코드는 Claude 아티팩트의 `window.storage` API를 사용했으나,
실제 배포 환경에서는 동작하지 않으므로 동일한 비동기 인터페이스를 갖는
`lib/storage.js`(localStorage 기반)로 대체했습니다. 따라서 데이터는
**사용자 브라우저에만** 저장되며 서버로 전송되지 않습니다.

## ⚠️ 의료 면책

본 식단은 일반적인 참고용입니다. 실제 식이는 반드시 담당 의사·영양사와 상담하세요.
