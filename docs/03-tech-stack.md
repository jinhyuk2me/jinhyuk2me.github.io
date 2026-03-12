# 03. Tech Stack

## 스택 구성

| 영역 | 기술 | 버전 |
|------|------|------|
| Framework | Next.js (App Router) | 14.x |
| Content | MDX | — |
| CMS | Tina CMS | 2.x |
| Styling | TailwindCSS | 4.x |
| Deployment | Vercel | — |
| Package Manager | pnpm | — |

## 선정 이유

### Next.js

- **App Router** — 서버 컴포넌트로 빠른 페이지 로드
- **정적 생성 (SSG)** — 빌드 타임에 페이지를 미리 생성
- **이미지 최적화** — `next/image`로 자동 WebP 변환, lazy loading
- **Vercel 배포 최적화** — 원클릭 배포

### Tina CMS

- **브라우저 에디터** — `/admin`에서 위지윅 에디터로 글 작성
- **미디어 관리** — 이미지/영상 드래그앤드롭 업로드
- **Git 기반 저장** — 콘텐츠가 MDX 파일로 레포에 저장됨
- **라이브 프리뷰** — 편집하면서 실시간으로 결과 확인
- **타입 안전** — GraphQL 기반 자동 생성 클라이언트

### TailwindCSS

- utility-first로 빠른 스타일링
- 별도 CSS 파일 관리 불필요
- 일관된 디자인 시스템 구축 용이
- `@tailwindcss/typography` 플러그인으로 Markdown 렌더링 스타일링

### MDX

- Markdown + JSX 컴포넌트 삽입 가능
- 개발자에게 가장 자연스러운 글쓰기 포맷
- Git 버전 관리 가능
- Tina CMS 에디터와 호환

## 프로젝트 구조

```
blog/
├── docs/                       # 기획 문서 (이 문서들)
├── content/                    # MDX 콘텐츠 (Tina CMS가 관리)
│   ├── projects/               # 프로젝트 글
│   └── writing/                # 기술 글
├── public/
│   └── uploads/                # 미디어 파일 (Tina CMS가 관리)
├── src/
│   ├── app/                    # Next.js App Router 페이지
│   │   ├── layout.tsx          # 루트 레이아웃
│   │   ├── page.tsx            # Homepage
│   │   ├── about/
│   │   ├── projects/
│   │   │   ├── page.tsx        # 목록
│   │   │   └── [slug]/page.tsx # 상세
│   │   └── writing/
│   │       ├── page.tsx        # 목록
│   │       └── [slug]/page.tsx # 상세
│   ├── components/
│   │   └── layout/             # Header, Footer
│   └── styles/
│       └── globals.css
├── tina/
│   ├── config.ts               # Tina CMS 스키마 설정
│   └── __generated__/          # 자동 생성 (GraphQL client, types)
├── next.config.mjs
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## 개발 환경

```bash
# 설치
pnpm install

# 개발 서버 (Tina CMS + Next.js 동시 실행)
pnpm dev          # localhost:3000 (사이트), localhost:3000/admin (CMS)

# 빌드
pnpm build

# 미리보기
pnpm start
```
