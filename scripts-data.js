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
        sentences: [
          "Hi Eva! Nice to meet you. Let me briefly introduce myself.",
          "My name is {NAME}, and I'm in my early twenties.",
          "Currently, I live alone in a small studio apartment in Cheonan.",
          "To be honest, I'm a pretty active and goal-oriented person.",
          "In my free time, I really enjoy working out at the gym, jogging at a nearby park, and listening to music to relieve stress.",
          "Sometimes, I just chill at a cozy cafe or watch movies at home.",
          "I'm excited to take this test today. Let's get started!"
        ]
      },
      {
        id: "q-home",
        title: "필수. 집(자취방) 묘사",
        type: "묘사 · 약 1분 10초",
        tip: "공간 구조 → 가장 좋아하는 요소(큰 창문) → 편의성 → 한 줄 요약",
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
        switches: [
          {
            label: "공원 문제",
            text: "My favorite park is a small neighborhood park just five minutes from my place."
          },
          {
            label: "걷기/조깅 문제",
            text: "Whenever I need to clear my head, I go for a walk or a jog at a park near my place."
          },
          {
            label: "헬스 문제",
            text: "I usually work out at a local gym near my place, and right before or after that, I like to jog at the nearby park."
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
        ]
      },
      {
        id: "a2-past",
        title: "A-2. 기억에 남는 과거 경험",
        type: "Past Story · 과거 시제 핵심",
        tip: "공원·걷기·조깅·헬스 4개 주제 100% 재사용 (컨디션 최악이던 날 억지로 나갔다가 역대급 개운했던 썰)",
        switches: [
          { label: "공원/조깅 버전", text: "However, I pushed myself to put on my sneakers and went to the park anyway." },
          { label: "헬스장 버전", text: "However, I pushed myself to put on my sneakers and went to the gym anyway." }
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
        ]
      },
      {
        id: "a3-compare",
        title: "A-3. 과거 vs 현재 변화",
        type: "Comparison · used to 활용",
        tip: "Back in the day + used to 패턴으로 과거-현재 대비를 또렷하게!",
        sentences: [
          "Well, my exercise habits have changed a lot compared to the past.",
          "Back in the day, I used to be a total couch potato.",
          "I barely worked out, stayed up super late, and ate a lot of junk food.",
          "Because of that, I used to feel tired all the time and couldn't focus well.",
          "However, things are totally different now.",
          "Recently, I decided to take my health seriously, so I started following a strict workout routine and eating cleaner.",
          "Now I hit the gym and jog at the park regularly, and I even track my progress.",
          "To be honest, I feel way more energetic and confident than before. I'm really proud of how consistent I've become!"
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
        sentences: [
          "Honestly, I can't live without music.",
          "I listen to it pretty much every day—especially when I'm walking, working out, or just chilling in my room.",
          "My absolute favorite artist is a Japanese singer-songwriter named Vaundy.",
          "What I love about him is that he doesn't stick to just one genre.",
          "He mixes pop, rock, and funky beats, so his songs never get boring.",
          "Whenever I feel tired or stressed, I just put on my earbuds and play his upbeat tracks. It instantly boosts my mood and gives me energy!",
          "That's why I love going to live concerts, too. Hearing that kind of music live with a huge crowd is on a whole different level compared to listening through earphones."
        ]
      },
      {
        id: "b1-movie",
        title: "B-1'. 취향 & 루틴 (영화)",
        type: "Preference / Routine",
        tip: "SF 영화 Dune + IMAX 극장 관람 루틴",
        sentences: [
          "Well, I'm a huge movie buff, and my favorite genre is definitely sci-fi.",
          "To be honest, I love movies with massive world-building and mind-blowing visuals, like Dune.",
          "Whenever a big sci-fi movie comes out, I always try to watch it at a movie theater—preferably on an IMAX screen—rather than watching it at home.",
          "Usually, I grab some popcorn and a drink, sit right in the middle of the theater, and just let myself get completely immersed.",
          "For two or three hours, I can totally escape reality and forget about all my stress."
        ]
      },
      {
        id: "b2-movie-past",
        title: "B-2 ①. 과거 경험 (Dune IMAX 썰)",
        type: "Past Story · 영화용",
        tip: "감정 표현(my jaw literally dropped, in awe)을 살려 읽으세요",
        sentences: [
          "Actually, I still vividly remember the day I watched Dune in an IMAX theater.",
          "I went there by myself on a weekend afternoon because I really wanted to focus on the movie.",
          "As soon as the movie started, my jaw literally dropped.",
          "The desert cinematography was breathtaking, and the soundtrack was so powerful that my seat actually vibrated!",
          "You know what's crazy? It was almost three hours long, but it felt like thirty minutes.",
          "When the credits rolled, I just sat there for a moment in awe.",
          "All in all, it was hands-down the best theater experience I've ever had."
        ]
      },
      {
        id: "b2-concert-past",
        title: "B-2 ②. 과거 경험 (라이브 콘서트 썰)",
        type: "Past Story · 음악·콘서트용",
        tip: "현장감 있는 동사(went wild, got literal goosebumps, screamed) 강조",
        sentences: [
          "Actually, I had an unforgettable experience at a live concert a while ago.",
          "I went to see a live show with my friend, and the venue was completely packed.",
          "When the artist—like Vaundy—walked onto the stage and started singing his hit song, the entire crowd went wild.",
          "Everyone was jumping up and down and singing along at the top of their lungs.",
          "Honestly, I got literal goosebumps! I screamed so much that I almost lost my voice the next day.",
          "Long story short, it was pure adrenaline, and I'll never forget that electric atmosphere."
        ]
      },
      {
        id: "b3-compare",
        title: "B-3. 과거 vs 현재 변화 (공통)",
        type: "Comparison · 음악·영화 공통",
        tip: "음악/영화 중 출제된 단어만 바꿔서 말하면 100% 재사용",
        switches: [
          { label: "음악 문제", text: "Well, the way I enjoy music has changed quite a bit over the years." },
          { label: "영화 문제", text: "Well, the way I enjoy movies has changed quite a bit over the years." }
        ],
        sentences: [
          "{SWITCH}",
          "Back in the day, I used to just listen to random Top 100 pop songs or watch light comedy movies just to kill time on my phone.",
          "I didn't really care about the quality or the artists.",
          "However, these days, I'm way more selective.",
          "I like digging deep into artists with unique styles like Vaundy, and for movies, I prefer epic sci-fi films like Dune where the visuals and sound really blow my mind.",
          "You know, I care a lot more about the whole vibe and experience now."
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
        sentences: [
          "Well, I'm a huge fan of going to cafes, and I actually have a favorite go-to spot right near my place.",
          "It's a super cozy, modern cafe with warm lighting and big windows.",
          "Usually, I go there two or three times a week in the afternoon. I always order a tall iced Americano—even in the winter!",
          "Once I get my drink, I grab a corner seat with a power outlet, open my laptop, and focus on my personal projects or read.",
          "The background music is really chill, and the smell of freshly brewed coffee instantly helps me concentrate.",
          "Honestly, it's like my second home whenever I need a change of scenery."
        ]
      },
      {
        id: "c2-shopping",
        title: "C-2. 쇼핑 루틴 & 실수 경험",
        type: "Shopping · 루틴 + Past Story",
        tip: "온라인 러닝화 사이즈 실수 썰 (쇼핑 문제 만능)",
        sentences: [
          "To be honest, I do most of my shopping online these days—especially for daily necessities or gym gear—because it's super fast and convenient.",
          "However, when it comes to clothes or shoes, I still prefer going to a shopping mall so I can try them on myself.",
          "Actually, I had a funny shopping experience a few months ago.",
          "I ordered a pair of running shoes online because they were on a huge sale.",
          "I was so excited when the package arrived, but as soon as I tried them on, they were way too tight!",
          "I realized I had accidentally clicked the wrong size.",
          "Long story short, I had to request an exchange and wait another week.",
          "Ever since then, I always double-check the size chart and reviews before hitting the order button!"
        ]
      },
      {
        id: "c3-staycation",
        title: "C-3. 집에서 보내는 휴가",
        type: "Staycation · 루틴",
        tip: "클러스터 A(공원), B(Dune, Vaundy) 소스를 자연스럽게 섞어 복습 효과까지!",
        sentences: [
          "Honestly, sometimes the best vacation is just staying at home and doing nothing!",
          "Whenever I take a staycation in my studio apartment, the first thing I do is turn off my alarm and sleep in until noon.",
          "Then, I order my favorite food—like fried chicken or spicy noodles—and binge-watch sci-fi movies like Dune in bed.",
          "Later in the evening, if I feel like getting some fresh air, I just take a slow walk at the nearby park while listening to Vaundy.",
          "You know, traveling is fun, but a staycation costs almost nothing and lets me recharge 100% without any stress or crowds."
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
        switches: [
          { label: "국내 여행 문제", text: "My favorite domestic travel destinations in Korea are definitely Gangneung and Busan." },
          { label: "해변 문제", text: "Whenever I want to see the ocean, I love going to the beaches in Busan or Gangneung." }
        ],
        sentences: [
          "{SWITCH}",
          "Both cities are famous for their stunning beaches and amazing food.",
          "In Gangneung, the East Sea is super clear and blue, and there's a famous coffee street right along the beach where you can drink coffee with an ocean view.",
          "And in Busan, places like Haeundae and Gwangalli Beach have an incredible city skyline right next to the ocean—especially at night when the bridge lights up!",
          "Usually, when I visit the beach, I don't even have to swim.",
          "I just love walking barefoot along the sand, listening to the sound of the waves, and eating fresh seafood at a nearby restaurant. It instantly clears my mind."
        ]
      },
      {
        id: "d2-past",
        title: "D-2. 기억에 남는 바다 여행 썰",
        type: "Past Story · 국내여행·해변 공통",
        tip: "갑자기 폭우 → 오션뷰 카페 대피 → 오히려 최고의 추억(반전 구조)",
        sentences: [
          "Actually, I have an unforgettable memory from a trip to Busan with my friends.",
          "We took the KTX train early in the morning and arrived right around lunchtime.",
          "At first, the weather was gorgeous, so we walked along the beach, took tons of photos, and ate some amazing local seafood.",
          "You know what happened in the afternoon? Out of nowhere, it started pouring rain!",
          "We didn't have umbrellas, so we ran into a random ocean-view cafe completely soaked.",
          "Surprisingly, that turned out to be the highlight of the trip.",
          "Sitting by the window with warm coffee, watching the rain hit the ocean, and laughing about how soaked we were—it was pure magic.",
          "Long story short, even though our plans got ruined by the rain, it ended up being one of the best trips of my life."
        ]
      },
      {
        id: "d3-compare",
        title: "D-3. 과거 vs 현재 여행 스타일",
        type: "Comparison · used to 활용",
        tip: "빡빡한 가족 패키지 스타일 → 여유로운 슬로우 트립 대비",
        sentences: [
          "Well, my travel style has changed a lot compared to when I was younger.",
          "Back in the day, I used to travel mostly with my family, and we always followed a super tight schedule—rushing from one tourist spot to another just to take pictures.",
          "By the time we got home, I was honestly even more exhausted!",
          "However, these days, I prefer slow, chill trips to places like Gangneung or Busan.",
          "I don't plan every single hour anymore.",
          "I just pick one or two good restaurants, walk along the beach, and enjoy the vibe at my own pace.",
          "To be honest, I enjoy traveling way more now."
        ]
      }
    ]
  }
];
