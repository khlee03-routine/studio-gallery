# 사진관 고객 전달용 갤러리 웹 디자인 설계서 (`ATELIER MORN` Client Gallery)

## 1. 프로젝트 개요 및 레퍼런스 분석

### 서비스 목적
사진관에서 촬영을 마친 고객에게 고해상도 결과물을 전달하고, 고객이 웹상에서 직접 **사진 감상 → 보정/인화용 셀렉(즐겨찾기) → 해상도별 다운로드**까지 매끄럽게 완료할 수 있는 전용 딜리버리 갤러리 페이지입니다.

### 레퍼런스 조합 전략
| 레퍼런스 | 차용할 핵심 패턴 | 본 설계에의 적용 |
| :--- | :--- | :--- |
| **Pixieset / CloudSpot** | 촬영 세트(Sets) 탭, 직관적인 다운로드·PIN 잠금·셀렉 워크플로우 | 상단 세션 요약 + `All / Studio Portrait / Natural Light / Monochrome / Retouched` 세트 탭 + 해상도 선택 다운로드 모달 |
| **Pic-Time** | 에디토리얼 커버 히어로, 촬영 스토리텔링 흐름 | 촬영일·컷 수·만료일을 담은 비대칭 에디토리얼 커버 & 하이라이트 프리뷰 |
| **Are.na** | 1px 헤어라인 보더, 모노스페이스 메타데이터 인덱스, 무채색 캔버스 | `#F7F6F2` 웜 페이퍼 배경, `#E3E0D8` 헤어라인 그리드, `#001 · 3:4 · 85mm` 프레임 코드 노출 |
| **Readymag** | 비대칭 Masonry 리듬, 세리프+산세리프 타이포 대비, 인터랙티브 레이어 | 비대칭 히어로 스태거링, `Masonry / Editorial / Contact Sheet` 3단 뷰 전환, 플로팅 셀렉 독(Dock) |

---

## 2. 정보 구조 (Information Architecture)

```text
[1. Sticky Utility Topbar]
  ├── Studio Brand Mark (ATELIER MORN · Seoul)
  ├── Session Status Pill (D-27 · 유효기간 2026.12.27)
  └── Actions: [PIN 잠금 체험] [셀렉트 목록 (N)] [전체 다운로드]

[2. Asymmetric Editorial Cover Hero]
  ├── Left Column: 촬영 메타태그(Session #2026-114), 세리프+한글 타이틀, 고객 인사말,
  │                촬영 스펙 요약(총 컷 수 / 촬영일 / 포토그래퍼) & CTA 버튼
  └── Right Column: 스태거링된 대표 프리뷰 3컷(Readymag 스타일 비대칭 레이어링 + 호버 틸트)

[3. Filter & View Control Bar (Sticky)]
  ├── Left: 세트(Set) 필터 탭 + 키워드/프레임 번호 검색
  └── Right: 뷰 모드 스위치 (`Masonry` / `Editorial` / `Contact Sheet`) + `셀렉만 보기` 토글

[4. Interactive Photo Grid Canvas]
  ├── Masonry View: 이미지 본래 비율(3:4, 4:3, 1:1, 16:10, 2:3)을 살린 다단 비대칭 그리드
  ├── Editorial View: 12컬럼 비대칭 매거진 배치 (대형 컷 + 여백 + 캡션 블록 교차)
  └── Contact Sheet View: Are.na 스타일 균일 프레임 + 하단 EXIF/프레임 번호 상시 노출

[5. Floating Selection Dock (Bottom Sticky)]
  └── 선택된 사진 썸네일 스트립 + 선택 매수 + [보정 셀렉 제출] + [선택 사진 다운로드]

[6. Interactive Modals & Drawers]
  ├── Lightbox Viewer: 고해상도 뷰, 좌우 키보드 탐색, 확대/축소, 메타데이터, 하트 토글
  ├── Selection Review Drawer: 셀렉한 사진 목록 확인, 컷별 보정 메모 입력, 스튜디오 전송 시뮬레이션
  ├── Download Modal: 원본(Original 6000px) / 웹·SNS용(2048px) 선택 및 진행 상태 표시
  └── PIN Access Gate Overlay: 고객 프라이버시 보호용 4자리 PIN 잠금/해제 시연
```

---

## 3. 비주얼 디자인 시스템 (Design Tokens)

### Color Palette
사진 자체의 색감(피부 톤, 필름 그레인, 흑백 계조)이 왜곡되지 않도록 채도를 극도로 낮춘 **Warm Archival Paper** 팔레트를 사용합니다.

| Token | Hex | 용도 |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F7F6F2` | 메인 페이지 배경 (웜 아카이벌 페이퍼) |
| `--bg-surface` | `#FFFFFF` | 모달, 드로어, 플로팅 컨트롤 표면 |
| `--bg-subtle` | `#EFECE4` | 비활성 칩, 호버 배경, 연락망/태그 배지 |
| `--text-primary` | `#161614` | 주요 제목, 본문, 액티브 아이콘 |
| `--text-secondary` | `#5F5D57` | 촬영 안내 문구, 보조 설명 |
| `--text-muted` | `#918E85` | 모노스페이스 프레임 번호, EXIF 캡션 |
| `--border-hairline` | `#E2DFD7` | Are.na 스타일 1px 구조선 |
| `--accent-clay` | `#B85D3B` | 셀렉(하트) 액티브, 만료 임박/중요 포인트 |
| `--accent-dark` | `#161614` | Primary CTA 버튼 배경 |

### Typography
- **Display Serif**: `Cormorant Garamond` — 영문 타이틀, 세트 헤더, 에디토리얼 넘버링
- **Korean & UI Sans**: `Pretendard` (폴백: `Apple SD Gothic Neo`, `Noto Sans KR`) — 한글 제목, UI 컨트롤, 고객 안내문
- **Technical Mono**: `JetBrains Mono` — 프레임 코드(`#004`), 비율(`3:4`), 카메라/렌즈 EXIF, 유효기간

### Spacing & Radius
- 컨테이너 최대 폭: `1440px`, 좌우 패딩 `clamp(20px, 4vw, 56px)`
- 사진 카드 곡률: `2px` (아카이브 프린트 감성을 해치지 않는 샤프한 모서리)
- 컨트롤(Pill/Modal) 곡률: `9999px` (필터 칩·플로팅 독) / `12px` (모달)

---

## 4. 핵심 인터랙션 명세

1. **호버 인스펙션 (Hover Reveal)**
   - 기본 상태에서는 사진과 하단 미세 인덱스(`#001 · 3:4`)만 노출해 시각적 노이즈를 최소화합니다.
   - 마우스 오버 시 상단 우측에 **셀렉(하트)**, **즉시 다운로드**, 하단에 **촬영 세트·렌즈 정보**가 부드럽게 나타납니다.
2. **3가지 그리드 뷰 전환 (`Masonry` / `Editorial` / `Contact Sheet`)**
   - `Masonry`: CSS columns / JS 순서 보정 기반의 자연스러운 가변 비율 그리드
   - `Editorial`: 대형 히어로 컷(`span 8`)과 여백/소형 컷(`span 4`)이 리드미컬하게 교차하는 Readymag풍 비대칭 레이아웃
   - `Contact Sheet`: 필름 밀착 인화지처럼 일정한 프레임 안에 컷 번호·비율·메타정보를 정렬해 셀렉 작업 효율을 극대화
3. **보정 셀렉 & 메모 워크플로우**
   - 고객이 사진을 하트(`♡ → ♥`)로 선택하면 하단 플로팅 독이 활성화됩니다.
   - `보정 셀렉 제출` 드로어에서 선택한 컷마다 요청 메모(예: *"피부 톤 자연스럽게, 배경 먼지 제거"*)를 남기고 스튜디오로 확정 전송(시뮬레이션)할 수 있습니다.
4. **라이트박스 키보드 내비게이션**
   - `←` / `→` 이전·다음 사진 이동, `F` 셀렉 토글, `Z` 1.8x 확대, `Esc` 닫기 지원
5. **PIN 게이트 체험 (`PIN: 1130`)**
   - 실제 사진관 딜리버리 링크처럼 비밀번호 입력 화면을 토글로 미리 체험할 수 있습니다.

---

## 5. 반응형 설계 (Breakpoints)
- **Desktop (`>= 1100px`)**: Masonry 3~4열, Editorial 12컬럼 비대칭, 히어로 좌우 2단 분할
- **Tablet (`768px ~ 1099px`)**: Masonry 2~3열, 히어로 상하 스택 + 프리뷰 횡배치
- **Mobile (`< 768px`)**: Masonry 2열(Contact Sheet 2열, Editorial 1열), 하단 플로팅 독 컴팩트 모드
