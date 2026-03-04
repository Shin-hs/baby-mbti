# 🍼 아기 MBTI - 설계 문서

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **서비스명** | 아기 MBTI — 우리 아이 미래 성격 유형 테스트 |
| **한줄 설명** | 3분 만에 알아보는 우리 아이 미래 MBTI |
| **타겟 유저** | 0~3세 아이를 둔 부모 (주로 20~30대 엄마) |
| **수익 모델** | Google AdSense + 쿠팡 파트너스 |
| **배포 URL** | https://baby-mbti.vercel.app |

## 기술 스택

| 항목 | 기술 |
|------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Deploy | Vercel |
| Analytics | GA4 (@next/third-parties) |
| Ads | Google AdSense |
| Share | Kakao SDK + html2canvas |
| Affiliate | 쿠팡 파트너스 |

## 문항 구성

- 총 16문항 (지표당 4문항)
- E/I (외향/내향) × 4
- S/N (감각/직관) × 4
- T/F (사고/감정) × 4
- J/P (판단/인식) × 4
- 라운드 로빈 순서로 출제

## 화면 구성

1. **랜딩** (`/`) — CTA 버튼, 파스텔 테마
2. **질문** (`/quiz`) — 프로그레스 바, A/B 선택, 슬라이드 애니메이션
3. **로딩** — 분석중 애니메이션 (4초)
4. **결과** (`/result`) — 캐릭터, 성향분석, 육아가이드, 공유, 광고, 제휴링크

## 수익화

- AdSense: 결과 페이지 상단/하단 배너
- 쿠팡 파트너스: MBTI 결과별 맞춤 장난감 추천 링크
- GA4: 퀴즈 시작/완료/공유/제휴클릭 이벤트 추적

## 배포 방법

```bash
# 1. Vercel CLI 설치
npm i -g vercel

# 2. 배포
vercel

# 3. 환경 변수 설정 (Vercel 대시보드에서)
# NEXT_PUBLIC_GA_ID, NEXT_PUBLIC_ADSENSE_ID, NEXT_PUBLIC_KAKAO_JS_KEY 등
```

## 외부 서비스 가입

1. **카카오 개발자** — https://developers.kakao.com/ → 앱 생성 → JavaScript 키 복사
2. **Google AdSense** — https://www.google.com/adsense/ → 사이트 등록 → 승인 대기
3. **쿠팡 파트너스** — https://partners.coupang.com/ → 가입 → 링크 생성
4. **GA4** — https://analytics.google.com/ → 속성 생성 → 측정 ID 복사
