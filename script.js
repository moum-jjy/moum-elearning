/* =====================================================================
   모두의배움 데이터
   나중에 데이터베이스로 옮길 때는 아래 배열 하나가 표(테이블) 하나가 됩니다.
   ===================================================================== */

// 강의 분류
const CATEGORIES = [
  { id: 1, name: "AI 활용", color: "blue", summary: "질문하는 법부터 챗봇과 웹페이지 만들기까지" },
  { id: 2, name: "미디어 제작", color: "pink", summary: "촬영, 편집, 디자인으로 이야기 전하기" },
  { id: 3, name: "업무 생산성", color: "yellow", summary: "문서, 표, 일정을 더 빠르고 정확하게" },
  { id: 4, name: "진로·취업", color: "green", summary: "경험을 정리해 다음 일로 이어 가기" }
];

// 난이도
const LEVELS = ["입문", "초급", "중급"];

// 회원 등급: minTotal = 이 등급이 되는 누적 결제 금액(원), rate = 적립률(%)
const GRADES = [
  { id: 1, name: "씨앗", minTotal: 0, rate: 1 },
  { id: 2, name: "새싹", minTotal: 100000, rate: 3 },
  { id: 3, name: "나무", minTotal: 300000, rate: 5 },
  { id: 4, name: "숲", minTotal: 600000, rate: 7 }
];

// 가입 축하 포인트
const SIGNUP_POINT = 3000;

// 강사 (모두 예시입니다. 실제 강사 정보로 바꿔 주세요.)
const INSTRUCTORS = [
  { id: 1, name: "예시 강사 A", field: "AI 활용", bio: "예시 소개입니다. 이 자리에 강사의 실제 경력과 수업 방식을 적어 주세요." },
  { id: 2, name: "예시 강사 B", field: "미디어 제작", bio: "예시 소개입니다. 이 자리에 강사의 실제 경력과 수업 방식을 적어 주세요." },
  { id: 3, name: "예시 강사 C", field: "업무 생산성", bio: "예시 소개입니다. 이 자리에 강사의 실제 경력과 수업 방식을 적어 주세요." },
  { id: 4, name: "예시 강사 D", field: "진로·취업", bio: "예시 소개입니다. 이 자리에 강사의 실제 경력과 수업 방식을 적어 주세요." }
];

// 강의
const COURSES = [
  { id: 1, title: "생성형 AI 첫걸음", category: "AI 활용", level: "입문", price: 29000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 A", image: "img/course-01.webp",
    description: "생성형 AI가 처음인 분을 위한 강의입니다. 가입부터 첫 질문, 답변 다듬기까지 화면을 보며 그대로 따라 합니다.",
    goals: ["생성형 AI가 하는 일을 내 말로 설명한다", "AI에게 첫 질문을 하고 답을 이어 간다", "일상에서 쓸 곳을 세 가지 찾는다"],
    targets: ["AI를 한 번도 써 보지 않은 분", "무엇부터 물어야 할지 막막한 분"] },
  { id: 2, title: "스마트폰으로 쓰는 AI 생활비서", category: "AI 활용", level: "입문", price: 29000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 A", image: "img/course-02.webp",
    description: "스마트폰에 말로 물어보며 날씨, 길 찾기, 요리, 건강 정보 정리까지 생활에 필요한 도움을 받는 방법을 배웁니다.",
    goals: ["음성으로 AI에게 질문한다", "사진을 찍어 궁금한 것을 물어본다", "자주 쓰는 질문 목록을 만든다"],
    targets: ["글자 입력보다 말하기가 편한 분", "스마트폰을 더 알차게 쓰고 싶은 분"] },
  { id: 3, title: "원하는 답을 얻는 프롬프트 쓰기", category: "AI 활용", level: "초급", price: 49000, lessonCount: 8, accessDays: 90, instructor: "예시 강사 A", image: "img/course-03.webp",
    description: "같은 AI라도 묻는 방법에 따라 답이 달라집니다. 역할, 상황, 조건, 출력 형식을 나누어 쓰는 연습을 합니다.",
    goals: ["프롬프트를 네 부분으로 나누어 쓴다", "예시를 넣어 답의 형식을 맞춘다", "아쉬운 답을 고치는 질문을 한다"],
    targets: ["AI 답변이 늘 뻔하게 느껴지는 분", "업무에 AI를 쓰기 시작한 분"] },
  { id: 4, title: "AI로 여행·일정 계획 세우기", category: "AI 활용", level: "입문", price: 33000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 A", image: "img/course-04.webp",
    description: "가고 싶은 곳만 정하면 됩니다. AI와 대화하며 동선, 예산, 준비물을 정리하고 사실을 확인하는 습관까지 익힙니다.",
    goals: ["여행 조건을 AI에게 정확히 전달한다", "날짜별 일정표를 만든다", "운영 시간과 요금을 직접 확인한다"],
    targets: ["여행 계획이 번거로운 분", "모임 일정을 자주 준비하는 분"] },
  { id: 5, title: "AI 답변 검증과 안전한 사용", category: "AI 활용", level: "초급", price: 39000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 A", image: "img/course-05.webp",
    description: "AI는 틀린 내용도 자신 있게 말합니다. 출처를 확인하고 개인정보와 저작권을 지키며 쓰는 기준을 세웁니다.",
    goals: ["AI 답변의 오류를 찾아낸다", "출처를 세 단계로 확인한다", "입력하면 안 되는 정보를 구분한다"],
    targets: ["AI 답을 믿어도 될지 고민되는 분", "업무 자료를 다루는 분"] },
  { id: 6, title: "AI 이미지 만들기", category: "AI 활용", level: "초급", price: 49000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 A", image: "img/course-06.webp",
    description: "떠오르는 장면을 글로 옮겨 이미지로 만듭니다. 구도, 빛, 분위기를 표현하는 말을 하나씩 익힙니다.",
    goals: ["장면을 글로 자세히 묘사한다", "구도와 분위기를 바꾼다", "쓰임에 맞는 비율로 저장한다"],
    targets: ["발표나 SNS에 넣을 그림이 필요한 분", "그림은 어렵지만 표현하고 싶은 분"] },
  { id: 7, title: "나만의 AI 챗봇 만들기", category: "AI 활용", level: "중급", price: 69000, lessonCount: 8, accessDays: 120, instructor: "예시 강사 A", image: "img/course-07.webp",
    description: "자주 받는 질문에 대신 답하는 챗봇을 코딩 없이 만듭니다. 자료를 정리하고 말투를 정한 뒤 직접 시험합니다.",
    goals: ["챗봇의 역할과 범위를 정한다", "답변에 쓸 자료를 정리한다", "시험하고 고치는 과정을 거친다"],
    targets: ["같은 질문에 반복해서 답하는 분", "AI 기본 사용법을 익힌 분"] },
  { id: 8, title: "바이브코딩으로 만드는 첫 웹페이지", category: "AI 활용", level: "중급", price: 79000, lessonCount: 8, accessDays: 120, instructor: "예시 강사 A", image: "img/course-08.webp",
    description: "코드를 몰라도 AI와 대화하며 웹페이지를 만들 수 있습니다. 소개 페이지 하나를 완성해 인터넷에 올립니다.",
    goals: ["만들 화면을 말로 설명한다", "AI와 함께 오류를 고친다", "완성한 페이지를 인터넷에 올린다"],
    targets: ["내 소개 페이지를 갖고 싶은 분", "코딩을 포기한 적이 있는 분"] },
  { id: 9, title: "스마트폰 영상 촬영 기초", category: "미디어 제작", level: "입문", price: 33000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 B", image: "img/course-09.webp",
    description: "가지고 있는 스마트폰으로 흔들림 없이 또렷한 영상을 찍습니다. 빛, 구도, 소리를 하나씩 연습합니다.",
    goals: ["촬영 전 설정을 점검한다", "안정된 구도로 찍는다", "소리를 또렷하게 담는다"],
    targets: ["영상이 자꾸 흔들리는 분", "가족이나 가게를 찍고 싶은 분"] },
  { id: 10, title: "눈길을 잡는 숏폼 편집", category: "미디어 제작", level: "초급", price: 49000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 B", image: "img/course-10.webp",
    description: "찍어 둔 영상을 짧은 세로 영상으로 바꿉니다. 자르기, 자막, 음악, 표지까지 한 편을 완성합니다.",
    goals: ["불필요한 장면을 덜어 낸다", "읽기 쉬운 자막을 넣는다", "한 편을 완성해 내보낸다"],
    targets: ["찍은 영상을 묵혀 둔 분", "SNS 홍보를 맡은 분"] },
  { id: 11, title: "카드뉴스 디자인", category: "미디어 제작", level: "초급", price: 45000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 B", image: "img/course-11.webp",
    description: "전하고 싶은 이야기를 여섯 장의 카드로 나누어 디자인합니다. 글을 줄이고 눈에 띄게 배치하는 연습을 합니다.",
    goals: ["긴 글을 카드 단위로 나눈다", "글자 크기와 여백을 맞춘다", "여섯 장을 한 흐름으로 완성한다"],
    targets: ["기관이나 가게 소식을 알리는 분", "디자인을 배운 적 없는 분"] },
  { id: 12, title: "AI로 만드는 홍보 포스터", category: "미디어 제작", level: "초급", price: 49000, lessonCount: 6, accessDays: 90, instructor: "예시 강사 B", image: "img/course-12.webp",
    description: "행사 정보만 있으면 됩니다. AI로 문구와 이미지를 만들고 포스터 한 장으로 완성합니다.",
    goals: ["꼭 넣을 정보를 고른다", "AI로 문구와 이미지를 만든다", "멀리서도 읽히게 배치한다"],
    targets: ["교육이나 행사를 홍보하는 분", "포스터 제작을 맡게 된 분"] },
  { id: 13, title: "클릭하고 싶은 썸네일 디자인", category: "미디어 제작", level: "초급", price: 39000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 B", image: "img/course-13.webp",
    description: "작은 화면에서도 내용이 한눈에 들어오는 썸네일을 만듭니다. 과장하지 않고 관심을 끄는 방법을 배웁니다.",
    goals: ["핵심 단어를 세 개로 줄인다", "인물과 글자를 또렷하게 나눈다", "작은 화면에서 읽히는지 확인한다"],
    targets: ["영상을 올리기 시작한 분", "표지 만들기가 어려운 분"] },
  { id: 14, title: "내 목소리로 만드는 오디오 콘텐츠", category: "미디어 제작", level: "중급", price: 59000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 B", image: "img/course-14.webp",
    description: "좋아하는 이야기를 목소리로 전합니다. 기획, 대본, 녹음, 편집을 거쳐 첫 회를 완성합니다.",
    goals: ["프로그램의 주제와 형식을 정한다", "말하기 좋은 대본을 쓴다", "녹음하고 잡음을 줄인다"],
    targets: ["이야기 나누기를 좋아하는 분", "얼굴 공개가 부담스러운 분"] },
  { id: 15, title: "블로그 글쓰기와 사진", category: "미디어 제작", level: "입문", price: 35000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 B", image: "img/course-15.webp",
    description: "경험을 한 편의 글로 정리하고 어울리는 사진을 찍어 올립니다. 읽는 사람을 생각하는 글쓰기를 연습합니다.",
    goals: ["읽는 사람을 정하고 쓴다", "글의 순서를 잡는다", "글에 어울리는 사진을 찍는다"],
    targets: ["기록을 남기고 싶은 분", "블로그를 만들고 멈춘 분"] },
  { id: 16, title: "콘텐츠 기획과 스토리보드", category: "미디어 제작", level: "중급", price: 65000, lessonCount: 8, accessDays: 120, instructor: "예시 강사 B", image: "img/course-16.webp",
    description: "찍기 전에 그려 봅니다. 아이디어를 한 문장으로 정리하고 장면별 스토리보드로 옮깁니다.",
    goals: ["아이디어를 한 문장으로 쓴다", "장면을 순서대로 나눈다", "촬영에 쓸 스토리보드를 완성한다"],
    targets: ["촬영할 때마다 헤매는 분", "팀으로 영상을 만드는 분"] },
  { id: 17, title: "스프레드시트 기초", category: "업무 생산성", level: "입문", price: 33000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 C", image: "img/course-17.webp",
    description: "칸에 숫자를 넣는 것부터 시작합니다. 가계부를 함께 만들며 표 정리의 기본을 익힙니다.",
    goals: ["표를 보기 좋게 정리한다", "합계와 평균을 구한다", "정렬과 필터를 쓴다"],
    targets: ["스프레드시트가 낯선 분", "표를 손으로 계산해 온 분"] },
  { id: 18, title: "스프레드시트 함수와 자동 계산", category: "업무 생산성", level: "중급", price: 59000, lessonCount: 8, accessDays: 90, instructor: "예시 강사 C", image: "img/course-18.webp",
    description: "자주 쓰는 함수로 반복 계산을 줄입니다. 조건에 맞는 값을 찾고 세는 방법을 업무 예제로 배웁니다.",
    goals: ["조건에 맞는 값을 세고 더한다", "다른 표에서 값을 찾아온다", "오류의 원인을 찾아 고친다"],
    targets: ["기본 합계는 할 수 있는 분", "매달 같은 표를 만드는 분"] },
  { id: 19, title: "AI로 쓰는 업무 메일", category: "업무 생산성", level: "입문", price: 29000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 C", image: "img/course-19.webp",
    description: "요청, 거절, 사과처럼 어려운 메일을 AI와 함께 씁니다. 받는 사람과 상황에 맞게 말투를 다듬습니다.",
    goals: ["메일의 목적을 먼저 정한다", "상황에 맞는 말투로 고친다", "보내기 전에 점검한다"],
    targets: ["메일 한 통에 오래 걸리는 분", "직장 생활을 시작한 분"] },
  { id: 20, title: "발표 자료 구조와 디자인", category: "업무 생산성", level: "초급", price: 55000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 C", image: "img/course-20.webp",
    description: "내용은 많은데 정리가 안 될 때 필요한 강의입니다. 한 장에 하나의 메시지를 담는 발표 자료를 완성합니다.",
    goals: ["발표의 결론을 먼저 정한다", "한 장에 한 메시지를 담는다", "글을 그림과 도표로 바꾼다"],
    targets: ["발표 자료에 글이 가득한 분", "보고를 앞둔 직장인"] },
  { id: 21, title: "AI로 정리하는 회의록", category: "업무 생산성", level: "초급", price: 39000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 C", image: "img/course-21.webp",
    description: "긴 회의를 짧고 분명하게 정리합니다. 녹음 동의부터 요약, 할 일 정리까지 한 흐름으로 배웁니다.",
    goals: ["녹음 전 동의를 구한다", "결정된 일과 할 일을 나눈다", "AI 요약의 빠진 내용을 채운다"],
    targets: ["회의 뒤 정리가 부담스러운 분", "회의 내용을 자주 공유하는 분"] },
  { id: 22, title: "한눈에 보이는 데이터 보고서", category: "업무 생산성", level: "중급", price: 65000, lessonCount: 8, accessDays: 120, instructor: "예시 강사 C", image: "img/course-22.webp",
    description: "숫자 표를 읽기 쉬운 그래프와 문장으로 바꿉니다. 전하고 싶은 내용에 맞는 그래프를 고르는 법을 배웁니다.",
    goals: ["목적에 맞는 그래프를 고른다", "오해를 부르는 표현을 피한다", "숫자를 한 문장으로 해석한다"],
    targets: ["숫자 보고가 어려운 분", "조사 결과를 발표하는 분"] },
  { id: 23, title: "일정과 할 일 관리", category: "업무 생산성", level: "입문", price: 29000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 C", image: "img/course-23.webp",
    description: "머릿속에 있던 할 일을 꺼내 달력에 옮깁니다. 나에게 맞는 관리 방법을 찾아 한 주 동안 실천합니다.",
    goals: ["할 일을 작게 나눈다", "중요한 일을 먼저 배치한다", "한 주를 돌아보고 고친다"],
    targets: ["할 일을 자주 잊는 분", "늘 바쁜데 끝난 일이 없는 분"] },
  { id: 24, title: "반복 업무 자동화", category: "업무 생산성", level: "중급", price: 75000, lessonCount: 8, accessDays: 120, instructor: "예시 강사 C", image: "img/course-24.webp",
    description: "매일 하는 복사와 붙여넣기를 자동화 도구에 맡깁니다. 코딩 없이 연결하는 흐름을 직접 만듭니다.",
    goals: ["자동화할 업무를 골라낸다", "시작 조건과 할 일을 연결한다", "오류가 났을 때 확인한다"],
    targets: ["같은 일을 매일 반복하는 분", "여러 앱을 함께 쓰는 분"] },
  { id: 25, title: "나의 강점 찾기", category: "진로·취업", level: "입문", price: 29000, lessonCount: 6, accessDays: 60, instructor: "예시 강사 D", image: "img/course-25.webp",
    description: "지나온 경험에서 잘하는 일을 찾습니다. 질문에 답하며 나를 설명하는 문장을 만듭니다.",
    goals: ["경험을 시간 순서로 정리한다", "강점을 사례로 설명한다", "나를 소개하는 문장을 쓴다"],
    targets: ["무엇을 잘하는지 모르겠는 분", "새로운 일을 준비하는 분"] },
  { id: 26, title: "읽히는 이력서 쓰기", category: "진로·취업", level: "초급", price: 39000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 D", image: "img/course-26.webp",
    description: "한 일을 늘어놓지 않고 직무에 맞게 골라 씁니다. 채용 공고를 읽고 이력서 한 장을 완성합니다.",
    goals: ["채용 공고에서 핵심을 찾는다", "경력을 성과 중심으로 쓴다", "한 장으로 읽기 쉽게 정리한다"],
    targets: ["오랜만에 이력서를 쓰는 분", "경력 정리가 어려운 분"] },
  { id: 27, title: "AI 활용 자기소개서", category: "진로·취업", level: "초급", price: 49000, lessonCount: 8, accessDays: 90, instructor: "예시 강사 D", image: "img/course-27.webp",
    description: "AI가 대신 쓴 글은 티가 납니다. 내 경험을 재료로 넣고 AI를 편집자로 쓰는 방법을 배웁니다.",
    goals: ["경험을 이야기로 정리한다", "AI에게 편집을 맡긴다", "내 말투로 마무리한다"],
    targets: ["첫 문장이 늘 어려운 분", "AI 글이 내 글 같지 않은 분"] },
  { id: 28, title: "면접 답변 연습", category: "진로·취업", level: "초급", price: 45000, lessonCount: 7, accessDays: 60, instructor: "예시 강사 D", image: "img/course-28.webp",
    description: "자주 나오는 질문에 내 경험으로 답합니다. AI와 모의 면접을 하며 답을 짧고 분명하게 다듬습니다.",
    goals: ["질문의 의도를 파악한다", "1분 안에 답을 정리한다", "모의 면접으로 연습한다"],
    targets: ["면접에서 말이 길어지는 분", "면접이 오랜만인 분"] },
  { id: 29, title: "포트폴리오 만들기", category: "진로·취업", level: "중급", price: 69000, lessonCount: 8, accessDays: 120, instructor: "예시 강사 D", image: "img/course-29.webp",
    description: "흩어진 작업물을 한 권으로 묶습니다. 결과만이 아니라 맡은 역할과 과정까지 보여 줍니다.",
    goals: ["보여 줄 작업을 고른다", "역할과 과정을 설명한다", "온라인으로 공유한다"],
    targets: ["작업물은 있지만 정리가 안 된 분", "이직이나 출강을 준비하는 분"] },
  { id: 30, title: "온라인 강사로 시작하기", category: "진로·취업", level: "중급", price: 79000, lessonCount: 8, accessDays: 120, instructor: "예시 강사 D", image: "img/course-30.webp",
    description: "내가 아는 것을 강의로 바꿉니다. 주제 정하기부터 교안, 시범 강의까지 첫 강의를 준비합니다.",
    goals: ["가르칠 주제를 좁힌다", "학습 목표와 교안을 쓴다", "10분 시범 강의를 한다"],
    targets: ["경험을 나누고 싶은 분", "강의를 부업으로 준비하는 분"] },
  { id: 31, title: "나를 알리는 1인 브랜딩", category: "진로·취업", level: "초급", price: 55000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 D", image: "img/course-31.webp",
    description: "나를 한 문장으로 설명하고 같은 모습으로 꾸준히 보여 줍니다. 프로필과 콘텐츠 계획을 함께 만듭니다.",
    goals: ["나를 설명하는 한 문장을 만든다", "프로필을 통일한다", "한 달 콘텐츠 계획을 세운다"],
    targets: ["혼자 일을 시작한 분", "내 일을 알리고 싶은 분"] },
  { id: 32, title: "경력 전환 로드맵", category: "진로·취업", level: "초급", price: 49000, lessonCount: 7, accessDays: 90, instructor: "예시 강사 D", image: "img/course-32.webp",
    description: "하던 일에서 새로운 일로 옮겨 가는 길을 그립니다. 필요한 역량을 확인하고 석 달 계획을 세웁니다.",
    goals: ["관심 직무를 조사한다", "가진 역량과 필요한 역량을 비교한다", "석 달 실행 계획을 세운다"],
    targets: ["다른 분야로 옮기고 싶은 분", "쉬었다가 다시 일하려는 분"] }
];

// 차시(커리큘럼)
// videoUrl 에 영상 주소를 넣으면 학습 화면에서 바로 재생됩니다.
// 쓸 수 있는 주소: mp4·webm 파일 주소, 유튜브 주소, 비메오 주소
const LESSONS = [
  { id: 1, courseId: 1, order: 1, title: "생성형 AI는 무엇을 하나요", minutes: 20, isPreview: true, videoUrl: "" },
  { id: 2, courseId: 1, order: 2, title: "계정 만들고 화면 둘러보기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 3, courseId: 1, order: 3, title: "첫 질문 해 보기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 4, courseId: 1, order: 4, title: "답변을 이어서 다듬기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 5, courseId: 1, order: 5, title: "글 요약과 번역 맡기기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 6, courseId: 1, order: 6, title: "내 일상에 쓸 곳 찾기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 7, courseId: 2, order: 1, title: "스마트폰에 AI 앱 준비하기", minutes: 22, isPreview: true, videoUrl: "" },
  { id: 8, courseId: 2, order: 2, title: "말로 질문하는 방법", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 9, courseId: 2, order: 3, title: "사진을 보여 주고 물어보기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 10, courseId: 2, order: 4, title: "장보기와 요리에 쓰기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 11, courseId: 2, order: 5, title: "문자와 안부 인사 쓰기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 12, courseId: 2, order: 6, title: "나만의 질문 목록 만들기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 13, courseId: 3, order: 1, title: "답이 달라지는 이유", minutes: 18, isPreview: true, videoUrl: "" },
  { id: 14, courseId: 3, order: 2, title: "역할과 상황 알려 주기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 15, courseId: 3, order: 3, title: "조건을 분명하게 쓰기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 16, courseId: 3, order: 4, title: "출력 형식 정하기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 17, courseId: 3, order: 5, title: "예시를 넣어 맞추기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 18, courseId: 3, order: 6, title: "아쉬운 답 고쳐 묻기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 19, courseId: 3, order: 7, title: "긴 작업을 나누어 맡기기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 20, courseId: 3, order: 8, title: "내 프롬프트 노트 만들기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 21, courseId: 4, order: 1, title: "여행 조건 정리하기", minutes: 16, isPreview: true, videoUrl: "" },
  { id: 22, courseId: 4, order: 2, title: "첫 일정표 받아 보기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 23, courseId: 4, order: 3, title: "동선에 맞게 고치기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 24, courseId: 4, order: 4, title: "예산과 준비물 목록 만들기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 25, courseId: 4, order: 5, title: "틀린 정보 확인하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 26, courseId: 4, order: 6, title: "일정표 저장하고 나누기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 27, courseId: 5, order: 1, title: "AI는 왜 틀린 답을 할까요", minutes: 12, isPreview: true, videoUrl: "" },
  { id: 28, courseId: 5, order: 2, title: "사실과 의견 나누어 보기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 29, courseId: 5, order: 3, title: "출처 확인하는 세 단계", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 30, courseId: 5, order: 4, title: "입력하면 안 되는 정보", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 31, courseId: 5, order: 5, title: "저작권과 표시 방법", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 32, courseId: 5, order: 6, title: "가짜 이미지와 영상 살피기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 33, courseId: 5, order: 7, title: "나의 AI 사용 기준 만들기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 34, courseId: 6, order: 1, title: "글로 그림을 만드는 원리", minutes: 14, isPreview: true, videoUrl: "" },
  { id: 35, courseId: 6, order: 2, title: "장면 묘사의 기본 순서", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 36, courseId: 6, order: 3, title: "구도와 시점 바꾸기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 37, courseId: 6, order: 4, title: "빛과 색으로 분위기 내기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 38, courseId: 6, order: 5, title: "같은 그림체로 여러 장 만들기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 39, courseId: 6, order: 6, title: "마음에 안 드는 부분 고치기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 40, courseId: 6, order: 7, title: "비율 맞추어 저장하고 쓰기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 41, courseId: 7, order: 1, title: "챗봇이 할 일 정하기", minutes: 17, isPreview: true, videoUrl: "" },
  { id: 42, courseId: 7, order: 2, title: "질문과 답 모으기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 43, courseId: 7, order: 3, title: "자료 정리해서 넣기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 44, courseId: 7, order: 4, title: "말투와 규칙 정하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 45, courseId: 7, order: 5, title: "모르는 질문에 답하는 법", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 46, courseId: 7, order: 6, title: "여러 상황으로 시험하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 47, courseId: 7, order: 7, title: "공유하고 고쳐 나가기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 48, courseId: 7, order: 8, title: "내 챗봇 완성하기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 49, courseId: 8, order: 1, title: "바이브코딩이란 무엇인가요", minutes: 15, isPreview: true, videoUrl: "" },
  { id: 50, courseId: 8, order: 2, title: "만들 페이지 그려 보기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 51, courseId: 8, order: 3, title: "첫 화면 요청하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 52, courseId: 8, order: 4, title: "글과 사진 바꾸기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 53, courseId: 8, order: 5, title: "색과 글꼴 다듬기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 54, courseId: 8, order: 6, title: "오류를 AI와 함께 고치기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 55, courseId: 8, order: 7, title: "휴대폰 화면 맞추기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 56, courseId: 8, order: 8, title: "GitHub에 올려 공개하기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 57, courseId: 9, order: 1, title: "촬영 전 설정 점검하기", minutes: 20, isPreview: true, videoUrl: "" },
  { id: 58, courseId: 9, order: 2, title: "흔들리지 않게 잡는 법", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 59, courseId: 9, order: 3, title: "구도의 기본", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 60, courseId: 9, order: 4, title: "빛을 등지지 않기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 61, courseId: 9, order: 5, title: "소리를 또렷하게 담기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 62, courseId: 9, order: 6, title: "짧은 소개 영상 찍기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 63, courseId: 10, order: 1, title: "숏폼은 무엇이 다른가요", minutes: 22, isPreview: true, videoUrl: "" },
  { id: 64, courseId: 10, order: 2, title: "첫 장면 고르기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 65, courseId: 10, order: 3, title: "필요 없는 부분 자르기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 66, courseId: 10, order: 4, title: "읽기 쉬운 자막 넣기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 67, courseId: 10, order: 5, title: "음악과 효과음 맞추기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 68, courseId: 10, order: 6, title: "화면 전환 절제하기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 69, courseId: 10, order: 7, title: "표지 만들고 내보내기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 70, courseId: 11, order: 1, title: "좋은 카드뉴스의 공통점", minutes: 18, isPreview: true, videoUrl: "" },
  { id: 71, courseId: 11, order: 2, title: "여섯 장으로 이야기 나누기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 72, courseId: 11, order: 3, title: "한 장에 한 문장 쓰기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 73, courseId: 11, order: 4, title: "글자 크기와 여백", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 74, courseId: 11, order: 5, title: "색 두 가지로 통일하기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 75, courseId: 11, order: 6, title: "사진과 그림 고르기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 76, courseId: 11, order: 7, title: "완성하고 점검하기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 77, courseId: 12, order: 1, title: "포스터에 꼭 필요한 정보", minutes: 16, isPreview: true, videoUrl: "" },
  { id: 78, courseId: 12, order: 2, title: "눈에 띄는 제목 만들기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 79, courseId: 12, order: 3, title: "AI로 배경 이미지 만들기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 80, courseId: 12, order: 4, title: "글자와 그림 배치하기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 81, courseId: 12, order: 5, title: "잘못 나온 글자 고치기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 82, courseId: 12, order: 6, title: "인쇄용과 온라인용 저장하기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 83, courseId: 13, order: 1, title: "썸네일이 하는 일", minutes: 12, isPreview: true, videoUrl: "" },
  { id: 84, courseId: 13, order: 2, title: "핵심 단어 세 개 고르기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 85, courseId: 13, order: 3, title: "인물과 배경 나누기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 86, courseId: 13, order: 4, title: "글자를 또렷하게 만들기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 87, courseId: 13, order: 5, title: "시리즈 느낌 맞추기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 88, courseId: 13, order: 6, title: "작은 화면에서 확인하기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 89, courseId: 14, order: 1, title: "어떤 이야기를 할까요", minutes: 14, isPreview: true, videoUrl: "" },
  { id: 90, courseId: 14, order: 2, title: "프로그램 형식 정하기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 91, courseId: 14, order: 3, title: "말하듯 쓰는 대본", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 92, courseId: 14, order: 4, title: "조용한 녹음 환경 만들기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 93, courseId: 14, order: 5, title: "편하게 말하는 연습", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 94, courseId: 14, order: 6, title: "잡음 줄이고 자르기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 95, courseId: 14, order: 7, title: "첫 회 완성하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 96, courseId: 15, order: 1, title: "누가 읽을 글인가요", minutes: 17, isPreview: true, videoUrl: "" },
  { id: 97, courseId: 15, order: 2, title: "제목과 첫 문장 쓰기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 98, courseId: 15, order: 3, title: "글의 순서 잡기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 99, courseId: 15, order: 4, title: "글에 어울리는 사진 찍기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 100, courseId: 15, order: 5, title: "사진 고르고 배치하기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 101, courseId: 15, order: 6, title: "올리기 전에 점검하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 102, courseId: 16, order: 1, title: "기획이 먼저인 이유", minutes: 15, isPreview: true, videoUrl: "" },
  { id: 103, courseId: 16, order: 2, title: "누구에게 무엇을 전할까요", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 104, courseId: 16, order: 3, title: "한 문장으로 정리하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 105, courseId: 16, order: 4, title: "이야기의 처음과 끝", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 106, courseId: 16, order: 5, title: "장면 나누기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 107, courseId: 16, order: 6, title: "스토리보드 그리기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 108, courseId: 16, order: 7, title: "촬영 목록 만들기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 109, courseId: 16, order: 8, title: "기획안 완성하기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 110, courseId: 17, order: 1, title: "화면과 칸 이해하기", minutes: 20, isPreview: true, videoUrl: "" },
  { id: 111, courseId: 17, order: 2, title: "글자와 숫자 입력하기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 112, courseId: 17, order: 3, title: "보기 좋은 표 만들기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 113, courseId: 17, order: 4, title: "합계와 평균 구하기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 114, courseId: 17, order: 5, title: "정렬하고 골라 보기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 115, courseId: 17, order: 6, title: "나의 가계부 완성하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 116, courseId: 18, order: 1, title: "함수의 구조 이해하기", minutes: 22, isPreview: true, videoUrl: "" },
  { id: 117, courseId: 18, order: 2, title: "조건에 따라 답 바꾸기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 118, courseId: 18, order: 3, title: "조건에 맞는 값 세기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 119, courseId: 18, order: 4, title: "조건에 맞는 값 더하기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 120, courseId: 18, order: 5, title: "다른 표에서 값 찾아오기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 121, courseId: 18, order: 6, title: "날짜 계산하기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 122, courseId: 18, order: 7, title: "오류 찾아 고치기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 123, courseId: 18, order: 8, title: "자동 계산표 완성하기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 124, courseId: 19, order: 1, title: "메일의 목적 정하기", minutes: 18, isPreview: true, videoUrl: "" },
  { id: 125, courseId: 19, order: 2, title: "제목만 봐도 알 수 있게", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 126, courseId: 19, order: 3, title: "요청하는 메일 쓰기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 127, courseId: 19, order: 4, title: "정중하게 거절하기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 128, courseId: 19, order: 5, title: "사과와 후속 안내", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 129, courseId: 19, order: 6, title: "보내기 전 점검표", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 130, courseId: 20, order: 1, title: "발표의 결론부터 정하기", minutes: 16, isPreview: true, videoUrl: "" },
  { id: 131, courseId: 20, order: 2, title: "이야기 순서 짜기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 132, courseId: 20, order: 3, title: "한 장에 한 메시지", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 133, courseId: 20, order: 4, title: "글을 도표로 바꾸기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 134, courseId: 20, order: 5, title: "글꼴과 색 정하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 135, courseId: 20, order: 6, title: "AI로 초안 만들기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 136, courseId: 20, order: 7, title: "발표 연습하고 고치기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 137, courseId: 21, order: 1, title: "회의록에 꼭 필요한 것", minutes: 12, isPreview: true, videoUrl: "" },
  { id: 138, courseId: 21, order: 2, title: "녹음 전에 동의 구하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 139, courseId: 21, order: 3, title: "음성을 글로 바꾸기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 140, courseId: 21, order: 4, title: "AI로 요약하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 141, courseId: 21, order: 5, title: "결정과 할 일 나누기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 142, courseId: 21, order: 6, title: "확인하고 공유하기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 143, courseId: 22, order: 1, title: "숫자로 무엇을 말할까요", minutes: 14, isPreview: true, videoUrl: "" },
  { id: 144, courseId: 22, order: 2, title: "데이터 깔끔하게 정리하기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 145, courseId: 22, order: 3, title: "그래프 종류 고르기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 146, courseId: 22, order: 4, title: "비교를 보여 주는 그래프", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 147, courseId: 22, order: 5, title: "변화를 보여 주는 그래프", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 148, courseId: 22, order: 6, title: "오해를 부르는 그래프 고치기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 149, courseId: 22, order: 7, title: "숫자를 문장으로 풀기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 150, courseId: 22, order: 8, title: "한 장 보고서 완성하기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 151, courseId: 23, order: 1, title: "할 일 모두 꺼내기", minutes: 17, isPreview: true, videoUrl: "" },
  { id: 152, courseId: 23, order: 2, title: "작게 나누어 적기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 153, courseId: 23, order: 3, title: "중요한 일 고르기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 154, courseId: 23, order: 4, title: "달력에 시간 정하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 155, courseId: 23, order: 5, title: "알림과 반복 일정", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 156, courseId: 23, order: 6, title: "한 주 돌아보기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 157, courseId: 24, order: 1, title: "자동화할 업무 찾기", minutes: 15, isPreview: true, videoUrl: "" },
  { id: 158, courseId: 24, order: 2, title: "업무 순서 그려 보기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 159, courseId: 24, order: 3, title: "시작 조건 정하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 160, courseId: 24, order: 4, title: "앱과 앱 연결하기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 161, courseId: 24, order: 5, title: "설문 응답 자동 정리하기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 162, courseId: 24, order: 6, title: "알림 자동으로 보내기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 163, courseId: 24, order: 7, title: "오류 확인하고 고치기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 164, courseId: 24, order: 8, title: "나의 자동화 완성하기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 165, courseId: 25, order: 1, title: "지나온 경험 적어 보기", minutes: 20, isPreview: true, videoUrl: "" },
  { id: 166, courseId: 25, order: 2, title: "즐거웠던 일 고르기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 167, courseId: 25, order: 3, title: "잘해 낸 일 돌아보기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 168, courseId: 25, order: 4, title: "강점을 단어로 정하기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 169, courseId: 25, order: 5, title: "사례로 뒷받침하기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 170, courseId: 25, order: 6, title: "나를 소개하는 문장 쓰기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 171, courseId: 26, order: 1, title: "채용 공고 읽는 법", minutes: 22, isPreview: true, videoUrl: "" },
  { id: 172, courseId: 26, order: 2, title: "넣을 경력 고르기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 173, courseId: 26, order: 3, title: "한 일을 성과로 바꾸기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 174, courseId: 26, order: 4, title: "자격과 교육 정리하기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 175, courseId: 26, order: 5, title: "한 장으로 배치하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 176, courseId: 26, order: 6, title: "AI로 문장 다듬기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 177, courseId: 26, order: 7, title: "제출 전 점검하기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 178, courseId: 27, order: 1, title: "내 경험이 재료입니다", minutes: 18, isPreview: true, videoUrl: "" },
  { id: 179, courseId: 27, order: 2, title: "경험을 네 단계로 정리하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 180, courseId: 27, order: 3, title: "지원 동기 쓰기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 181, courseId: 27, order: 4, title: "AI를 편집자로 쓰기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 182, courseId: 27, order: 5, title: "사실과 다른 문장 고치기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 183, courseId: 27, order: 6, title: "내 말투로 바꾸기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 184, courseId: 27, order: 7, title: "글자 수 맞추기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 185, courseId: 27, order: 8, title: "최종본 완성하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 186, courseId: 28, order: 1, title: "면접관이 알고 싶은 것", minutes: 16, isPreview: true, videoUrl: "" },
  { id: 187, courseId: 28, order: 2, title: "1분 자기소개", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 188, courseId: 28, order: 3, title: "지원 동기 답하기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 189, courseId: 28, order: 4, title: "어려웠던 경험 말하기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 190, courseId: 28, order: 5, title: "예상 못 한 질문 대처", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 191, courseId: 28, order: 6, title: "AI와 모의 면접하기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 192, courseId: 28, order: 7, title: "화상 면접 준비하기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 193, courseId: 29, order: 1, title: "누구에게 보여 줄까요", minutes: 12, isPreview: true, videoUrl: "" },
  { id: 194, courseId: 29, order: 2, title: "작업물 고르기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 195, courseId: 29, order: 3, title: "한 작업을 설명하는 순서", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 196, courseId: 29, order: 4, title: "역할과 과정 쓰기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 197, courseId: 29, order: 5, title: "사진과 화면 정리하기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 198, courseId: 29, order: 6, title: "표지와 소개 만들기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 199, courseId: 29, order: 7, title: "온라인으로 공유하기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 200, courseId: 29, order: 8, title: "의견 듣고 고치기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 201, courseId: 30, order: 1, title: "무엇을 가르칠 수 있을까요", minutes: 14, isPreview: true, videoUrl: "" },
  { id: 202, courseId: 30, order: 2, title: "배우는 사람 떠올리기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 203, courseId: 30, order: 3, title: "학습 목표 쓰기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 204, courseId: 30, order: 4, title: "교안 한 장 만들기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 205, courseId: 30, order: 5, title: "실습 과제 설계하기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 206, courseId: 30, order: 6, title: "온라인 화면 준비하기", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 207, courseId: 30, order: 7, title: "10분 시범 강의하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 208, courseId: 30, order: 8, title: "강사 소개서 쓰기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 209, courseId: 31, order: 1, title: "브랜딩은 무엇인가요", minutes: 17, isPreview: true, videoUrl: "" },
  { id: 210, courseId: 31, order: 2, title: "나를 한 문장으로 말하기", minutes: 22, isPreview: false, videoUrl: "" },
  { id: 211, courseId: 31, order: 3, title: "누구에게 알릴까요", minutes: 12, isPreview: false, videoUrl: "" },
  { id: 212, courseId: 31, order: 4, title: "프로필 통일하기", minutes: 15, isPreview: false, videoUrl: "" },
  { id: 213, courseId: 31, order: 5, title: "이야깃거리 모으기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 214, courseId: 31, order: 6, title: "한 달 콘텐츠 계획", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 215, courseId: 31, order: 7, title: "꾸준히 이어 가는 방법", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 216, courseId: 32, order: 1, title: "지금 위치 확인하기", minutes: 15, isPreview: true, videoUrl: "" },
  { id: 217, courseId: 32, order: 2, title: "관심 직무 조사하기", minutes: 18, isPreview: false, videoUrl: "" },
  { id: 218, courseId: 32, order: 3, title: "이어지는 경험 찾기", minutes: 14, isPreview: false, videoUrl: "" },
  { id: 219, courseId: 32, order: 4, title: "부족한 역량 정하기", minutes: 20, isPreview: false, videoUrl: "" },
  { id: 220, courseId: 32, order: 5, title: "배울 순서 세우기", minutes: 16, isPreview: false, videoUrl: "" },
  { id: 221, courseId: 32, order: 6, title: "작게 먼저 해 보기", minutes: 17, isPreview: false, videoUrl: "" },
  { id: 222, courseId: 32, order: 7, title: "석 달 로드맵 완성하기", minutes: 22, isPreview: false, videoUrl: "" }
];

// 과제 (강의마다 1개)
const ASSIGNMENTS = [
  { id: 1, courseId: 1, title: "AI 첫 질문 기록", output: "질문과 답변 기록 1건", requirements: ["평소 궁금했던 것을 AI에게 묻고 답을 붙입니다", "이어서 물은 질문을 두 개 이상 적습니다", "도움이 된 점과 아쉬운 점을 적습니다"] },
  { id: 2, courseId: 2, title: "나의 생활 질문 목록", output: "질문 목록 10개", requirements: ["장보기, 길 찾기처럼 상황을 정합니다", "상황마다 말로 물을 질문을 적습니다", "직접 써 본 질문에 표시합니다"] },
  { id: 3, courseId: 3, title: "프롬프트 고쳐 쓰기", output: "수정 전후 프롬프트 1쌍", requirements: ["처음 쓴 프롬프트와 답을 적습니다", "역할, 상황, 조건, 형식을 넣어 고칩니다", "답이 어떻게 달라졌는지 비교합니다"] },
  { id: 4, courseId: 4, title: "1박 2일 여행 일정표", output: "날짜별 일정표 1부", requirements: ["인원과 예산 조건을 적습니다", "시간대별 동선을 넣습니다", "직접 확인한 운영 시간을 표시합니다"] },
  { id: 5, courseId: 5, title: "AI 답변 검증 기록", output: "검증 기록 1부", requirements: ["AI 답변 하나를 고릅니다", "출처를 두 곳 이상 찾아 비교합니다", "맞은 내용과 틀린 내용을 나눕니다"] },
  { id: 6, courseId: 6, title: "같은 그림체 이미지 3장", output: "이미지 3장과 프롬프트", requirements: ["한 가지 주제를 정합니다", "구도를 바꾸며 그림체를 유지합니다", "사용한 프롬프트를 함께 적습니다"] },
  { id: 7, courseId: 7, title: "챗봇 설계서", output: "설계서 1부와 시험 기록", requirements: ["챗봇의 역할과 답하지 않을 범위를 적습니다", "예상 질문과 답을 열 개 정리합니다", "시험하며 고친 내용을 적습니다"] },
  { id: 8, courseId: 8, title: "나를 소개하는 웹페이지", output: "공개한 페이지 주소", requirements: ["이름, 하는 일, 연락 방법을 넣습니다", "휴대폰 화면에서도 확인합니다", "AI에게 요청한 문장을 세 개 적습니다"] },
  { id: 9, courseId: 9, title: "30초 소개 영상", output: "영상 1편", requirements: ["소개할 물건이나 장소를 정합니다", "세 가지 구도로 촬영합니다", "소리가 또렷한지 확인합니다"] },
  { id: 10, courseId: 10, title: "세로 숏폼 1편", output: "1분 이내 영상 1편", requirements: ["첫 3초에 핵심 장면을 넣습니다", "모든 말에 자막을 넣습니다", "표지 이미지를 만듭니다"] },
  { id: 11, courseId: 11, title: "여섯 장 카드뉴스", output: "카드 6장", requirements: ["알릴 소식 하나를 정합니다", "한 장에 한 문장만 씁니다", "색을 두 가지로 맞춥니다"] },
  { id: 12, courseId: 12, title: "행사 홍보 포스터", output: "포스터 1장", requirements: ["일시, 장소, 대상, 신청 방법을 넣습니다", "AI로 만든 배경을 사용합니다", "잘못 나온 글자가 없는지 확인합니다"] },
  { id: 13, courseId: 13, title: "시리즈 썸네일 3장", output: "썸네일 3장", requirements: ["핵심 단어를 세 개 이하로 씁니다", "세 장의 형식을 맞춥니다", "작은 화면에서 읽히는지 확인합니다"] },
  { id: 14, courseId: 14, title: "첫 회 오디오", output: "5분 음성과 대본", requirements: ["주제와 듣는 사람을 정합니다", "말하듯 읽히는 대본을 씁니다", "잡음을 줄여 저장합니다"] },
  { id: 15, courseId: 15, title: "사진이 있는 블로그 글", output: "글 1편", requirements: ["읽는 사람을 한 줄로 적습니다", "소제목을 세 개 이상 씁니다", "직접 찍은 사진을 넣습니다"] },
  { id: 16, courseId: 16, title: "영상 기획안과 스토리보드", output: "기획안 1부와 장면 8개", requirements: ["전하고 싶은 한 문장을 씁니다", "장면을 순서대로 그립니다", "촬영에 필요한 것을 적습니다"] },
  { id: 17, courseId: 17, title: "한 달 가계부", output: "표 1개", requirements: ["날짜, 항목, 금액 칸을 만듭니다", "합계와 평균을 자동으로 구합니다", "항목별로 골라 봅니다"] },
  { id: 18, courseId: 18, title: "자동 계산표", output: "함수를 넣은 표 1개", requirements: ["조건에 맞는 값을 세거나 더합니다", "다른 표에서 값을 찾아옵니다", "사용한 함수를 설명합니다"] },
  { id: 19, courseId: 19, title: "상황별 업무 메일 3통", output: "메일 초안 3통", requirements: ["요청, 거절, 사과 메일을 씁니다", "제목만 봐도 용건이 보이게 합니다", "AI 초안에서 고친 부분을 표시합니다"] },
  { id: 20, courseId: 20, title: "5장 발표 자료", output: "발표 자료 5장", requirements: ["결론을 첫 장에 적습니다", "한 장에 한 메시지만 담습니다", "도표를 하나 이상 넣습니다"] },
  { id: 21, courseId: 21, title: "한 쪽 회의록", output: "회의록 1부", requirements: ["결정된 일과 할 일을 나눕니다", "담당자와 기한을 적습니다", "AI 요약에서 고친 내용을 표시합니다"] },
  { id: 22, courseId: 22, title: "한 장 데이터 보고서", output: "보고서 1장", requirements: ["전할 내용을 한 문장으로 씁니다", "알맞은 그래프를 고릅니다", "그 그래프를 고른 까닭을 적습니다"] },
  { id: 23, courseId: 23, title: "한 주 계획과 돌아보기", output: "주간 계획 1부", requirements: ["할 일을 작게 나눕니다", "달력에 시간을 정합니다", "끝난 일과 미룬 일을 돌아봅니다"] },
  { id: 24, courseId: 24, title: "자동화 흐름 1개", output: "흐름도와 실행 기록", requirements: ["반복하는 업무 하나를 고릅니다", "시작 조건과 할 일을 그립니다", "실행 결과와 오류를 적습니다"] },
  { id: 25, courseId: 25, title: "강점 소개문", output: "소개문 1편", requirements: ["기억나는 경험을 세 가지 적습니다", "강점을 단어 하나로 정합니다", "사례로 뒷받침합니다"] },
  { id: 26, courseId: 26, title: "한 장 이력서", output: "이력서 1장", requirements: ["채용 공고의 핵심 조건을 적습니다", "경력을 성과 중심으로 씁니다", "개인정보는 지우고 제출합니다"] },
  { id: 27, courseId: 27, title: "자기소개서 한 문항", output: "답변 1편", requirements: ["내 경험을 네 단계로 정리합니다", "AI에게 편집을 맡깁니다", "내 말투로 바꾼 부분을 표시합니다"] },
  { id: 28, courseId: 28, title: "1분 자기소개", output: "대본과 연습 기록", requirements: ["1분 안에 말할 대본을 씁니다", "세 번 이상 연습합니다", "고친 점을 적습니다"] },
  { id: 29, courseId: 29, title: "작업 하나 소개하기", output: "포트폴리오 2쪽", requirements: ["보여 줄 작업 하나를 고릅니다", "맡은 역할과 과정을 적습니다", "사진이나 화면을 넣습니다"] },
  { id: 30, courseId: 30, title: "10분 강의 교안", output: "교안 1부", requirements: ["배우는 사람과 학습 목표를 적습니다", "도입, 전개, 마무리로 나눕니다", "실습 활동을 하나 넣습니다"] },
  { id: 31, courseId: 31, title: "한 달 콘텐츠 계획", output: "프로필과 계획표 1부", requirements: ["나를 한 문장으로 소개합니다", "이야깃거리를 여덟 개 적습니다", "올릴 날짜를 정합니다"] },
  { id: 32, courseId: 32, title: "석 달 로드맵", output: "실행 계획 1부", requirements: ["옮기고 싶은 직무를 정합니다", "가진 역량과 필요한 역량을 비교합니다", "달마다 할 일을 적습니다"] }
];

// 과제 채점 기준(루브릭): 합계 100점
const RUBRIC = [
  { id: 1, name: "요구 사항", points: 40, description: "과제에서 요구한 내용을 모두 담았습니다" },
  { id: 2, name: "실제 활용", points: 30, description: "내 생활이나 업무에 바로 쓸 수 있습니다" },
  { id: 3, name: "완성도", points: 20, description: "읽는 사람이 쉽게 이해하도록 정리했습니다" },
  { id: 4, name: "돌아보기", points: 10, description: "잘된 점과 고칠 점을 스스로 적었습니다" }
];

// 자가진단 문항 (분류마다 2개)
const DIAGNOSTIC = [
  { id: 1, category: "AI 활용", text: "AI에게 질문하고 답변을 이어서 다듬을 수 있다" },
  { id: 2, category: "AI 활용", text: "역할, 상황, 형식을 넣어 프롬프트를 쓸 수 있다" },
  { id: 3, category: "미디어 제작", text: "스마트폰으로 찍은 영상을 자르고 자막을 넣을 수 있다" },
  { id: 4, category: "미디어 제작", text: "카드뉴스나 포스터를 직접 디자인할 수 있다" },
  { id: 5, category: "업무 생산성", text: "스프레드시트로 합계를 구하고 자료를 정렬할 수 있다" },
  { id: 6, category: "업무 생산성", text: "보고서나 발표 자료의 순서를 스스로 짤 수 있다" },
  { id: 7, category: "진로·취업", text: "내 강점을 사례와 함께 설명할 수 있다" },
  { id: 8, category: "진로·취업", text: "직무에 맞춰 이력서나 포트폴리오를 정리할 수 있다" }
];
const DIAGNOSTIC_ANSWERS = [
  { score: 0, label: "아직 어려워요" },
  { score: 1, label: "도움이 있으면 해요" },
  { score: 2, label: "혼자 할 수 있어요" }
];

// 프롬프트 점검 기준: words 가운데 하나라도 들어 있으면 통과
const PROMPT_CHECKS = [
  { id: 1, name: "역할", words: ["너는", "당신은", "역할", "전문가", "담당자야", "강사야", "입장에서"], tip: "AI가 맡을 역할을 적어 보세요. 예: 너는 10년 차 여행 플래너야." },
  { id: 2, name: "상황", words: ["나는", "저는", "우리", "상황", "때문에", "위해", "대상", "준비"], tip: "내가 누구이고 왜 필요한지 적어 보세요. 예: 나는 부모님과 갈 여행을 준비하고 있어." },
  { id: 3, name: "할 일", words: ["해줘", "해 줘", "알려", "만들어", "작성", "써줘", "써 줘", "정리", "추천", "요약", "번역", "고쳐"], tip: "무엇을 해 달라는지 동작으로 끝내세요. 예: 일정표를 만들어 줘." },
  { id: 4, name: "조건", words: ["조건", "이내", "이하", "이상", "까지", "빼고", "제외", "말고", "반드시", "예산", "말투", "쉬운"], tip: "분량, 말투, 넣지 말아야 할 것을 적어 보세요. 예: 하루 세 곳 이하로 해 줘." },
  { id: 5, name: "출력 형식", words: ["형식", "표로", "목록", "단계", "문장으로", "순서대로", "번호", "제목", "글자", "개로"], tip: "답의 모양을 정하세요. 예: 시간, 장소, 할 일을 표로 정리해 줘." }
];

// 커뮤니티 글 종류
const POST_KINDS = ["질문", "학습 기록", "결과물 나눔"];

// 이용 안내
const GUIDES = [
  { id: "about", title: "모두의배움은 어떤 곳인가요", sections: [
    { heading: "배워서 직접 만드는 온라인 강의", text: "처음 배우는 사람도 화면을 보며 따라 하고, 강의마다 결과물 하나를 완성합니다." },
    { heading: "강의를 마치면", list: ["배운 도구를 내 생활과 업무에 바로 씁니다", "강의마다 과제 하나를 직접 완성합니다", "채점 기준으로 내 결과물을 스스로 점검합니다", "진도율 100%가 되면 수료증을 받습니다"] },
    { heading: "이런 분께 맞습니다", list: ["AI와 디지털 활용을 처음 시작하는 분", "업무와 콘텐츠 제작 시간을 줄이고 싶은 분", "새로운 일을 준비하는 분"] }
  ] },
  { id: "how", title: "학습 순서와 수료 기준", sections: [
    { heading: "학습 순서", list: ["자가진단으로 시작할 난이도를 찾습니다", "1강 맛보기를 들어 보고 강의를 고릅니다", "내 강의실에서 차시를 순서대로 듣습니다", "과제를 제출하고 채점 기준으로 점검합니다"], ordered: true },
    { heading: "수료 기준", text: "모든 차시를 학습 완료로 표시하면 수료증이 나옵니다. 과제 제출은 수료 조건이 아니지만, 배운 내용을 내 것으로 만드는 가장 좋은 방법입니다." },
    { heading: "수강 기간", text: "강의마다 60일, 90일, 120일 가운데 하나로 정해져 있고 결제한 날부터 시작합니다. 남은 기간은 내 강의실에서 확인합니다." }
  ] },
  { id: "teachers", title: "강사 소개", teachers: true, sections: [] },
  { id: "trial", title: "체험용 사이트 안내", sections: [
    { heading: "실제 결제는 없습니다", text: "체험 결제는 주문 내역만 남깁니다. 카드 정보를 묻지 않습니다." },
    { heading: "기록은 이 브라우저에만 저장됩니다", text: "회원 정보, 학습 진도, 과제, 커뮤니티 글은 지금 쓰는 브라우저에만 남습니다. 다른 기기에서는 보이지 않고, 다른 사람에게도 보이지 않습니다. 인터넷 사용 기록을 지우면 함께 사라집니다." },
    { heading: "개인정보를 적지 마세요", text: "실제로 쓰는 비밀번호나 주민등록번호 같은 개인정보는 입력하지 마세요." }
  ] }
];

/* =====================================================================
   저장소 — 지금은 브라우저(localStorage)에 저장합니다.
   데이터베이스를 연결할 때는 이 db 부분만 바꾸면 됩니다.
   ===================================================================== */
const memory = {};
const db = {
  get(table, fallback) {
    try {
      const saved = localStorage.getItem("moum_" + table);
      if (saved !== null) return JSON.parse(saved);
    } catch (e) { /* 저장소를 쓸 수 없거나 값이 깨진 경우 */ }
    return table in memory ? memory[table] : fallback;
  },
  set(table, value) {
    memory[table] = value;
    try { localStorage.setItem("moum_" + table, JSON.stringify(value)); }
    catch (e) { toast("이 브라우저에서는 기록이 저장되지 않습니다. 시크릿 모드를 꺼 주세요."); }
  }
};
// members     { id, name, email, passwordHash, joinedAt }
// carts       { 회원번호 또는 "guest": [강의번호] }
// orders      { id, memberId, items: [{ courseId, title, price }], total, rate, point, orderedAt }
// enrollments { memberId, courseId, startedAt, expiresAt, lastLessonId, completedAt }
// progress    { memberId, lessonId, doneAt }
// points      { memberId, amount, reason, createdAt }

/* ---------- 도우미 ---------- */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const DAY = 24 * 60 * 60 * 1000;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => Number(n).toLocaleString("ko-KR");
const won = (n) => num(n) + "원";
const dateText = (t) => { const d = new Date(t); return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`; };
const courseOf = (id) => COURSES.find((c) => c.id === Number(id));
const lessonsOf = (id) => LESSONS.filter((l) => l.courseId === Number(id)).sort((a, b) => a.order - b.order);
const colorOf = (name) => CATEGORIES.find((c) => c.name === name).color;
const minutesOf = (id) => lessonsOf(id).reduce((sum, l) => sum + l.minutes, 0);
const go = (path) => { location.hash = "#" + path; };

// 체험용으로만 쓰는 간단한 변환입니다. 실제 서비스에서는 서버의 로그인 기능을 쓰세요.
function trialHash(text) {
  let h = 2166136261;
  for (const ch of "moum:" + text) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return (h >>> 0).toString(16);
}

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("on"), 3200);
}

/* ---------- 회원 · 등급 · 포인트 ---------- */
const me = () => db.get("members", []).find((m) => m.id === db.get("session", null)) || null;
const ordersOf = (memberId) => db.get("orders", []).filter((o) => o.memberId === memberId);
const pointOf = (memberId) => db.get("points", []).filter((p) => p.memberId === memberId).reduce((s, p) => s + p.amount, 0);
const paidOf = (memberId) => ordersOf(memberId).reduce((s, o) => s + o.total, 0);
const gradeFor = (total) => [...GRADES].reverse().find((g) => total >= g.minTotal);
const addPoint = (memberId, amount, reason) => db.set("points", [...db.get("points", []), { memberId, amount, reason, createdAt: Date.now() }]);

let afterLogin = null; // 로그인 뒤 돌아갈 화면
function requireLogin(path) {
  if (me()) return true;
  afterLogin = path;
  toast("로그인이 필요합니다.");
  location.replace("#/login");
  return false;
}

function enter(memberId) {
  db.set("session", memberId);
  // 로그인 전에 담은 강의를 내 장바구니로 옮깁니다. 수강 중인 강의는 뺍니다.
  const carts = db.get("carts", {});
  const merged = [...new Set([...(carts[memberId] || []), ...(carts.guest || [])])].filter((id) => !isActive(enrollmentOf(id)));
  db.set("carts", { ...carts, [memberId]: merged, guest: [] });
  const next = afterLogin || "/";
  afterLogin = null;
  go(next);
}

/* ---------- 수강 · 진도 ---------- */
const enrollmentOf = (courseId) => { const m = me(); return m && db.get("enrollments", []).find((e) => e.memberId === m.id && e.courseId === Number(courseId)); };
const isActive = (e) => Boolean(e) && e.expiresAt > Date.now();
const daysLeft = (e) => Math.max(0, Math.ceil((e.expiresAt - Date.now()) / DAY));
const doneIds = () => { const m = me(); return new Set(db.get("progress", []).filter((p) => m && p.memberId === m.id).map((p) => p.lessonId)); };
function rateOf(courseId) {
  const lessons = lessonsOf(courseId), done = doneIds();
  const count = lessons.filter((l) => done.has(l.id)).length;
  return { count, total: lessons.length, percent: Math.floor((count / lessons.length) * 100) };
}
function updateEnrollment(courseId, change) {
  const m = me();
  db.set("enrollments", db.get("enrollments", []).map((e) => (e.memberId === m.id && e.courseId === courseId ? { ...e, ...change } : e)));
}
// 이어보기: 마지막에 본 차시, 이미 끝냈다면 그다음 남은 차시
function resumeLesson(e) {
  const lessons = lessonsOf(e.courseId), done = doneIds();
  const start = Math.max(0, lessons.findIndex((l) => l.id === e.lastLessonId));
  return [...lessons.slice(start), ...lessons.slice(0, start)].find((l) => !done.has(l.id)) || lessons[start];
}

/* ---------- 장바구니 ---------- */
const cartKey = () => (me() ? me().id : "guest");
const cart = () => db.get("carts", {})[cartKey()] || [];
const setCart = (ids) => { db.set("carts", { ...db.get("carts", {}), [cartKey()]: ids }); renderHeader(); };
function addCart(id) {
  if (isActive(enrollmentOf(id))) { toast("이미 수강 중인 강의입니다. 내 강의실에서 이어서 들으세요."); return; }
  if (cart().includes(id)) { toast("이미 장바구니에 담은 강의입니다."); return; }
  setCart([...cart(), id]);
  toast("장바구니에 담았습니다.");
}

/* =====================================================================
   화면
   ===================================================================== */
function renderHeader() {
  const m = me();
  $("#cartCount").textContent = cart().length;
  $("#navMember").hidden = !m;
  $("#navLogin").hidden = Boolean(m);
  $("#navLogout").hidden = !m;
}

function cardHtml(c) {
  return `<article class="card">
    <img src="${c.image}" alt="" width="800" height="600" loading="lazy">
    <div class="tags"><span><i class="dot c-${colorOf(c.category)}"></i>${c.category}</span><span>${c.level}</span></div>
    <h3><a href="#/course/${c.id}">${esc(c.title)}</a></h3>
    <p class="meta">${c.lessonCount}차시, ${c.accessDays}일 수강</p>
    <p class="price">${won(c.price)}</p>
    ${isActive(enrollmentOf(c.id)) ? '<p class="own">수강 중</p>' : ""}
  </article>`;
}

/* 홈 */
function renderHome() {
  $("#homeCats").innerHTML = CATEGORIES.map((cat) => {
    const list = COURSES.filter((c) => c.category === cat.name);
    return `<article class="cat"><div class="cat-top"><i class="dot c-${cat.color}"></i><span>강의 ${list.length}개</span></div>
      <h3>${cat.name}</h3><p>${cat.summary}</p>
      <dl>${LEVELS.map((lv) => `<div><dt>${lv}</dt><dd>${list.filter((c) => c.level === lv).map((c) => `<a href="#/course/${c.id}">${esc(c.title)}</a>`).join("")}</dd></div>`).join("")}</dl>
      <a class="more" href="#/courses?cat=${encodeURIComponent(cat.name)}">${cat.name} 강의 보기</a></article>`;
  }).join("");
  $("#homeCourses").innerHTML = CATEGORIES.map((cat) => cardHtml(COURSES.find((c) => c.category === cat.name && c.level === LEVELS[0]))).join("");
  $("#gradeIntro").textContent = `가입하면 ${num(SIGNUP_POINT)}P를 드립니다. 누적 결제 금액이 늘면 등급과 적립률이 함께 올라갑니다.`;
  $("#homeGrades").innerHTML = GRADES.map((g) => `<li><b>${g.name}</b><strong>${g.rate}%</strong><small>${g.minTotal ? `누적 ${num(g.minTotal / 10000)}만 원부터` : "가입하면 바로"}</small></li>`).join("");
  renderHomeExtra();
}

/* 슬라이드: 6초마다 교차 */
const SLIDE_MS = 6000;
let slideNow = 0, slideTimer = null, slidePaused = false;
function showSlide(i) {
  const slides = $$(".slide");
  slideNow = (i + slides.length) % slides.length;
  slides.forEach((s, n) => { s.classList.toggle("is-on", n === slideNow); s.setAttribute("aria-hidden", n !== slideNow); });
  $$("#dots button").forEach((d, n) => (n === slideNow ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
}
function runSlides() {
  clearInterval(slideTimer);
  if (!slidePaused) slideTimer = setInterval(() => showSlide(slideNow + 1), SLIDE_MS);
}
function initSlides() {
  $("#dots").innerHTML = $$(".slide").map((_, i) => `<button type="button" aria-label="${i + 1}번째 슬라이드 보기"></button>`).join("");
  $$("#dots button").forEach((d, i) => d.addEventListener("click", () => { showSlide(i); runSlides(); }));
  $("#slidePause").addEventListener("click", (e) => {
    slidePaused = !slidePaused;
    e.currentTarget.textContent = slidePaused ? "재생" : "멈춤";
    e.currentTarget.setAttribute("aria-pressed", slidePaused);
    runSlides();
  });
  showSlide(0);
  runSlides();
}

/* 강의 목록 · 검색 · 필터 */
const filter = { q: "", cat: "", level: "" };
function filterUrl() {
  const p = new URLSearchParams();
  Object.entries(filter).forEach(([k, v]) => v && p.set(k, v));
  return "#/courses" + (p.toString() ? "?" + p : "");
}
function applyFilter(change) {
  Object.assign(filter, change);
  history.replaceState(null, "", filterUrl());
  renderCourses();
}
function renderCourses() {
  const chip = (key, value, label, color) => `<button type="button" data-filter="${key}" data-value="${value}" aria-pressed="${filter[key] === value}">${color ? `<i class="dot c-${color}"></i>` : ""}${label}</button>`;
  $("#catChips").innerHTML = chip("cat", "", "전체 분류") + CATEGORIES.map((c) => chip("cat", c.name, c.name, c.color)).join("");
  $("#levelChips").innerHTML = chip("level", "", "전체 난이도") + LEVELS.map((l) => chip("level", l, l)).join("");
  const words = filter.q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = COURSES.filter((c) => {
    const text = [c.title, c.category, c.level, c.description, ...lessonsOf(c.id).map((l) => l.title)].join(" ").toLowerCase();
    return (!filter.cat || c.category === filter.cat) && (!filter.level || c.level === filter.level) && words.every((w) => text.includes(w));
  });
  $("#courseCount").textContent = `강의 ${list.length}개`;
  $("#courseList").innerHTML = list.length ? list.map(cardHtml).join("")
    : `<div class="empty"><p>조건에 맞는 강의가 없습니다. 검색어를 줄이거나 필터를 풀어 보세요.</p><button class="btn" type="button" data-act="reset">조건 모두 지우기</button></div>`;
}

/* 강의 상세 */
function renderCourse(id) {
  const c = courseOf(id);
  if (!c) return notFound("#courseDetail");
  const lessons = lessonsOf(c.id), e = enrollmentOf(c.id), teacher = INSTRUCTORS.find((t) => t.name === c.instructor);
  const preview = lessons.find((l) => l.isPreview);
  let actions;
  if (isActive(e)) actions = `<a class="btn btn-full" href="#/learn/${resumeLesson(e).id}">이어서 학습하기</a><p class="msg">수강 중인 강의입니다. ${daysLeft(e)}일 남았습니다.</p>`;
  else if (cart().includes(c.id)) actions = `<a class="btn btn-full" href="#/cart">장바구니 보기</a><p class="msg">이미 장바구니에 담은 강의입니다.</p>`;
  else actions = `<button class="btn btn-full" type="button" data-act="add" data-id="${c.id}">장바구니에 담기</button>${e ? '<p class="msg">수강 기간이 끝난 강의입니다. 다시 결제하면 학습 기록이 이어집니다.</p>' : ""}`;
  document.title = c.title + " | 모두의배움";
  $("#courseDetail").innerHTML = `
    <p class="crumb"><a href="#/courses">전체 강의</a> &gt; <a href="#/courses?cat=${encodeURIComponent(c.category)}">${c.category}</a></p>
    <div class="detail">
      <div>
        <img class="detail-img" src="${c.image}" alt="${esc(c.title)} 강의 대표 그림" width="800" height="600">
        <div class="tags"><span><i class="dot c-${colorOf(c.category)}"></i>${c.category}</span><span>${c.level}</span></div>
        <h1>${esc(c.title)}</h1>
        <p class="lead">${esc(c.description)}</p>
        <section><h2>학습 목표</h2><ul class="checks">${c.goals.map((g) => `<li>${esc(g)}</li>`).join("")}</ul></section>
        <section><h2>이런 분께 추천합니다</h2><ul class="checks">${c.targets.map((g) => `<li>${esc(g)}</li>`).join("")}</ul></section>
        <section><h2>커리큘럼</h2><ol class="lessons">${lessons.map((l) => `<li><span class="n">${l.order}강</span><span class="t">${esc(l.title)}</span>${l.isPreview ? `<a href="#/preview/${l.id}">맛보기</a>` : ""}<span class="m">${l.minutes}분</span></li>`).join("")}</ol></section>
        <section><h2>실습 과제</h2>${ASSIGNMENTS.filter((a) => a.courseId === c.id).map((a) => `<div class="teacher"><b>${esc(a.title)}</b><p>제출할 결과물: ${esc(a.output)}</p><a href="#/assignments/${a.id}">과제와 채점 기준 보기</a></div>`).join("")}</section>
        <section><h2>강사 소개</h2><div class="teacher"><b>${esc(teacher.name)}</b><span class="badge">예시</span><p>${esc(teacher.bio)}</p></div></section>
      </div>
      <aside class="buy" aria-label="수강 신청">
        <p class="price">${won(c.price)}</p>
        <dl>
          <div class="row"><dt>수강 기간</dt><dd>결제일부터 ${c.accessDays}일</dd></div>
          <div class="row"><dt>구성</dt><dd>${lessons.length}차시, 총 ${minutesOf(c.id)}분</dd></div>
          <div class="row"><dt>난이도</dt><dd>${c.level}</dd></div>
          <div class="row"><dt>강사</dt><dd>${esc(c.instructor)}</dd></div>
        </dl>
        ${actions}
        <a class="btn btn-line btn-full" style="margin-top:10px" href="#/preview/${preview.id}">1강 맛보기</a>
      </aside>
    </div>`;
}

/* 장바구니 */
const emptyBox = (text, href, label) => `<div class="empty"><p>${text}</p><a class="btn" href="${href}">${label}</a></div>`;
function itemsHtml(list, removable) {
  return `<ul class="items">${list.map((c) => `<li><img src="${c.image}" alt="" width="800" height="600">
    <div><h2><a href="#/course/${c.id}">${esc(c.title)}</a></h2><p>${c.lessonCount}차시, ${c.accessDays}일 수강</p></div>
    <div class="end"><p class="price" style="color:var(--ink);font-size:20px">${won(c.price)}</p>${removable ? `<button class="text-btn" type="button" data-act="remove" data-id="${c.id}" aria-label="${esc(c.title)} 삭제">삭제</button>` : ""}</div></li>`).join("")}</ul>`;
}
const cartCourses = () => cart().map(courseOf).filter(Boolean);
const totalOf = (list) => list.reduce((s, c) => s + c.price, 0);
function renderCart() {
  const list = cartCourses();
  $("#cartBody").innerHTML = !list.length ? emptyBox("장바구니가 비어 있습니다. 배우고 싶은 강의를 담아 보세요.", "#/courses", "전체 강의 보기")
    : `${itemsHtml(list, true)}
      <div class="sum"><div class="row"><span>담은 강의</span><b>${list.length}개</b></div><div class="row total"><span>합계</span><span id="cartTotal">${won(totalOf(list))}</span></div></div>
      <div class="actions"><a class="btn" href="#/checkout">체험 결제하기</a><a class="btn btn-line" href="#/courses">강의 더 보기</a></div>`;
}

/* 체험 결제 */
function renderCheckout() {
  if (!requireLogin("/checkout")) return;
  const m = me(), list = cartCourses(), total = totalOf(list), grade = gradeFor(paidOf(m.id));
  $("#checkoutBody").innerHTML = !list.length ? emptyBox("결제할 강의가 없습니다.", "#/courses", "전체 강의 보기")
    : `<p class="notice"><b>실제 결제는 이루어지지 않습니다.</b> 주문 내역만 남고, 강의는 내 강의실에 바로 추가됩니다. 카드 정보도 입력하지 않습니다.</p>
      ${itemsHtml(list, false)}
      <div class="sum">
        <div class="row"><span>주문하는 사람</span><b>${esc(m.name)}</b></div>
        <div class="row"><span>${grade.name} 등급 ${grade.rate}% 적립</span><b>${num(Math.floor(total * grade.rate / 100))}P</b></div>
        <div class="row total"><span>체험 결제 금액</span><span>${won(total)}</span></div>
      </div>
      <div class="actions"><button class="btn" type="button" data-act="pay">${won(total)} 체험 결제하기</button><a class="btn btn-line" href="#/cart">장바구니로 돌아가기</a></div>`;
}
function pay() {
  const m = me(), list = cartCourses().filter((c) => !isActive(enrollmentOf(c.id)));
  if (!m || !list.length) return renderCheckout();
  const total = totalOf(list), before = gradeFor(paidOf(m.id)), point = Math.floor(total * before.rate / 100), now = Date.now();
  const orders = db.get("orders", []);
  const order = { id: orders.reduce((max, o) => Math.max(max, o.id), 1000) + 1, memberId: m.id, items: list.map((c) => ({ courseId: c.id, title: c.title, price: c.price })), total, rate: before.rate, point, orderedAt: now };
  db.set("orders", [...orders, order]);
  addPoint(m.id, point, `주문 ${order.id} 적립 (${before.rate}%)`);
  const ids = list.map((c) => c.id), all = db.get("enrollments", []);
  const mine = (e) => e.memberId === m.id && ids.includes(e.courseId);
  db.set("enrollments", [...all.filter((e) => !mine(e)), ...list.map((c) => {
    const old = all.find((e) => mine(e) && e.courseId === c.id);
    return { memberId: m.id, courseId: c.id, startedAt: now, expiresAt: now + c.accessDays * DAY, lastLessonId: old ? old.lastLessonId : null, completedAt: old ? old.completedAt : null };
  })]);
  setCart([]);
  go("/done/" + order.id);
}
function renderDone(id) {
  if (!requireLogin("/mypage")) return;
  const m = me(), o = ordersOf(m.id).find((x) => x.id === Number(id));
  if (!o) return notFound("#doneBody");
  const grade = gradeFor(paidOf(m.id));
  $("#doneBody").innerHTML = `<h1 class="title">체험 결제가 끝났습니다</h1>
    <p>강의 ${o.items.length}개를 내 강의실에 추가했습니다. 지금 바로 들을 수 있습니다.</p>
    <div class="sum"><div class="row"><span>주문 번호</span><b>${o.id}</b></div><div class="row"><span>적립 포인트</span><b>${num(o.point)}P</b></div><div class="row"><span>현재 등급</span><b>${grade.name} (${grade.rate}%)</b></div><div class="row total"><span>체험 결제 금액</span><span>${won(o.total)}</span></div></div>
    <div class="actions"><a class="btn" href="#/classroom">내 강의실 가기</a><a class="btn btn-line" href="#/mypage">주문 내역 보기</a></div>`;
}

/* 마이페이지 */
function renderMypage() {
  if (!requireLogin("/mypage")) return;
  const m = me(), paid = paidOf(m.id), grade = gradeFor(paid), next = GRADES.find((g) => g.minTotal > paid);
  const newest = (a, b) => b - a;
  const orders = ordersOf(m.id).sort((a, b) => newest(a.id, b.id));
  const points = db.get("points", []).filter((p) => p.memberId === m.id).reverse();
  $("#mypageBody").innerHTML = `<h1 class="title">마이페이지</h1>
    <div class="my-top">
      <div><h2>회원 정보</h2><strong>${esc(m.name)}</strong><p>${esc(m.email)}</p><p>${dateText(m.joinedAt)} 가입</p></div>
      <div><h2>회원 등급</h2><strong>${grade.name}</strong><p>결제 금액의 ${grade.rate}% 적립</p><p>누적 결제 ${won(paid)}${next ? `, ${next.name} 등급까지 ${won(next.minTotal - paid)}` : ", 가장 높은 등급입니다"}</p></div>
      <div><h2>포인트</h2><strong>${num(pointOf(m.id))}P</strong><p>가입 축하와 결제로 모은 포인트입니다.</p></div>
    </div>
    <h2 class="sub">주문 내역</h2>
    ${orders.length ? orders.map((o) => `<article class="order"><header><span>주문 ${o.id}</span><span>${dateText(o.orderedAt)}</span></header>
      <ul>${o.items.map((i) => `<li class="row"><a href="#/course/${i.courseId}">${esc(i.title)}</a><span>${won(i.price)}</span></li>`).join("")}</ul>
      <footer><span>체험 결제 <b>${won(o.total)}</b></span><span>${num(o.point)}P 적립 (${o.rate}%)</span></footer></article>`).join("") : emptyBox("아직 주문 내역이 없습니다.", "#/courses", "전체 강의 보기")}
    <h2 class="sub">포인트 내역</h2>
    <ul class="points">${points.map((p) => `<li><span>${esc(p.reason)}</span><span>${dateText(p.createdAt)} <b>+${num(p.amount)}P</b></span></li>`).join("")}</ul>`;
}

/* 내 강의실 */
function renderClassroom() {
  if (!requireLogin("/classroom")) return;
  const m = me(), list = db.get("enrollments", []).filter((e) => e.memberId === m.id).sort((a, b) => b.startedAt - a.startedAt);
  $("#classroomIntro").textContent = `${m.name} 님의 강의 ${list.length}개`;
  $("#classroomBody").innerHTML = !list.length ? emptyBox("수강 중인 강의가 없습니다. 1강 맛보기부터 들어 보세요.", "#/courses", "전체 강의 보기")
    : list.map((e) => {
      const c = courseOf(e.courseId), r = rateOf(c.id), active = isActive(e);
      return `<article class="room"><img src="${c.image}" alt="" width="800" height="600">
        <div><h2>${esc(c.title)}</h2>
          <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r.percent}" aria-label="진도율"><i style="width:${r.percent}%"></i></div>
          <p><b style="color:var(--ink)">진도율 ${r.percent}%</b> (${r.total}차시 중 ${r.count}차시 완료)</p>
          <p>${active ? `남은 수강 기간 ${daysLeft(e)}일, ${dateText(e.expiresAt)}까지` : "수강 기간이 끝났습니다"}</p>
          <p>${ASSIGNMENTS.filter((a) => a.courseId === c.id).map((a) => { const s = submissionOf(a.id); return `<a href="#/assignments/${a.id}">과제: ${esc(a.title)}</a> ${s ? `제출 완료, ${s.total}점` : "미제출"}`; }).join("")}</p></div>
        <div class="actions">${active ? `<a class="btn" href="#/learn/${resumeLesson(e).id}">${r.percent === 100 ? "다시 보기" : r.count || e.lastLessonId ? "이어보기" : "학습 시작"}</a>` : `<a class="btn" href="#/course/${c.id}">다시 신청하기</a>`}
          ${r.percent === 100 ? `<a class="btn btn-line" href="#/certificate/${c.id}">수료증 보기</a>` : ""}</div></article>`;
    }).join("");
}

/* 학습 화면 */
function stageHtml(c, l) {
  const url = (l.videoUrl || "").trim();
  if (/^(https?:\/\/|[\w./-]+$)/i.test(url)) {
    const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{6,})/);
    const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    const embed = yt ? "https://www.youtube.com/embed/" + yt[1] : vm ? "https://player.vimeo.com/video/" + vm[1] : "";
    if (embed) return `<div class="stage"><iframe src="${embed}" title="${esc(l.title)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>`;
    return `<div class="stage"><video src="${esc(url)}" poster="${c.image}" controls playsinline></video></div>`;
  }
  return `<div class="stage"><img src="${c.image}" alt="" width="800" height="600"><div class="cap"><span>${l.order}강</span><b>${esc(l.title)}</b><small>강의 영상은 준비 중입니다.</small></div></div>`;
}
function renderLearn(id, preview) {
  const l = LESSONS.find((x) => x.id === Number(id)), c = l && courseOf(l.courseId);
  if (!l || (preview && !l.isPreview)) return notFound("#learnBody");
  document.title = l.title + " | 모두의배움";
  const lessons = lessonsOf(c.id);
  if (preview) {
    const e = enrollmentOf(c.id);
    $("#learnBody").innerHTML = `<p class="crumb"><a href="#/course/${c.id}">${esc(c.title)}</a> &gt; 맛보기</p>
      <div class="learn"><div>${stageHtml(c, l)}<h1>${l.order}강. ${esc(l.title)}</h1><p>${l.minutes}분</p></div>
      <aside class="side"><h2>다음 차시도 궁금하다면</h2><p>수강 신청을 하면 ${lessons.length}차시를 ${c.accessDays}일 동안 들을 수 있습니다.</p>
        <div class="actions">${isActive(e) ? `<a class="btn" href="#/learn/${l.id}">내 강의실에서 듣기</a>` : `<button class="btn" type="button" data-act="add" data-id="${c.id}">장바구니에 담기</button>`}<a class="btn btn-line" href="#/course/${c.id}">강의 소개로 돌아가기</a></div></aside></div>`;
    return;
  }
  if (!requireLogin("/learn/" + l.id)) return;
  const e = enrollmentOf(c.id);
  if (!isActive(e)) {
    $("#learnBody").innerHTML = `<h1 class="title">${esc(c.title)}</h1>` + emptyBox(e ? "수강 기간이 끝났습니다. 다시 신청하면 이어서 들을 수 있습니다." : "수강 신청한 뒤에 들을 수 있는 차시입니다.", "#/course/" + c.id, "강의 소개 보기");
    return;
  }
  updateEnrollment(c.id, { lastLessonId: l.id });
  const done = doneIds(), r = rateOf(c.id), i = lessons.indexOf(l), prev = lessons[i - 1], next = lessons[i + 1];
  $("#learnBody").innerHTML = `<p class="crumb"><a href="#/classroom">내 강의실</a> &gt; ${esc(c.title)}</p>
    <div class="learn learn-toc"><div>${stageHtml(c, l)}
      <h1>${l.order}강. ${esc(l.title)}</h1><p>${l.minutes}분</p>
      <div class="actions">${done.has(l.id) ? `<button class="btn btn-line" type="button" data-act="undo" data-id="${l.id}">학습 완료 취소</button>` : `<button class="btn" type="button" data-act="complete" data-id="${l.id}">학습 완료</button>`}
        ${prev ? `<a class="btn btn-line" href="#/learn/${prev.id}">이전 차시</a>` : ""}${next ? `<a class="btn btn-line" href="#/learn/${next.id}">다음 차시</a>` : ""}<a class="btn btn-line" href="#/assignments/${ASSIGNMENTS.find((a) => a.courseId === c.id).id}">과제 보기</a></div></div>
    <aside class="side"><h2>${esc(c.title)}</h2>
      <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r.percent}" aria-label="진도율"><i style="width:${r.percent}%"></i></div>
      <p>진도율 <b id="learnRate">${r.percent}%</b>, 남은 수강 기간 ${daysLeft(e)}일</p>
      ${r.percent === 100 ? `<div class="actions"><a class="btn btn-full" href="#/certificate/${c.id}">수료증 보기</a></div>` : ""}
      <ol>${lessons.map((x) => `<li><a href="#/learn/${x.id}" ${x.id === l.id ? 'aria-current="true"' : ""}><span>${x.order}강</span><span class="t">${esc(x.title)}</span><span class="st ${done.has(x.id) ? "ok" : ""}">${done.has(x.id) ? "완료" : x.minutes + "분"}</span></a></li>`).join("")}</ol></aside></div>`;
}
function setDone(lessonId, isDone) {
  const m = me(), l = LESSONS.find((x) => x.id === lessonId);
  if (!m || !isActive(enrollmentOf(l.courseId))) return route();
  const rest = db.get("progress", []).filter((p) => !(p.memberId === m.id && p.lessonId === lessonId));
  db.set("progress", isDone ? [...rest, { memberId: m.id, lessonId, doneAt: Date.now() }] : rest);
  const finished = rateOf(l.courseId).percent === 100;
  updateEnrollment(l.courseId, { completedAt: finished ? enrollmentOf(l.courseId).completedAt || Date.now() : null });
  renderLearn(lessonId, false);
  toast(finished ? "모든 차시를 마쳤습니다. 수료증을 확인하세요." : isDone ? "학습 완료로 표시했습니다." : "학습 완료를 취소했습니다.");
}

/* 수료증 */
function renderCertificate(id) {
  if (!requireLogin("/certificate/" + id)) return;
  const c = courseOf(id), e = c && enrollmentOf(id);
  if (!e) return notFound("#certBody");
  if (rateOf(c.id).percent < 100 || !e.completedAt) {
    $("#certBody").innerHTML = `<h1 class="title">수료증</h1>` + emptyBox(`진도율 100%가 되면 수료증이 나옵니다. 지금은 ${rateOf(c.id).percent}%입니다.`, "#/classroom", "내 강의실 가기");
    return;
  }
  $("#certBody").innerHTML = `<article class="cert"><img src="img/logo.svg" alt="" width="80" height="72"><h1>수료증</h1>
    <p class="who">${esc(me().name)}</p><p>위 사람은 모두의배움 온라인 강의</p><p class="what">${esc(c.title)}</p><p>${c.lessonCount}차시 과정을 모두 마쳤기에 이 수료증을 드립니다.</p>
    <p class="when">수료일 ${dateText(e.completedAt)}</p><p class="by">모두의배움</p><p class="ex">체험용 사이트에서 만든 수료증입니다.</p></article>
    <div class="actions no-print"><button class="btn" type="button" data-act="print">인쇄하기</button><a class="btn btn-line" href="#/classroom">내 강의실 가기</a></div>`;
}

const notFound = (box) => { $(box).innerHTML = `<h1 class="title">찾는 내용이 없습니다</h1>` + emptyBox("주소가 바뀌었거나 없는 화면입니다.", "#/courses", "전체 강의 보기"); };


/* =====================================================================
   학습 지원: 차시 펼쳐 보기 · 자가진단 · 과제 · 프롬프트 연습 · 커뮤니티 · 이용 안내
   ===================================================================== */
// diagnostics { 회원번호 또는 "guest": { answers, interest, doneAt } }
// submissions { memberId, assignmentId, text, link, scores, total, submittedAt }
// posts       { id, memberId, author, kind, title, body, createdAt }
// comments    { id, postId, memberId, author, body, createdAt }

/* 첫 화면: 한 차시씩 펼쳐 보기 */
let pickCourse = 1, pickOrder = 1;
function renderPicker() {
  const c = courseOf(pickCourse), lessons = lessonsOf(c.id), l = lessons[pickOrder - 1];
  $("#picker").innerHTML = `
    <div class="picker-text">
      <h2><span>강의에서</span> 한 차시를 펼쳐 보세요</h2>
      <label class="pick-course">강의 고르기<select id="pickCourse">${CATEGORIES.map((g) => `<optgroup label="${g.name}">${COURSES.filter((x) => x.category === g.name).map((x) => `<option value="${x.id}" ${x.id === c.id ? "selected" : ""}>${esc(x.title)}</option>`).join("")}</optgroup>`).join("")}</select></label>
      <div class="pick-bar"><button type="button" data-act="pick-prev" ${pickOrder === 1 ? "disabled" : ""}>이전 차시</button><b aria-live="polite">${lessons.length}차시 중 ${pickOrder}강</b><button type="button" data-act="pick-next" ${pickOrder === lessons.length ? "disabled" : ""}>다음 차시</button></div>
      <ol class="pick-list">${lessons.map((x) => `<li ${x === l ? 'aria-current="true"' : ""}><button type="button" data-act="pick" data-id="${x.order}"><span>${x.order}강</span>${esc(x.title)}<small>${x.minutes}분</small></button></li>`).join("")}</ol>
      <div class="actions">${l.isPreview ? `<a class="btn" href="#/preview/${l.id}">1강 맛보기</a>` : ""}<a class="btn ${l.isPreview ? "btn-line" : ""}" href="#/course/${c.id}">강의 자세히 보기</a></div>
    </div>
    <img src="${c.image}" alt="${esc(c.title)} 강의 대표 그림" width="800" height="600">`;
}

function renderHomeExtra() {
  const hours = Math.floor(LESSONS.reduce((s, l) => s + l.minutes, 0) / 60);
  $("#stats").innerHTML = [[COURSES.length, "개", "전체 강의"], [CATEGORIES.length, "개", "분류"], [LESSONS.length, "차시", "커리큘럼"], [hours, "시간", "총 학습 시간"], [ASSIGNMENTS.length, "개", "실습 과제"], [LESSONS.filter((l) => l.isPreview).length, "강", "무료 맛보기"]]
    .map(([n, unit, label]) => `<li><strong>${n}<small>${unit}</small></strong>${label}</li>`).join("");
  renderPicker();
  $("#homeWorks").innerHTML = CATEGORIES.flatMap((g) => COURSES.filter((c) => c.category === g.name).slice(-2)).map((c) => {
    const a = ASSIGNMENTS.find((x) => x.courseId === c.id);
    return `<li><a href="#/assignments/${a.id}"><i class="dot c-${colorOf(c.category)}"></i><b>${esc(a.title)}</b><span>${esc(a.output)}</span></a></li>`;
  }).join("");
}

/* 자가진단 */
const levelByScore = (s) => (s <= 1 ? LEVELS[0] : s <= 3 ? LEVELS[1] : LEVELS[2]);
const savedDiagnosis = () => db.get("diagnostics", {})[cartKey()];
function diagnose(d) {
  const scores = CATEGORIES.map((g) => ({ ...g, score: DIAGNOSTIC.filter((q) => q.category === g.name).reduce((s, q) => s + d.answers[q.id], 0) }));
  const main = scores.find((s) => s.name === d.interest);
  const weak = scores.filter((s) => s !== main).sort((a, b) => a.score - b.score)[0];
  const open = COURSES.filter((c) => !isActive(enrollmentOf(c.id)));
  const near = (g) => { const want = LEVELS.indexOf(levelByScore(g.score)); return open.filter((c) => c.category === g.name).sort((a, b) => Math.abs(LEVELS.indexOf(a.level) - want) - Math.abs(LEVELS.indexOf(b.level) - want) || a.id - b.id); };
  const first = near(main).slice(0, 3);
  return { scores, main, weak, courses: [...first, ...near(weak).slice(0, 4 - first.length)] };
}
function renderDiagnostic() {
  const d = savedDiagnosis();
  if (d) {
    const r = diagnose(d);
    $("#diagnosticBody").innerHTML = `<div class="result"><h2>${r.main.name}, <b>${levelByScore(r.main.score)}</b>부터 시작하세요</h2>
      <p>${dateText(d.doneAt)}에 진단한 결과입니다. 스스로 답한 내용을 바탕으로 한 추천이니 참고로 활용하세요.</p>
      <ul class="levels">${r.scores.map((s) => `<li><span>${s.name}</span><div class="bar"><i style="width:${s.score * 25}%"></i></div><b>${levelByScore(s.score)}</b></li>`).join("")}</ul>
      <button class="btn btn-line" type="button" data-act="rediagnose">다시 진단하기</button></div>
      <h2 class="sub">추천 강의</h2><p class="count">관심 분류인 ${r.main.name}에서 고르고, 가장 낮게 나온 ${r.weak.name} 강의를 더했습니다.</p>
      <div class="cards">${r.courses.map(cardHtml).join("")}</div>`;
    return;
  }
  $("#diagnosticBody").innerHTML = `<form id="diagnosticForm" novalidate>
    <ol class="questions">${DIAGNOSTIC.map((q) => `<li><fieldset><legend>${q.id}. ${esc(q.text)}</legend><div class="opts">${DIAGNOSTIC_ANSWERS.map((a) => `<label><input type="radio" name="q${q.id}" value="${a.score}"><span>${a.label}</span></label>`).join("")}</div></fieldset></li>`).join("")}
      <li><fieldset><legend>${DIAGNOSTIC.length + 1}. 지금 가장 배우고 싶은 분류는 무엇인가요?</legend><div class="opts">${CATEGORIES.map((g) => `<label><input type="radio" name="interest" value="${g.name}"><span>${g.name}</span></label>`).join("")}</div></fieldset></li></ol>
    <p class="error" role="alert"></p><button class="btn" type="submit">결과 보기</button></form>`;
}

/* 과제 */
const submissionOf = (id) => { const m = me(); return m && db.get("submissions", []).find((s) => s.memberId === m.id && s.assignmentId === id); };
let workCat = "";
function renderAssignments(id) {
  const a = id && ASSIGNMENTS.find((x) => x.id === Number(id));
  if (id && !a) return notFound("#assignmentsBody");
  if (!a) {
    $("#assignmentsBody").innerHTML = `<div class="chips" role="group" aria-label="분류">${[["", "전체 분류"], ...CATEGORIES.map((g) => [g.name, g.name])].map(([v, t]) => `<button type="button" data-act="work-cat" data-value="${v}" aria-pressed="${workCat === v}">${t}</button>`).join("")}</div>
      <ul class="works">${ASSIGNMENTS.filter((x) => !workCat || courseOf(x.courseId).category === workCat).map((x) => { const c = courseOf(x.courseId), s = submissionOf(x.id); return `<li><a href="#/assignments/${x.id}"><i class="dot c-${colorOf(c.category)}"></i><b>${esc(x.title)}</b><span>${esc(x.output)}</span><small>${s ? `<em>제출 완료, 자기 점검 ${s.total}점</em>` : esc(c.title)}</small></a></li>`; }).join("")}</ul>`;
    return;
  }
  const c = courseOf(a.courseId), s = submissionOf(a.id), active = isActive(enrollmentOf(c.id));
  document.title = a.title + " | 모두의배움";
  const form = active ? `<form id="workForm" data-id="${a.id}" novalidate>
      <label>과제 내용<textarea name="text" rows="9" maxlength="5000">${s ? esc(s.text) : ""}</textarea><small>결과물을 글로 정리하거나, 만든 과정과 돌아본 점을 적으세요.</small></label>
      <label>결과물 주소 (선택)<input name="link" type="url" maxlength="300" placeholder="https://" value="${s ? esc(s.link) : ""}"></label>
      <fieldset class="self"><legend>채점 기준으로 스스로 점검하기</legend>${RUBRIC.map((r) => `<label>${r.name} (${r.points}점)<select name="r${r.id}">${[["", "고르세요"], ["1", "충분해요"], ["0.7", "보통이에요"], ["0.4", "부족해요"]].map(([v, t]) => `<option value="${v}" ${s && String(s.scores[r.id]) === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>`).join("")}</fieldset>
      <p class="error" role="alert"></p><button class="btn" type="submit">${s ? "다시 제출하기" : "과제 제출하기"}</button></form>`
    : `<div class="empty"><p>${me() ? "이 강의를 수강하면 과제를 제출할 수 있습니다." : "로그인하고 강의를 수강하면 과제를 제출할 수 있습니다."}</p><a class="btn" href="#/course/${c.id}">강의 보기</a></div>`;
  $("#assignmentsBody").innerHTML = `<p class="crumb"><a href="#/assignments">전체 과제</a> &gt; ${esc(c.title)}</p>
    <h2 class="work-title">${esc(a.title)}</h2><p class="lead">제출할 결과물: ${esc(a.output)}</p>
    ${s ? `<p class="notice ok">${dateText(s.submittedAt)}에 제출했습니다. 자기 점검 점수는 <b>${s.total}점</b>입니다.${/^https?:\/\//i.test(s.link) ? ` <a href="${esc(s.link)}" target="_blank" rel="noopener noreferrer">결과물 열기</a>` : ""}</p>` : ""}
    <h2 class="sub">요구 사항</h2><ul class="checks">${a.requirements.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
    <h2 class="sub">채점 기준</h2><table class="table"><thead><tr><th>기준</th><th>내용</th><th>배점</th></tr></thead><tbody>${RUBRIC.map((r) => `<tr><td>${r.name}</td><td>${r.description}</td><td>${r.points}점</td></tr>`).join("")}</tbody></table>
    <h2 class="sub">제출하기</h2>${form}`;
}

/* 프롬프트 연습 */
function checkPrompt(text) {
  const items = PROMPT_CHECKS.map((c) => ({ ...c, ok: c.words.some((w) => text.includes(w)) }));
  const pass = items.filter((i) => i.ok).length;
  $("#promptResult").innerHTML = `<h2>${items.length}가지 가운데 ${pass}가지가 들어 있습니다</h2><ul class="prompt-list">${items.map((i) => `<li class="${i.ok ? "ok" : ""}"><b>${i.name}</b><em>${i.ok ? "있음" : "없음"}</em>${i.ok ? "" : `<p>${esc(i.tip)}</p>`}</li>`).join("")}</ul>
    <p class="count">정해진 낱말이 들어 있는지만 살펴보는 간단한 점검입니다. AI가 채점하는 것이 아니니 참고로만 쓰세요.</p>
    <a class="btn btn-line" href="#/course/3">프롬프트 강의 보기</a>`;
}

/* 커뮤니티 */
let postKind = "";
function renderCommunity(id) {
  const m = me(), posts = db.get("posts", []), comments = db.get("comments", []);
  if (id) {
    const p = posts.find((x) => x.id === Number(id));
    if (!p) return notFound("#communityBody");
    const list = comments.filter((c) => c.postId === p.id);
    $("#communityBody").innerHTML = `<p class="crumb"><a href="#/community">커뮤니티</a> &gt; ${p.kind}</p>
      <article class="post"><h2 class="work-title">${esc(p.title)}</h2><p class="count">${esc(p.author)}, ${dateText(p.createdAt)}</p><p class="body">${esc(p.body)}</p>
      ${m && m.id === p.memberId ? `<button class="text-btn" type="button" data-act="post-delete" data-id="${p.id}">글 삭제</button>` : ""}</article>
      <h2 class="sub">댓글 ${list.length}개</h2><ul class="comments">${list.map((c) => `<li><b>${esc(c.author)}</b> <small>${dateText(c.createdAt)}</small><p class="body">${esc(c.body)}</p>${m && m.id === c.memberId ? `<button class="text-btn" type="button" data-act="comment-delete" data-id="${c.id}">댓글 삭제</button>` : ""}</li>`).join("")}</ul>
      ${m ? `<form id="commentForm" data-id="${p.id}" novalidate><label>댓글 쓰기<textarea name="body" rows="3" maxlength="1000"></textarea></label><p class="error" role="alert"></p><button class="btn" type="submit">댓글 남기기</button></form>` : `<p><a href="#/login">로그인</a>하면 댓글을 쓸 수 있습니다.</p>`}`;
    return;
  }
  const list = posts.filter((p) => !postKind || p.kind === postKind).sort((a, b) => b.id - a.id);
  $("#communityBody").innerHTML = `<p class="notice">지금은 체험용이라 글이 이 브라우저에만 저장됩니다. 데이터베이스를 연결하면 다른 학습자와 함께 볼 수 있습니다.</p>
    <div class="chips" role="group" aria-label="글 종류">${["", ...POST_KINDS].map((k) => `<button type="button" data-act="post-kind" data-value="${k}" aria-pressed="${postKind === k}">${k || "전체 글"}</button>`).join("")}</div>
    ${list.length ? `<ul class="posts">${list.map((p) => `<li><a href="#/community/${p.id}"><small>${p.kind}</small><b>${esc(p.title)}</b><span>${esc(p.author)}, ${dateText(p.createdAt)}, 댓글 ${comments.filter((c) => c.postId === p.id).length}개</span></a></li>`).join("")}</ul>` : `<div class="empty posts-empty"><p>아직 글이 없습니다. 궁금한 점이나 오늘 배운 내용을 첫 글로 남겨 보세요.</p></div>`}
    <h2 class="sub">글쓰기</h2>
    ${m ? `<form id="postForm" novalidate><label>글 종류<select name="kind">${POST_KINDS.map((k) => `<option>${k}</option>`).join("")}</select></label><label>제목<input name="title" maxlength="80"></label><label>내용<textarea name="body" rows="7" maxlength="3000"></textarea></label><p class="error" role="alert"></p><button class="btn" type="submit">글 올리기</button></form>` : `<p>글을 쓰려면 <a href="#/login">로그인</a>하세요.</p>`}`;
}
const nextId = (table) => db.get(table, []).reduce((max, x) => Math.max(max, x.id), 0) + 1;

/* 이용 안내 */
function renderGuide(id) {
  const i = Math.max(0, GUIDES.findIndex((g) => g.id === id)), g = GUIDES[i], prev = GUIDES[i - 1], next = GUIDES[i + 1];
  document.title = g.title + " | 모두의배움";
  $("#guideBody").innerHTML = `<nav class="toc" aria-label="이용 안내 목차"><h2>목차</h2><ol>${GUIDES.map((x) => `<li><a href="#/guide/${x.id}" ${x === g ? 'aria-current="page"' : ""}>${x.title}</a></li>`).join("")}</ol></nav>
    <div class="guide-main"><h1>${g.title}</h1>
      ${g.teachers ? `<p>아래 강사 정보는 모두 예시입니다.</p>${INSTRUCTORS.map((t) => `<div class="teacher"><b>${esc(t.name)}</b><span class="badge">예시</span><p>${t.field} 담당</p><p>${esc(t.bio)}</p><a href="#/courses?cat=${encodeURIComponent(t.field)}">담당 강의 보기</a></div>`).join("")}` : ""}
      ${g.sections.map((s) => `<h2>${s.heading}</h2>${s.text ? `<p>${s.text}</p>` : ""}${s.list ? (s.ordered ? `<ol class="steps">${s.list.map((x) => `<li>${x}</li>`).join("")}</ol>` : `<ul class="checks">${s.list.map((x) => `<li>${x}</li>`).join("")}</ul>`) : ""}`).join("")}
      <div class="actions pager">${prev ? `<a class="btn btn-line" href="#/guide/${prev.id}">이전: ${prev.title}</a>` : ""}${next ? `<a class="btn" href="#/guide/${next.id}">다음: ${next.title}</a>` : `<a class="btn" href="#/diagnostic">자가진단 시작하기</a>`}</div></div>`;
}

/* 화면 설정 */
function applySettings() {
  const s = { theme: "light", size: "1", ...db.get("settings", {}) };
  const dark = s.theme === "dark" || (s.theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.style.setProperty("--zoom", s.size);
  $('meta[name="theme-color"]').content = dark ? "#171a20" : "#fcfcfa";
  $$("#settings input").forEach((i) => (i.checked = s[i.name] === i.value));
}
$("#settings").addEventListener("change", (e) => { db.set("settings", { ...db.get("settings", {}), [e.target.name]: e.target.value }); applySettings(); });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applySettings);
document.addEventListener("click", (e) => { if (!e.target.closest("#settings")) $("#settings").open = false; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#settings").open) { $("#settings").open = false; $("#settings summary").focus(); } });

/* 학습 지원 화면의 입력 처리 */
document.addEventListener("change", (e) => { if (e.target.id === "pickCourse") { pickCourse = Number(e.target.value); pickOrder = 1; renderPicker(); $("#pickCourse").focus(); } });
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const id = Number(b.dataset.id), act = b.dataset.act;
  if (act.startsWith("pick")) {
    pickOrder = act === "pick" ? id : pickOrder + (act === "pick-next" ? 1 : -1);
    renderPicker();
    const same = $(`[data-act="${act}"]${act === "pick" ? `[data-id="${id}"]` : ""}`);
    (same.disabled ? $(".pick-bar button:not([disabled])") : same).focus();
  }
  if (act === "rediagnose") { const all = { ...db.get("diagnostics", {}) }; delete all[cartKey()]; db.set("diagnostics", all); renderDiagnostic(); window.scrollTo(0, 0); }
  if (act === "work-cat") { workCat = b.dataset.value; renderAssignments(); $(`[data-act="work-cat"][data-value="${workCat}"]`).focus(); }
  if (act === "post-kind") { postKind = b.dataset.value; renderCommunity(); $(`[data-act="post-kind"][data-value="${postKind}"]`).focus(); }
  const m = me();
  if (act === "post-delete" && m && confirm("이 글과 댓글을 삭제할까요? 되돌릴 수 없습니다.")) {
    db.set("posts", db.get("posts", []).filter((p) => !(p.id === id && p.memberId === m.id)));
    db.set("comments", db.get("comments", []).filter((c) => c.postId !== id));
    toast("글을 삭제했습니다."); go("/community");
  }
  if (act === "comment-delete" && m) {
    const c = db.get("comments", []).find((x) => x.id === id && x.memberId === m.id);
    if (c) { db.set("comments", db.get("comments", []).filter((x) => x !== c && x.id !== id)); renderCommunity(c.postId); toast("댓글을 삭제했습니다."); }
  }
});
document.addEventListener("submit", (e) => {
  const f = e.target, m = me(), v = (n) => f.elements[n].value.trim();
  const fail = (text) => { $(".error", f).textContent = text; };
  if (!["diagnosticForm", "workForm", "promptForm", "postForm", "commentForm"].includes(f.id)) return;
  e.preventDefault();
  if (f.id === "promptForm") { const text = v("prompt"); fail(text ? "" : "점검할 프롬프트를 입력하세요."); if (text) checkPrompt(text); return; }
  if (f.id === "diagnosticForm") {
    const data = new FormData(f), missing = DIAGNOSTIC.find((q) => data.get("q" + q.id) === null);
    if (missing) return fail(`${missing.id}번 문항에 답해 주세요.`);
    if (!data.get("interest")) return fail("가장 배우고 싶은 분류를 골라 주세요.");
    const answers = Object.fromEntries(DIAGNOSTIC.map((q) => [q.id, Number(data.get("q" + q.id))]));
    db.set("diagnostics", { ...db.get("diagnostics", {}), [cartKey()]: { answers, interest: data.get("interest"), doneAt: Date.now() } });
    renderDiagnostic(); window.scrollTo(0, 0); return;
  }
  if (!m) { go("/login"); return; }
  if (f.id === "workForm") {
    const a = ASSIGNMENTS.find((x) => x.id === Number(f.dataset.id)), link = v("link");
    if (!isActive(enrollmentOf(a.courseId))) return renderAssignments(a.id);
    if (v("text").length < 10) return fail("과제 내용을 10자 이상 적어 주세요.");
    if (link && !/^https?:\/\/\S+\.\S+/i.test(link)) return fail("결과물 주소는 https:// 로 시작하게 적어 주세요.");
    if (RUBRIC.some((r) => !v("r" + r.id))) return fail("채점 기준 네 가지를 모두 골라 주세요.");
    const scores = Object.fromEntries(RUBRIC.map((r) => [r.id, Number(v("r" + r.id))]));
    const total = Math.round(RUBRIC.reduce((s, r) => s + r.points * scores[r.id], 0));
    db.set("submissions", [...db.get("submissions", []).filter((s) => !(s.memberId === m.id && s.assignmentId === a.id)), { memberId: m.id, assignmentId: a.id, text: v("text"), link, scores, total, submittedAt: Date.now() }]);
    renderAssignments(a.id); window.scrollTo(0, 0); toast("과제를 제출했습니다.");
  }
  if (f.id === "postForm") {
    if (!v("title") || !v("body")) return fail("제목과 내용을 모두 적어 주세요.");
    const id = nextId("posts");
    db.set("posts", [...db.get("posts", []), { id, memberId: m.id, author: m.name, kind: v("kind"), title: v("title"), body: v("body"), createdAt: Date.now() }]);
    toast("글을 올렸습니다."); go("/community/" + id);
  }
  if (f.id === "commentForm") {
    if (!v("body")) return fail("댓글 내용을 적어 주세요.");
    db.set("comments", [...db.get("comments", []), { id: nextId("comments"), postId: Number(f.dataset.id), memberId: m.id, author: m.name, body: v("body"), createdAt: Date.now() }]);
    renderCommunity(f.dataset.id); toast("댓글을 남겼습니다.");
  }
});

/* ---------- 화면 이동 ---------- */
const TITLES = { courses: "전체 강의", diagnostic: "자가진단", assignments: "과제와 채점 기준", prompt: "프롬프트 연습", community: "커뮤니티", guide: "이용 안내", cart: "장바구니", checkout: "체험 결제", done: "주문 완료", login: "로그인", signup: "회원가입", mypage: "마이페이지", classroom: "내 강의실", certificate: "수료증" };
let firstRoute = true;
function route() {
  if (location.hash && !location.hash.startsWith("#/")) return; // 본문 바로가기 등
  const [path, query] = (location.hash.slice(1) || "/").split("?");
  const [, name, id] = path.split("/");
  const views = { diagnostic: "diagnostic", assignments: "assignments", prompt: "prompt", community: "community", guide: "guide", courses: "courses", course: "course", cart: "cart", checkout: "checkout", done: "done", login: "login", signup: "signup", mypage: "mypage", classroom: "classroom", learn: "learn", preview: "learn", certificate: "certificate" };
  const view = views[name] || "home";
  if ((view === "login" || view === "signup") && me()) { location.replace("#/mypage"); return; }
  document.title = TITLES[view] ? TITLES[view] + " | 모두의배움" : "모두의배움 | AI·디지털 활용 온라인 강의";
  $("#learnBody").innerHTML = ""; // 화면을 떠나면 영상 재생을 멈춥니다.
  $$(".view").forEach((v) => (v.hidden = v.id !== "view-" + view));
  $$("[data-nav]").forEach((a) => (a.dataset.nav === view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  $("#nav").classList.remove("is-open");
  $("#menuBtn").setAttribute("aria-expanded", "false");
  renderHeader();
  if (view === "home") renderHome();
  if (view === "courses") {
    const p = new URLSearchParams(query || "");
    Object.assign(filter, { q: p.get("q") || "", cat: p.get("cat") || "", level: p.get("level") || "" });
    $("#q").value = filter.q;
    renderCourses();
  }
  if (view === "course") renderCourse(id);
  if (view === "diagnostic") renderDiagnostic();
  if (view === "assignments") renderAssignments(id);
  if (view === "community") renderCommunity(id);
  if (view === "guide") renderGuide(id);
  if (view === "cart") renderCart();
  if (view === "checkout") renderCheckout();
  if (view === "done") renderDone(id);
  if (view === "mypage") renderMypage();
  if (view === "classroom") renderClassroom();
  if (view === "learn") renderLearn(id, name === "preview");
  if (view === "certificate") renderCertificate(id);
  $$("form .error").forEach((x) => (x.textContent = ""));
  window.scrollTo(0, 0);
  if (!firstRoute) $("#main").focus({ preventScroll: true });
  firstRoute = false;
}

/* ---------- 누르고 입력하기 ---------- */
document.addEventListener("click", (event) => {
  if (event.target.closest(".skip")) { event.preventDefault(); $("#main").focus(); return; }
  const chip = event.target.closest("[data-filter]");
  if (chip) {
    const { filter: key, value } = chip.dataset;
    applyFilter({ [key]: value });
    $(`[data-filter="${key}"][data-value="${value}"]`).focus();
    return;
  }
  const button = event.target.closest("[data-act]");
  if (!button) return;
  const id = Number(button.dataset.id);
  switch (button.dataset.act) {
    case "add": addCart(id); if (!$("#view-course").hidden) renderCourse(id); break;
    case "remove": setCart(cart().filter((x) => x !== id)); renderCart(); toast("장바구니에서 삭제했습니다."); break;
    case "pay": pay(); break;
    case "complete": setDone(id, true); break;
    case "undo": setDone(id, false); break;
    case "reset": $("#q").value = ""; applyFilter({ q: "", cat: "", level: "" }); break;
    case "print": window.print(); break;
  }
});

$("#menuBtn").addEventListener("click", (e) => {
  const open = $("#nav").classList.toggle("is-open");
  e.currentTarget.setAttribute("aria-expanded", open);
});
$("#navLogout").addEventListener("click", () => { db.set("session", null); toast("로그아웃했습니다."); if (location.hash === "#/" || !location.hash) route(); else go("/"); });
$("#q").addEventListener("input", (e) => applyFilter({ q: e.target.value.trim() }));
$("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); applyFilter({ q: $("#q").value.trim() }); });

$("#signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.currentTarget, error = $(".error", f);
  const name = f.elements.name.value.trim(), email = f.elements.email.value.trim().toLowerCase(), password = f.elements.password.value;
  const members = db.get("members", []);
  const problem = !name ? "이름을 입력하세요."
    : !/^\S+@\S+\.\S+$/.test(email) ? "이메일을 name@example.com 형식으로 입력하세요."
    : members.some((m) => m.email === email) ? "이미 가입한 이메일입니다. 로그인하세요."
    : password.length < 6 ? "비밀번호를 6자 이상 입력하세요."
    : password !== f.elements.password2.value ? "비밀번호 확인이 다릅니다. 다시 입력하세요." : "";
  error.textContent = problem;
  if (problem) return;
  const member = { id: members.reduce((max, m) => Math.max(max, m.id), 0) + 1, name, email, passwordHash: trialHash(password), joinedAt: Date.now() };
  db.set("members", [...members, member]);
  addPoint(member.id, SIGNUP_POINT, "가입 축하 포인트");
  f.reset();
  toast(`가입했습니다. ${num(SIGNUP_POINT)}P를 드렸습니다.`);
  enter(member.id);
});
$("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.currentTarget, email = f.elements.email.value.trim().toLowerCase();
  const member = db.get("members", []).find((m) => m.email === email && m.passwordHash === trialHash(f.elements.password.value));
  $(".error", f).textContent = member ? "" : "이메일이나 비밀번호가 맞지 않습니다. 다시 확인하세요.";
  if (!member) return;
  f.reset();
  toast(`${member.name} 님, 반갑습니다.`);
  enter(member.id);
});

window.addEventListener("hashchange", route);
applySettings();
initSlides();
route();
