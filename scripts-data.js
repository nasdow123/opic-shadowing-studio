// 오픽 IH 서베이 및 만능 스크립트 데이터 (v2: 100% 실제 경험 리라이트 · Obsidian Vault 동기화)
const OPIC_CHEAT_KEYS = {
  intro: [
    "Well, to be honest...",
    "Let me think...",
    "Actually, I have a great story about this."
  ],
  transition: [
    "On top of that,",
    "Speaking of which,",
    "You know what I found?",
    "You know what the best part was?"
  ],
  closing: [
    "Long story short,",
    "All in all, it was an unforgettable experience.",
    "So yeah, that's pretty much it!"
  ]
};

const OPIC_FILLERS = [
  "Well, to be honest,", "To be honest,", "Honestly,", "Actually,", "Well,",
  "Even though", "My favorite thing", "Overall,", "you know", "You know,",
  "Usually,", "However,", "You know what I found?", "You know what's crazy?",
  "You know what the best part was?", "Long story short,", "All in all,",
  "Back in the day,", "Once I wake up,", "Whenever I go there,",
  "On top of that,", "Speaking of which,", "So yeah,"
];

const OPIC_PAST_VERBS = [
  "was", "were", "weighed", "felt", "decided", "started", "wanted", "kept",
  "ended up", "saw", "used to", "ate", "stayed up", "went", "looked",
  "walked into", "tried", "fit", "didn't", "bought", "drank", "swam",
  "laid", "lay", "watched", "followed"
];

const OPIC_CLUSTERS = [
  {
    id: "essential",
    name: "필수 주제",
    badge: "필수",
    topics: "자기소개 · 집(자취방)",
    scripts: [
      {
        id: "q1-intro",
        title: "Q1. 자기소개",
        type: "자기소개 · 30~40초",
        tip: "답변 중 'I'm a college student' 언급 금지 (서베이: 학생 아님)",
        flow: "인사 → 이름/나이 → 천안 원룸 자취 → 성격 → 취미(헬스·음악·카페) → 집콕(유튜브·주식) → 시작 멘트",
        sentences: [
          "Hi Eva! Nice to meet you. Let me briefly introduce myself.",
          "My name is {NAME}, and I'm in my early twenties.",
          "Currently, I live alone in a small studio apartment in Cheonan.",
          "To be honest, I'm a pretty active and goal-oriented person.",
          "In my free time, I really enjoy working out at the gym, listening to good music, and chilling at a quiet cafe.",
          "Sometimes, I just stay home, watch YouTube, and check my stocks.",
          "I'm excited to take this test today. Let's get started!"
        ],
        ko: [
          "안녕 에바! 만나서 반가워요. 제 소개를 간단히 해볼게요.",
          "제 이름은 {NAME}이고, 20대 초반입니다.",
          "지금은 천안에 있는 작은 원룸에서 혼자 살고 있어요.",
          "솔직히 저는 꽤 활동적이고 목표 지향적인 편이에요.",
          "여가 시간에는 헬스장에서 운동하고, 좋은 음악 듣고, 조용한 카페에서 쉬는 걸 정말 좋아해요.",
          "가끔은 그냥 집에서 유튜브 보고 주식도 체크해요.",
          "오늘 시험을 보게 돼서 기대돼요. 시작해 볼까요!"
        ]
      },
      {
        id: "q-home",
        title: "필수. 집(자취방) 묘사",
        type: "묘사 · 약 1분",
        tip: "데스크탑 PC + 장점(수납공간 많음) + 단점(화장실 환기 아쉬움) = 진짜 내 방 느낌 100%!",
        flow: "도입 → 원룸/거주기간 → 공간 구조(주방·침대·데스크탑 PC 책상) → 장점(수납공간 많음) → 단점(화장실 환기) → 마무리",
        sentences: [
          "Well, let me tell you about my place.",
          "I live alone in a cozy studio apartment in Cheonan, and I've been living here for about {PERIOD}.",
          "As soon as you walk in, there's a small kitchen area on the side, and right next to it is my main room.",
          "I have a comfy bed and a big desk with my desktop PC, where I spend most of my time.",
          "My favorite thing about my room is that it has a lot of storage space.",
          "Even though it's a one-room studio, I can store all my clothes and stuff neatly, so the room never looks messy.",
          "However, if I had to pick one downside, the bathroom doesn't have great ventilation, so it stays a bit humid after a shower.",
          "Overall, it's not huge, you know, but it's super convenient and it's my own cozy space where I can totally relax."
        ],
        ko: [
          "음, 제가 사는 집에 대해 얘기해 드릴게요.",
          "저는 천안의 아늑한 원룸에서 혼자 살고 있고, 여기서 산 지 {PERIOD} 정도 됐어요.",
          "현관에 들어서자마자 옆에 작은 주방 공간이 있고, 바로 옆이 제 메인 방이에요.",
          "편안한 침대랑, 제가 대부분 시간을 보내는 데스크탑 PC가 놓인 큰 책상이 있어요.",
          "제 방에서 가장 마음에 드는 건 수납공간이 정말 많다는 거예요.",
          "원룸이긴 하지만 옷이랑 물건들을 깔끔하게 다 수납할 수 있어서 방이 지저분해 보이지 않거든요.",
          "다만 아쉬운 점을 하나 꼽자면, 화장실 환기가 잘 안 돼서 샤워하고 나면 좀 습한 편이에요.",
          "전반적으로 넓진 않지만 정말 편리하고, 제가 편하게 쉴 수 있는 아늑한 저만의 공간이에요."
        ]
      }
    ]
  },
  {
    id: "cluster-a",
    name: "클러스터 A. 운동·야외",
    badge: "4개 주제",
    topics: "공원 · 걷기 · 조깅 · 헬스",
    scripts: [
      {
        id: "a1-routine",
        title: "A-1. 묘사 & 루틴 (웨이트 + 천국의 계단)",
        type: "Description / Routine",
        tip: "첫 1문장 스위치만 교체! 조깅 안 하고 헬스장+천국의 계단 위주라는 실제 습관 그대로!",
        flow: "주제 스위치(1문장) → 주 3~4회 상·하체 분할 → 기록 보며 +1개 도전 → 마무리 천국의 계단 15~20분 → 스트레스 해소 마무리",
        switches: [
          {
            label: "헬스 문제",
            text: "I usually work out at a local gym near my place about three or four times a week.",
            ko: "저는 보통 일주일에 서너 번 집 근처 헬스장에서 운동해요."
          },
          {
            label: "걷기/공원 문제",
            text: "Honestly, I spend most of my workout time at the gym, but whenever I want some fresh air, I like taking a walk at a nearby park.",
            ko: "솔직히 운동 시간 대부분은 헬스장에서 보내지만, 바깥 바람 쐬고 싶을 땐 근처 공원을 산책하는 걸 좋아해요."
          },
          {
            label: "조깅 문제",
            text: "To be honest, I don't really jog outside—I prefer doing cardio indoors at the gym, like the StairMaster, and just walking when I'm at a park.",
            ko: "솔직히 밖에서 조깅은 잘 안 하고, 헬스장 실내에서 천국의 계단 같은 유산소를 하거나 공원에선 그냥 걷는 걸 선호해요."
          }
        ],
        sentences: [
          "{SWITCH}",
          "Usually, I split my workouts into upper and lower body days.",
          "When I do weight training, I always track my records and try to do just one more rep or lift a little heavier than last time.",
          "After lifting weights, I usually do cardio on the StairMaster for about fifteen to twenty minutes.",
          "It's super tough, and I sweat a lot, you know, but it feels amazing afterward!",
          "To be honest, working out like this is the best way for me to clear my head and stay in shape."
        ],
        ko: [
          "{SWITCH}",
          "보통 상체 날과 하체 날로 나눠서 운동해요.",
          "웨이트 트레이닝을 할 때는 항상 기록을 체크하면서 지난번보다 딱 한 개라도 더 하거나 조금 더 무겁게 들려고 노력해요.",
          "웨이트가 끝나면 보통 천국의 계단으로 15~20분 정도 유산소를 타요.",
          "엄청 힘들고 땀도 많이 나지만, 끝내고 나면 기분이 정말 최고거든요!",
          "솔직히 이렇게 운동하는 게 머리도 식히고 몸매도 관리하는 최고의 방법이에요."
        ]
      },
      {
        id: "a2-past",
        title: "A-2. 기억에 남는 과거 경험 (15kg 대감량 썰)",
        type: "Past Story · 과거 시제 핵심",
        tip: "100% 실제 스토리! 90kg대 → 15kg 이상 감량 성공 썰로 공원·걷기·조깅·헬스 전부 돌파",
        flow: "작년 회상 → 90kg 넘고 늘 피곤 → 결심·헬스장+식단 시작 → 초반 포기 위기 → 웨이트·천국의 계단·+1개 지속 → 15kg 감량·인바디 뿌듯 마무리",
        sentences: [
          "Actually, I have a really memorable fitness experience from last year.",
          "Back then, I weighed over ninety kilograms and felt tired all the time.",
          "One day, I decided to change my life, so I started hitting the gym consistently and eating cleaner.",
          "At first, it was super hard. I wanted to give up so many times, especially when I was tired after a long day.",
          "However, I kept going—lifting weights, riding the StairMaster, and pushing myself to do one more rep every single week.",
          "Long story short, I ended up losing over fifteen kilograms!",
          "When I saw the numbers drop on the InBody machine, I felt so proud of myself.",
          "All in all, it was a total game-changer for my confidence."
        ],
        ko: [
          "사실 작년에 운동하면서 정말 기억에 남는 경험이 있어요.",
          "그때 제가 몸무게가 90kg이 넘었고 늘 피곤했거든요.",
          "어느 날 삶을 바꿔보기로 결심해서 꾸준히 헬스장에 다니고 식단도 깔끔하게 먹기 시작했어요.",
          "처음엔 진짜 힘들었어요. 긴 하루 끝에 피곤할 때마다 포기하고 싶었던 적이 너무 많았죠.",
          "그래도 멈추지 않고 웨이트 하고, 천국의 계단 타고, 매주 한 개씩 더 해보려고 밀어붙였어요.",
          "짧게 말하면, 결국 15kg 넘게 감량에 성공했어요!",
          "인바디 기계에서 숫자가 뚝 떨어진 걸 봤을 때 제 자신이 정말 뿌듯했어요.",
          "결론적으로 제 자신감을 완전히 바꿔놓은 경험이었어요."
        ]
      },
      {
        id: "a3-compare",
        title: "A-3. 과거 vs 현재 변화",
        type: "Comparison · used to 활용",
        tip: "과거(90kg대·운동 X) vs 현재(주 3~4회·천국의 계단·기록 갱신)",
        flow: "변화 선언 → 과거(운동 X·90kg 넘음·무기력) → 전환(However) → 현재(주 3~4회·천국의 계단·폰 기록 갱신) → 건강·자신감 마무리",
        sentences: [
          "Well, my exercise habits have changed a lot compared to the past.",
          "Back in the day, I used to barely exercise at all.",
          "I ate whatever I wanted, stayed up late, and my weight went up over ninety kilograms.",
          "Because of that, I used to have zero energy.",
          "However, things are totally different now.",
          "I hit the gym three or four times a week, do weight training and the StairMaster, and even track every single set on my phone to beat my previous records.",
          "To be honest, I feel way healthier and more energetic than before. I'm really proud of how consistent I've become!"
        ],
        ko: [
          "음, 제 운동 습관은 예전과 비교해서 정말 많이 바뀌었어요.",
          "예전에는 운동을 거의 안 했거든요.",
          "먹고 싶은 대로 먹고 늦게 자고 해서 몸무게가 90kg이 넘게 쪘었어요.",
          "그래서 늘 에너지가 바닥이었죠.",
          "하지만 지금은 완전히 달라졌어요.",
          "일주일에 서너 번 헬스장 가서 웨이트랑 천국의 계단을 하고, 직전 기록을 넘으려고 폰에 매 세트를 다 기록해요.",
          "솔직히 예전보다 훨씬 건강하고 활기찬 느낌이에요. 이렇게 꾸준히 하는 제가 꽤 뿌듯해요!"
        ]
      }
    ]
  },
  {
    id: "cluster-b",
    name: "클러스터 B. 엔터·음악",
    badge: "3개 주제",
    topics: "영화 · 음악 감상 · 콘서트",
    scripts: [
      {
        id: "b1-music",
        title: "B-1. 음악 취향 & 루틴 (장르 불문 노래 자체)",
        type: "Preference / Routine",
        tip: "특정 가수 억지로 외울 필요 없음! '가수보다 노래 자체를 즐긴다'는 진짜 취향 그대로!",
        flow: "매일 음악 들음 → 듣는 상황(걷기·헬스·휴식) → 특정 가수 X·장르 불문 좋은 노래 선호 → 상황별 선곡 → 기분 전환 마무리",
        sentences: [
          "Honestly, I really love listening to music pretty much every day.",
          "I always put on my earbuds when I'm walking, working out at the gym, or just relaxing in my room.",
          "To be honest, I don't really follow one specific singer or band.",
          "Instead, I just enjoy good songs themselves—no matter the genre!",
          "Sometimes I listen to upbeat pop or rock when I need energy at the gym, and other times I listen to chill tracks when I want to unwind.",
          "You know, good music instantly changes my mood. I can't imagine going through my day without my playlist."
        ],
        ko: [
          "솔직히 저는 거의 매일 음악 듣는 걸 정말 좋아해요.",
          "걷거나 헬스장에서 운동할 때, 아니면 그냥 방에서 쉴 때 항상 이어폰을 껴요.",
          "사실 특정 가수나 밴드 한 명만 파는 스타일은 아니에요.",
          "대신 장르에 상관없이 그냥 좋은 노래 자체를 즐겨 들어요!",
          "헬스장에서 에너지가 필요할 땐 신나는 팝이나 록을 듣고, 푹 쉬고 싶을 땐 잔잔한 곡을 들어요.",
          "좋은 음악은 기분을 바로 바꿔주잖아요. 제 플레이리스트 없는 하루는 상상이 안 돼요."
        ]
      },
      {
        id: "b1-movie",
        title: "B-1'. 영화 취향 & 루틴 (Dune)",
        type: "Preference / Routine",
        tip: "실제 재밌게 본 Dune 중심 · 쉬운 문장으로 압축",
        flow: "SF 영화 선호(듄) → 이유(거대한 세계관·영상미) → 큰 극장 화면 선호 → 관람 루틴(음료·몰입) → 스트레스 해소 마무리",
        sentences: [
          "Well, I really enjoy watching movies, and I especially love big sci-fi films like Dune.",
          "To be honest, I like movies with a huge world and amazing visuals.",
          "Whenever a big movie like that comes out, I prefer watching it on a huge theater screen instead of on a small screen at home.",
          "Usually, I grab a drink, sit back, and just get completely lost in the story for two or three hours.",
          "It's a great way to escape reality and relieve stress."
        ],
        ko: [
          "음, 저는 영화 보는 걸 정말 좋아하고, 특히 듄 같은 스케일 큰 SF 영화를 좋아해요.",
          "솔직히 거대한 세계관과 멋진 영상미를 가진 영화를 좋아하거든요.",
          "그런 대작 영화가 개봉하면 집의 작은 화면보다는 꼭 영화관 큰 스크린에서 보는 걸 선호해요.",
          "보통 음료 하나 사서 편하게 앉아 두세 시간 동안 스토리에 완전히 빠져서 봐요.",
          "현실에서 벗어나 스트레스를 풀기에 정말 좋은 방법이에요."
        ]
      },
      {
        id: "b2-movie-past",
        title: "B-2 ①. 과거 경험 (Dune 극장 관람 썰)",
        type: "Past Story · 영화용",
        tip: "짧고 강렬한 과거 시제(started, was, looked, felt) 집중!",
        flow: "과거 도입(듄 극장) → 시작하자마자 압도됨 → 사막 영상미 + 웅장한 사운드 → 3시간이 30분 같았음 → 최고 영화 마무리",
        sentences: [
          "Actually, I still vividly remember watching Dune at the movie theater.",
          "As soon as the movie started, I was completely blown away.",
          "The desert scenes looked incredible on the huge screen, and the sound was so powerful that I could actually feel it in my seat!",
          "You know what's crazy? The movie was almost three hours long, but it felt like thirty minutes because I was so into it.",
          "All in all, it was hands-down one of the best movies I've ever seen in a theater."
        ],
        ko: [
          "사실 영화관에서 듄을 봤던 기억이 아직도 생생해요.",
          "영화가 시작되자마자 완전히 압도당했거든요.",
          "큰 스크린에서 사막 장면들이 정말 엄청났고, 사운드가 너무 웅장해서 좌석까지 울리는 게 느껴졌어요!",
          "신기한 게 뭔지 아세요? 영화가 거의 3시간인데 너무 몰입해서 30분처럼 느껴졌어요.",
          "전반적으로 제가 영화관에서 본 단연 최고의 영화 중 하나였어요."
        ]
      },
      {
        id: "b2-concert-past",
        title: "B-2 ②. 콘서트 (미경험 솔직 답변)",
        type: "Honest Answer · 콘서트용 (IH 정석)",
        tip: "가본 적 없다고 솔직히 말하고 '대신 유튜브로 보고, 여친과 가보고 싶다'로 풀면 100점!",
        flow: "솔직 고백(가본 적 없음) → 대신 유튜브 라이브 영상 시청 → 전환(However) → 여자친구와 콘서트/페스티벌 가고 싶음 → 기대감 마무리",
        sentences: [
          "Well, to be honest, I've never actually been to a live concert in person before!",
          "Even though I love listening to good songs every day, I usually just watch live performance clips on YouTube instead of going to a venue.",
          "However, I really want to go to a big live concert or music festival with my girlfriend sometime soon.",
          "Seeing the crowd jump up and down and sing along together on YouTube always looks so fun!",
          "All in all, I think experiencing that live energy in person would be amazing."
        ],
        ko: [
          "음, 솔직히 말씀드리면 저는 아직 라이브 콘서트에 직접 가본 적이 없어요!",
          "매일 좋은 노래 듣는 건 좋아하지만, 공연장에 가기보다는 보통 유튜브로 라이브 영상을 보거든요.",
          "하지만 조만간 여자친구랑 큰 콘서트나 뮤직 페스티벌에 꼭 한번 가보고 싶어요.",
          "유튜브에서 관객들이 다 같이 뛰고 떼창하는 걸 보면 항상 너무 재밌어 보이더라고요!",
          "결론적으로 그 라이브 현장의 에너지를 직접 느껴보면 정말 멋질 것 같아요."
        ]
      },
      {
        id: "b3-compare",
        title: "B-3. 과거 vs 현재 변화 (음악·영화 공통)",
        type: "Comparison · 음악·영화 공통",
        tip: "음악/영화 중 출제된 단어만 바꿔서 100% 재사용",
        flow: "변화 스위치 → 과거(인기 차트·짧은 영상 시간 때우기) → 전환(However) → 현재(기분별 플리·듄 같은 대작 선호) → 분위기 중시 마무리",
        switches: [
          {
            label: "음악 문제",
            text: "Well, the way I enjoy music has changed quite a bit over the years.",
            ko: "음, 제가 음악을 즐기는 방식은 몇 년 사이에 꽤 많이 바뀌었어요."
          },
          {
            label: "영화 문제",
            text: "Well, the way I enjoy movies has changed quite a bit over the years.",
            ko: "음, 제가 영화를 즐기는 방식은 몇 년 사이에 꽤 많이 바뀌었어요."
          }
        ],
        sentences: [
          "{SWITCH}",
          "Back in the day, I used to just listen to whatever was on the Top 100 chart or watch random short clips just to kill time.",
          "However, these days, I'm way more selective.",
          "For music, I build my own playlists with songs that fit my mood, and for movies, I prefer epic sci-fi films like Dune with great visuals and sound.",
          "You know, I care a lot more about the overall vibe now."
        ],
        ko: [
          "{SWITCH}",
          "예전에는 그냥 시간 때우려고 인기 차트에 있는 아무 노래나 듣거나 짧은 영상들을 대충 보곤 했어요.",
          "하지만 요즘은 훨씬 더 까다롭게 골라요.",
          "음악은 제 기분에 맞는 곡들로 직접 플레이리스트를 만들고, 영화는 듄처럼 영상미와 사운드가 훌륭한 대작 SF를 선호해요.",
          "이제는 전체적인 분위기를 훨씬 더 중요하게 생각해요."
        ]
      }
    ]
  },
  {
    id: "cluster-c",
    name: "클러스터 C. 자취·힐링",
    badge: "3개 주제",
    topics: "카페 · 쇼핑 · 집 휴가",
    scripts: [
      {
        id: "c1-cafe",
        title: "C-1. 카페 묘사 & 루틴 (혼자 · 아이스티 · 공부)",
        type: "Cafes · 묘사 & 루틴",
        tip: "서베이 '학생 아니오' 유지: major 대신 'study on my own' 사용!",
        flow: "혼자 단골 카페 감 → 커피 대신 아이스티 주문 → 구석 자리에서 노트/폰으로 공부 → 방보다 집중 잘 됨 → 마무리",
        sentences: [
          "Well, to be honest, I usually go to cafes by myself.",
          "There's a quiet, cozy cafe right near my place, and it's my favorite go-to spot.",
          "Whenever I go there, I always order a cold iced tea instead of coffee—I just love the sweet and refreshing taste.",
          "Then, I grab a quiet seat in the corner, take out my notes or phone, and study on my own.",
          "You know, studying alone in my room can get a little boring, and I easily get distracted.",
          "So going to a cafe with an iced tea really helps me focus better.",
          "All in all, it's my favorite spot to get things done and chill at the same time."
        ],
        ko: [
          "음, 솔직히 저는 보통 혼자 카페에 가요.",
          "집 바로 근처에 조용하고 아늑한 카페가 있는데, 제가 제일 자주 가는 단골집이에요.",
          "거기 갈 때마다 커피 대신 항상 시원한 아이스티를 시켜요. 달달하고 상쾌한 맛을 정말 좋아하거든요.",
          "그다음엔 구석의 조용한 자리에 앉아서 노트나 폰을 꺼내 혼자 공부해요.",
          "방에서 혼자 공부하면 좀 지루해지고 쉽게 딴짓하게 되잖아요.",
          "그래서 카페에서 아이스티 마시면서 하면 집중이 훨씬 잘 돼요.",
          "전반적으로 할 일도 끝내고 쉬기도 좋은 제가 제일 좋아하는 공간이에요."
        ]
      },
      {
        id: "c2-shopping",
        title: "C-2. 쇼핑 루틴 & 일본 빈티지 가죽재킷 썰",
        type: "Shopping · 루틴 + Past Story",
        tip: "무신사·여친 옷 선물 + 일본 여행 빈티지 샵 가죽재킷(과거 시제 완벽!)",
        flow: "오프라인 선호(무신사·여친 옷) → 일본 여행 빈티지 샵 도입 → 가죽재킷 발견 → 입어보니 찰떡 → 고민 없이 바로 구매 → 최애 옷 마무리",
        sentences: [
          "Well, I actually enjoy shopping at offline stores these days.",
          "For example, I sometimes go to a Musinsa store to look around or buy clothes for my girlfriend. It's way better to see the fit and fabric in person.",
          "Actually, I have a really memorable shopping story from my trip to Japan.",
          "One day, I was just walking around and randomly walked into a small vintage shop.",
          "You know what I found? I saw this awesome leather jacket hanging on the rack!",
          "As soon as I tried it on, it fit me like a glove, and the style was totally my vibe.",
          "I didn't even hesitate—I just bought it right away!",
          "Long story short, it's still one of my favorite jackets, and every time I wear it, it reminds me of that trip."
        ],
        ko: [
          "음, 저는 요즘 오프라인 매장에서 쇼핑하는 걸 꽤 즐겨요.",
          "예를 들어 무신사 매장에 가서 구경하거나 여자친구 옷을 사주기도 해요. 핏이나 소재를 직접 보는 게 훨씬 좋거든요.",
          "사실 일본 여행 갔을 때 정말 기억에 남는 쇼핑 에피소드가 있어요.",
          "어느 날 그냥 걸어 다니다가 우연히 작은 빈티지 샵에 들어갔거든요.",
          "거기서 뭘 찾았는지 아세요? 행거에 걸려 있는 엄청 멋진 가죽 재킷을 발견했어요!",
          "입어보자마자 딱 내 옷처럼 핏이 맞았고, 스타일도 완전히 제 취향이었어요.",
          "망설이지도 않고 그냥 바로 샀어요!",
          "짧게 말하면, 아직도 제가 제일 아끼는 재킷 중 하나고 입을 때마다 그 여행이 떠올라요."
        ]
      },
      {
        id: "c3-staycation",
        title: "C-3. 집에서 보내는 휴가 (유튜브 · 주식)",
        type: "Staycation · 루틴",
        tip: "100% 실제 자취방 휴식 루틴(늦잠 + 유튜브 + 주식)",
        flow: "집콕 휴가 최고 → 알람 끄고 늦잠 → 침대/책상에서 유튜브 + 주식 확인 → 가끔 배달·산책 → 돈 안 들고 100% 충전 마무리",
        sentences: [
          "Honestly, sometimes the best vacation is just staying at home and doing nothing!",
          "Whenever I have a free day in my studio apartment, I turn off my alarm and sleep in.",
          "Once I wake up, I don't make any big plans.",
          "I just lie on my bed or sit at my desk, watch YouTube videos, and check my stocks.",
          "You know, looking at the stock market and watching interesting videos is actually super fun and relaxing for me.",
          "Sometimes I order good food or take a quick walk outside, too.",
          "All in all, a staycation costs almost nothing, and it lets me recharge 100% at my own pace."
        ],
        ko: [
          "솔직히 가끔은 그냥 집에 있으면서 아무것도 안 하는 게 최고의 휴가예요!",
          "원룸에서 아무 일정 없는 날이면 알람을 끄고 늦잠을 자요.",
          "일어나고 나서도 거창한 계획은 안 세워요.",
          "그냥 침대에 눕거나 책상에 앉아서 유튜브 영상 보고 주식 창을 봐요.",
          "주식 시장 보고 재밌는 영상 보는 게 저한테는 은근히 정말 재밌고 힐링이거든요.",
          "가끔 맛있는 걸 시켜 먹거나 잠깐 산책을 나가기도 해요.",
          "전반적으로 집콕 휴가는 돈도 거의 안 들고 제 페이스대로 100% 재충전할 수 있어요."
        ]
      }
    ]
  },
  {
    id: "cluster-d",
    name: "클러스터 D. 바다·여행",
    badge: "2개 주제",
    topics: "국내 여행 · 해변 가기",
    scripts: [
      {
        id: "d1-desc",
        title: "D-1. 묘사 & 루틴 (강릉·부산)",
        type: "Description · 국내여행·해변 1타 2피",
        tip: "첫 1문장 스위치만 교체! 안목 커피거리 + 회 + 호텔 휴식",
        flow: "주제 스위치 → 두 도시 공통점(바다·음식) → 강릉(동해·안목 커피거리) → 해변 루틴(회·산책·호텔 휴식) → 마무리",
        switches: [
          {
            label: "국내 여행 문제",
            text: "My favorite domestic travel destinations in Korea are definitely Gangneung and Busan.",
            ko: "제가 한국에서 가장 좋아하는 국내 여행지는 단연 강릉과 부산이에요."
          },
          {
            label: "해변 문제",
            text: "Whenever I want to see the ocean, I love going to the beaches in Gangneung or Busan.",
            ko: "바다가 보고 싶을 때마다 저는 강릉이나 부산 해변에 가는 걸 좋아해요."
          }
        ],
        sentences: [
          "{SWITCH}",
          "Both cities are famous for their beautiful beaches and amazing seafood.",
          "In Gangneung, the East Sea is super clear and blue, and there's the famous Anmok Coffee Street right along the beach where you can drink coffee with an ocean view.",
          "Usually, when I visit the beach, I love eating fresh sashimi, walking along the sand, and just relaxing at a nice hotel.",
          "Listening to the sound of the waves instantly clears my mind."
        ],
        ko: [
          "{SWITCH}",
          "두 도시 모두 아름다운 해변과 맛있는 해산물로 유명해요.",
          "강릉은 동해 바다가 정말 맑고 푸르고, 해변 바로 옆에 유명한 안목 커피거리가 있어서 바다를 보며 커피를 마실 수 있어요.",
          "보통 바다에 가면 신선한 회를 먹고, 모래사장을 걷고, 좋은 호텔에서 편하게 쉬는 걸 좋아해요.",
          "파도 소리를 듣고 있으면 머리가 바로 맑아지거든요."
        ]
      },
      {
        id: "d2-past",
        title: "D-2. 기억에 남는 강릉 여행 썰 (여자친구·별·회·수영장)",
        type: "Past Story · 국내여행·해변 공통",
        tip: "100% 실제 강릉 추억! 안목 커피거리 → 호텔 수영장 → 회 → 밤바다 돗자리 별 구경",
        flow: "여친과 강릉 여행 도입 → 안목 커피거리 커피 → 호텔 수영장·저녁 회 → 하이라이트(밤바다 돗자리 펴고 별 구경) → 완벽 마무리",
        sentences: [
          "Actually, I have an unforgettable memory from a trip to Gangneung with my girlfriend.",
          "First, we went to the famous Anmok Coffee Street and drank coffee while looking at the ocean.",
          "We also swam at our hotel pool and ate some amazing fresh sashimi for dinner.",
          "You know what the best part was? At night, we laid a mat out on the beach, lay down together, and watched the stars in the sky while listening to the waves!",
          "It was so peaceful and romantic.",
          "Long story short, everything about that trip was perfect—good food, the ocean, and the stars.",
          "All in all, it's still one of my favorite trips ever."
        ],
        ko: [
          "사실 여자친구랑 강릉 여행 갔을 때 잊지 못할 추억이 있어요.",
          "먼저 유명한 안목 커피거리에 가서 바다를 보면서 커피를 마셨어요.",
          "호텔 수영장에서 수영도 하고, 저녁에는 정말 맛있는 신선한 회도 먹었어요.",
          "제일 좋았던 게 뭔지 아세요? 밤에 해변에 돗자리를 펴고 같이 누워서 파도 소리를 들으며 하늘의 별을 봤어요!",
          "정말 평화롭고 로맨틱했어요.",
          "짧게 말하면, 맛있는 음식, 바다, 별까지 그 여행의 모든 게 완벽했어요.",
          "전반적으로 아직도 제가 제일 좋아하는 여행 중 하나예요."
        ]
      },
      {
        id: "d3-compare",
        title: "D-3. 과거 vs 현재 여행 스타일",
        type: "Comparison · used to 활용",
        tip: "과거(가족·빡빡한 관광) → 현재(여친과 강릉·부산 느긋한 힐링 여행)",
        flow: "변화 선언 → 과거(가족·빡빡한 일정·사진 찍다 지침) → 전환(However) → 현재(여친과 수영장·회·커피 여유 여행) → 만족 마무리",
        sentences: [
          "Well, my travel style has changed a lot compared to when I was younger.",
          "Back in the day, I used to travel mostly with my family, and we always followed a super tight schedule—rushing from one tourist spot to another just to take pictures.",
          "By the time we got home, I was honestly even more exhausted!",
          "However, these days, I prefer slow, chill trips with my girlfriend to places like Gangneung or Busan.",
          "We don't pack every single hour anymore—we just swim at the hotel, eat good sashimi, drink coffee by the beach, and enjoy the vibe.",
          "To be honest, I enjoy traveling way more now."
        ],
        ko: [
          "음, 제 여행 스타일은 어렸을 때와 비교해서 정말 많이 바뀌었어요.",
          "예전에는 주로 가족이랑 여행을 다녔는데, 사진 찍으려고 관광지 이곳저곳을 뛰어다니는 엄청 빡빡한 일정을 따랐거든요.",
          "집에 돌아올 때쯤이면 솔직히 더 지쳐 있었어요!",
          "하지만 요즘은 여자친구랑 강릉이나 부산 같은 곳으로 느긋하고 여유롭게 가는 여행을 선호해요.",
          "더 이상 매시간 꽉 채워 계획하지 않고, 그냥 호텔에서 수영하고 맛있는 회 먹고 해변에서 커피 마시며 분위기를 즐겨요.",
          "솔직히 지금이 여행을 훨씬 더 재밌게 즐기고 있어요."
        ]
      }
    ]
  }
];
