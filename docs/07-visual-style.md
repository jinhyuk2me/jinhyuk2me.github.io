# 07. Visual Style

## 디자인 원칙

- **Minimal** — 장식 최소화, 콘텐츠에 집중
- **Typography focused** — 타이포그래피가 디자인의 중심
- **Fast** — 시각적 요소가 로딩을 방해하지 않음
- **Developer aesthetic** — 개발자가 편안하게 느끼는 톤

## 타이포그래피

### 폰트 스택

| 용도 | 폰트 | Fallback |
|------|-------|----------|
| 본문/제목 | Inter | system-ui, sans-serif |
| 코드 | JetBrains Mono | monospace |

### 폰트 사이즈

| 요소 | 클래스 |
|------|--------|
| h1 (페이지 제목) | `text-3xl` ~ `text-4xl`, 볼드 |
| h2 (섹션 제목) | `text-2xl`, 볼드 |
| h3 | `text-xl`, 세미볼드 |
| body | `text-base` (16px) |
| small / caption | `text-sm` |
| code inline | `text-sm`, JetBrains Mono |

### 본문 읽기 설정

- 줄 간격: `leading-relaxed` (1.625)
- 본문 최대 너비: `max-w-3xl` (48rem)
- 문단 간격: `space-y-4`

## 컬러 시스템

### Light Mode

| 용도 | 컬러 | Tailwind |
|------|-------|----------|
| 배경 | `#FFFFFF` | `bg-white` |
| 본문 텍스트 | `#1A1A1A` | `text-gray-900` |
| 보조 텍스트 | `#6B7280` | `text-gray-500` |
| 링크 hover | `#3B82F6` | `hover:text-blue-500` |
| 코드 배경 | `#F3F4F6` | `bg-gray-100` |
| 테두리 | `#E5E7EB` | `border-gray-200` |

### Dark Mode

| 용도 | 컬러 | Tailwind |
|------|-------|----------|
| 배경 | `#0A0A0A` | `dark:bg-gray-950` |
| 본문 텍스트 | `#E5E7EB` | `dark:text-gray-200` |
| 보조 텍스트 | `#9CA3AF` | `dark:text-gray-400` |
| 링크 hover | `#60A5FA` | `dark:hover:text-blue-400` |
| 코드 배경 | `#1F2937` | `dark:bg-gray-800` |
| 테두리 | `#374151` | `dark:border-gray-700` |

### Dark Mode 구현

- `class` 전략 (CSS `@custom-variant dark`)
- Header에 다크모드 토글 버튼 배치
- `localStorage`에 사용자 선택 저장
- 시스템 설정 (`prefers-color-scheme`)을 기본값으로 사용
- FOUC 방지: `<head>`에 인라인 스크립트로 초기 클래스 적용

## 컴포넌트 스타일

### 카드

- 테두리: `border border-gray-200 dark:border-gray-700`
- 라운딩: `rounded-lg`
- 패딩: `p-6`
- hover: `hover:border-gray-400 dark:hover:border-gray-500`

### 뱃지

- 형태: `px-2 py-0.5 rounded text-xs`
- Status 색상:
  - active: `bg-green-100 text-green-700` / `dark:bg-green-900 dark:text-green-300`
  - archived: `bg-gray-100 text-gray-600` / `dark:bg-gray-800 dark:text-gray-400`
  - planned: `bg-blue-100 text-blue-700` / `dark:bg-blue-900 dark:text-blue-300`

### 코드 블록

- Syntax highlighting 지원
- 인라인 코드: `bg-gray-100 px-1 py-0.5 rounded text-sm`

### Markdown 본문

- `@tailwindcss/typography`의 `prose` 클래스 사용
- `prose dark:prose-invert`로 다크모드 대응

## 간격 시스템

| 용도 | 값 |
|------|-----|
| 섹션 간 간격 | `py-16` |
| 카드 간 간격 | `gap-6` |
| 페이지 좌우 패딩 | `px-4` |
