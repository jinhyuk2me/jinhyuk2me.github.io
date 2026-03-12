# 08. Deployment & SEO

## 배포

### 타겟

| 항목 | 값 |
|------|-----|
| 호스팅 | Vercel |
| 빌드 | Vercel 자동 빌드 |
| 도메인 | `jinhyuk.dev` (optional, 추후 설정) |
| HTTPS | Vercel 기본 제공 |

### 배포 흐름

```
git push → Vercel 자동 감지 → tinacms build → next build → 배포 완료
```

### Vercel 설정

- Framework Preset: Next.js
- Build Command: `pnpm build`
- Output Directory: `.next` (기본)
- Environment Variables:
  - `NEXT_PUBLIC_TINA_CLIENT_ID` — Tina Cloud 사용 시
  - `TINA_TOKEN` — Tina Cloud 사용 시

### 로컬 개발 vs 프로덕션

| | 로컬 개발 | 프로덕션 |
|---|---|---|
| CMS | localhost:4001 (로컬 GraphQL) | Tina Cloud 또는 셀프 호스팅 |
| 미디어 | `public/uploads/`에 직접 저장 | 동일 (또는 Cloudinary) |
| 빌드 | `pnpm dev` | Vercel 자동 빌드 |

---

## 성능 목표

| 지표 | 목표 |
|------|------|
| First Contentful Paint | < 1.0s |
| Largest Contentful Paint | < 1.5s |
| Total Blocking Time | < 50ms |
| Cumulative Layout Shift | < 0.1 |
| Lighthouse Performance | > 95 |

### 최적화 전략

- **서버 컴포넌트 기본** — 클라이언트 JS 최소화
- **정적 생성** — `generateStaticParams`로 빌드 타임 페이지 생성
- **이미지 최적화** — `next/image` 컴포넌트 활용
- **폰트 최적화** — `font-display: swap`, preload

---

## SEO

### 기본 Meta Tags

모든 페이지에 적용 (Next.js `metadata` export):

```typescript
export const metadata: Metadata = {
  title: "페이지 제목 | Jinhyuk Builder Site",
  description: "페이지 설명",
  openGraph: {
    title: "...",
    description: "...",
    url: "...",
    images: ["/og/default.png"],
  },
};
```

### 각 페이지별 SEO 데이터

| 페이지 | title | description |
|--------|-------|-------------|
| Homepage | Jinhyuk Jang - Robotics Software Engineer | Building tools for robots, data, and learning. |
| Projects | Projects \| Jinhyuk Builder Site | Open-source robotics and AI projects. |
| Project Detail | {title} \| Jinhyuk Builder Site | {description} |
| Writing | Writing \| Jinhyuk Builder Site | Articles on robotics architecture, building, and essays. |
| Writing Detail | {title} \| Jinhyuk Builder Site | {description} |
| About | About \| Jinhyuk Builder Site | Robotics software engineer building open-source tools. |

### Sitemap

Next.js의 `sitemap.ts`로 자동 생성하거나 `next-sitemap` 패키지 사용.

---

## 향후 확장 가능 기능

v1에는 포함하지 않지만, 구조적으로 확장 가능하도록 설계한다.

| 기능 | 설명 | 우선순위 |
|------|------|----------|
| RSS feed | `/rss.xml` | Medium |
| Search | 클라이언트 사이드 검색 (Pagefind 등) | Low |
| Cloudinary | 외부 미디어 호스팅 | Medium |
| Tina Cloud | 프로덕션 CMS (비로컬 편집) | Medium |
| Analytics | Plausible 또는 umami | Low |
| OG Image generation | 동적 OG 이미지 생성 | Low |
