/**
 * 포트폴리오 설정 및 웹앱 목록 데이터 파일
 *
 * [새 웹앱 추가 방법]
 * 1) 기존 GitHub Pages 등 외부에 배포된 앱:
 *    - launchType: "external"
 *    - url: "https://username.github.io/my-app/"
 *    - embedMode: "iframe" (포트폴리오 안에서 바로 실행) 또는 "newTab" (외부 사이트가 iframe을 막을 때)
 *
 * 2) GitHub에 별도 배포하지 않고 바로 탑재하는 앱:
 *    - apps/<id>/ 폴더에 정적 웹앱 파일(index.html 등)을 복사
 *    - launchType: "embedded"
 *    - url: "./apps/<id>/index.html"
 *    - embedMode: "iframe"
 *
 * 3) 썸네일 이미지 및 맞춤 옵션 (16:9 권장):
 *    - assets/thumbnails/ 폴더에 이미지(.svg, .png, .webp 등)를 넣고
 *      "./assets/thumbnails/파일명.svg" 형태로 지정
 *    - thumbnailFit (선택): "auto" | "cover" | "contain"
 *      - "auto" (기본값): 이미지 비율과 해상도를 판별해 세로형·정사각형·소형 이미지는 여백 없이 전체가 보이도록 자동 맞춤
 *      - "cover": 16:9 프레임에 꽉 채워 자름
 *      - "contain": 이미지 전체가 잘리지 않도록 표시(주변은 블러 배경으로 채움)
 */

window.PORTFOLIO_CONFIG = {
  "siteTitle": "사부작스쿨",
  "siteSubtitle": "교육용 및 일상생활을 위한 웹앱 공유 플랫폼",
  "ownerName": "사부자기 윤선생",
  "contactLink": ""
};

window.PORTFOLIO_APPS = [
  {
    "id": "animal-race",
    "title": "동물 달리기 추첨",
    "tagline": "교실 추첨용 동물 달리기, 마블 룰렛(순서 정하기)",
    "purpose": "교실 추첨용 동물 달리기 + 마블 룰렛 웹앱 — 학습자가 핵심 내용을 이해하고 스스로 연습할 수 있도록 돕기 위해 제작했습니다.",
    "audience": "초·중·고 학생, 교사 및 자기주도 학습자",
    "description": [
      "주요 동작 버튼: 동물 달리기, 마블 룰렛, 소리 켬",
      "화면에 안내된 단계에 따라 별도 설치 없이 바로 학습을 시작할 수 있습니다.",
      "모바일과 데스크톱 환경 모두에 맞춰 편리하게 이용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/animal-race.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://animal-race-ctz.pages.dev",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "순서정하기"
    ],
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "gugu-monster",
    "title": "구구단 몬스터 탐험대",
    "tagline": "구구단을 풀어 몬스터를 잡고 펫을 키우는 학습앱",
    "purpose": "구구단 몬스터 탐험대: 구구단을 풀어 몬스터를 잡고 펫을 키우는 초등 3학년용 학습 웹앱 — 학습자가 핵심 내용을 이해하고 스스로 연습할 수 있도록 돕기 위해 제작했습니다.",
    "audience": "초·중·고 학생, 교사 및 자기주도 학습자",
    "description": [
      "화면에 안내된 단계에 따라 별도 설치 없이 바로 학습을 시작할 수 있습니다.",
      "모바일과 데스크톱 환경 모두에 맞춰 편리하게 이용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/gugu-monster.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://baekbeom99-dotcom.github.io/gugu-monster/#/pet",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "수학",
      "구구단"
    ],
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "doble",
    "title": "Turtle Dobble",
    "tagline": "도블 게임 기반 한글 및 알파벳 학습앱(태블릿, PC버전)",
    "purpose": "별도 프로그램 설치 없이 웹 브라우저만으로 필요한 기능을 손쉽게 활용할 수 있도록 만든 웹앱입니다.",
    "audience": "교육 현장 및 일상에서 웹앱 도구를 활용하고 싶은 모든 사용자",
    "description": [
      "링크를 통해 브라우저에서 즉시 실행하고 주요 기능을 체험할 수 있습니다.",
      "PC와 태블릿 화면 크기에서 모두 안정적으로 동작하도록 활용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/doble.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://baekbeom99-dotcom.github.io/doble/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "한글",
      "알파벳"
    ],
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "turtle-dobble",
    "title": "Turtle Dobble (휴대폰 버전, 간략)",
    "tagline": "도블 게임 기반 한글 및 알파벳 학습앱(휴대폰 버전)",
    "purpose": "순발력과 관찰력으로 같은 글자를 찾아라! 혼자하기, 1:1 대결하기, 협동 보스전까지 즐기는 거북이 도블 모바일 게임 — 교육과 일상생활에서 필요한 작업을 웹에서 간편하게 수행할 수 있도록 제작했습니다.",
    "audience": "교육 현장 및 일상에서 웹앱 도구를 활용하고 싶은 모든 사용자",
    "description": [
      "링크를 통해 브라우저에서 즉시 실행하고 주요 기능을 체험할 수 있습니다.",
      "PC와 모바일 화면 크기에서 모두 안정적으로 동작하도록 활용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/turtle-dobble.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://baekbeom99-dotcom.github.io/advGugu/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "한글",
      "알파벳"
    ],
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "pose-ninja-fruit",
    "title": "Pose Ninja Fruit - 모션 인식 슬라이스 게임",
    "tagline": "모션 인식 과일 슬라이스 게임 + 갤러그 게임(실내 운동앱)",
    "purpose": "웹캠/전면 카메라 모션 인식(MediaPipe Pose) 과일 슬라이스 게임 (Pose Ninja Fruit) — 교육과 일상생활에서 필요한 작업을 웹에서 간편하게 수행할 수 있도록 제작했습니다.",
    "audience": "교육 현장 및 일상에서 웹앱 도구를 활용하고 싶은 모든 사용자",
    "description": [
      "❓ 자세 가이드",
      "주요 구성: POSE NINJA FRUIT · GAME OVER · ⚡ 한글 자음 필살기 자세 가이드",
      "링크를 통해 브라우저에서 즉시 실행하고 주요 기능을 체험할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/pose-ninja-fruit.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://baekbeom99-dotcom.github.io/pose-ninja-fruit/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "체육"
    ],
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "catmath",
    "title": "냥냥수학",
    "tagline": "수준별 학습지 만들기, 자기 주도 수학 학습, 기초연산",
    "purpose": "수준별 학습 및 자기조도 학습을 위한 학습지 만들기",
    "audience": "초등학생 및 교사",
    "description": [
      "수학 학습지 만들기, 학습자 수준별 문제 출제, 고양이 키우기"
    ],
    "thumbnail": "./assets/thumbnails/catmath.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://gugudan-monster.web.app/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "수학"
    ],
    "featured": false,
    "createdAt": "2026-11-16"
  },
  {
    "id": "app-c264595d",
    "title": "잡아라! 구구단 몬스터",
    "tagline": "구구단 몬스터 탐험대: 구구단을 풀어 몬스터를 잡고 펫을 키우는 초등 3학년용 학습 웹앱",
    "purpose": "구구단 몬스터 탐험대: 구구단을 풀어 몬스터를 잡고 펫을 키우는 초등 3학년용 학습 웹앱 — 학습자가 핵심 내용을 이해하고 스스로 연습할 수 있도록 돕기 위해 제작했습니다.",
    "audience": "초·중·고 학생, 교사 및 자기주도 학습자",
    "description": [
      "화면에 안내된 단계에 따라 별도 설치 없이 바로 학습을 시작할 수 있습니다.",
      "모바일과 데스크톱 환경 모두에 맞춰 편리하게 이용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/app-c264595d.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://catch-gugumon.baekbeom99.workers.dev/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "수학",
      "구구단"
    ],
    "featured": false,
    "createdAt": "2026-11-19"
  },
  {
    "id": "gimkit-style",
    "title": "사부작스쿨 미니게임",
    "tagline": "점프맵·탑쌓기·무한의 계단으로 즐기는 단순 연산·영어단어 학습 게임",
    "purpose": "단순 연산(구구단·분수)과 영어단어 문제를 풀며 점프맵, 탑쌓기, 무한의 계단 등 다양한 미니게임을 즐길 수 있도록 제작한 학습용 웹앱입니다.",
    "audience": "초등학생, 교사 및 자기주도 학습자",
    "description": [
      "제공 게임: 점프맵, 탑쌓기, 무한의 계단 등 다양한 미니게임",
      "학습 영역: 단순 연산(구구단·분수) 및 영어단어 퀴즈 학습",
      "문제를 풀어 에너지를 모으고 게임을 플레이하며 재미있게 복습할 수 있습니다.",
      "모바일과 데스크톱 환경 모두에 맞춰 별도 설치 없이 바로 이용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/gimkit-style.jpg",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://baekbeom99-dotcom.github.io/gimkit-style/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "수학",
      "영어",
      "일본어",
      "게임"
    ],
    "featured": false,
    "createdAt": "2026-11-20"
  },
  {
    "id": "pikachu-volleyball",
    "title": "모션배구",
    "tagline": "카메라 모션 인식으로 즐기는 1인용·2인용 체육 배구 게임",
    "purpose": "카메라 모션 인식을 통해 몸을 움직이며 1인용 또는 2인용으로 배구 경기를 즐길 수 있도록 제작한 체육·활동형 웹앱입니다.",
    "audience": "초·중·고 학생, 교사 및 실내 체육 활동을 원하는 사용자",
    "description": [
      "카메라 모션 인식으로 몸을 움직여 이동·점프·공격을 조작할 수 있습니다.",
      "1인용 및 2인용 플레이를 모두 지원합니다.",
      "별도 설치 없이 브라우저에서 바로 실행할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/pikachu-volleyball.jpg",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://pikachu-volleyball.baekbeom99.workers.dev/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "체육",
      "게임"
    ],
    "featured": false,
    "createdAt": "2026-11-24"
  },
  {
    "id": "japanese-app",
    "title": "일본어 도장 | 킨타의 가나·단어 대모험",
    "tagline": "히라가나·가타카나와 기초 일본어 단어를 게임·도장북으로 익히는 학습 웹앱",
    "purpose": "히라가나·가타카나 문자와 기초 일본어 단어를 수준별 문제, 학습 게임, 도장 모으기 활동으로 스스로 익힐 수 있도록 제작했습니다.",
    "audience": "초·중·고 학생, 교사 및 일본어 기초 입문자",
    "description": [
      "히라가나·가타카나(가나) 및 기초 일본어 단어 학습과 발음 듣기를 지원합니다.",
      "수준별 문제 풀이와 학습 게임으로 복습하며 별과 도장을 모을 수 있습니다.",
      "모바일과 데스크톱 환경 모두에서 별도 설치 없이 바로 이용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/japanese-app-v2.jpg",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://baekbeom99-dotcom.github.io/japanese-app/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "일본어"
    ],
    "featured": false,
    "createdAt": "2026-11-26"
  },
  {
    "id": "memori-card-game",
    "title": "메모리 매칭 게임",
    "tagline": "1~4인 함께 즐기는 이미지·한글·영어·알파벳 대소문자 카드 짝 맞추기 게임",
    "purpose": "그림 카드, 단어(한글), 영어 학습, 알파벳 대소문자 매칭 모드로 기억력과 어휘·문자 감각을 기를 수 있도록 제작한 학습용 메모리 카드 게임입니다.",
    "audience": "유치원·초등학생, 교사 및 자기주도 학습자",
    "description": [
      "이미지·단어(한글)·영어 매칭·알파벳 대소문자 매칭 4가지 학습 모드를 지원합니다.",
      "1~4인 플레이어와 16·36·48·64장 카드 규모를 선택해 함께 대결하거나 복습할 수 있습니다.",
      "별도 설치 없이 PC와 태블릿·모바일 브라우저에서 바로 실행할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/memori-card-game.jpg",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://8083a0ce.memori-card-game.pages.dev/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "한글",
      "알파벳"
    ],
    "featured": false,
    "createdAt": "2026-11-26"
  },
  {
    "id": "nature-park",
    "title": "Nature Park — 살아있는 바닷속 생태관",
    "tagline": "아쿠아리움 꾸미기! 직접 색칠하거나 종이 도안을 스캔해 나만의 바닷속 생태관을 만드는 체험형 웹앱",
    "purpose": "바닷속·초원·사막 생태계를 관찰하고, 생물을 직접 색칠하거나 종이 도안을 스캔해 나만의 아쿠아리움·생태관에 풀어놓고 함께 가꿀 수 있도록 제작한 교육용 웹앱입니다.",
    "audience": "유치원·초등학생, 교사 및 창의·생태 체험 학습자",
    "description": [
      "색칠 스튜디오에서 생물 도안을 직접 꾸미거나 종이 도안 스캔 기능으로 나만의 생물을 생태관에 넣을 수 있습니다.",
      "바다(아쿠아리움)·초원·사막 테마와 관찰 HUD를 통해 살아 움직이는 생물들의 생태를 살펴볼 수 있습니다.",
      "학급 공동 생태관 연동 및 PC·태블릿·모바일 브라우저에서 별도 설치 없이 바로 이용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/nature-park.jpg",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://baekbeom99-dotcom.github.io/nature-park/",
    "embedMode": "newTab",
    "tags": [
      "교육"
    ],
    "featured": false,
    "createdAt": "2026-11-29"
  },
  {
    "id": "learning-farm",
    "title": "공공팜팜 · 학습 농장",
    "tagline": "문제를 풀어 포인트를 모으고 작물 재배·동물 친구·농장 건설을 즐기는 학습용 농장 게임",
    "purpose": "영어·학습 퀴즈 문제를 풀며 씨앗을 심고 수확하고, 귀여운 동물 친구와 농장 건물을 꾸며 자기주도 학습 동기를 높일 수 있도록 제작한 학습용 농장 웹앱입니다.",
    "audience": "초등학생, 교사 및 재미있게 복습하고 싶은 학습자",
    "description": [
      "문제 풀기 기능으로 학습 문제를 해결하고 별과 코인 포인트를 모아 농장을 가꿀 수 있습니다.",
      "작물 재배, 동물 친구, 건물 건설 및 마을 배치 기능으로 나만의 농장을 꾸며볼 수 있습니다.",
      "PC·태블릿·모바일 브라우저에서 별도 설치 없이 바로 실행할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/learning-farm.jpg",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://learning-farm.baekbeom99.workers.dev/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "영어"
    ],
    "featured": false,
    "createdAt": "2026-12-07"
  },
  {
    "id": "chaekpybara",
    "title": "책피바라 · 반짝 독서마라톤",
    "tagline": "카메라·마이크로 실제 독서 시간을 측정하고 포인트 키오스크까지 연동하는 독서의 달 웹앱",
    "purpose": "태블릿 전면 카메라와 마이크 소음 측정으로 학생의 실제 독서 시간을 측정하고, 적립된 독서 포인트로 키오스크 상점 결제 및 학급 관리까지 진행할 수 있도록 제작한 독서의 달 웹앱입니다.",
    "audience": "초·중·고 학생, 교사 및 독서의 달 행사 운영자",
    "description": [
      "학생 모드: 이름 입력 후 3초 주변 소음 측정 뒤 독서를 시작하며, 자리 이탈·딴짓 시 시간이 멈추고 테두리가 붉게 표시됩니다.",
      "키오스크 모드: 적립된 독서 포인트로 상품 목록을 확인하고 QR 스캔으로 결제할 수 있습니다.",
      "관리자 모드: 학생별 독서 시간·포인트 관리, 키오스크 상품 관리 및 Firebase 동기화를 지원합니다."
    ],
    "thumbnail": "./assets/thumbnails/chaekpybara.jpg",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://baekbeom99-dotcom.github.io/chaekpybara/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "독서"
    ],
    "featured": false,
    "createdAt": "2026-12-10"
  },
  {
    "id": "hangul-forest",
    "title": "한글숲 친구들",
    "tagline": "숲속 동물 친구들과 놀이로 배우는 재미있는 한글 학습 웹앱",
    "purpose": "자음·모음과 낱말 듣기, 쓰기, 글자 만들기 등 다양한 놀이를 통해 유아·초등 저학년 학습자가 한글을 즐겁게 익힐 수 있도록 제작한 한글 학습 웹앱입니다.",
    "audience": "유아·초등 저학년, 학부모 및 한글 기초 학습자",
    "description": [
      "귀여운 숲속 동물 친구들과 함께 듣기·쓰기·글자 놀이 활동으로 한글을 자연스럽게 익힐 수 있습니다.",
      "요리·보살피기·잡기 등 미니게임 요소와 보호자용 안내 기능으로 스스로 재미있게 복습할 수 있습니다.",
      "PC와 태블릿·모바일 브라우저에서 별도 설치 없이 바로 이용할 수 있습니다."
    ],
    "thumbnail": "./assets/thumbnails/hangul-forest.jpg",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://hangul-forest.baekbeom99.workers.dev/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "한글"
    ],
    "featured": false,
    "createdAt": "2026-12-16"
  },
  {
    "id": "desktop-helper",
    "title": "바탕화면 도우미",
    "tagline": "사진 편집·PDF·압축·폴더 정리·화면 도구(Alt+1~4)·수업 타이머/QR/급식·날씨를 한 번에 쓰는 Windows 전용 도우미",
    "purpose": "바탕화면 캐릭터에 사진을 끌어다 놓고 누끼 따기·얼굴 가리기·색칠 도안·PDF 변환·압축·폴더 정리·화면 캡처/확대/그리기/OCR·수업 도구까지 한 번에 실행할 수 있도록 제작한 Windows PC 전용 프로그램입니다.",
    "audience": "교사, 학생 및 Windows PC 사용자 (Windows 운영체제 전용)",
    "description": [
      "사진 바꾸기 (사진을 캐릭터에 끌어다 놓기): 누끼 따기(배경 지우기), 얼굴 가리기(흐리기·모자이크), 용량 줄이기, 색칠 도안(5단계, 미리 보기), 사진 한 장에 모으기, 사진을 PDF로",
      "PDF: PDF 합치기, PDF 나누기, PDF를 사진으로",
      "압축: 압축하기, 압축 풀기",
      "정리: 폴더 정리(종류별·날짜별, 이름 바꾸기, 되돌리기), 바탕화면 정리",
      "화면 도구 (단축키): 화면 확대(Alt+1), 화면에 그리기(Alt+2), 캡처(Alt+3), 글자 복사(Alt+4), 화면에 고정",
      "수업: 수업 타이머, QR 만들기와 크게 보기, 오늘 급식과 날씨(아침 알림)"
    ],
    "thumbnail": "./assets/thumbnails/desktop-helper.jpg",
    "thumbnailFit": "auto",
    "video": "./assets/videos/desktop-helper.mp4",
    "allowedOs": "windows",
    "ctaLabel": "다운로드",
    "launchType": "external",
    "url": "https://siyongyi.baekbeom99.workers.dev/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "일상생활"
    ],
    "featured": false,
    "createdAt": "2026-12-21",
    "privacyPolicy": {
      "title": "바탕화면도우미 개인정보 처리방침",
      "effectiveDate": "2026년 12월 23일",
      "sections": [
        {
          "heading": "1. 파일과 사진",
          "body": "바탕화면도우미가 바꾸거나 정리하는 파일과 사진(학생 사진 포함)은 사용자의 컴퓨터 안에서만 처리합니다. 어떤 서버로도 보내지 않으며, 제작자도 볼 수 없습니다. 원본 파일은 고치거나 지우지 않습니다. 다만 사용자가 '폴더 정리'나 '바탕화면 정리'를 실행하면, 미리 보기를 확인한 뒤 파일의 위치와 이름만 바꾸며 되돌릴 수 있습니다."
        },
        {
          "heading": "2. 인터넷으로 보내는 정보",
          "body": "급식·학사 일정과 날씨를 보여 주기 위해 아래 정보만 보냅니다.\n- 나이스 교육정보 개방 포털(open.neis.go.kr): 사용자가 입력한 학교 이름, 학교 코드, 날짜\n- Open-Meteo(open-meteo.com): 학교가 있는 시·군·구의 대략적인 좌표\n이름, 이메일, 전화번호 등 개인을 알아볼 수 있는 정보는 보내지 않습니다. 학교 이름은 입력하지 않고 건너뛸 수 있으며, 그러면 이 정보도 보내지 않습니다."
        },
        {
          "heading": "3. 이 컴퓨터에 저장하는 정보",
          "body": "설정(학교, 캐릭터, 단축키 등), 받아 둔 급식 정보, 직접 넣은 캐릭터 사진은 사용자 컴퓨터의 설정 폴더(%APPDATA%\\siyongyi)에만 저장합니다. 앱을 지운 뒤에도 이 폴더는 남을 수 있으니, 완전히 지우려면 이 폴더도 지워 주세요."
        },
        {
          "heading": "4. 수집하지 않는 것",
          "body": "사용 기록, 광고 식별자, 분석 정보를 수집하지 않습니다. 회원 가입이 없습니다."
        },
        {
          "heading": "5. 한글 문서 변환",
          "body": "한글 문서를 바꿀 때는 사용자 컴퓨터에 설치된 한컴 한글 프로그램을 사용합니다. 이를 위해 한글 보안 모듈 경로를 사용자 레지스트리에 기록하며, 문서는 컴퓨터 밖으로 나가지 않습니다."
        },
        {
          "heading": "6. 문의",
          "body": "https://baekbeom99-dotcom.github.io/portfolio/"
        }
      ]
    }
  },
  {
    "id": "english-forest",
    "title": "영어숲 친구들",
    "tagline": "숲속 동물 친구들과 파닉스·낱말 조합·쓰기·미니게임으로 배우는 영어 학습 앱",
    "purpose": "파닉스 음가 탐색부터 낱말 조합(캡슐), 알파벳 따라 쓰기, 다양한 미니게임까지 단계별 놀이를 통해 유아·초등 학습자가 영어를 즐겁게 익힐 수 있도록 제작한 파닉스 중심 영어 학습 웹앱입니다.",
    "audience": "유아·초등학생, 학부모 및 파닉스 기초 영어 학습자",
    "description": [
      "쫑긋 소리 탐험: 들판의 숲속 동물 친구들과 알파벳·파닉스 음가를 듣고 도감을 모아볼 수 있습니다.",
      "뚝딱 낱말 캡슐: 20개 스테이지에서 자음·모음 음소를 조합해 기초 영단어를 완성할 수 있습니다.",
      "쓱쓱 마법 붓 & 골라골라 미니 게임: 73개 글씨 카드 쓰기와 요리·글자 비·낚시·옷 입히기·자동차 경주 등 5종 미니게임을 즐길 수 있습니다.",
      "학습 기록은 기기에 안전하게 저장되며 파일 내보내기·가져오기 및 부모용 학습 분석을 지원합니다."
    ],
    "thumbnail": "./assets/thumbnails/english-forest.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://english-forest.baekbeom99.workers.dev/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "영어",
      "알파벳"
    ],
    "featured": false,
    "createdAt": "2026-12-26"
  },
  {
    "id": "wonder-blocks",
    "title": "원더블럭스",
    "tagline": "숫자 블록 친구들과 섬 탐험·블록 합체 놀이로 키우는 기초 수감각 학습 앱",
    "purpose": "1부터 10까지 귀여운 숫자 블록 캐릭터들과 해변 마을을 탐험하고, 블록을 더하고 합치며 유아·초등 저학년(5~8세)의 기초 수감각과 연산 개념을 자연스럽게 기를 수 있도록 제작한 학습 웹앱입니다.",
    "audience": "유아(5~8세)·초등 저학년, 학부모 및 수감각 기초 학습자",
    "description": [
      "섬 탐험(월드 놀이): 숫자 블록 친구들과 해변 마을 곳곳을 거닐며 수 세기와 자연스러운 수 개념을 익힐 수 있습니다.",
      "블록 조합 놀이터: 1~10 숫자 블록을 직접 끌어다 합치며 목표 수 만들기와 덧셈 원리를 눈으로 확인합니다.",
      "에피소드·활동 갤러리: 숫자 계단, 주사위, 대칭, 로켓 발사 등 다양한 수감각 테마 활동을 탐색할 수 있습니다.",
      "광고와 회원 가입 없이 PC·태블릿·모바일 브라우저에서 안전하게 이용할 수 있으며 기록은 기기에만 저장됩니다."
    ],
    "thumbnail": "./assets/thumbnails/wonder-blocks.png",
    "thumbnailFit": "auto",
    "launchType": "external",
    "url": "https://wonder-blocks.pages.dev/",
    "embedMode": "newTab",
    "tags": [
      "교육",
      "수학"
    ],
    "featured": false,
    "createdAt": "2026-12-26"
  }
];
