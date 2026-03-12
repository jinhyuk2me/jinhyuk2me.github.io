# 04. Site Structure

## 페이지 맵

```
/                    → Homepage
/projects            → 프로젝트 목록
/projects/:slug      → 프로젝트 상세
/writing             → 글 목록 (카테고리별)
/writing/:slug       → 글 상세
/about               → 소개
/admin               → CMS 에디터 (Tina CMS)
```

## URL 규칙

1. **날짜 없음** — URL에 연/월/일을 포함하지 않는다
2. **소문자 kebab-case** — `/writing/robot-dataset-schema`
3. **짧고 명확하게** — 의미 전달이 되는 최소한의 단어
4. **카테고리를 URL에 넣지 않음** — `/writing/robot-dataset-schema` (O), `/writing/architecture/robot-dataset-schema` (X)

### URL 예시

| 페이지 | URL |
|--------|-----|
| Homepage | `/` |
| 프로젝트 목록 | `/projects` |
| LeStudio 프로젝트 | `/projects/lestudio` |
| 글 목록 | `/writing` |
| 데이터셋 스키마 글 | `/writing/robot-dataset-schema` |
| 소개 | `/about` |
| CMS 에디터 | `/admin/index.html` |

## 글로벌 레이아웃

### Header (Navigation)

```
┌─────────────────────────────────────────────────┐
│  Jinhyuk          Projects  Writing  About   ☀  │
└─────────────────────────────────────────────────┘
```

- 좌측: 사이트명 (홈 링크)
- 우측: 네비게이션 링크 + 다크모드 토글
- 현재 페이지 active 표시
- 모바일: 링크 3개이므로 가로 나열 유지

### Footer

```
┌─────────────────────────────────────────────────┐
│  © 2025 Jinhyuk Jang                            │
│  GitHub · LinkedIn                              │
└─────────────────────────────────────────────────┘
```

- 저작권 표시
- 외부 링크 (GitHub, LinkedIn)
- 미니멀하게 유지

## slug 규칙

- slug는 MDX 파일명에서 결정된다
- 파일명은 **kebab-case**로 작성한다
- Writing 콘텐츠는 `content/writing/` 하위에 flat하게 저장 (하위 디렉토리 없음)
- **slug 중복 금지**

## 반응형 Breakpoints

Tailwind 기본 breakpoint를 그대로 사용한다.

| Breakpoint | 최소 너비 | 용도 |
|------------|-----------|------|
| (default) | 0px | 모바일 |
| `sm` | 640px | 작은 태블릿 |
| `md` | 768px | 태블릿 |
| `lg` | 1024px | 데스크톱 |

- 콘텐츠 최대 너비: `max-w-3xl` (글 본문), `max-w-5xl` (목록 페이지)
- 네비게이션: 모바일에서도 가로 나열 유지
