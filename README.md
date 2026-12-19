# 아라규동앤우동 공식 웹사이트

제주시 아라동(제주대학교병원 입구) 일본 가정식 전문점 **아라규동앤우동**의 공식 홈페이지입니다.

- 공개 주소: https://povoost.github.io/ara-gyudong/
- 운영: GitHub Pages (정적 사이트, 유지비 0원)
- 디자인: 딥 레드 `#B12E24`(로고에서 추출) · 딥 네이비 `#1B263B` · 크림 `#FAF7F2`

## 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 홈페이지 전체 (히어로 · 흐르는 띠 · 가게 이야기 · 대표 메뉴 · 손님 리뷰 · 오시는 길 · 이용 방법 · 푸터) + SEO 메타태그 + 구조화 데이터(JSON-LD) |
| `assets/styles.css` | 화면 디자인 (모바일·데스크톱 반응형) |
| `assets/main.js` | 띠 문구 멈춤 토글 · 리뷰 캐러셀 · 스크롤 등장 · 아코디언 |
| `assets/logo.png` | 밝은 배경용 로고 (투명 바탕, 검정 글자) |
| `assets/logo-white.png` | 어두운 배경(푸터·스토리 카드)용 로고 (투명 바탕, 흰 글자) |
| `assets/og-image.png` | 카카오톡·SNS 공유 시 보이는 대표 이미지(1200×630) |
| `assets/favicon-32.png`, `assets/favicon-192.png`, `assets/apple-touch-icon.png` | 파비콘 |
| `robots.txt` | 검색엔진 수집 허용 + sitemap 위치 안내 |
| `sitemap.xml` | 검색엔진에 제출하는 페이지 목록 |

## 사진으로 교체하는 방법

지금은 사진 대신 브랜드 그래픽(빨간 원 + 그릇 일러스트, 네이비 포스터 카드)으로 자리를 잡아 두었습니다.
사진이 생기면 `index.html`에서 주석 `사진 교체 자리`가 달린 부분을 찾아 해당 그래픽 영역을 아래처럼 바꾸면 됩니다.

```html
<!-- 히어로 -->
<img class="cover-img" src="assets/photos/hero.jpg" alt="아라규동앤우동 대표 메뉴" loading="eager">

<!-- 가게 이야기 -->
<img class="cover-img" src="assets/photos/store.jpg" alt="아라규동앤우동 매장" loading="lazy">

<!-- 대표 메뉴 카드 (.dish-visual 안의 .dish-graphic 대신) -->
<img class="cover-img" src="assets/photos/gyudon.jpg" alt="규동" loading="lazy">
```

사진 파일은 `assets/photos/` 폴더를 만들어 넣으면 됩니다. (`cover-img` 클래스가 자동으로 비율에 맞춰 꽉 채워 줍니다.)

## 사장님 이야기 추가

`index.html`의 `#story` 섹션에서 `.story-block`을 복사해 `<span class="story-idx">04</span>`와 제목·본문만 바꾸면 됩니다.

## 문구 수정 방법

1. GitHub에서 `index.html`을 열고 오른쪽 위 연필(Edit) 아이콘을 누릅니다.
2. 바꿀 문구를 고치고 **Commit changes**를 누르면 1~2분 뒤 사이트에 반영됩니다.
3. 메뉴 가격을 바꿀 때는 화면에 보이는 글자(예: `9,000원`)와 함께, 검색엔진용 데이터의 숫자(예: `"price": "9000"`)도 같이 고쳐 주세요.

## 하지 말아야 할 것

- **카레우동**은 단종 메뉴이므로 어떤 곳에도 넣지 않습니다.
- 자루소바·미역온소바는 **매장 전용** 표기를 유지합니다.
- 배달은 **평일만**(주말 배달 휴무), 아기의자는 **없음**으로 표기합니다.
