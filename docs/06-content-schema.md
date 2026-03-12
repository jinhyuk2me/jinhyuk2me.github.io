# 06. Content Schema

## Tina CMS Collections

Tina CMS의 Collection으로 콘텐츠를 관리한다. 스키마는 `tina/config.ts`에 정의된다.

## Collections 구조

```
content/
├── projects/           # Project collection
│   ├── lestudio.mdx
│   ├── moment.mdx
│   └── ...
└── writing/            # Writing collection
    ├── robot-dataset-schema.mdx
    ├── building-lestudio.mdx
    └── ...
```

## Project Collection

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| title | string | O | 프로젝트 이름 |
| description | string (textarea) | O | 짧은 설명 |
| status | enum | O | `active` / `archived` / `planned` |
| github | string | - | GitHub URL |
| tags | string[] | - | 기술 태그 |
| featured | boolean | - | Homepage 노출 여부 |
| featuredOrder | number | - | Homepage 정렬 순서 (낮을수록 먼저) |
| heroImage | image | - | 대표 이미지 |
| body | rich-text (MDX) | - | 본문 |

## Writing Collection

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| title | string | O | 글 제목 |
| description | string (textarea) | O | 짧은 설명 |
| category | enum | O | `architecture` / `building` / `essays` |
| relatedProject | string | - | 관련 프로젝트 slug |
| tags | string[] | - | 태그 |
| featured | boolean | - | Homepage 노출 여부 |
| featuredOrder | number | - | Homepage 정렬 순서 |
| heroImage | image | - | 대표 이미지 |
| body | rich-text (MDX) | - | 본문 |

## 미디어 관리

| 항목 | 설정 |
|------|------|
| 저장 위치 | `public/uploads/` |
| 지원 형식 | 이미지 (PNG, JPG, GIF, WebP), 영상 임베드 |
| 업로드 방식 | CMS 에디터에서 드래그앤드롭 |
| URL | `/uploads/filename.png` |

향후 Cloudinary 연동으로 외부 미디어 호스팅 전환 가능.

## 관계 (Relations)

```
Project ←── relatedProject ──→ Writing
  (1)                            (N)

하나의 프로젝트에 여러 글이 연결될 수 있다.
하나의 글은 최대 하나의 프로젝트에 연결된다.
```

활용:
- **Project Detail Page**: `relatedProject`가 해당 프로젝트 slug인 글 → "Related Writing"
- **Writing Detail Page**: `relatedProject`가 있으면 해당 프로젝트 → "Related Project"

## 콘텐츠 작성 흐름

```
1. localhost:3000/admin 접속
2. Projects 또는 Writing 선택
3. "Create New" 클릭
4. 에디터에서 글 작성 + 미디어 삽입
5. Save → content/ 디렉토리에 MDX 파일 자동 생성
6. Git commit → 배포
```
