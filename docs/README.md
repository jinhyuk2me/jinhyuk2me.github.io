# Jinhyuk Builder Site — 기획 문서

Robotics / Physical AI builder 포트폴리오 사이트의 기획 문서.

## 문서 목록

| # | 파일 | 내용 |
|---|------|------|
| 01 | [01-overview.md](./01-overview.md) | 프로젝트 개요, 목표, 타겟 사용자, Non-Goals |
| 02 | [02-design-philosophy.md](./02-design-philosophy.md) | 설계 원칙 (Project First, No Date Blog 등) |
| 03 | [03-tech-stack.md](./03-tech-stack.md) | 기술 스택, 프로젝트 디렉토리 구조, 의존성 |
| 04 | [04-site-structure.md](./04-site-structure.md) | 페이지 맵, URL 규칙, 글로벌 레이아웃, 반응형 |
| 05 | [05-page-specs.md](./05-page-specs.md) | 각 페이지별 상세 스펙 (Homepage, Projects, Writing, About, 404) |
| 06 | [06-content-schema.md](./06-content-schema.md) | Tina CMS Collections 스키마, 미디어 관리 |
| 07 | [07-visual-style.md](./07-visual-style.md) | 타이포그래피, 컬러 시스템, 다크모드, 컴포넌트 스타일 |
| 08 | [08-deployment.md](./08-deployment.md) | 배포 설정, 성능 목표, SEO, 향후 확장 |

## 구현 순서

1. Next.js + TailwindCSS + Tina CMS 초기 설정
2. 글로벌 레이아웃 (Header, Footer, RootLayout)
3. Tina CMS Collections 스키마 정의 + 샘플 콘텐츠
4. Homepage 구현
5. Projects 목록 + 상세 페이지
6. Writing 목록 + 상세 페이지
7. About 페이지
8. 404 페이지
9. 다크모드
10. SEO + 배포 설정

## 핵심 요약

```
Next.js 14 + TailwindCSS 4 + Tina CMS
프로젝트 중심 구조 (날짜 기반 블로그 아님)
브라우저 에디터(/admin)에서 글 작성 + 미디어 드래그앤드롭
MDX 콘텐츠 + Git 기반 저장
다크모드 지원
Vercel 배포
```
