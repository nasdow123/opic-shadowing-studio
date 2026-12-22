// 오픽 IH 서베이 및 만능 스크립트 데이터 (Obsidian Vault 동기화)
const OPIC_CHEAT_KEYS = {
  intro: [
    "Well, to be honest...",
    "Let me think...",
    "Actually, I have a great story about this."
  ],
  transition: [
    "On top of that,",
    "Speaking of which,",
    "You know what's funny?",
    "You know what happened?"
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
  "Usually,", "However,", "You know what happened?", "You know what's crazy?",
  "Long story short,", "All in all,", "Back in the day,", "Ever since then,",
  "Surprisingly,", "That's why", "Once I get", "Later in the evening,",
  "On top of that,", "Speaking of which,", "So yeah,"
];

const OPIC_PAST_VERBS = [
  "was", "were", "wanted", "pushed", "went", "started", "began", "kept",
  "felt", "melted", "ended up", "realized", "used to", "worked out",
  "stayed up", "ate", "decided", "dropped", "vibrated", "rolled", "sat",
  "walked", "got", "screamed", "lost", "ordered", "arrived", "tried",
  "had", "took", "ran", "followed"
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
        flow: "인사 → 이름/나이 → 천안 자취 → 성격 → 취미(운동·음악·카페·영화) → 시작 멘트",
        sentences: [
          "Hi Eva! Nice to meet you. Let me briefly introduce myself.",
          "My name is {NAME}, and I'm in my early twenties.",
          "Currently, I live alone in a small studio apartment in Cheonan.",
          "To be honest, I'm a pretty active and goal-oriented person.",
          "In my free time, I really enjoy working out at the gym, jogging at a nearby park, and listening to music to relieve stress.",
          "Sometimes, I just chill at a cozy cafe or watch movies at home.",
          "I'm excited to take this test today. Let's get started!"
        ],
        ko: [
          "안녕 에바! 만나서 반가워요. 제 소개를 간단히 해볼게요.",
          "제 이름은 {NAME}이고, 20대 초반입니다.",
          "지금은 천안에 있는 작은 원룸에서 혼자 살고 있어요.",
          "솔직히 저는 꽤 활동적이고 목표 지향적인 편이에요.",
          "여가 시간에는 헬스장에서 운동하거나 근처 공원에서 조깅하고, 스트레스 풀려고 음악 듣는 걸 정말 좋아해요.",
          "가끔은 아늑한 카페에서 쉬거나 집에서 영화를 보기도 합니다.",
          "오늘 시험을 보게 돼서 기대돼요. 시작해 볼까요!"
        ]
      },
      {
        id: "q-home",
        title: "필수. 집(자취방) 묘사",
        type: "묘사 · 약 1분 10초",
        tip: "공간 구조 → 가장 좋아하는 요소(큰 창문) → 편의성 → 한 줄 요약",
        flow: "도입 → 원룸/거주기간 → 전체 만족 → 공간 구조(주방·침대·책상) → 최애 요소(큰 창문) → 주변 편의성 → 마무리",
        sentences: [
          "Well, let me tell you about my place.",
          "I live alone in a cozy one-room studio apartment in Cheonan, and I've been living here for about {PERIOD}.",
          "Even though it's not super spacious, I really love it because it has everything I need.",
          "As soon as you walk in, there's a small kitchen area on the side, and right next to it is my main living space.",
          "I have a comfy bed, a big desk with my laptop where I spend most of my time, and a small wardrobe.",
          "My favorite thing about my room is the big window.",
          "A lot of natural sunlight comes in during the afternoon, which makes the room feel really bright and warm.",
          "Plus, it's super close to a convenience store and my gym, so it's really convenient.",
          "Overall, it's a little compact, you know, but it's my own private sanctuary where I can totally relax and focus."
        ],
        ko: [
          "음, 제가 사는 집에 대해 얘기해 드릴게요.",
          "저는 천안의 아늑한 원룸에서 혼자 살고 있고, 여기서 산 지 {PERIOD} 정도 됐어요.",
          "아주 넓지는 않지만 필요한 게 다 있어서 정말 마음에 들어요.",
          "현관에 들어서자마자 옆에 작은 주방 공간이 있고, 바로 옆이 제가 주로 지내는 생활 공간이에요.",
          "편안한 침대랑, 제가 대부분 시간을 보내는 노트북이 놓인 큰 책상, 그리고 작은 옷장이 있어요.",
          "제 방에서 가장 마음에 드는 건 큰 창문이에요.",
          "오후에 자연광이 많이 들어와서 방이 정말 밝고 따뜻하게 느껴지거든요.",
          "게다가 편의점이랑 헬스장이 바로 가까워서 정말 편리해요.",
          "전반적으로 조금 아담하긴 하지만, 제가 완전히 쉬고 집중할 수 있는 저만의 아지트 같은 공간이에요."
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
        title: "A-1. 묘사 & 루틴",
        type: "Description / Routine",
        tip: "첫 1문장(돌려막기 스위치)만 문제에 맞게 교체!",
        flow: "주제 스위치(1문장) → 빈도/시간대 → 준비(이어폰·준비운동) → 헬스 루틴 → 공원 묘사 → 스트레스 해소 마무리",
        switches: [
          {
            label: "공원 문제",
            text: "My favorite park is a small neighborhood park just five minutes from my place.",
            ko: "제가 가장 좋아하는 공원은 집에서 딱 5분 거리에 있는 작은 동네 공원이에요."
          },
          {
            label: "걷기/조깅 문제",
            text: "Whenever I need to clear my head, I go for a walk or a jog at a park near my place.",
            ko: "머리를 식히고 싶을 때마다 저는 집 근처 공원에 가서 걷거나 조깅을 해요."
          },
          {
            label: "헬스 문제",
            text: "I usually work out at a local gym near my place, and right before or after that, I like to jog at the nearby park.",
            ko: "저는 보통 집 근처 헬스장에서 운동하고, 그 직전이나 직후에 근처 공원에서 조깅하는 걸 좋아해요."
          }
        ],
        sentences: [
          "{SWITCH}",
          "Usually, I go there about three or four times a week, mostly in the late afternoon.",
          "First, I put on my wireless earbuds, turn on my favorite upbeat playlist, and do a quick warm-up.",
          "If it's a gym day, I focus on weight training for about an hour—like bench presses and pull-ups—to build muscle and stay lean.",
          "And when I'm at the park, I love walking or jogging along the tree-lined trail.",
          "There are always lots of people walking their dogs or families hanging out, so the vibe is super peaceful and refreshing.",
          "To be honest, sitting at my desk all day can get really stressful.",
          "So sweating it out like this is literally the best way for me to recharge my energy and stay in shape."
        ],
        ko: [
          "{SWITCH}",
          "보통 일주일에 서너 번, 주로 늦은 오후에 가요.",
          "먼저 무선 이어폰을 끼고 좋아하는 신나는 플레이리스트를 켠 다음 가볍게 몸을 풀어요.",
          "헬스장 가는 날에는 근육을 키우고 몸매를 유지하려고 벤치프레스나 턱걸이 같은 웨이트 트레이닝을 한 시간 정도 집중해서 해요.",
          "그리고 공원에 있을 때는 가로수 산책로를 따라 걷거나 조깅하는 걸 좋아해요.",
          "강아지를 산책시키는 사람들이나 가족들이 항상 많아서 분위기가 정말 평화롭고 상쾌하거든요.",
          "솔직히 하루 종일 책상에 앉아 있으면 스트레스가 꽤 쌓이잖아요.",
          "그래서 이렇게 땀을 빼는 게 에너지를 재충전하고 건강을 유지하는 최고의 방법이에요."
        ]
      },
      {
        id: "a2-past",
        title: "A-2. 기억에 남는 과거 경험",
        type: "Past Story · 과거 시제 핵심",
        tip: "공원·걷기·조깅·헬스 4개 주제 100% 재사용 (컨디션 최악이던 날 억지로 나갔다가 역대급 개운했던 썰)",
        flow: "과거 도입 → 최악 컨디션 → 침대에 눕고 싶음 → 억지로 나감(스위치) → 반전(이슬비·러너스 하이) → 깨달음 마무리",
        switches: [
          {
            label: "공원/조깅 버전",
            text: "However, I pushed myself to put on my sneakers and went to the park anyway.",
            ko: "그래도 마음을 다잡고 운동화를 신은 뒤 결국 공원에 나갔어요."
          },
          {
            label: "헬스장 버전",
            text: "However, I pushed myself to put on my sneakers and went to the gym anyway.",
            ko: "그래도 마음을 다잡고 운동화를 신은 뒤 결국 헬스장에 갔어요."
          }
        ],
        sentences: [
          "Actually, I have a really memorable experience from a few months ago.",
          "At that time, I was super stressed out and exhausted, so I honestly didn't feel like going out at all.",
          "I just wanted to lie in bed and scroll on my phone.",
          "{SWITCH}",
          "You know what happened? Right when I started working out, it began to drizzle a little bit—and the air was surprisingly cool and fresh.",
          "Instead of stopping, I just kept going with my music blasting in my ears.",
          "About thirty minutes in, I felt this amazing rush of energy—like a runner's high! All my stress just melted away.",
          "Long story short, I ended up having one of the best workouts of my life.",
          "After that day, I realized that the hardest part is just getting out the door.",
          "All in all, it was a total game-changer for my routine."
        ],
        ko: [
          "사실 몇 달 전에 정말 기억에 남는 경험이 하나 있어요.",
          "그때 제가 스트레스를 너무 많이 받고 지쳐 있어서, 솔직히 밖에 나갈 기분이 전혀 아니었거든요.",
          "그냥 침대에 누워서 휴대폰만 보고 싶었어요.",
          "{SWITCH}",
          "그런데 무슨 일이 있었는지 아세요? 운동을 막 시작하자마자 이슬비가 살짝 내리기 시작했는데, 공기가 의외로 시원하고 상쾌한 거예요.",
          "멈추지 않고 귀에 음악을 크게 틀어둔 채 계속 했어요.",
          "30분쯤 지나니까 러너스 하이처럼 엄청난 에너지가 확 밀려오더라고요! 스트레스가 싹 녹아내렸어요.",
          "짧게 말하면, 제 인생 최고의 운동 중 하나가 됐죠.",
          "그날 이후로 제일 어려운 건 그저 현관문을 나서는 것뿐이라는 걸 깨달았어요.",
          "결론적으로 제 운동 루틴을 완전히 바꿔놓은 계기였어요."
        ]
      },
      {
        id: "a3-compare",
        title: "A-3. 과거 vs 현재 변화",
        type: "Comparison · used to 활용",
        tip: "Back in the day + used to 패턴으로 과거-현재 대비를 또렷하게!",
        flow: "변화 선언 → 과거(운동 안 함·야식·피곤) → 전환(However) → 현재(루틴·식단·기록) → 달라진 컨디션 마무리",
        sentences: [
          "Well, my exercise habits have changed a lot compared to the past.",
          "Back in the day, I used to be a total couch potato.",
          "I barely worked out, stayed up super late, and ate a lot of junk food.",
          "Because of that, I used to feel tired all the time and couldn't focus well.",
          "However, things are totally different now.",
          "Recently, I decided to take my health seriously, so I started following a strict workout routine and eating cleaner.",
          "Now I hit the gym and jog at the park regularly, and I even track my progress.",
          "To be honest, I feel way more energetic and confident than before. I'm really proud of how consistent I've become!"
        ],
        ko: [
          "음, 제 운동 습관은 예전과 비교해서 정말 많이 바뀌었어요.",
          "예전에는 완전히 집에만 누워 있는 스타일이었거든요.",
          "운동은 거의 안 하고, 엄청 늦게 자고, 정크푸드를 많이 먹었어요.",
          "그래서 늘 피곤했고 집중도 잘 안 됐어요.",
          "하지만 지금은 완전히 달라졌어요.",
          "최근에 건강을 제대로 챙기기로 결심해서, 규칙적인 운동 루틴을 따르고 식단도 깔끔하게 먹기 시작했어요.",
          "이제는 헬스장도 가고 공원 조깅도 꾸준히 하고, 심지어 변화 과정도 기록해요.",
          "솔직히 예전보다 훨씬 활기차고 자신감도 생겼어요. 이렇게 꾸준히 하는 제가 꽤 뿌듯해요!"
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
        title: "B-1. 취향 & 루틴 (음악·콘서트)",
        type: "Preference / Routine",
        tip: "바운디(Vaundy) 소스 · 콘서트 문제일 때 마지막 문장 추가",
        flow: "음악 애정 선언 → 듣는 일상 → 최애 가수(바운디) → 좋아하는 이유(장르 믹스) → 기분 전환 효과 → 콘서트 연결",
        sentences: [
          "Honestly, I can't live without music.",
          "I listen to it pretty much every day—especially when I'm walking, working out, or just chilling in my room.",
          "My absolute favorite artist is a Japanese singer-songwriter named Vaundy.",
          "What I love about him is that he doesn't stick to just one genre.",
          "He mixes pop, rock, and funky beats, so his songs never get boring.",
          "Whenever I feel tired or stressed, I just put on my earbuds and play his upbeat tracks. It instantly boosts my mood and gives me energy!",
          "That's why I love going to live concerts, too. Hearing that kind of music live with a huge crowd is on a whole different level compared to listening through earphones."
        ],
        ko: [
          "솔직히 저는 음악 없이는 못 살아요.",
          "거의 매일 듣는데, 특히 걷거나 운동할 때, 아니면 그냥 방에서 쉴 때 자주 들어요.",
          "제가 제일 좋아하는 아티스트는 바운디라는 일본 싱어송라이터예요.",
          "그를 좋아하는 이유는 한 가지 장르에만 머물지 않는다는 점이에요.",
          "팝, 록, 펑키한 비트를 섞어서 노래가 절대 지루하지 않거든요.",
          "피곤하거나 스트레스받을 때마다 이어폰을 끼고 바운디의 신나는 곡을 틀어요. 그러면 기분이 바로 좋아지고 에너지가 생겨요!",
          "그래서 라이브 콘서트 가는 것도 좋아해요. 많은 관객과 함께 라이브로 듣는 건 이어폰으로 듣는 것과는 차원이 다르거든요."
        ]
      },
      {
        id: "b1-movie",
        title: "B-1'. 취향 & 루틴 (영화)",
        type: "Preference / Routine",
        tip: "SF 영화 Dune + IMAX 극장 관람 루틴",
        flow: "영화광/장르 선언(SF) → 좋아하는 이유(세계관·영상미, 듄) → 극장 IMAX 선호 → 관람 루틴(팝콘·중앙석) → 몰입/스트레스 해소",
        sentences: [
          "Well, I'm a huge movie buff, and my favorite genre is definitely sci-fi.",
          "To be honest, I love movies with massive world-building and mind-blowing visuals, like Dune.",
          "Whenever a big sci-fi movie comes out, I always try to watch it at a movie theater—preferably on an IMAX screen—rather than watching it at home.",
          "Usually, I grab some popcorn and a drink, sit right in the middle of the theater, and just let myself get completely immersed.",
          "For two or three hours, I can totally escape reality and forget about all my stress."
        ],
        ko: [
          "음, 저는 엄청난 영화광이고 가장 좋아하는 장르는 단연 SF예요.",
          "솔직히 듄처럼 거대한 세계관과 압도적인 영상미를 가진 영화를 정말 좋아하거든요.",
          "큰 SF 영화가 개봉할 때마다 집에서 보기보다는 꼭 영화관, 가능하면 아이맥스 관에서 보려고 해요.",
          "보통 팝콘이랑 음료를 사서 상영관 딱 중앙 자리에 앉아 완전히 몰입해서 봐요.",
          "두세 시간 동안은 현실에서 완전히 벗어나 스트레스를 다 잊을 수 있어요."
        ]
      },
      {
        id: "b2-movie-past",
        title: "B-2 ①. 과거 경험 (Dune IMAX 썰)",
        type: "Past Story · 영화용",
        tip: "감정 표현(my jaw literally dropped, in awe)을 살려 읽으세요",
        flow: "과거 도입(듄 IMAX) → 혼자 간 이유 → 시작하자마자 충격 → 영상미+사운드 묘사 → 시간 순삭 반전 → 여운·최고 경험 마무리",
        sentences: [
          "Actually, I still vividly remember the day I watched Dune in an IMAX theater.",
          "I went there by myself on a weekend afternoon because I really wanted to focus on the movie.",
          "As soon as the movie started, my jaw literally dropped.",
          "The desert cinematography was breathtaking, and the soundtrack was so powerful that my seat actually vibrated!",
          "You know what's crazy? It was almost three hours long, but it felt like thirty minutes.",
          "When the credits rolled, I just sat there for a moment in awe.",
          "All in all, it was hands-down the best theater experience I've ever had."
        ],
        ko: [
          "사실 듄을 아이맥스 영화관에서 봤던 날이 아직도 생생하게 기억나요.",
          "영화에 진짜 집중하고 싶어서 주말 오후에 혼자 갔거든요.",
          "영화가 시작되자마자 말 그대로 입이 떡 벌어졌어요.",
          "사막 영상미가 숨 막힐 정도였고, 사운드트랙이 너무 강렬해서 제 좌석이 실제로 진동할 정도였어요!",
          "신기한 게 뭔지 아세요? 러닝타임이 거의 3시간인데 30분처럼 느껴졌어요.",
          "엔딩 크레딧이 올라갈 때 감탄에 빠져서 한동안 그냥 자리에 앉아 있었어요.",
          "전반적으로 제가 겪어본 단연 최고의 영화관 경험이었어요."
        ]
      },
      {
        id: "b2-concert-past",
        title: "B-2 ②. 과거 경험 (라이브 콘서트 썰)",
        type: "Past Story · 음악·콘서트용",
        tip: "현장감 있는 동사(went wild, got literal goosebumps, screamed) 강조",
        flow: "과거 도입 → 친구와 방문/만원 공연장 → 아티스트 등장·열광 → 떼창 묘사 → 소름·목 쉼 → 전율 마무리",
        sentences: [
          "Actually, I had an unforgettable experience at a live concert a while ago.",
          "I went to see a live show with my friend, and the venue was completely packed.",
          "When the artist—like Vaundy—walked onto the stage and started singing his hit song, the entire crowd went wild.",
          "Everyone was jumping up and down and singing along at the top of their lungs.",
          "Honestly, I got literal goosebumps! I screamed so much that I almost lost my voice the next day.",
          "Long story short, it was pure adrenaline, and I'll never forget that electric atmosphere."
        ],
        ko: [
          "사실 얼마 전에 라이브 콘서트에서 잊지 못할 경험이 있었어요.",
          "친구랑 공연을 보러 갔는데 공연장이 완전히 꽉 차 있었어요.",
          "바운디 같은 아티스트가 무대 위로 걸어 나와 히트곡을 부르기 시작하자 관객 전체가 열광했어요.",
          "다들 방방 뛰면서 목청껏 따라 부르더라고요.",
          "솔직히 진짜 소름이 돋았어요! 소리를 너무 질러서 다음 날 목소리가 거의 안 나올 뻔했어요.",
          "짧게 말하면 아드레날린이 폭발하는 시간이었고, 그 짜릿한 분위기를 절대 못 잊을 거예요."
        ]
      },
      {
        id: "b3-compare",
        title: "B-3. 과거 vs 현재 변화 (공통)",
        type: "Comparison · 음악·영화 공통",
        tip: "음악/영화 중 출제된 단어만 바꿔서 말하면 100% 재사용",
        flow: "변화 스위치 → 과거(시간 때우기용 대충 소비) → 전환(However) → 현재(취향 뚜렷: 바운디·듄) → 분위기/경험 중시 마무리",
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
          "Back in the day, I used to just listen to random Top 100 pop songs or watch light comedy movies just to kill time on my phone.",
          "I didn't really care about the quality or the artists.",
          "However, these days, I'm way more selective.",
          "I like digging deep into artists with unique styles like Vaundy, and for movies, I prefer epic sci-fi films like Dune where the visuals and sound really blow my mind.",
          "You know, I care a lot more about the whole vibe and experience now."
        ],
        ko: [
          "{SWITCH}",
          "예전에는 그냥 시간 때우려고 폰으로 아무 인기 차트 팝송이나 듣거나 가벼운 코미디 영화를 보곤 했어요.",
          "퀄리티나 아티스트는 별로 신경 안 썼거든요.",
          "하지만 요즘은 훨씬 더 까다롭게 골라요.",
          "바운디처럼 독특한 스타일을 가진 아티스트를 깊게 파고드는 걸 좋아하고, 영화는 듄처럼 영상미와 사운드가 압도적인 대작 SF를 선호해요.",
          "이제는 전체적인 분위기와 경험 자체를 훨씬 더 중요하게 생각해요."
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
        title: "C-1. 카페 묘사 & 루틴",
        type: "Cafes · 묘사 & 루틴",
        tip: "단골 카페(아아 + 노트북 코너석) 스토리",
        flow: "단골 카페 도입 → 인테리어 묘사 → 빈도/메뉴(얼죽아) → 자리/할 일 → 분위기/집중 효과 → 제2의 집 마무리",
        sentences: [
          "Well, I'm a huge fan of going to cafes, and I actually have a favorite go-to spot right near my place.",
          "It's a super cozy, modern cafe with warm lighting and big windows.",
          "Usually, I go there two or three times a week in the afternoon. I always order a tall iced Americano—even in the winter!",
          "Once I get my drink, I grab a corner seat with a power outlet, open my laptop, and focus on my personal projects or read.",
          "The background music is really chill, and the smell of freshly brewed coffee instantly helps me concentrate.",
          "Honestly, it's like my second home whenever I need a change of scenery."
        ],
        ko: [
          "음, 저는 카페 가는 걸 정말 좋아하고 집 바로 근처에 자주 가는 단골 카페가 있어요.",
          "따뜻한 조명에 큰 창문이 있는 아주 아늑하고 모던한 카페예요.",
          "보통 일주일에 두세 번 오후에 가는데, 겨울에도 늘 톨 사이즈 아이스 아메리카노를 시켜요!",
          "음료가 나오면 콘센트가 있는 구석 자리에 앉아서 노트북을 펴고 개인 프로젝트에 집중하거나 책을 읽어요.",
          "배경 음악이 정말 잔잔하고, 갓 내린 커피 향이 바로 집중할 수 있게 도와주거든요.",
          "솔직히 기분 전환이 필요할 때마다 찾는 제2의 집 같은 곳이에요."
        ]
      },
      {
        id: "c2-shopping",
        title: "C-2. 쇼핑 루틴 & 실수 경험",
        type: "Shopping · 루틴 + Past Story",
        tip: "온라인 러닝화 사이즈 실수 썰 (쇼핑 문제 만능)",
        flow: "온라인 쇼핑 루틴 → 옷/신발은 오프라인 선호 → 실수 경험 도입 → 러닝화 세일 구매 → 사이즈 미스 발견 → 교환·교훈 마무리",
        sentences: [
          "To be honest, I do most of my shopping online these days—especially for daily necessities or gym gear—because it's super fast and convenient.",
          "However, when it comes to clothes or shoes, I still prefer going to a shopping mall so I can try them on myself.",
          "Actually, I had a funny shopping experience a few months ago.",
          "I ordered a pair of running shoes online because they were on a huge sale.",
          "I was so excited when the package arrived, but as soon as I tried them on, they were way too tight!",
          "I realized I had accidentally clicked the wrong size.",
          "Long story short, I had to request an exchange and wait another week.",
          "Ever since then, I always double-check the size chart and reviews before hitting the order button!"
        ],
        ko: [
          "솔직히 요즘은 빠르고 편리해서 생필품이나 운동용품 같은 쇼핑은 대부분 온라인으로 해요.",
          "하지만 옷이나 신발은 직접 입어보고 신어볼 수 있게 아직도 쇼핑몰에 가는 걸 선호해요.",
          "사실 몇 달 전에 웃긴 쇼핑 경험이 하나 있었어요.",
          "크게 세일하길래 온라인으로 러닝화를 한 켤레 주문했거든요.",
          "택배가 왔을 때 너무 신났는데, 신어보자마자 발이 너무 꽉 끼는 거예요!",
          "알고 보니 제가 실수로 사이즈를 잘못 눌렀더라고요.",
          "짧게 말하면, 교환 신청을 하고 일주일을 더 기다려야 했어요.",
          "그 뒤로는 주문 버튼을 누르기 전에 항상 사이즈표랑 후기를 두 번씩 확인해요!"
        ]
      },
      {
        id: "c3-staycation",
        title: "C-3. 집에서 보내는 휴가",
        type: "Staycation · 루틴",
        tip: "클러스터 A(공원), B(Dune, Vaundy) 소스를 자연스럽게 섞어 복습 효과까지!",
        flow: "집콕 휴가 최고 → 오전(알람 끄고 늦잠) → 낮(배달음식+듄 정주행) → 저녁(공원 산책+바운디) → 가성비·재충전 마무리",
        sentences: [
          "Honestly, sometimes the best vacation is just staying at home and doing nothing!",
          "Whenever I take a staycation in my studio apartment, the first thing I do is turn off my alarm and sleep in until noon.",
          "Then, I order my favorite food—like fried chicken or spicy noodles—and binge-watch sci-fi movies like Dune in bed.",
          "Later in the evening, if I feel like getting some fresh air, I just take a slow walk at the nearby park while listening to Vaundy.",
          "You know, traveling is fun, but a staycation costs almost nothing and lets me recharge 100% without any stress or crowds."
        ],
        ko: [
          "솔직히 가끔은 그냥 집에 있으면서 아무것도 안 하는 게 최고의 휴가예요!",
          "원룸에서 홈캉스를 보낼 때 제일 먼저 하는 건 알람을 끄고 정오까지 늦잠 자는 거예요.",
          "그다음엔 치킨이나 매운 면 요리 같은 좋아하는 음식을 시켜서 침대에서 듄 같은 SF 영화를 정주행해요.",
          "저녁 무렵에 바깥 바람을 쐬고 싶으면 바운디 노래를 들으면서 근처 공원을 천천히 산책해요.",
          "여행도 재밌지만, 집에서 쉬면 돈도 거의 안 들고 인파나 스트레스 없이 100% 재충전할 수 있어요."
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
        tip: "첫 1문장 스위치만 교체하면 국내여행·해변 모두 커버!",
        flow: "주제 스위치 → 강릉·부산 공통점 → 강릉 묘사(동해·커피거리) → 부산 묘사(해운대·광안리 야경) → 해변 루틴(맨발 산책·해산물)",
        switches: [
          {
            label: "국내 여행 문제",
            text: "My favorite domestic travel destinations in Korea are definitely Gangneung and Busan.",
            ko: "제가 한국에서 가장 좋아하는 국내 여행지는 단연 강릉과 부산이에요."
          },
          {
            label: "해변 문제",
            text: "Whenever I want to see the ocean, I love going to the beaches in Busan or Gangneung.",
            ko: "바다가 보고 싶을 때마다 저는 부산이나 강릉 해변에 가는 걸 좋아해요."
          }
        ],
        sentences: [
          "{SWITCH}",
          "Both cities are famous for their stunning beaches and amazing food.",
          "In Gangneung, the East Sea is super clear and blue, and there's a famous coffee street right along the beach where you can drink coffee with an ocean view.",
          "And in Busan, places like Haeundae and Gwangalli Beach have an incredible city skyline right next to the ocean—especially at night when the bridge lights up!",
          "Usually, when I visit the beach, I don't even have to swim.",
          "I just love walking barefoot along the sand, listening to the sound of the waves, and eating fresh seafood at a nearby restaurant. It instantly clears my mind."
        ],
        ko: [
          "{SWITCH}",
          "두 도시 모두 멋진 해변과 맛있는 음식으로 유명해요.",
          "강릉은 동해 바다가 정말 맑고 푸르고, 해변 바로 옆에 유명한 커피거리가 있어서 바다를 보며 커피를 마실 수 있어요.",
          "그리고 부산은 해운대나 광안리 해변 바로 옆에 멋진 도시 스카이라인이 펼쳐져 있는데, 특히 밤에 대교 조명이 켜질 때 정말 예뻐요!",
          "보통 바다에 가면 굳이 수영은 안 해도 괜찮아요.",
          "그냥 모래사장을 맨발로 걷고 파도 소리를 들으면서 근처 식당에서 신선한 해산물을 먹는 걸 좋아해요. 머리가 바로 맑아지거든요."
        ]
      },
      {
        id: "d2-past",
        title: "D-2. 기억에 남는 바다 여행 썰",
        type: "Past Story · 국내여행·해변 공통",
        tip: "갑자기 폭우 → 오션뷰 카페 대피 → 오히려 최고의 추억(반전 구조)",
        flow: "과거 도입(부산 KTX) → 초반 화창/해산물 → 위기(갑자기 폭우·우산 없음) → 오션뷰 카페 대피 → 반전(창밖 빗소리·최고의 순간) → 마무리",
        sentences: [
          "Actually, I have an unforgettable memory from a trip to Busan with my friends.",
          "We took the KTX train early in the morning and arrived right around lunchtime.",
          "At first, the weather was gorgeous, so we walked along the beach, took tons of photos, and ate some amazing local seafood.",
          "You know what happened in the afternoon? Out of nowhere, it started pouring rain!",
          "We didn't have umbrellas, so we ran into a random ocean-view cafe completely soaked.",
          "Surprisingly, that turned out to be the highlight of the trip.",
          "Sitting by the window with warm coffee, watching the rain hit the ocean, and laughing about how soaked we were—it was pure magic.",
          "Long story short, even though our plans got ruined by the rain, it ended up being one of the best trips of my life."
        ],
        ko: [
          "사실 친구들과 부산 여행 갔을 때 잊지 못할 추억이 하나 있어요.",
          "이른 아침에 KTX를 타고 점심시간 딱 맞춰 도착했어요.",
          "처음엔 날씨가 너무 좋아서 해변을 걷고 사진도 엄청 찍고 맛있는 현지 해산물도 먹었어요.",
          "그런데 오후에 무슨 일이 있었는지 아세요? 갑자기 폭우가 쏟아지기 시작한 거예요!",
          "우산이 없어서 흠뻑 젖은 채로 아무 오션뷰 카페에나 뛰어 들어갔어요.",
          "놀랍게도 그게 여행의 하이라이트가 됐어요.",
          "따뜻한 커피를 들고 창가에 앉아 바다에 비 내리는 걸 보면서, 다 젖은 모습에 웃던 그 순간이 정말 마법 같았어요.",
          "짧게 말하면, 비 때문에 계획은 망쳤지만 결국 제 인생 최고의 여행 중 하나가 됐죠."
        ]
      },
      {
        id: "d3-compare",
        title: "D-3. 과거 vs 현재 여행 스타일",
        type: "Comparison · used to 활용",
        tip: "빡빡한 가족 패키지 스타일 → 여유로운 슬로우 트립 대비",
        flow: "변화 선언 → 과거(가족·빡빡한 일정·사진만 찍고 지침) → 전환(However) → 현재(여유로운 슬로우 트립) → 만족도 상승 마무리",
        sentences: [
          "Well, my travel style has changed a lot compared to when I was younger.",
          "Back in the day, I used to travel mostly with my family, and we always followed a super tight schedule—rushing from one tourist spot to another just to take pictures.",
          "By the time we got home, I was honestly even more exhausted!",
          "However, these days, I prefer slow, chill trips to places like Gangneung or Busan.",
          "I don't plan every single hour anymore.",
          "I just pick one or two good restaurants, walk along the beach, and enjoy the vibe at my own pace.",
          "To be honest, I enjoy traveling way more now."
        ],
        ko: [
          "음, 제 여행 스타일은 어렸을 때와 비교해서 정말 많이 바뀌었어요.",
          "예전에는 주로 가족이랑 여행을 다녔는데, 사진 찍으려고 관광지 이곳저곳을 뛰어다니는 엄청 빡빡한 일정을 따랐거든요.",
          "집에 돌아올 때쯤이면 솔직히 더 지쳐 있었어요!",
          "하지만 요즘은 강릉이나 부산 같은 곳으로 느긋하고 여유롭게 가는 여행을 선호해요.",
          "더 이상 매시간 단위로 계획을 짜지 않아요.",
          "그냥 맛집 한두 군데만 고르고 해변을 걸으면서 제 페이스대로 분위기를 즐겨요.",
          "솔직히 지금이 여행을 훨씬 더 재밌게 즐기고 있어요."
        ]
      }
    ]
  }
];
