# 05. Page Specifications

## 1. Homepage (`/`)

Homepage는 방문자가 5초 안에 "이 사람은 누구이고, 무엇을 만드는지"를 파악할 수 있어야 한다.

### 섹션 구성 (위에서 아래로)

```
┌─────────────────────────────────────┐
│            Header / Nav             │
├─────────────────────────────────────┤
│            Hero Section             │
│  이름, 한 줄 소개, CTA 버튼         │
├─────────────────────────────────────┤
│        Featured Projects            │
│  주요 프로젝트 3개 카드              │
├─────────────────────────────────────┤
│        Selected Writing             │
│  대표 글 목록                       │
├─────────────────────────────────────┤
│              Footer                 │
└─────────────────────────────────────┘
```

### 1.1 Hero Section

| 요소 | 내용 |
|------|------|
| 이름 | Jinhyuk Jang |
| 직함 | Robotics Software Engineer |
| 소개 | Building tools for robots, data, and learning. |
| CTA 버튼 | `Projects` → /projects, `Writing` → /writing |

### 1.2 Featured Projects

- `featured: true`인 프로젝트 중 최대 **3개** 표시
- `featuredOrder` 기준 정렬

각 카드: title, description, status 뱃지, tags, GitHub 링크

레이아웃:
- 데스크톱: 3열 또는 2열 그리드
- 모바일: 1열

### 1.3 Selected Writing

- `featured: true`인 글 중 최대 **4개** 표시
- `featuredOrder` 기준 정렬
- 리스트 형태 (title + description + category 뱃지)

---

## 2. Projects Page (`/projects`)

모든 프로젝트를 카드 형태로 보여주는 목록 페이지.

각 프로젝트 카드:

| 요소 | 설명 |
|------|------|
| title | 프로젝트 이름 (상세 페이지 링크) |
| description | 2~3줄 설명 |
| status | 뱃지 (active / archived / planned) |
| github | GitHub 링크 |
| tags | 기술 태그 |

그리드: 데스크톱 2열, 모바일 1열

---

## 3. Project Detail Page (`/projects/:slug`)

```
┌─────────────────────────────────────┐
│  프로젝트 이름                       │
│  설명                               │
│  Status: active  |  GitHub ↗        │
├─────────────────────────────────────┤
│  MDX 본문                           │
│  (프로젝트 상세 설명, 스크린샷 등)    │
├─────────────────────────────────────┤
│  Related Writing                    │
│  - 관련 글 목록                     │
└─────────────────────────────────────┘
```

- 본문: MDX 렌더링 (TinaMarkdown)
- Related Writing: `relatedProject` 필드가 이 프로젝트를 가리키는 글 자동 표시

---

## 4. Writing Page (`/writing`)

글을 카테고리별로 그룹핑하여 보여주는 목록 페이지.

```
┌─────────────────────────────────────┐
│  Writing                            │
├─────────────────────────────────────┤
│  Architecture                       │
│  · Designing a Robot Dataset Schema │
│  · Episode Visualization            │
│                                     │
│  Building                           │
│  · Building LeStudio                │
│                                     │
│  Essays                             │
│  · Future of Physical AI            │
└─────────────────────────────────────┘
```

카테고리: Architecture, Building, Essays

---

## 5. Writing Detail Page (`/writing/:slug`)

```
┌─────────────────────────────────────┐
│  카테고리 뱃지                       │
│  글 제목                            │
├─────────────────────────────────────┤
│  MDX 본문                           │
│  (코드 블록, 이미지, 다이어그램 등)   │
├─────────────────────────────────────┤
│  Related Project (있는 경우)         │
└─────────────────────────────────────┘
```

- 본문: MDX 렌더링 (TinaMarkdown), prose 스타일링
- Related Project: `relatedProject` 필드가 있으면 해당 프로젝트 카드 표시

---

## 6. About Page (`/about`)

| 섹션 | 내용 |
|------|------|
| Intro | I'm a robotics software engineer... |
| What I Do | 현재 하는 일 목록 |
| Interests | 관심 분야 |
| Links | GitHub, LinkedIn |

---

## 7. 404 Page

- "Page not found." 메시지
- 홈으로 돌아가는 링크
- 글로벌 레이아웃(Header/Footer) 유지
