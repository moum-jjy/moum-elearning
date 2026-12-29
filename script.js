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
    return `<a class="cat" href="#/courses?cat=${encodeURIComponent(cat.name)}">
      <i class="dot c-${cat.color}"></i><h2>${cat.name}</h2><p>${cat.summary}</p>
      <ul>${list.slice(0, 3).map((c) => `<li>${esc(c.title)}</li>`).join("")}</ul></a>`;
  }).join("");
  $("#homeCourses").innerHTML = CATEGORIES.map((cat) => cardHtml(COURSES.find((c) => c.category === cat.name && c.level === LEVELS[0]))).join("");
  $("#gradeIntro").textContent = `가입하면 ${num(SIGNUP_POINT)}P를 드립니다. 누적 결제 금액이 늘면 등급과 적립률이 함께 올라갑니다.`;
  $("#homeGrades").innerHTML = GRADES.map((g) => `<li><b>${g.name}</b><strong>${g.rate}%</strong><small>${g.minTotal ? `누적 ${num(g.minTotal / 10000)}만 원부터` : "가입하면 바로"}</small></li>`).join("");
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
          <p>${active ? `남은 수강 기간 ${daysLeft(e)}일, ${dateText(e.expiresAt)}까지` : "수강 기간이 끝났습니다"}</p></div>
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
    <div class="learn"><div>${stageHtml(c, l)}
      <h1>${l.order}강. ${esc(l.title)}</h1><p>${l.minutes}분</p>
      <div class="actions">${done.has(l.id) ? `<button class="btn btn-line" type="button" data-act="undo" data-id="${l.id}">학습 완료 취소</button>` : `<button class="btn" type="button" data-act="complete" data-id="${l.id}">학습 완료</button>`}
        ${prev ? `<a class="btn btn-line" href="#/learn/${prev.id}">이전 차시</a>` : ""}${next ? `<a class="btn btn-line" href="#/learn/${next.id}">다음 차시</a>` : ""}</div></div>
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

/* ---------- 화면 이동 ---------- */
const TITLES = { courses: "전체 강의", cart: "장바구니", checkout: "체험 결제", done: "주문 완료", login: "로그인", signup: "회원가입", mypage: "마이페이지", classroom: "내 강의실", certificate: "수료증" };
let firstRoute = true;
function route() {
  if (location.hash && !location.hash.startsWith("#/")) return; // 본문 바로가기 등
  const [path, query] = (location.hash.slice(1) || "/").split("?");
  const [, name, id] = path.split("/");
  const views = { courses: "courses", course: "course", cart: "cart", checkout: "checkout", done: "done", login: "login", signup: "signup", mypage: "mypage", classroom: "classroom", learn: "learn", preview: "learn", certificate: "certificate" };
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
initSlides();
route();
