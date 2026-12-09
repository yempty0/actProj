/* =========================================================
   예빈 RUN : 나의 인생 연출 계획
   문구는 전부 아래 STORY 안에 있다. 여기만 고치면 게임 전체에 반영된다.
   goal = 그 스테이지에서 먹어야 하는 개수 (먹어야만 큰다)
   과거는 짧게 지나가고 미래는 길고 자세하게.
   diary = 달리는 중에 뜨는 미래 일기 (at = 진행도)
   ========================================================= */
const STORY = {
  title: '예빈 RUN',
  subtitle: '인생에는 되감기가 없다. 그래서 그냥 앞만 보고 달린다.',

  why: [
    ['달리기', '러닝 게임은 멈출 수도 없고 뒤로 갈 수도 없다. 시간도 똑같다. 그래서 과거는 금방 지나가고 미래가 훨씬 길다.'],
    ['먹기', '할머니 밥이랑 책이랑 자격증이랑 친구들까지. 먹어야만 큰다. 아무것도 안 하면 안 자란다.'],
    ['장애물', '돌담이랑 영어랑 떨리는 목소리까지 전부 내가 진짜 부딪혔던 것들이다. 그래도 게임오버는 없다.'],
    ['미래 일기', '미래 스테이지를 달리면 날짜가 적힌 일기가 뜬다. 언제 뭘 할지 구체적으로 적어 둔 내 계획이다.'],
    ['선택', '중간중간 직접 고르는 순간이 있다. 고른 대로 미래가 조금씩 바뀐다.'],
    ['엔딩', '마지막엔 침대에 눕는다. 후회 없이 실컷 놀다 가는 엔딩이다.'],
  ],

  stages: [
    /* ---------------- 과거 (짧게) ---------------- */
    {
      key: 'kid', bgi: 0, time: '과거', block: '🧒 어린 시절', name: '유치원생 예빈',
      sub: '할머니 할아버지 손에서 온 동네를 뛰어다니던 때',
      goal: 100, speed: 500,
      items: [['🍖','고기'],['🍚','할머니 밥'],['🥛','우유'],['🍎','사과'],['🩹','씩씩함']],
      low: '돌멩이', tall: '돌담', over: null,
      events: [
        { at: 0.3, type: 'rain', title: '할머니가 밥 먹으래!', sub: '하늘에서 반찬이 쏟아진다', dur: 5,
          items: [['🍚','할머니 밥'],['🍖','고기'],['🥚','계란'],['🥛','우유']] },
        { at: 0.65, type: 'faint', title: '쿵!!', sub: '돌담에 걸려 넘어졌다' },
      ],
      story: () => ({
        title: '뛰다가 넘어지고 또 뛰던 아이',
        paras: [
          '엄마 아빠는 두 분 다 일을 하셨다. 그래서 나는 할머니 할아버지 손에서 컸다.',
          '나는 진짜 가만히 있질 못하는 애였다. 무릎에 있는 흉터는 그때 생긴 건데 아직도 안 없어졌다.',
          '한 번은 돌담에 걸려 이마가 찢어져서 몇 바늘이나 꿰맸다. 태어나서 처음 기절해 봤는데 무섭기보다 신기했다.',
        ],
        point: '넘어져도 다시 뛰는 건 그때부터 몸에 붙은 습관 같다. 이 습관을 앞으로도 계속 들고 간다.',
      }),
    },
    {
      key: 'student', bgi: 1, time: '과거', block: '👓 고등학생', name: '고등학생 예빈',
      sub: '전교 1등 그리고 영어라는 약점',
      goal: 110, speed: 530,
      items: [['📚','책'],['🥇','전교 1등'],['✏️','연필'],['🔤','영어 단어'],['🎤','면접 연습']],
      low: '떨리는 목소리', tall: '수능', over: 'ENGLISH',
      events: [
        { at: 0.3, type: 'fever', title: '전교 1등 모드!', sub: '잠깐 무적이다 다 먹어라', dur: 5 },
        { at: 0.68, type: 'qte', title: '대학 면접 시작', sub: '목소리 떨림을 잡아라! 바늘이 초록색일 때 점프',
          icon: '🎤', need: 3, tries: 6, jitter: 1, ok: '떨렸지만 합격!! 🎉', bonus: 2 },
      ],
      story: () => ({
        title: '목소리가 떨려도',
        paras: [
          '지방에 살았지만 공부는 꽤 했다. 중학교 땐 전교 1등이었고 고등학교 때도 계속 상위권이었다.',
          '근데 영어만큼은 진짜 안 됐다. 결국 수능에서 영어가 발목을 잡았다.',
          '그래서 생기부로 중앙대 면접을 봤다. 말을 길게 하면 목소리가 무조건 떨리는데 그날도 엄청 떨렸다. 망했다 싶었는데 붙었다.',
        ],
        point: '약점이 있어도 끝까지 해 보면 문은 열린다. 이 경험이 앞으로 볼 면접들의 근거가 된다.',
      }),
    },
    /* ---------------- 현재 ---------------- */
    {
      key: 'adult', bgi: 2, time: '현재', block: '🏫 대학생', name: '대학생 예빈',
      sub: '소프트웨어학부 2학년 끝자락 2026년 겨울',
      goal: 140, speed: 560,
      items: [['💻','코딩'],['🎭','ACT 수업'],['🤝','친구들'],['🏠','기숙사'],['📈','학점'],['🍻','놀기']],
      low: '버그', tall: '시험 기간', over: '진로 고민',
      events: [
        { at: 0.22, type: 'wobble', title: '술자리 이벤트 🍻', sub: '화면이 좀 흔들린다 조심', dur: 6,
          items: [['🍻','짠'],['🍗','치킨'],['🍜','해장 라면']] },
        { at: 0.5, type: 'rain', title: '학점 발표 날!', sub: '놀았는데 학점이 잘 나왔다 기숙사 합격', dur: 5,
          items: [['🅰️','A+'],['🏠','기숙사'],['📈','학점']] },
        { at: 0.78, type: 'qte', title: '기말 프로젝트 마감 D-1', sub: '버그 잡기! 초록색일 때 점프', icon: '💻', need: 3, tries: 6, jitter: 0.3,
          ok: '제출 완료!! 이제 진로 고민할 차례', bonus: 2 },
      ],
      diary: [
        { at: 0.35, d: '2026.12 지금', t: '친구들이랑 노는 게 제일 좋다. 근데 요즘 진로 생각하면 좀 막막하다.' },
        { at: 0.65, d: '2026.12 지금', t: '임베디드는 경쟁이 세고 보안은 자리가 적다. 그래도 둘 중 하나는 정해야 한다.' },
      ],
      story: () => ({
        title: '노는 것도 좋고 해내는 것도 좋고',
        paras: [
          '벌써 2학년이 거의 끝났다. 학교에도 많이 적응했고 친구도 많이 생겼다. 요즘은 ACT 수업 듣는 게 제일 재밌다.',
          '솔직히 나는 노는 게 너무 좋다. 술도 아직 많이 마신다. 그래도 저번 학기에 학점을 잘 받아서 기숙사에 들어왔다.',
          '문제는 진로다. 임베디드는 하고 싶은 사람이 너무 많고 보안은 뽑는 데가 별로 없다. 그래서 요즘 살짝 슬럼프가 왔다.',
          '근데 이건 나만 그런 게 아니다. 요즘 청년이면 다 하는 고민이다. 그러니까 고민만 하지 말고 일단 하나 정해서 달려 보기로 했다.',
        ],
        point: '놀면서도 학점은 챙겼다. 그러니까 진로도 해낼 수 있다. 여기서부터는 내가 직접 고른 미래다.',
      }),
    },
    /* ---------------- 미래 (길고 자세하게) ---------------- */
    {
      key: 'seeker', bgi: 7, time: '미래', block: '📝 취준생', name: '취준생 예빈',
      sub: '2027년부터 2028년까지 3학년 4학년',
      goal: 170, speed: 570,
      items: null,
      low: '서류 탈락', tall: '코딩 테스트', over: '불합격 메일', lowE: '📄', overE: '📧',
      events: [
        { at: 0.18, type: 'rain', title: o => o.sk1Title, sub: o => o.sk1Sub, dur: 5, items: o => o.sk1Items },
        { at: 0.4, type: 'qte', title: o => o.sk2Title, sub: o => o.sk2Sub, icon: o => o.id === 'security' ? '🛡️' : '💡', need: 3, tries: 6, jitter: 0.5, ok: o => o.sk2Ok, bonus: 2 },
        { at: 0.62, type: 'pick', id: 'company', title: '최종 합격이 두 군데 났다!', sub: '어디로 갈까?',
          options: [
            { label: '🏢 이름 있는 큰 회사', reply: '큰 회사에서 제대로 배워 보기로 했다. 시스템이 탄탄하다.' },
            { label: '🚀 내가 하고 싶은 일 하는 회사', reply: '하고 싶은 일을 바로 할 수 있는 곳으로 골랐다. 일이 재밌다.' },
          ] },
        { at: 0.82, type: 'qte', title: '마지막 임원 면접', sub: '목소리가 또 떨린다! 초록색일 때 점프', icon: '🎤', need: 3, tries: 6, jitter: 1,
          ok: '최종 합격!! 문자 받고 기숙사 바닥에서 굴렀다', bonus: 2 },
      ],
      diary: [
        { at: 0.08, d: '2027.03', t: o => o.dia1 },
        { at: 0.3, d: '2027.08', t: o => o.dia2 },
        { at: 0.52, d: '2028.03', t: '4학년이다. 이력서를 처음 써 봤는데 쓸 게 생각보다 많아서 놀랐다. 2년 동안 진짜 열심히 했구나.' },
        { at: 0.72, d: '2028.09', t: '서류 탈락 메일이 다섯 통째다. 그래도 괜찮다. 떨어진 건 회사지 내가 아니니까.' },
        { at: 0.92, d: '2028.12', t: '면접 전날 거울 보고 10번 연습했다. 목소리 떨리는 건 이제 그냥 내 특징이다.' },
      ],
      story: (o, A) => ({
        title: '고민 대신 하나씩 해치웠다',
        paras: [
          `3학년이 되자마자 ${o.name} 쪽으로 정했다. 고민은 충분히 했으니까 이제는 행동할 차례였다.`,
          o.seekStory,
          '4학년 가을엔 서류 탈락 메일이 계속 왔다. 근데 고등학교 때 영어 때문에 무너졌던 것처럼 무너지진 않았다. 이번엔 다른 무기가 많았으니까.',
          A.company === 1 ? '최종 합격이 두 군데 났고 나는 하고 싶은 일을 바로 할 수 있는 회사를 골랐다. 연봉보다 재미가 먼저였다.'
                          : '최종 합격이 두 군데 났고 나는 큰 회사를 골랐다. 처음엔 제대로 된 곳에서 기본기를 다지고 싶었다.',
        ],
        point: '대학원 대신 취업. 계획대로 갔다. 정해 놓고 하나씩 하니까 막막함이 사라졌다.',
      }),
    },
    {
      key: 'office', bgi: 3, time: '미래', block: '💼 회사원', name: '회사원 예빈',
      sub: '2029년 첫 출근 그리고 설레는 크리스마스',
      goal: 175, speed: 590,
      items: null,
      low: '야근', tall: '마감', over: '번아웃', lowE: '📄', overE: '🔥',
      events: [
        { at: 0.15, type: 'rain', title: '첫 월급 날 💰', sub: '통장에 돈이 들어왔다 일단 할머니 용돈부터', dur: 5,
          items: [['💰','첫 월급'],['🥩','소고기'],['🎁','할머니 선물']] },
        { at: 0.38, type: 'qte', title: o => o.bossTitle, sub: o => o.bossSub, icon: o => o.id === 'security' ? '🛡️' : '🔧',
          need: 4, tries: 8, jitter: 0.4, ok: o => o.bossOk, bonus: 2 },
        { at: 0.58, type: 'pick', id: 'lead', title: '팀장님이 새 프로젝트 리더를 해 보래', sub: '입사 3년 차인데 괜찮을까?',
          options: [
            { label: '🙋 한다! 떨려도 해 본다', reply: '떨리는 목소리로 첫 회의를 열었다. 다들 끝까지 들어 줬다.' },
            { label: '📚 아직은 더 배운다', reply: '1년만 더 배우고 하겠다고 했다. 팀장님이 그게 더 멋있다고 했다.' },
          ] },
        { at: 0.78, type: 'snow', title: '크리스마스이브 🎄', sub: '올해는 옆에 누가 있다', dur: 8,
          items: [['💕','설렘'],['🎁','선물'],['🎄','크리스마스']] },
      ],
      diary: [
        { at: 0.05, d: '2029.01.02', t: '첫 출근. 사원증 사진이 진짜 이상하게 나왔다. 그래도 목에 거니까 기분이 이상하게 좋다.' },
        { at: 0.28, d: '2029.07', t: '첫 코드 리뷰에서 지적을 12개 받았다. 다 고치고 나니까 내 코드가 훨씬 예뻐졌다.' },
        { at: 0.5, d: '2031.03', t: o => o.dia3 },
        { at: 0.7, d: '2031.11', t: '후배가 들어왔다. 진로 때문에 막막하다길래 나도 그랬다고 말해 줬다.' },
      ],
      story: (o, A) => ({
        title: '그리고 전설이 시작됐다',
        paras: [
          '첫 월급으로 할머니 할아버지한테 제일 먼저 용돈을 드렸다. 키워 주신 거에 비하면 진짜 아무것도 아니지만.',
          o.epic,
          A.lead === 1 ? '리더 제안은 한 번 미뤘다. 대신 1년 동안 선배들 회의하는 걸 전부 받아 적었다. 다음 해에 리더를 맡았을 땐 하나도 안 떨렸다.'
                       : '리더 제안은 바로 받았다. 첫 회의 때 목소리가 엄청 떨렸는데 다들 끝까지 들어 줬다. 떨려도 하는 사람이 결국 하는 사람이다.',
          '그리고 크리스마스이브. 눈 오는 날 내 옆에 내 손 꼭 잡은 사람이 있었다. 취업하면 무조건 연애한다던 기숙사 시절의 나한테 말해 주고 싶다. 진짜 됐다고.',
        ],
        point: '책으로 배운 것보다 회사에서 몸으로 배운 게 훨씬 빨랐다. 고민하던 그 진로가 이제 내 일이 됐다.',
      }),
    },
    {
      key: 'bride', bgi: 4, time: '미래', block: '💍 결혼', name: '신부 예빈',
      sub: '2033년 봄 크리스마스에 손잡았던 그 사람이랑',
      goal: 150, speed: 550,
      items: [['💍','반지'],['💐','부케'],['🎂','웨딩 케이크'],['🥂','건배'],['💌','축하 편지']],
      low: '드레스 밟힘', tall: '하객 줄', over: '부케 쟁탈전', lowE: '👠', overE: '💐',
      events: [
        { at: 0.15, type: 'rain', fx: 'petal', title: '신부 입장 💐', sub: '꽃잎이 쏟아진다 천천히 걸으라는데 뛰는 중', dur: 5,
          items: [['🌸','꽃잎'],['💐','부케'],['💍','반지']] },
        { at: 0.38, type: 'qte', title: '혼인 서약 낭독', sub: '목소리가 또 떨린다! 초록색일 때 점프', icon: '🎤', need: 3, tries: 6, jitter: 1,
          ok: '떨려도 끝까지 읽었다 💕', bonus: 2 },
        { at: 0.6, type: 'wobble', title: '피로연 파티 🥂', sub: '기숙사 친구들이 다 왔다 오늘은 끝까지 간다', dur: 6,
          items: [['🥂','건배'],['🎂','케이크'],['🍖','갈비']] },
        { at: 0.82, type: 'rain', title: '신혼집 집들이 🏠', sub: '친구들이 휴지랑 세제를 산더미로 들고 왔다', dur: 5,
          items: [['🧻','휴지'],['🧴','세제'],['🍕','피자'],['🏠','우리 집']] },
      ],
      diary: [
        { at: 0.05, d: '2032.12.24', t: '프러포즈는 내가 먼저 했다. 떨리는 목소리로. 이건 비밀이다.' },
        { at: 0.3, d: '2033.04', t: '청첩장 돌리는데 기숙사 친구들 단톡방이 터졌다. 다들 축가 하겠다고 싸운다.' },
        { at: 0.72, d: '2033.05', t: '신혼집 첫날. 둘 다 요리를 못해서 라면 끓여 먹었다. 그래도 제일 맛있는 라면이었다.' },
      ],
      story: () => ({
        title: '떨리는 목소리로 한 번 더',
        paras: [
          '크리스마스에 손잡았던 그 사람이랑 결혼했다. 프러포즈는 사실 내가 먼저 했다.',
          '혼인 서약을 읽는데 역시나 목소리가 엄청 떨렸다. 근데 이번엔 하나도 안 창피했다. 떨리는 목소리로 중앙대도 붙고 회사도 붙은 사람이 나니까.',
          '부케는 기숙사에서 같이 놀던 친구가 받았다. 그날 밤 우리는 대학생 때처럼 새벽까지 웃고 떠들었다.',
        ],
        point: '떨리는 건 약점이 아니었다. 진심일 때 나오는 내 목소리였다.',
      }),
    },
    {
      key: 'traveler', bgi: 5, time: '미래', block: '✈️ 세계 여행', name: '여행자 예빈',
      sub: '2045년 안식년 여권에 도장 찍으러 간다',
      goal: 175, speed: 580,
      items: [['✈️','비행기표'],['🗺️','지도'],['📸','사진'],['🧳','캐리어'],['🌍','새 나라']],
      low: '캐리어', tall: '비행기 연착', over: '영어 질문', lowE: '🧳', overE: '💬',
      events: [
        { at: 0.1, type: 'rain', title: '파리 도착 🇫🇷', sub: '에펠탑 앞에서 크루아상', dur: 5,
          items: [['🥐','크루아상'],['🧀','치즈'],['🍷','와인']] },
        { at: 0.38, type: 'qte', title: '이집트 낙타 타기 🐪', sub: '낙타가 엄청 흔들린다! 초록색일 때 점프', icon: '🐪', need: 3, tries: 6, jitter: 0.7,
          ok: '피라미드 앞에서 인생샷 📸', bonus: 2 },
        { at: 0.56, type: 'pick', id: 'next', title: '여행 마지막 한 곳만 더 갈 수 있다', sub: '어디로 갈까?',
          options: [
            { label: '🌌 아이슬란드 오로라', reply: '영하 15도에서 오로라를 봤다. 울었다. 추워서 운 건 아니다.' },
            { label: '🏝️ 하와이 바다', reply: '하와이에서 서핑 배우다가 열 번 넘어졌다. 열한 번째에 섰다.' },
          ] },
        { at: 0.7, type: 'rain', fx: 'petal', title: '일본 온천 여행 ♨️', sub: '후지산 보면서 벚꽃 구경', dur: 5,
          items: [['🍣','초밥'],['🍵','녹차'],['🌸','벚꽃']] },
      ],
      diary: [
        { at: 0.04, d: '2045.03', t: '회사에서 안식년을 받았다. 그날 바로 비행기 표부터 끊었다.' },
        { at: 0.28, d: '2045.04 파리', t: '빵집 아저씨한테 영어로 말했는데 못 알아들었다. 손짓으로 하니까 바로 통했다.' },
        { at: 0.5, d: '2045.06 카이로', t: '피라미드 앞에서 만난 브라질 할머니랑 친구 됐다. 번역기 없이 세 시간 떠들었다.' },
        { at: 0.85, d: '2045.09 교토', t: '여권에 도장이 꽉 찼다. 영어는 여전히 못하는데 친구는 열두 명 생겼다.' },
      ],
      story: (o, A) => ({
        title: '여권에 도장이 모자라다',
        paras: [
          '회사에서 오래 버텼더니 안식년이 생겼다. 파리에서는 에펠탑 앞에서 크루아상을 먹었고 이집트에서는 낙타를 탔고 일본에서는 후지산 보면서 온천에 들어갔다.',
          A.next === 1 ? '마지막은 하와이였다. 서핑 배우다가 열 번 넘어지고 열한 번째에 섰다. 돌담에 넘어지던 어릴 때랑 똑같았다.'
                       : '마지막은 아이슬란드였다. 영하 15도에서 오로라를 보는데 눈물이 났다. 여기까지 달려온 게 갑자기 실감 났다.',
          '영어는 여전히 못한다. 근데 이상하게 다 통한다. 웃는 얼굴이면 어디서든 친구가 생긴다. 고등학생 때 나한테 알려 주고 싶다. 영어 점수가 인생을 다 정하진 않는다고.',
        ],
        point: '약점은 끝까지 약점이었다. 그래도 그게 나를 멈추게 하진 못했다.',
      }),
    },
    {
      key: 'senior', bgi: 6, time: '미래', block: '👵 노년', name: '할머니 예빈',
      sub: '2070년대 친구들이랑 노느라 바쁜 할머니',
      goal: 150, speed: 500,
      items: [['🍵','차 한 잔'],['🍲','맛집'],['💐','꽃'],['🤝','친구'],['🎤','노래']],
      low: '허리 삐끗', tall: '계단', over: '잔소리', lowE: '🧶', overE: '💬',
      events: [
        { at: 0.15, type: 'qte', title: '게이트볼 대회 결승 ⛳', sub: '공을 딱 맞춰라! 초록색일 때 점프', icon: '⛳', need: 3, tries: 6, jitter: 0.2,
          ok: '우승!! 친구들이 헹가래 해 줬다', bonus: 2 },
        { at: 0.38, type: 'pick', id: 'retire', title: '은퇴했다! 이제 뭐 하지?', sub: '할머니 예빈의 두 번째 직업',
          options: [
            { label: '💻 동네 어르신 코딩 교실', reply: '할머니들한테 스마트폰이랑 코딩을 가르친다. 다들 나보다 잘한다.' },
            { label: '🍪 동네 애들 간식 할머니', reply: '할머니 할아버지가 나한테 해 주셨던 것처럼 동네 애들한테 간식을 쥐여 준다.' },
          ] },
        { at: 0.6, type: 'wobble', title: '할머니들 노래방 🎤', sub: '탬버린 들고 2시간 연장', dur: 6,
          items: [['🎤','노래'],['🎵','앵콜'],['🥁','탬버린']] },
        { at: 0.82, type: 'rain', fx: 'petal', title: '봄 꽃놀이 🌸', sub: '친구들이랑 도시락 싸 들고', dur: 5,
          items: [['🌸','벚꽃'],['🍱','도시락'],['📸','단체 사진']] },
      ],
      diary: [
        { at: 0.05, d: '2071.04', t: '기숙사 친구들 단톡방이 아직도 살아 있다. 오늘도 300개 쌓였다.' },
        { at: 0.5, d: '2073.07', t: '친구들이랑 버스 한 대 빌려서 바다 갔다. 다 같이 발 담그고 사진 찍었다.' },
        { at: 0.75, d: '2075.12.24', t: '크리스마스다. 혼자 아니다. 옆에 사람이 너무 많아서 시끄럽다.' },
      ],
      story: (o, A) => ({
        title: '할머니 예빈은 오늘도 바쁘다',
        paras: [
          '아이는 없다. 대신 친구가 많다. 기숙사 친구랑 회사 동기랑 여행에서 만난 친구까지 다 모이면 버스 한 대가 꽉 찬다.',
          A.retire === 1 ? '은퇴하고 나서는 동네 애들 간식 할머니가 됐다. 일하러 나간 엄마 아빠 대신 나를 키워 주셨던 할머니 할아버지처럼.'
                         : '은퇴하고 나서는 동네 어르신들한테 코딩을 가르친다. 소프트웨어학부 나온 게 이렇게 쓰일 줄은 몰랐다.',
          '아침엔 게이트볼 치고 점심엔 맛집 가고 저녁엔 노래방 간다. 아직도 술은 조금 마신다. 의사 선생님이 들으면 혼날 거다.',
        ],
        point: '심심할 틈이 없는 인생이었다. 그거면 충분하다.',
      }),
    },
  ],

  choice: {
    title: '임베디드냐 보안이냐',
    sub: '어느 쪽이든 결정은 같다. 대학원 말고 취업부터.',
    options: [
      {
        id: 'embedded', em: '🔌', name: '임베디드 개발자',
        who: '내 코드로 진짜 기계를 움직이는 사람',
        hard: '하고 싶은 사람이 너무 많다',
        plan: '3학년 MCU 프로젝트 → 전기전자 수업 같이 듣기 → 4학년 졸업 작품 → 취업',
        sk1Title: '3학년 여름방학 프로젝트 🔧', sk1Sub: '아두이노로 자동 화분 만들기 부품이 쏟아진다',
        sk1Items: [['🔌','회로'],['🔧','납땜'],['💡','LED'],['🪴','화분']],
        sk2Title: '졸업 작품 시연 날', sk2Sub: 'LED가 안 켜진다! 타이밍 맞춰 고쳐라',
        sk2Ok: '켜졌다!! 교수님이 박수 쳐 주셨다',
        dia1: '3학년 시작. 임베디드로 정했다. 전기전자 수업도 하나 같이 듣기로 했다. 회로가 생각보다 재밌다.',
        dia2: '여름방학 내내 아두이노 붙잡고 있었다. 화분에 물 주는 기계를 만들었는데 진짜 물이 나왔다.',
        dia3: '내가 짠 펌웨어가 들어간 기계가 처음 공장에 나갔다. 출근길에 괜히 한 번 더 보고 왔다.',
        seekStory: '3학년 여름방학엔 아두이노로 자동 화분을 만들었고 4학년 졸업 작품 시연 날엔 LED가 안 켜져서 식은땀을 흘렸다. 결국 켜졌고 교수님이 박수를 쳐 주셨다.',
        epic: '입사 3년 차. 내가 짠 펌웨어가 들어간 기계가 전국에서 돌아가고 있다. 다들 포기한 안 켜지는 보드를 밤새 붙잡고 살려 낸 날 팀장님이 그랬다. 예빈 씨 없었으면 이 프로젝트 끝났다고.',
        bossTitle: '절대 안 켜지는 보드', bossSub: '납땜 포인트에 딱 맞춰 점프! 4번 성공하면 살아난다', bossOk: '보드 살렸다!! 팀장님 감동',
        seekerItems: [['🔌','회로'],['📘','회로이론'],['💾','펌웨어'],['🧪','실험'],['📝','이력서']],
        items: [['🔌','회로'],['🔧','납땜'],['🤖','로봇'],['💾','펌웨어'],['💼','실전 업무'],['💕','설렘']],
        vow: '내 코드로 세상을 움직이는 사람'
      },
      {
        id: 'security', em: '🛡️', name: '보안 전문가',
        who: '안 보이는 곳에서 사람들 일상을 지키는 사람',
        hard: '뽑는 데가 별로 없다',
        plan: '3학년 CPPG 따기 → 4학년 BoB 들어가기 → CTF 대회 → 취업',
        sk1Title: 'CPPG 시험 공부 📜', sk1Sub: '개인정보보호 법 조항이 비처럼 쏟아진다',
        sk1Items: [['📜','CPPG'],['📕','법 조항'],['🔐','개인정보'],['☕','카페인']],
        sk2Title: 'BoB 최종 면접', sk2Sub: '보안 문제 3개 연속으로 맞혀라! 초록색일 때 점프',
        sk2Ok: 'BoB 합격!! 기숙사에서 소리 질렀다',
        dia1: '3학년 시작. 보안으로 정했다. 첫 목표는 CPPG. 법 조항 외우는 게 영어 단어보단 낫다.',
        dia2: 'CPPG 붙었다. 다음은 BoB. 여름 내내 CTF 문제만 풀었더니 꿈에서도 플래그를 찾는다.',
        dia3: '새벽에 들어온 공격을 막았다. 아무도 모르게 지나간 하루. 그게 내 일이다.',
        seekStory: '3학년 때 CPPG를 땄고 여름 내내 CTF 문제만 풀었다. 4학년엔 BoB 최종 면접에서 목소리가 떨렸지만 문제는 다 맞혔다. 합격 문자를 받고 기숙사에서 소리를 질렀다.',
        epic: '입사 3년 차 새벽 3시. 회사 서버에 해킹 공격이 들어왔고 다들 얼어 있었다. 그때 조용히 노트북 연 게 나였다. 47분 만에 막았고 그 뒤로 회사에서 나는 방패 박예빈으로 불린다.',
        bossTitle: '새벽 3시 해킹 공격', bossSub: '공격이 들어오는 순간에 맞춰 점프! 4번 막으면 끝', bossOk: '47분 만에 막았다!! 방패 박예빈',
        seekerItems: [['📜','CPPG'],['🛡️','BoB'],['🚩','CTF 플래그'],['🔐','암호'],['📝','이력서']],
        items: [['🔒','자물쇠'],['🛡️','방패'],['🔑','열쇠'],['🔍','분석'],['💼','실전 업무'],['💕','설렘']],
        vow: '사람들 일상을 지키는 사람'
      }
    ]
  },

  // 엔딩: 침대에 누워서 조용히
  ending: (o, stats, A) => [
    ['big', '할머니 예빈 오늘은 일찍 눕는다'],
    ['', '창밖이 조용하다. 오늘도 친구들이랑 실컷 웃었다.'],
    ['', stats.falls ? `이번 판에서 ${stats.falls}번 넘어졌고 ${stats.falls}번 다시 일어났다.`
                     : '이번 판은 한 번도 안 넘어졌다. 진짜 인생에선 엄청 넘어졌는데.'],
    ['', '돌담에 넘어져서 기절하고도 신기하다던 애가'],
    ['', '떨리는 목소리로 면접을 보고 혼인 서약을 읽고'],
    ['', `${o.vow}이 돼서 일하고 사랑하고 세계를 돌아다녔다.`],
    ['', A.retire === 1 ? '마지막엔 동네 애들 간식 할머니로 살았다.' : '마지막엔 동네 어르신들 코딩 선생님으로 살았다.'],
    ['', '아이는 없었지만 심심할 틈이 없었다. 옆에는 늘 사람이 있었다.'],
    ['', '후회? 딱히 없다. 진짜 재밌게 살았다.'],
    ['', '그럼 이제 좀 자 볼까.'],
    ['big', 'THE END'],
    ['credit', '감독 주연 각본 박예빈'],
    ['credit', '배경음악 Pixabay에서 가져옴'],
  ],

  fall: [
    '돌담에 넘어져서 기절까지 했던 애가 이 정도로 안 멈춘다. 다시!',
    '넘어졌다는 건 앞으로 달리고 있었다는 거다.',
    '목소리 떨려도 붙었던 것처럼 넘어져도 다시 가면 된다.',
  ],
};

/* ====================== 엔진 ====================== */
const W = 960, H = 540, GROUND = 455;
const stageEl = document.getElementById('stage');
const cv = document.getElementById('cv');
const HCTX = cv.getContext('2d');
// 도트 느낌: 게임 화면은 1/PX 해상도로 그린 뒤 픽셀 그대로 키운다 (글씨와 UI는 선명하게 위에 따로)
const PX = 3, low = document.createElement('canvas'); low.width = W / PX; low.height = H / PX;
const LCTX = low.getContext('2d');
let ctx = HCTX;
let UIQ = [];
LCTX.imageSmoothingEnabled = false;
// 도트 스프라이트: 한 번 그려서 저장해 두고, 가장자리를 딱 떨어지게(반투명 픽셀 제거) 만든다
const SPR = {};
function crisp(c) {
  const x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 3; i < a.length; i += 4) a[i] = a[i] < 110 ? 0 : 255;
  x.putImageData(d, 0, 0); return c;
}
function sprite(key, w, h, ox, oy, draw) {
  if (SPR[key]) return SPR[key];
  const c = document.createElement('canvas'); c.width = Math.ceil(w / PX); c.height = Math.ceil(h / PX);
  const prev = ctx; ctx = c.getContext('2d'); ctx.setTransform(1 / PX, 0, 0, 1 / PX, ox / PX, oy / PX);
  draw(); ctx = prev; crisp(c);
  return SPR[key] = { c, ox, oy };
}
// 월드 좌표 (x,y)에 스프라이트를 픽셀 격자에 맞춰 찍기
function blit(sp, x, y) {
  const m = ctx.getTransform();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(sp.c, Math.round(m.a * x + m.c * y + m.e - sp.ox / PX), Math.round(m.b * x + m.d * y + m.f - sp.oy / PX));
  ctx.restore();
}
const pxr = v => Math.round(v / PX) * PX;
function emoPix(e, size = 34) { return sprite('em:' + e + size, size * 1.5, size * 1.5, size * 0.75, size * 0.75, () => { const c = emo(e, size); ctx.drawImage(c, -c.width / 2, -c.height / 2); }); }
let DPR = 1;
function fit() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  stageEl.style.transform = `scale(${s})`;
  stageEl.style.left = (innerWidth - W * s) / 2 + 'px';
  stageEl.style.top = (innerHeight - H * s) / 2 + 'px';
  DPR = Math.min(2, (window.devicePixelRatio || 1) * s);
  cv.width = W * DPR; cv.height = H * DPR;
}
addEventListener('resize', fit); fit();
const $ = id => document.getElementById(id);

// 얼굴 이미지
const FACES = {};
// assets 폴더 안 → 없으면 저장소 맨 바깥에서 찾기 (업로드 방식 상관없이 작동)
[['kid', 'face_kid.png'], ['student', 'face_hs.png'], ['adult', 'face_uni.png'], ['office', 'face_adult.png'],
 ['traveler', 'face_mid.png'], ['senior', 'face_senior.png'], ['seeker', 'face_uni.png']]
  .forEach(([k, f]) => {
    const i = new Image();
    i.onerror = () => { if (!i.dataset.retry) { i.dataset.retry = 1; i.src = f; } };
    i.src = 'assets/' + f; FACES[k] = i;
  });
FACES.bride = FACES.office;

// 이모지 캐시
const EMO = {};
function emo(e, size = 44) {
  const k = e + size;
  if (!EMO[k]) {
    const c = document.createElement('canvas'); c.width = c.height = size * 1.4;
    const x = c.getContext('2d'); x.font = `${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, c.width / 2, c.height / 2 + size * 0.06);
    EMO[k] = c;
  }
  return EMO[k];
}

/* ---------- 사운드 (WebAudio, 파일 없이 8비트 소리 합성) ---------- */
let AC = null, MASTER = null, MUSIC = null, NOISE = null, MUTED = false;
try { MUTED = localStorage.getItem('yebinMute') === '1'; } catch (e) {}
function audio() {
  if (!AC) { try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    MASTER = AC.createGain(); MASTER.gain.value = MUTED ? 0 : 1; MASTER.connect(AC.destination);
    MUSIC = AC.createGain(); MUSIC.gain.value = 0.55; MUSIC.connect(MASTER);
    NOISE = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = NOISE.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) {} }
  if (AC && AC.state === 'suspended') AC.resume();
}
function tone(f, t0, dur, type = 'sine', vol = 0.15, f2, dest) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0;
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(dest || MASTER); o.start(t); o.stop(t + dur + 0.02);
}
function noise(t0, dur, vol = 0.1, freq = 1200, q = 1, dest, f2) {
  if (!AC) return;
  const s = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(), t = AC.currentTime + t0;
  s.buffer = NOISE; fl.type = 'bandpass'; fl.frequency.setValueAtTime(freq, t); fl.Q.value = q;
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(fl).connect(g).connect(dest || MASTER); s.start(t); s.stop(t + dur + 0.02);
}
const arp = (fs, gap, dur, type, vol) => fs.forEach((f, i) => tone(f, i * gap, dur, type, vol));
let combo = 0, comboT = 0;
const SFX = {
  jump: () => tone(420, 0, 0.14, 'square', 0.06, 760),
  jump2: () => { tone(600, 0, 0.14, 'square', 0.06, 1100); noise(0, 0.12, 0.03, 3000, 2); },
  land: () => noise(0, 0.07, 0.07, 300, 1),
  step: () => noise(0, 0.03, 0.025, 1800, 3),
  slide: () => noise(0, 0.3, 0.06, 2500, 1, null, 600),
  eat: () => { const f = 880 * Math.pow(2, Math.min(combo, 14) / 12); tone(f, 0, 0.07, 'square', 0.05); tone(f * 1.5, 0.05, 0.09, 'square', 0.04); },
  combo: () => arp([1047, 1319, 1568, 2093, 2637], 0.05, 0.12, 'square', 0.05),
  star: () => arp([784, 988, 1175, 1568, 1976], 0.05, 0.14, 'triangle', 0.12),
  hit: () => { tone(240, 0, 0.3, 'sawtooth', 0.1, 70); noise(0, 0.18, 0.12, 200, 0.8); },
  warn: () => { tone(880, 0, 0.08, 'square', 0.04); tone(660, 0.1, 0.08, 'square', 0.04); },
  click: () => tone(1200, 0, 0.05, 'square', 0.04, 900),
  page: () => noise(0, 0.25, 0.05, 4000, 0.7, null, 1500),
  type: () => noise(0, 0.02, 0.03, 3500, 4),
  banner: () => arp([523, 659, 784, 1047], 0.07, 0.12, 'square', 0.05),
  clear: () => { arp([523, 659, 784, 1047, 784, 1047, 1319], 0.09, 0.16, 'square', 0.06); tone(130, 0, 0.6, 'triangle', 0.1); },
  level: () => { [988, 1319, 988, 1319].forEach((f, i) => tone(f, i * 0.13, 0.16, 'triangle', 0.18));
                 [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.58 + i * 0.03, 0.7, 'sine', 0.09)); },
  fall: () => [523, 440, 349, 262].forEach((f, i) => tone(f, i * 0.15, 0.2, 'triangle', 0.12)),
  // 이벤트별 소리
  ev_rain: () => arp([1568, 1319, 1175, 1047, 1319, 1568, 2093], 0.06, 0.12, 'triangle', 0.08),
  ev_fever: () => { tone(220, 0, 0.6, 'square', 0.06, 1760); arp([880, 1109, 1319, 1760], 0.08, 0.15, 'square', 0.05); },
  ev_wobble: () => { tone(300, 0, 0.18, 'sine', 0.12, 700); tone(700, 0.18, 0.2, 'sine', 0.1, 250); },
  hic: () => tone(500, 0, 0.12, 'sine', 0.1, 900),
  ev_snow: () => [1319, 1319, 1319, 0, 1319, 1319, 1319, 0, 1319, 1568, 1047, 1175, 1319].forEach((f, i) => f && tone(f, i * 0.14, 0.2, 'triangle', 0.07)),
  ev_petal: () => [523, 698, 698, 698, 0, 523, 784, 659, 698].forEach((f, i) => f && tone(f, i * 0.2, 0.3, 'sine', 0.08)),
  ev_qte: () => { for (let i = 0; i < 12; i++) noise(i * 0.05, 0.05, 0.04 + i * 0.004, 900, 1); tone(196, 0.6, 0.3, 'square', 0.06); },
  ev_pick: () => { tone(988, 0, 0.25, 'triangle', 0.1); tone(784, 0.28, 0.35, 'triangle', 0.1); },
  qteOk: () => arp([784, 1175, 1568], 0.05, 0.1, 'square', 0.06),
  qteBad: () => { tone(140, 0, 0.25, 'square', 0.07, 110); },
  fanfare: () => { arp([523, 523, 523, 659, 0, 523, 659, 784], 0.1, 0.18, 'square', 0.06); tone(262, 0, 0.9, 'triangle', 0.1); },
  faint: () => { tone(600, 0, 0.12, 'sine', 0.12, 1200); tone(1400, 0.2, 1.1, 'sine', 0.08, 200); },
  wake: () => arp([1319, 1568, 2093], 0.1, 0.2, 'triangle', 0.08),
  select: () => arp([659, 988], 0.06, 0.12, 'square', 0.06),
};
function evSound(type, fx) { const k = fx === 'petal' ? 'ev_petal' : 'ev_' + type; (SFX[k] || SFX.banner)(); }

/* ---------- 8비트 배경음악 (스테이지마다 다른 곡) ---------- */
const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10];
const SONGS = {
  kid:      { bpm: 160, root: 60, sc: MAJ, prog: [0, 4, 5, 3], mel: [4,,4,5,4,2,0,, 3,,3,4,3,1,6,, 5,4,2,4,5,7,5,, 4,2,1,2,0,,,] },
  student:  { bpm: 144, root: 55, sc: MAJ, prog: [0, 5, 3, 4], mel: [0,2,4,7,6,4,2,4, 5,4,2,0,1,2,,, 0,2,4,7,9,7,6,4, 5,6,7,6,4,,,] },
  adult:    { bpm: 128, root: 57, sc: MIN, prog: [0, 5, 2, 6], mel: [4,,2,3,4,,7,6, 4,,2,0,1,,,, 4,,2,3,4,,7,9, 8,7,6,4,,,,] },
  seeker:   { bpm: 152, root: 62, sc: MAJ, prog: [3, 4, 2, 5], mel: [2,3,4,,4,5,6,, 7,6,4,2,4,,,, 2,3,4,,4,5,6,7, 9,7,6,4,7,,,] },
  office:   { bpm: 156, root: 53, sc: MAJ, prog: [0, 3, 5, 4], mel: [0,,4,,5,4,2,0, 1,,5,,6,5,4,2, 0,,4,,5,4,7,, 6,5,4,1,0,,,] },
  bride:    { bpm: 112, root: 58, sc: MAJ, prog: [0, 3, 0, 4], mel: [4,,,4,5,,4,, 7,,,6,4,,,, 4,,,4,5,,4,, 8,,,7,7,,,], soft: true },
  traveler: { bpm: 168, root: 64, sc: MAJ, prog: [0, 4, 5, 3], mel: [7,6,4,6,7,,9,, 7,6,4,2,4,,,, 4,5,6,7,9,7,6,4, 2,4,5,4,0,,,] },
  senior:   { bpm: 126, root: 60, sc: MAJ, prog: [0, 5, 1, 4], mel: [0,2,4,2,5,4,2,, 1,3,5,3,6,5,4,, 4,5,6,7,9,7,5,4, 2,4,1,,0,,,] },
};
let song = null, mStep = 0, mNext = 0;
const nf = (S, deg, oct = 0) => 440 * Math.pow(2, (S.root + S.sc[((deg % 7) + 7) % 7] + 12 * (Math.floor(deg / 7) + oct) - 69) / 12);
function playSong(k) { song = null; bgm(STAGE_BGM[k] || 'past'); }
function musicTick() {
  if (!AC || !song || state === 'ending') return;
  const S = song, stepT = 60 / S.bpm / 2;
  if (mNext < AC.currentTime) mNext = AC.currentTime + 0.05;
  while (mNext < AC.currentTime + 0.2) {
    const t0 = mNext - AC.currentTime, bar = Math.floor(mStep / 8) % 4, k = mStep % 8, ch = S.prog[bar];
    const m = S.mel[mStep % 32];
    if (m !== undefined) tone(nf(S, m, 1), t0, stepT * 1.6, S.soft ? 'triangle' : 'square', S.soft ? 0.07 : 0.035, null, MUSIC);
    if (k % 4 === 0) tone(nf(S, ch, -1), t0, stepT * 3.5, 'triangle', 0.09, null, MUSIC);
    tone(nf(S, ch + [0, 2, 4, 2][k % 4], 0), t0, stepT * 0.8, 'square', 0.014, null, MUSIC);
    if (!S.soft) { if (k % 4 === 0) tone(150, t0, 0.12, 'sine', 0.12, 50, MUSIC); if (k % 2 === 1) noise(t0, 0.04, 0.025, 7000, 1, MUSIC); }
    mStep++; mNext += stepT;
  }
}
// 8비트 합성 음악 대신 직접 고른 배경음악(mp3)을 쓴다. 합성 곡은 남겨만 둠
/* ---------- 배경음악 (Pixabay) ---------- */
const BGM_FILES = { past: 'bgm_past.mp3', now: 'bgm_now.mp3', love: 'bgm_love.mp3', journey: 'bgm_journey.mp3' };
const BGM_VOL = { past: 0.26, now: 0.24, love: 0.3, journey: 0.5 };   // 곡마다 원래 크기가 달라서 맞춰 둠
const STAGE_BGM = { kid: 'past', student: 'past', adult: 'now', seeker: 'now', office: 'love', bride: 'love', traveler: 'journey', senior: 'journey' };
const BGMS = {}; let bgmCur = null;
function bgmEl(name) {
  if (BGMS[name]) return BGMS[name];
  const a = new Audio(); a.loop = true; a.preload = 'auto'; a.volume = 0;
  a.onerror = () => { if (!a.dataset.retry) { a.dataset.retry = 1; a.src = 'assets/' + BGM_FILES[name]; } };
  a.src = BGM_FILES[name]; return BGMS[name] = a;
}
function fadeTo(a, target, ms, done) {
  clearInterval(a._fade); const from = a.volume, t0 = performance.now();
  a._fade = setInterval(() => { const f = Math.min(1, (performance.now() - t0) / ms); a.volume = Math.max(0, Math.min(1, from + (target - from) * f));
    if (f >= 1) { clearInterval(a._fade); done && done(); } }, 40);
}
function bgm(name) {
  if (bgmCur === name) return;
  if (bgmCur) { const old = BGMS[bgmCur]; fadeTo(old, 0, 900, () => old.pause()); }
  bgmCur = name; if (!name) return;
  const a = bgmEl(name); a.muted = MUTED;
  if (name === 'past' && state === 'ending') a.currentTime = 0;
  const p = a.play(); if (p && p.catch) p.catch(() => {});
  fadeTo(a, BGM_VOL[name], 1200);
}
function setMute(m) { MUTED = m; if (MASTER) MASTER.gain.value = m ? 0 : 1; Object.values(BGMS).forEach(a => a.muted = m); try { localStorage.setItem('yebinMute', m ? '1' : '0'); } catch (e) {} const b = document.getElementById('btnMute'); if (b) b.textContent = m ? '🔇' : '🔊'; }

/* ---------- 게임 상태 ---------- */
let state = 'title';   // title | play | levelup | card | choice | fall | ending
let st = 0;            // 현재 스테이지 인덱스
let picked = null;     // 갈림길 선택
let growth = 0, hp = 100, eaten = 0, falls = 0;
let speed = 330, bgX = 0, dist = 0, nextSpawn = 0, T = 0, banner = 0, flash = 0, lvT = 0;
let objs = [], pops = [], parts = [];
const P = { y: GROUND, vy: 0, jumps: 0, slide: false, inv: 0, run: 0 };
let morphed = false;
let ANS = {}, diaryIdx = 0, diary = null;
let ev = null, evIdx = 0, evBanner = null, bandage = false, snowOn = false, petalOn = false, snowP = [];
const val = x => typeof x === 'function' ? x(picked || STORY.choice.options[0]) : x;

const BODY = { // 스테이지별 체형 (성장!)
  kid:     { s: 0.78, leg: 30, torso: 40, head: 100 },
  student: { s: 0.9,  leg: 42, torso: 48, head: 90 },
  adult:   { s: 1.0,  leg: 48, torso: 52, head: 88 },
  office:  { s: 1.0,  leg: 48, torso: 54, head: 88 },
  bride:   { s: 1.0,  leg: 48, torso: 54, head: 88 },
  seeker:  { s: 1.0,  leg: 48, torso: 52, head: 88 },
  traveler:{ s: 1.0,  leg: 48, torso: 56, head: 88 },
  senior:  { s: 0.95, leg: 44, torso: 54, head: 88 },
  friend:  { s: 0.86, leg: 44, torso: 52, head: 64 },
  friend2: { s: 0.84, leg: 44, torso: 52, head: 64 },
  groom:   { s: 1.02, leg: 50, torso: 56, head: 66 },
};
const LAST = STORY.stages.length - 1;
const key = () => STORY.stages[st].key;

function itemsNow() {
  const S = STORY.stages[st], o = picked || STORY.choice.options[0];
  return S.items || (S.key === 'seeker' ? o.seekerItems : o.items);
}

function startStage(i) {
  st = i; const S = STORY.stages[i];
  speed = S.speed; growth = 0; hp = 100; objs = []; pops = []; parts = [];
  nextSpawn = dist + 500; banner = 2.6; P.y = GROUND; P.vy = 0; P.jumps = 0; P.inv = 0;
  evIdx = 0; ev = null; evBanner = null; snowOn = false; petalOn = false; snowP = [];
  diaryIdx = 0; diary = null; combo = 0; playSong(STORY.stages[i].key); SFX.banner();
  state = 'play';
}

/* ---------- 패턴 생성 (쿠키런식 젤리 배치) ---------- */
function addItem(x, y) {
  const list = itemsNow();
  const star = Math.random() < 0.05;
  const it = star ? ['⭐', '나다움'] : list[(Math.random() * list.length) | 0];
  objs.push({ t: 'item', x, y, e: it[0], name: it[1], star, bob: Math.random() * 6 });
}
function addEvItem(list) {
  const it = list[(Math.random() * list.length) | 0];
  objs.push({ t: 'item', x: 300 + Math.random() * (W - 260), y: -30, vy: 170 + Math.random() * 130, fall: true,
              e: it[0], name: it[1], bob: Math.random() * 6 });
}

/* ---------- 이벤트 ---------- */
const EV_SFX = () => [659, 784, 988, 1319].forEach((f, i) => tone(f, i * 0.08, 0.18, 'square', 0.07));
function startEvent(e) {
  const E = { ...e, title: val(e.title), sub: val(e.sub), ok: val(e.ok), icon: val(e.icon), items: val(e.items), t: 0, spawnT: 0 };
  ev = E; evSound(e.type, e.fx);
  if (e.type === 'pick') { state = 'pick'; P.y = GROUND; P.vy = 0; E.chosen = -1; E.doneT = 0; return; }
  if (e.type === 'qte') {
    state = 'qte'; Object.assign(E, { hits: 0, tried: 0, n: 0, dir: 1, z: 0.3 + Math.random() * 0.4, zw: 0.17, msg: '', msgT: 0, done: false, doneT: 0 });
    P.y = GROUND; P.vy = 0;
    return;
  }
  if (e.type === 'faint') { state = 'faint'; P.y = GROUND; P.vy = 0; objs = objs.filter(o => o.t === 'item' && !o.fall && o.x > 300); return; }
  evBanner = { title: E.title, sub: E.sub, t: 2.6 };
  if (e.type === 'rain') objs = objs.filter(o => o.t === 'item' || o.x < 260);
  if (e.type === 'snow') snowOn = true;
  if (e.fx === 'petal') { petalOn = true; snowP = []; }
}
function pickChoose(i) {
  const E = ev; if (!E || E.chosen >= 0) return;
  E.chosen = i; E.doneT = 0; ANS[E.id] = i; SFX.select(); growth += 4; burst(i ? 650 : 310, 300, '#ffe36b', 16);
}
function qteHit() {
  const E = ev; if (!E || E.done) return;
  E.tried++;
  if (Math.abs(E.n - E.z) < E.zw / 2) {
    E.hits++; SFX.qteOk(); E.msg = ['좋아!', '오 나이스', '그렇지!', '완벽'][E.hits % 4]; burst(480, 300, '#8be0c6', 14);
    E.z = 0.2 + Math.random() * 0.6;
  } else { SFX.qteBad(); E.msg = ['삐끗!', '아 떨려', '다시!'][E.tried % 3]; flash = 0.25; }
  E.msgT = 0.7;
  if (E.hits >= E.need || E.tried >= E.tries) {
    E.done = true; E.doneT = 0; growth += E.bonus * 3; SFX.fanfare();
    pops.push({ x: 480, y: 150, txt: '+성장 보너스', life: 1.6 });
  }
}

function addObs(kind, x) {
  const S = STORY.stages[st];
  if (kind === 'low') objs.push({ t: 'obs', k: 'low', x, w: 54, h: 46, y: GROUND - 46, label: S.low });
  if (kind === 'tall') objs.push({ t: 'obs', k: 'tall', x, w: 60, h: 150, y: GROUND - 150, label: S.tall });
  if (kind === 'over') objs.push({ t: 'obs', k: 'over', x, w: 190, h: 120, y: GROUND - 205, label: S.over });
}
function spawn() {
  const S = STORY.stages[st];
  const pool = ['row', 'low', 'low', 'tall', 'high'];
  if (S.over) pool.push('over', 'over');
  if (st >= 2) pool.push('combo');
  const p = pool[(Math.random() * pool.length) | 0];
  const x0 = W + 40; let w = 0;
  if (p === 'row') { for (let i = 0; i < 6; i++) addItem(x0 + i * 55, GROUND - 38); w = 330; }
  if (p === 'low') {
    addObs('low', x0 + 155);
    for (let i = 0; i < 5; i++) addItem(x0 + 80 + i * 50, GROUND - 38 - Math.sin(i / 4 * Math.PI) * 115);
    w = 300;
  }
  if (p === 'tall') {
    addObs('tall', x0 + 170);
    for (let i = 0; i < 7; i++) addItem(x0 + 50 + i * 50, GROUND - 38 - Math.sin(i / 6 * Math.PI) * 225);
    w = 360;
  }
  if (p === 'over') {
    addObs('over', x0 + 120);
    for (let i = 0; i < 5; i++) addItem(x0 + 115 + i * 48, GROUND - 26);
    w = 330;
  }
  if (p === 'high') { for (let i = 0; i < 6; i++) addItem(x0 + i * 55, GROUND - 165); w = 330; }
  if (p === 'combo') {
    addObs('low', x0 + 100);
    addObs(S.over ? 'over' : 'tall', x0 + 380);
    for (let i = 0; i < 4; i++) addItem(x0 + 40 + i * 50, GROUND - 38 - Math.sin(i / 3 * Math.PI) * 110);
    for (let i = 0; i < 4; i++) addItem(x0 + 390 + i * 46, GROUND - 26);
    w = 600;
  }
  nextSpawn = dist + w + 200 + Math.random() * 180;
}

/* ---------- 입력 ---------- */
function jump() {
  if (state === 'qte') { audio(); qteHit(); return; }
  if (state === 'pick') return;
  if (state !== 'play') return;
  audio();
  if (P.jumps === 0) { P.vy = -830; P.jumps = 1; SFX.jump(); P.slide = false; }
  else if (P.jumps === 1) { P.vy = -740; P.jumps = 2; SFX.jump2(); burst(170, P.y - 20, '#fff', 8); }
}
let slideKey = false, slidePad = false;
addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) { e.preventDefault(); if (!e.repeat) jump(); }
  if (['ArrowDown', 'KeyS'].includes(e.code)) { e.preventDefault(); slideKey = true; }
  if (state === 'pick') { if (['ArrowLeft', 'KeyA', 'Digit1'].includes(e.code)) pickChoose(0); if (['ArrowRight', 'KeyD', 'Digit2'].includes(e.code)) pickChoose(1); }
  if (e.code === 'KeyM') setMute(!MUTED);
  if (e.code === 'Enter') { const b = document.querySelector('.ov.show .btn'); if (b) b.click(); }
});
addEventListener('keyup', e => { if (['ArrowDown', 'KeyS'].includes(e.code)) slideKey = false; });
cv.addEventListener('pointerdown', e => { e.preventDefault(); audio();
  if (state === 'pick') { const r = cv.getBoundingClientRect(); pickChoose((e.clientX - r.left) / r.width < 0.5 ? 0 : 1); return; }
  jump(); });
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.btn,.choice')) { audio(); SFX.click(); } }, true);
$('padJump').addEventListener('pointerdown', e => { e.preventDefault(); $('padJump').classList.add('on'); jump(); });
['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => {
  $('padJump').addEventListener(ev, () => $('padJump').classList.remove('on'));
  $('padSlide').addEventListener(ev, () => { slidePad = false; $('padSlide').classList.remove('on'); });
});
$('padSlide').addEventListener('pointerdown', e => { e.preventDefault(); audio(); slidePad = true; $('padSlide').classList.add('on'); });
const isTouch = matchMedia('(pointer:coarse)').matches;
function pads(on) { ['padJump', 'padSlide'].forEach(id => $(id).classList.toggle('show', on && isTouch)); }

/* ---------- 오버레이 ---------- */
function show(id) { document.querySelectorAll('.ov').forEach(o => o.classList.toggle('show', o.id === id)); pads(!id); }
const rows = (el, arr) => { $(el).innerHTML = arr.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join(''); };

$('tTitle').textContent = STORY.title; $('tSub').textContent = STORY.subtitle;
rows('whyRows', STORY.why);
$('btnWhy').onclick = () => { audio(); bgm('past'); show('why'); };
$('btnWhyClose').onclick = () => show('title');
$('btnStart').onclick = () => { audio(); SFX.eat(); resetAll(); show(null); startStage(0); };
$('btnUp').onclick = () => { audio(); show(null); hp = 100; P.inv = 2; objs = objs.filter(o => o.t !== 'obs' || o.x > 420); state = 'play'; };
$('btnGrow').onclick = () => {
  audio();
  if (st === 2) { openChoice(); return; }
  if (st === LAST) { openEnding(); return; }
  grow();
};
$('btnMute').textContent = MUTED ? '🔇' : '🔊';
$('btnMute').onclick = e => { e.stopPropagation(); audio(); setMute(!MUTED); };
$('btnAgain').onclick = () => { show('title'); state = 'title'; st = 0; bgm('past'); };

function resetAll() { picked = null; eaten = 0; falls = 0; dist = 0; bandage = false; ANS = {}; }

function openChoice() {
  state = 'choice';
  const C = STORY.choice; $('chTitle').textContent = C.title; $('chSub').textContent = C.sub;
  $('chBox').innerHTML = C.options.map((o, i) => `
    <div class="choice" data-i="${i}">
      <div class="em">${o.em}</div><h3>${o.name}</h3>
      <p><b>되고 싶은 나</b> ${o.who}</p>
      <p><b>어려운 점</b> ${o.hard}</p>
      <p><b>계획</b> ${o.plan}</p>
    </div>`).join('');
  $('chBox').querySelectorAll('.choice').forEach(d => d.onclick = () => {
    audio(); picked = C.options[+d.dataset.i];
    STORY.stages.find(x => x.key === 'office').name = `회사원 예빈 (${picked.name.split(' ')[0]})`;
    grow();
  });
  show('choice');
}

function openEnding() {
  state = 'ending'; T = 0;
  show('ending');
  const lines = STORY.ending(picked || STORY.choice.options[0], { falls, eaten }, ANS);
  $('endLines').innerHTML = lines.map(([c, t]) => `<div class="l ${c}">${t}</div>`).join('');
  const ls = [...document.querySelectorAll('#endLines .l')];
  ls.forEach((l, i) => setTimeout(() => l.classList.add('on'), 1500 + i * 2300));
  endDur = (1500 + ls.length * 2300) / 1000;
  $('endBtns').classList.remove('on');
  setTimeout(() => $('endBtns').classList.add('on'), 1500 + ls.length * 2300 + 1500);
  audio(); bgmCur = null; Object.values(BGMS).forEach(a => fadeTo(a, 0, 1500, () => a.pause())); setTimeout(() => { if (state === 'ending') bgm('past'); }, 1600);
}

/* ---------- 파티클 ---------- */
function burst(x, y, col, n = 12) {
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 80 + Math.random() * 220;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: 0.6 + Math.random() * 0.4, col }); }
}

/* ---------- 업데이트 ---------- */
function hitbox() {
  const b = BODY[key()], s = b.s;
  const full = (b.leg + b.torso + b.head * 1.05) * s;
  if (P.slide && P.y >= GROUND - 1) return { x: 120, y: GROUND - 52 * s, w: 110, h: 52 * s };
  return { x: 170 - 22 * s, y: P.y - full + 12, w: 44 * s, h: full - 12 };
}
function update(dt) {
  T += dt;
  if (flash > 0) flash -= dt * 1.5;
  parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.life -= dt; });
  parts = parts.filter(p => p.life > 0);
  pops.forEach(p => { p.y -= 50 * dt; p.life -= dt; }); pops = pops.filter(p => p.life > 0);

  if (state === 'title' || state === 'ending') { bgX += 90 * dt; P.run += dt; return; }
  if (state === 'clear') {
    lvT += dt; P.run += dt * 0.6;
    if (lvT > 1.4) openStory();
    return;
  }
  if (state === 'levelup') {
    lvT += dt; P.run += dt * 0.5;
    if (lvT > 0.7 && !morphed) { morphed = true; flash = 1; }
    if (lvT > 2.3) startStage(st + 1);
    return;
  }
  if (state === 'qte') {
    const E = ev; P.run += dt * 0.3;
    if (!E.done) {
      E.n += E.dir * dt * (E.jitter > 0.5 ? 0.95 : 1.25);
      if (E.n > 1) { E.n = 1; E.dir = -1; } if (E.n < 0) { E.n = 0; E.dir = 1; }
    } else if ((E.doneT += dt) > 2) { ev = null; state = 'play'; P.inv = 1.5; }
    if (E.msgT > 0) E.msgT -= dt;
    return;
  }
  if (state === 'pick') { const E = ev; P.run += dt * 0.3; if (E.chosen >= 0 && (E.doneT += dt) > 2.8) { ev = null; state = 'play'; P.inv = 1.5; } return; }
  if (state === 'faint') {
    const E = ev; E.t += dt; if (!E.zz && E.t > 1.4) { E.zz = true; SFX.faint(); } if (!E.wk && E.t > 3.9) { E.wk = true; SFX.wake(); }
    if (E.t < 1) { bgX += speed * dt; P.run += dt; }
    if (E.t > 1 && !E.boom) { E.boom = true; SFX.hit(); flash = 0.8; burst(220, GROUND - 120, '#fff', 20); }
    if (E.t > 5) { ev = null; state = 'play'; P.inv = 2; bandage = true; growth += 3; hp = 100;
      pops.push({ x: 200, y: GROUND - 180, txt: '+씩씩함 🩹', life: 1.6 }); }
    return;
  }
  if (state !== 'play') return;

  const S = STORY.stages[st];
  // 이벤트 시작 체크
  if (!ev && S.events && evIdx < S.events.length && growth >= S.events[evIdx].at * S.goal) { startEvent(S.events[evIdx++]); if (state !== 'play') return; }
  if (evBanner && (evBanner.t -= dt) <= 0) evBanner = null;
  // 미래 일기
  if (S.diary && diaryIdx < S.diary.length && growth >= S.diary[diaryIdx].at * S.goal && !diary) { const D = S.diary[diaryIdx++]; diary = { d: D.d, t: val(D.t), life: 7, shown: 0 }; }
  if (diary) { const before = Math.floor(diary.shown); diary.shown += dt * 22; diary.life -= dt; if (Math.floor(diary.shown) > before && diary.shown < diary.t.length + 1 && Math.floor(diary.shown) % 2 === 0) SFX.type(); if (diary.life <= 0) diary = null; }
  if (comboT > 0 && (comboT -= dt) <= 0) combo = 0;
  if (hp < 25 && Math.floor(T) !== Math.floor(T - dt)) SFX.warn();
  if (ev && ev.type === 'wobble' && Math.floor(T * 1.4) % 3 === 0 && Math.floor((T - dt) * 1.4) % 3 !== 0) SFX.hic();
  if (ev) {
    ev.t += dt;
    if (ev.items && (ev.spawnT -= dt) <= 0) { addEvItem(ev.items); ev.spawnT = ev.type === 'rain' ? 0.26 : 0.4; }
    if (ev.type === 'fever') P.inv = Math.max(P.inv, 0.05);
    if (ev.t > ev.dur) { if (ev.fx === 'petal') petalOn = false; ev = null; }
  }
  const sp = speed * (ev && ev.type === 'fever' ? 1.35 : 1);
  bgX += sp * dt; dist += sp * dt; P.run += dt;
  if (banner > 0) banner -= dt;
  if (dist >= nextSpawn) { if (ev && ev.type === 'rain') nextSpawn = dist + 200; else spawn(); }
  if (snowOn || petalOn) { if (snowP.length < 90) snowP.push({ x: Math.random() * W, y: -10, v: 40 + Math.random() * 60, r: 1.5 + Math.random() * 2.5, a: Math.random() * 6 });
    snowP.forEach(f => { f.y += f.v * dt; f.x -= sp * 0.15 * dt; if (f.x < 0) f.x += W; }); snowP = snowP.filter(f => f.y < GROUND + 10); }

  // 플레이어
  const wasSlide = P.slide;
  P.slide = (slideKey || slidePad) && P.y >= GROUND - 1;
  if (P.slide && !wasSlide) SFX.slide();
  const airBefore = P.y < GROUND - 1;
  P.vy += 2400 * dt; P.y += P.vy * dt;
  if (P.y >= GROUND) { P.y = GROUND; P.vy = 0; P.jumps = 0; if (airBefore) SFX.land(); }
  if (!P.slide && P.y >= GROUND && Math.floor(P.run * 15 / Math.PI) !== Math.floor((P.run - dt) * 15 / Math.PI)) SFX.step();
  if (P.inv > 0) P.inv -= dt;

  hp -= 3.6 * dt;

  const hb = hitbox();
  objs.forEach(o => {
    o.x -= sp * dt * (o.fall ? 0.35 : 1);
    if (o.fall) { o.y += o.vy * dt; if (o.y >= GROUND - 30) { o.y = GROUND - 30; o.fall = false; } }
    if (o.dead) return;
    if (o.t === 'item') {
      const cx = Math.max(hb.x, Math.min(o.x, hb.x + hb.w)), cy = Math.max(hb.y, Math.min(o.y, hb.y + hb.h));
      if ((cx - o.x) ** 2 + (cy - o.y) ** 2 < 24 * 24) {
        o.dead = true; eaten++;
        if (o.star) { growth += 3; hp = Math.min(100, hp + 20); SFX.star(); burst(o.x, o.y, '#ffe36b', 18); }
        else { growth += (ev && ev.type === 'fever') ? 2 : 1; hp = Math.min(100, hp + 3); combo++; comboT = 1.2; SFX.eat();
          if (combo % 10 === 0) { SFX.combo(); pops.push({ x: 220, y: P.y - 200, txt: `${combo} 콤보!`, life: 1 }); } burst(o.x, o.y, '#fff6c8', 6); }
        pops.push({ x: o.x, y: o.y - 20, txt: '+' + o.name, life: 0.8 });
      }
    } else if (o.t === 'obs' && P.inv <= 0) {
      const ox = o.x + 6, oy = o.y + 6, ow = o.w - 12, oh = o.h - 12;
      if (hb.x < ox + ow && hb.x + hb.w > ox && hb.y < oy + oh && hb.y + hb.h > oy) {
        hp -= 24; P.inv = 1.2; falls++; SFX.hit(); flash = 0.5;
        burst(hb.x + hb.w, hb.y + hb.h / 2, '#ff8a6b', 14);
        pops.push({ x: o.x, y: o.y - 24, txt: 'ㅠㅠ ' + o.label, life: 1 });
      }
    }
  });
  objs = objs.filter(o => o.x > -260 && !o.dead);

  if (growth >= S.goal) {
    state = 'clear'; lvT = 0; ev = null; evBanner = null; petalOn = false; diary = null; SFX.clear(); burst(170, P.y - 80, '#ffe36b', 30);
    P.y = GROUND; P.vy = 0; objs = [];
  } else if (hp <= 0) {
    hp = 0; state = 'fall'; SFX.fall();
    $('fallText').textContent = STORY.fall[(Math.random() * STORY.fall.length) | 0];
    show('fall');
  }
}

function openStory() {
  state = 'story';
  const S = STORY.stages[st], o = picked || STORY.choice.options[0];
  const d = S.story(o, ANS); SFX.page();
  $('stTag').textContent = `CHAPTER ${st + 1}  ${S.name} 통과!`;
  $('stBlocks').innerHTML = STORY.stages.map((x, i) =>
    `<span class="blk ${i < st ? 'done' : i === st ? 'now' : ''}">${i <= st ? x.block : '❔ ???'}</span>`).join('<i>→</i>');
  $('stTitle').innerHTML = d.title;
  $('stParas').innerHTML = d.paras.map(t => `<p>${t}</p>`).join('');
  $('stPoint').innerHTML = `<b>성장 포인트</b>${d.point}`;
  $('btnGrow').textContent = st === 2 ? '갈림길로 →' : st === LAST ? '이제 쉴 시간 →' : '성장하기 ✨';
  $('stBody').scrollTop = 0;
  show('story');
}
function grow() { state = 'levelup'; lvT = 0; morphed = false; SFX.level(); burst(170, GROUND - 100, '#ffe36b', 40); show(null); pads(false); }

/* ====================== 그리기 ====================== */
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
const SKIN = '#f6d2b8', HAIR = '#2a1d17';

const OUT = '#3b2b33';
// 관절이 있는 팔다리: 외곽선 먼저 → 색 나중 (이음새가 안 보이게)
function chain(pts, w, cols) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = OUT; ctx.lineWidth = w + 3.5;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
  ctx.lineWidth = w;
  for (let i = 1; i < pts.length; i++) {
    ctx.strokeStyle = cols[i - 1]; ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
  }
}
const at = (x, y, a, len) => [x + Math.sin(a) * len, y + Math.cos(a) * len];
function fillOut(lw = 2.5) { ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = lw; ctx.stroke(); }

// 캐릭터: 발 위치가 (0,0) 오른쪽을 봄
function drawChar(k, t, air, opt = {}) {
  if (ctx === LCTX && !opt.bodyOnly && !opt.faceOnly) return drawCharPix(k, t, air, opt);
  const B = BODY[k], L = B.leg, TO = B.torso, HW = B.head;
  const O = {
    kid:     { top: '#ffd43b', topD: '#e8b400', leg: SKIN, sock: '#ffffff', shoe: '#e8433a', sole: '#fff', sleeve: '#ffd43b' },
    student: { top: '#1f2a5a', topD: '#151d40', leg: SKIN, sock: '#ffffff', shoe: '#2a2220', sole: '#555', sleeve: '#1f2a5a' },
    adult:   { top: '#7b7b84', topD: '#5d5d64', leg: '#3e64a8', sock: null, shoe: '#f4f4f4', sole: '#c9c9c9', sleeve: '#7b7b84' },
    office:  { top: '#2b2d33', topD: '#1c1d22', leg: '#2b2d33', sock: null, shoe: '#151515', sole: '#444', sleeve: '#2b2d33' },
    seeker:  { top: '#23262e', topD: '#15171c', leg: SKIN, sock: null, shoe: '#111111', sole: '#444', sleeve: '#23262e' },
    bride:   { top: '#fffaf3', topD: '#eee3d6', leg: SKIN, sock: null, shoe: '#f6efff', sole: '#ddd', sleeve: SKIN },
    traveler:{ top: '#2bb3a3', topD: '#1f8f82', leg: '#c8a878', sock: null, shoe: '#ffffff', sole: '#ccc', sleeve: '#2bb3a3' },
    senior:  { top: '#a07cc5', topD: '#7f5ea6', leg: '#6b5d52', sock: null, shoe: '#d9c2a3', sole: '#b39d80', sleeve: '#a07cc5' },
    friend:  { top: '#e86a92', topD: '#c84f78', leg: '#4f5b7a', sock: null, shoe: '#ffffff', sole: '#ccc', sleeve: '#e86a92' },
    friend2: { top: '#6cbf6a', topD: '#4a9e48', leg: '#7a6a5a', sock: null, shoe: '#f0e0c8', sole: '#bba', sleeve: '#6cbf6a' },
    groom:   { top: '#1c1c22', topD: '#111', leg: '#1c1c22', sock: null, shoe: '#111', sole: '#444', sleeve: '#1c1c22' },
  }[k];
  const CARTOON = k === 'friend' || k === 'friend2' || k === 'groom';
  const TH = L * 0.52, SH = L * 0.48, LW = k === 'kid' ? 11 : 12;
  // 다리 각도 (허벅지, 무릎 굽힘)
  function legPose(ph) {
    if (opt.stand) return [ph ? 0.08 : -0.06, 0.08];
    if (air) return ph ? [-0.45, 0.7] : [0.75, 1.25];
    const p = t * 13 + (ph ? Math.PI : 0);
    return [Math.sin(p) * 0.72, 0.18 + 1.15 * Math.max(0, Math.cos(p))];
  }
  const legs = [0, 1].map(ph => {
    const [th, bend] = legPose(ph), hx = ph ? -5 : 5, hy = -L;
    const K = at(hx, hy, th, TH), A = at(K[0], K[1], th - bend, SH);
    return { hx, hy, K, A, a2: th - bend };
  });
  // 땅에 닿은 발 기준으로 몸 높이 맞추기 (자연스러운 들썩임)
  const drop = air || opt.stand ? 0 : -Math.max(legs[0].A[1], legs[1].A[1]);
  ctx.save(); ctx.translate(0, drop);
  const hip = -L, sh = -L - TO + 9, neck = -L - TO;
  if (opt.faceOnly) { if (!(k === 'friend' || k === 'friend2' || k === 'groom')) drawHead(); ctx.restore(); return; }
  const swing = opt.stand ? 0 : air ? 0 : Math.sin(t * 13) * 0.75;

  function drawLeg(g) {
    const sock = O.sock ? [g.K[0] + (g.A[0] - g.K[0]) * 0.45, g.K[1] + (g.A[1] - g.K[1]) * 0.45] : null;
    if (sock) chain([[g.hx, g.hy], g.K, sock, g.A], LW, [O.leg, O.leg, O.sock]);
    else chain([[g.hx, g.hy], g.K, g.A], LW + 1, [O.leg, O.leg]);
    // 신발: 정강이에 수직으로 앞쪽을 향한 타원
    // 발은 거의 수평 유지 (정강이 각도를 조금만 따라감)
    const fa = -g.a2 * 0.3, cx = g.A[0] + Math.cos(fa) * 6, cy = g.A[1] + 2 + Math.sin(fa) * 6;
    ctx.fillStyle = O.shoe; ctx.beginPath(); ctx.ellipse(cx, cy, LW * 0.95, LW * 0.55, fa, 0, 7); fillOut(2.5);
    ctx.strokeStyle = O.sole; ctx.lineWidth = 2; ctx.beginPath();
    ctx.ellipse(cx, cy, LW * 0.8, LW * 0.4, fa, 0.25, Math.PI - 0.25); ctx.stroke();
  }
  function drawArm(front) {
    let ua, fa;
    if (opt.stand) { ua = front ? 0.15 : -0.12; fa = ua + 0.25; }
    else if (air) { ua = front ? 2.3 : -1.0; fa = front ? 2.9 : -0.4; }
    else { ua = (front ? -1 : 1) * swing * 0.9; fa = ua + 1.25; }
    const sx = front ? 7 : -6, S0 = [sx, sh], E = at(sx, sh, ua, TO * 0.4), Hd = at(E[0], E[1], fa, TO * 0.38);
    chain([S0, E, Hd], 11, [O.sleeve, O.sleeve]);
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(Hd[0], Hd[1], 5.5, 0, 7); fillOut(2);
    return Hd;
  }

  // 면사포 (뒤)
  if (k === 'bride') { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.moveTo(-10, neck - HW * 0.95);
    ctx.quadraticCurveTo(-HW * 0.9, neck - HW * 0.4, -HW * 0.8 - Math.sin(t * 9) * 6, hip + 10); ctx.lineTo(-10, hip); ctx.closePath(); ctx.fill(); }
  // 긴 머리 (뒤)
  ctx.fillStyle = k === 'senior' ? '#d4d4da' : k === 'traveler' ? '#4a3e3a' : HAIR;
  if (CARTOON) {}
  else if (k !== 'kid') { rr(-HW * 0.42, neck - HW * 0.9, HW * 0.84, HW * 1.08, 26); ctx.fill(); }
  else { ctx.beginPath(); ctx.ellipse(-4, neck - HW * 0.55, HW * 0.48, HW * 0.55, 0, 0, 7); ctx.fill(); }
  // 가방 (뒤)
  if (k === 'kid') { ctx.fillStyle = '#ff7a3d'; rr(-31, sh - 4, 22, 36, 9); fillOut(); ctx.fillStyle = '#ffd1b0'; rr(-29, sh + 16, 18, 9, 4); ctx.fill(); }
  if (k === 'student') { ctx.fillStyle = '#6b4a2b'; rr(-33, sh, 20, 34, 6); fillOut(); }
  if (k === 'adult') { ctx.fillStyle = '#e8dcc4'; rr(-31, sh + 4, 18, 30, 5); fillOut(); }
  if (k === 'traveler') { ctx.fillStyle = '#ff8a3d'; rr(-34, sh - 2, 24, 40, 8); fillOut(); ctx.fillStyle = '#ffb37a'; rr(-32, sh + 18, 20, 12, 4); ctx.fill(); }

  drawArm(false);
  drawLeg(legs[1]); drawLeg(legs[0]);

  // 몸통 + 옷
  if (k === 'kid') {
    ctx.fillStyle = O.top; ctx.beginPath();
    ctx.moveTo(-14, neck + 2); ctx.quadraticCurveTo(0, neck - 2, 14, neck + 2);
    ctx.lineTo(22, hip + 9); ctx.quadraticCurveTo(0, hip + 13, -22, hip + 9); ctx.closePath(); fillOut();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, neck + 4, 13, 7, 0, 0, Math.PI); fillOut(2);
    ctx.fillStyle = '#fff'; rr(4, neck + 17, 15, 10, 2); fillOut(1.5);
    ctx.fillStyle = '#e8433a'; ctx.font = 'bold 6px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('예빈', 11.5, neck + 24.5);
    ctx.strokeStyle = '#ff7a3d'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-9, neck + 4); ctx.lineTo(-12, hip - 4); ctx.stroke();
  } else if (k === 'student') {
    ctx.fillStyle = '#3d4b7a'; ctx.beginPath();
    ctx.moveTo(-16, hip - 6); ctx.lineTo(16, hip - 6); ctx.lineTo(23, hip + 15); ctx.lineTo(-23, hip + 15); ctx.closePath(); fillOut();
    ctx.strokeStyle = '#2b365c'; ctx.lineWidth = 1.5; for (let i = -14; i <= 14; i += 7) { ctx.beginPath(); ctx.moveTo(i, hip - 4); ctx.lineTo(i * 1.4, hip + 14); ctx.stroke(); }
    ctx.fillStyle = O.top; rr(-17, neck, 34, TO - 2, 9); fillOut();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-8, neck); ctx.lineTo(8, neck); ctx.lineTo(0, neck + 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(-3, neck + 3); ctx.lineTo(3, neck + 3); ctx.lineTo(4, neck + 22); ctx.lineTo(0, neck + 26); ctx.lineTo(-4, neck + 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd43b'; ctx.beginPath(); ctx.arc(10, neck + 14, 3, 0, 7); ctx.fill();
  } else if (k === 'adult') {
    ctx.fillStyle = O.leg; rr(-17, hip - 6, 34, 14, 6); fillOut();
    ctx.fillStyle = O.top; rr(-19, neck, 38, TO + 3, 12); fillOut();
    ctx.fillStyle = O.topD; rr(-12, neck + TO * 0.55, 24, 11, 5); ctx.fill();
    ctx.strokeStyle = '#ddd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, neck + 2); ctx.lineTo(-5, neck + 15); ctx.moveTo(4, neck + 2); ctx.lineTo(5, neck + 15); ctx.stroke();
  } else if (k === 'seeker') { // 면접 정장
    ctx.fillStyle = '#23262e'; ctx.beginPath(); ctx.moveTo(-16, hip - 6); ctx.lineTo(16, hip - 6); ctx.lineTo(18, hip + 16); ctx.lineTo(-18, hip + 16); ctx.closePath(); fillOut();
    ctx.fillStyle = O.top; rr(-18, neck, 36, TO + 1, 7); fillOut();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-9, neck); ctx.lineTo(9, neck); ctx.lineTo(0, neck + 22); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-9, neck); ctx.lineTo(-3, neck + 9); ctx.lineTo(-12, neck + 6); ctx.closePath(); ctx.moveTo(9, neck); ctx.lineTo(3, neck + 9); ctx.lineTo(12, neck + 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ccc'; ctx.beginPath(); ctx.arc(0, neck + 30, 1.6, 0, 7); ctx.fill();
  } else if (k === 'bride') {
    const sw2 = air || opt.stand ? 0 : Math.sin(t * 13) * 5;
    ctx.fillStyle = O.top; ctx.beginPath(); // 드레스 치마
    ctx.moveTo(-14, hip - 16); ctx.lineTo(14, hip - 16);
    ctx.quadraticCurveTo(30, hip + L * 0.5, 38 + sw2, -4); ctx.quadraticCurveTo(0, 4, -40 + sw2, -4);
    ctx.quadraticCurveTo(-30, hip + L * 0.5, -14, hip - 16); ctx.closePath(); fillOut();
    ctx.strokeStyle = '#eadfce'; ctx.lineWidth = 1.5; for (let i = -20; i <= 20; i += 10) { ctx.beginPath(); ctx.moveTo(i * 0.3, hip - 10); ctx.quadraticCurveTo(i * 0.9, hip + L * 0.4, i * 1.6 + sw2, -6); ctx.stroke(); }
    ctx.fillStyle = O.top; ctx.beginPath(); ctx.moveTo(-15, neck + 6); ctx.quadraticCurveTo(0, neck + 12, 15, neck + 6); ctx.lineTo(13, hip - 14); ctx.lineTo(-13, hip - 14); ctx.closePath(); fillOut();
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(-12, neck); ctx.lineTo(12, neck); ctx.quadraticCurveTo(0, neck + 12, -12, neck + 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f7d9e6'; ctx.beginPath(); ctx.arc(0, hip - 15, 4, 0, 7); ctx.fill();
  } else if (k === 'traveler') {
    ctx.fillStyle = O.leg; rr(-17, hip - 6, 34, 14, 6); fillOut();
    ctx.fillStyle = O.top; rr(-19, neck, 38, TO + 3, 9); fillOut();
    ctx.fillStyle = '#ffe36b'; [[-9, 12], [7, 22], [-5, 34], [10, 40], [-12, 44]].forEach(([fx, fy]) => { ctx.beginPath(); ctx.arc(fx, neck + fy, 3.2, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#ff7aa8'; [[4, 8], [-10, 26], [12, 30]].forEach(([fx, fy]) => { ctx.beginPath(); ctx.arc(fx, neck + fy, 2.6, 0, 7); ctx.fill(); });
    ctx.strokeStyle = '#3a2a22'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10, neck + 2); ctx.lineTo(8, neck + 26); ctx.stroke();
    ctx.fillStyle = '#333'; rr(2, neck + 22, 16, 12, 3); fillOut(1.5); ctx.fillStyle = '#9ad'; ctx.beginPath(); ctx.arc(10, neck + 28, 3.5, 0, 7); ctx.fill();
  } else if (k === 'senior') {
    ctx.fillStyle = O.leg; rr(-17, hip - 6, 34, 14, 6); fillOut();
    ctx.fillStyle = '#f3ede4'; rr(-15, neck, 30, TO, 8); ctx.fill();
    ctx.fillStyle = O.top; rr(-19, neck, 15, TO + 4, 7); fillOut(); rr(4, neck, 15, TO + 4, 7); fillOut();
    ctx.fillStyle = '#fff'; [12, 24, 36].forEach(by => { ctx.beginPath(); ctx.arc(6, neck + by, 1.8, 0, 7); ctx.fill(); });
    ctx.fillStyle = '#fffdf5'; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.arc(i * 2.4, neck + 5 + Math.abs(i) * -0.6 + 3, 1.6, 0, 7); ctx.fill(); }
  } else if (k === 'friend' || k === 'friend2') {
    ctx.fillStyle = O.leg; rr(-16, hip - 6, 32, 14, 6); fillOut();
    ctx.fillStyle = O.top; rr(-18, neck, 36, TO + 3, 10); fillOut();
    ctx.fillStyle = O.topD; rr(-10, neck + 14, 20, 4, 2); ctx.fill();
  } else if (k === 'groom') {
    ctx.fillStyle = O.leg; rr(-17, hip - 6, 34, 14, 6); fillOut();
    ctx.fillStyle = O.top; rr(-19, neck, 38, TO + 5, 8); fillOut();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-9, neck); ctx.lineTo(9, neck); ctx.lineTo(0, neck + 26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1c1c22'; ctx.beginPath(); ctx.moveTo(-7, neck + 3); ctx.lineTo(0, neck + 7); ctx.lineTo(-7, neck + 11); ctx.closePath(); ctx.moveTo(7, neck + 3); ctx.lineTo(0, neck + 7); ctx.lineTo(7, neck + 11); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-11, neck + 12, 3, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = O.leg; rr(-17, hip - 6, 34, 14, 6); fillOut();
    ctx.fillStyle = O.top; rr(-19, neck, 38, TO + 5, 8); fillOut();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-9, neck); ctx.lineTo(9, neck); ctx.lineTo(0, neck + 24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2f6fb5'; ctx.beginPath(); ctx.moveTo(-3, neck + 3); ctx.lineTo(3, neck + 3); ctx.lineTo(4, neck + 24); ctx.lineTo(0, neck + 29); ctx.lineTo(-4, neck + 24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ccc'; ctx.beginPath(); ctx.arc(0, neck + 33, 1.6, 0, 7); ctx.arc(0, neck + 43, 1.6, 0, 7); ctx.fill();
    ctx.strokeStyle = '#3a8dde'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-7, neck); ctx.lineTo(10, neck + 26); ctx.stroke();
    ctx.fillStyle = '#fff'; rr(7, neck + 25, 11, 14, 2); fillOut(1.5); ctx.fillStyle = '#3a8dde'; ctx.fillRect(8, neck + 26, 9, 3);
  }

  const hand = drawArm(true);
  if (k === 'seeker') { ctx.fillStyle = '#3a7bd5'; rr(hand[0] - 4, hand[1] - 2, 20, 26, 2); fillOut(2); ctx.fillStyle = '#fff'; ctx.fillRect(hand[0] + 1, hand[1] + 4, 10, 2); ctx.fillRect(hand[0] + 1, hand[1] + 9, 10, 2); }
  if (k === 'bride') { [['#ffffff', -6, -3], ['#ffc0d6', 5, -4], ['#ffffff', 0, 5], ['#f7a8c4', -5, 6], ['#ffffff', 6, 6]].forEach(([c, fx, fy]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(hand[0] + fx, hand[1] + 4 + fy, 5.5, 0, 7); ctx.fill(); ctx.strokeStyle = '#d98aa8'; ctx.lineWidth = 1; ctx.stroke(); });
    ctx.fillStyle = '#7bbf6a'; ctx.beginPath(); ctx.ellipse(hand[0] - 8, hand[1] + 12, 5, 2.5, 0.6, 0, 7); ctx.fill(); }
  if (k === 'office') { ctx.fillStyle = '#6b4426'; rr(hand[0] - 12, hand[1] + 4, 24, 17, 3); fillOut(2); ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; ctx.strokeRect(hand[0] - 5, hand[1], 10, 5); }

  // 목 + 얼굴
  ctx.fillStyle = SKIN; rr(-6, neck - 8, 12, 12, 4); ctx.fill();
  if (CARTOON) drawCartoonHead(k, neck, HW);
  else if (!opt.bodyOnly) drawHead();
  ctx.restore();
  function drawHead() {
  const img = FACES[k];
  const fh = (img && img.naturalWidth) ? HW * img.naturalHeight / img.naturalWidth : HW * 1.3;
  if (img && img.complete && img.naturalWidth) ctx.drawImage(img, -HW / 2, neck - fh * 0.8 + 4, HW, fh);
  else { ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(0, neck - fh / 2, HW / 2, 0, 7); ctx.fill(); }
  if (k === 'traveler') { // 밀짚모자
    const ty = neck - fh * 0.8 + 4 + fh * 0.13;
    ctx.fillStyle = '#e9c97c'; ctx.beginPath(); ctx.ellipse(0, ty + 8, HW * 0.66, 9, 0, 0, 7); fillOut(2);
    ctx.beginPath(); ctx.ellipse(0, ty + 4, HW * 0.36, HW * 0.24, 0, Math.PI, 0); ctx.closePath(); fillOut(2);
    ctx.fillStyle = '#e8433a'; ctx.fillRect(-HW * 0.36, ty - 2, HW * 0.72, 6);
  }
  if (k === 'bride') { const ty = neck - fh * 0.8 + 4 + fh * 0.08; // 티아라
    ctx.fillStyle = '#ffe9a8'; ctx.strokeStyle = '#c9a54a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-18, ty + 8);
    [-12, -6, 0, 6, 12].forEach((tx, i) => ctx.lineTo(tx, ty + (i % 2 ? 2 : -4))); ctx.lineTo(18, ty + 8); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (k === 'kid' && !opt.noHat) {
    ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = OUT; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, neck - fh * 0.8 + 18, HW * 0.44, 14, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10, neck - fh * 0.8 + 18, HW * 0.36, 5, 0, 0, 7); ctx.fill(); ctx.stroke();
  }
  if (k === 'kid' && bandage) ctx.drawImage(emo('🩹', 22), -24, neck - fh * 0.8 + 22);
  }
}
// 도트 캐릭터: 달리기 8프레임을 미리 그려 두고 돌려 쓴다
function drawCharPix(k, t, air, opt) {
  const m = ctx.getTransform(), sc = Math.round(Math.hypot(m.a, m.b) * PX * 100) / 100, rot = Math.abs(m.b) > 1e-6;
  let pose, tq = 0;
  if (opt.stand) pose = 's'; else if (air) pose = 'a';
  else { const f = Math.floor(((t * 15) % (Math.PI * 2)) / (Math.PI * 2) * 8); pose = f; tq = f * (Math.PI * 2 / 8) / 15; }
  const key = `ch:${k}:${pose}:${sc}:${k === 'kid' && bandage ? 1 : 0}`;
  const sp = sprite(key, 240 * sc, 300 * sc, 120 * sc, 270 * sc, () => { ctx.scale(sc, sc); drawChar(k, tq * 15 / 13, air, { ...opt, bodyOnly: true }); });
  if (!rot) blit(sp, 0, 0);
  else { ctx.save(); ctx.scale(1 / sc, 1 / sc); ctx.drawImage(sp.c, -sp.ox, -sp.oy, sp.c.width * PX, sp.c.height * PX); ctx.restore(); }
  hiRes(() => drawChar(k, tq * 15 / 13, air, { ...opt, faceOnly: true }));
}
// 저해상도(도트) 레이어에서 호출되면 지금 위치·각도·투명도를 기억했다가 선명한 레이어에 그린다
function hiRes(fn) {
  if (ctx !== LCTX) { fn(); return; }
  const m = ctx.getTransform(), al = ctx.globalAlpha;
  UIQ.push(() => { const k = PX * DPR; ctx.save(); ctx.setTransform(m.a * k, m.b * k, m.c * k, m.d * k, m.e * k, m.f * k); ctx.globalAlpha = al; fn(); ctx.restore(); });
}

function drawCartoonHead(k, neck, HW) {
  const r = HW * 0.5, cy = neck - r * 0.9;
  if (k === 'groom') { ctx.fillStyle = '#1e1a1a'; ctx.beginPath(); ctx.arc(0, cy - 3, r + 3, Math.PI * 0.95, Math.PI * 2.05); ctx.fill(); }
  else { ctx.fillStyle = '#d9d9de'; for (let i = 0; i < 9; i++) { const a = Math.PI * (0.9 + i * 0.15); ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.95, cy + Math.sin(a) * r * 0.9, r * 0.34, 0, 7); ctx.fill(); }
    if (k === 'friend2') { ctx.beginPath(); ctx.ellipse(0, cy, r * 1.08, r * 1.05, 0, Math.PI, 0); ctx.fill(); } }
  ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(0, cy, r, 0, 7); fillOut(2.5);
  if (k === 'groom') { ctx.fillStyle = '#1e1a1a'; ctx.beginPath(); ctx.ellipse(-2, cy - r * 0.62, r * 0.95, r * 0.42, -0.1, Math.PI, 0); ctx.fill(); }
  ctx.strokeStyle = '#3b2b33'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-r * 0.32, cy - 1, r * 0.13, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(r * 0.32, cy - 1, r * 0.13, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, cy + r * 0.25, r * 0.22, 0.15, Math.PI - 0.15); ctx.stroke();
  ctx.fillStyle = 'rgba(255,120,140,.35)'; ctx.beginPath(); ctx.arc(-r * 0.55, cy + r * 0.2, r * 0.14, 0, 7); ctx.arc(r * 0.55, cy + r * 0.2, r * 0.14, 0, 7); ctx.fill();
  if (k !== 'groom') { ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(-r * 0.32, cy - 1, r * 0.2, 0, 7); ctx.moveTo(r * 0.52, cy - 1); ctx.arc(r * 0.32, cy - 1, r * 0.2, 0, 7); ctx.stroke(); }
}
function drawBuddies() { // 결혼식엔 신랑, 노년엔 친구들이 같이 뛴다
  const k = key(), still = state === 'qte' || state === 'faint' || state === 'pick';
  const list = k === 'bride' ? [['groom', 92]] : k === 'senior' ? [['friend2', 40], ['friend', 100]] : [];
  list.forEach(([b, x], i) => {
    const s = BODY[b].s; ctx.save(); ctx.translate(x, GROUND); ctx.scale(s, s);
    drawChar(b, P.run + 0.7 + i * 0.4, false, { stand: still || state === 'levelup' }); ctx.restore();
  });
}
function drawPlayer() {
  const k = (state === 'levelup' && morphed && st < LAST) ? STORY.stages[st + 1].key : key();
  const B = BODY[k], s = B.s;
  if (P.inv > 0 && state === 'play' && Math.floor(T * 14) % 2) ctx.globalAlpha = 0.35;
  ctx.save();
  // 그림자
  const sh = Math.max(0.35, 1 - (GROUND - P.y) / 300);
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(pxr(172 - 28 * sh), GROUND, pxr(56 * sh), PX * 2);
  if (P.slide && state === 'play') {
    ctx.translate(250, GROUND - 20 * s); ctx.rotate(-1.45); ctx.scale(s, s);
    drawChar(k, 0, true);
  } else if (state === 'faint') {
    const t = ev.t, f = t < 1 ? 0 : t < 1.35 ? (t - 1) / 0.35 : t < 4.4 ? 1 : Math.max(0, 1 - (t - 4.4) / 0.5);
    ctx.translate(170, GROUND); ctx.rotate(-1.45 * f); ctx.scale(s, s);
    drawChar(k, P.run, f > 0, { stand: f > 0 });
  } else {
    if (ev && ev.type === 'fever' && state === 'play') {
      if (Math.floor(T * 10) % 2) blit(sprite('aura', 220, 220, 110, 110, () => { ctx.strokeStyle = '#ffd43b'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff3a0'; ctx.beginPath(); ctx.arc(0, 0, 82, 0, 7); ctx.stroke(); }), 170, P.y - 85 * s);
    }
    let bounce = 0; if (state === 'levelup') bounce = -Math.abs(Math.sin(lvT * 9)) * 30;
    ctx.translate(170, P.y + bounce); ctx.scale(s, s);
    drawChar(k, P.run, P.y < GROUND - 1 || state === 'levelup' || state === 'clear', { stand: state === 'qte' || state === 'pick' });
  }
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ---------- 배경 ---------- */
const THEMES = [
  { sky: ['#8fd3ff', '#dff4ff'], ground: '#7cc96a', groundD: '#5aa94b', dirt: '#c99a63' },
  { sky: ['#ffd9a8', '#fff1dc'], ground: '#c8714f', groundD: '#a95a3d', dirt: '#e8c9a0' },
  { sky: ['#2a2366', '#6b56b8'], ground: '#6d6a80', groundD: '#55526a', dirt: '#3c3a4c' },
  { sky: ['#ff9a6b', '#ffe0a8'], ground: '#8a8f99', groundD: '#6e737d', dirt: '#4d5059' },
  { sky: ['#ffc9dc', '#fff4f8'], ground: '#9fd88f', groundD: '#7cbf6c', dirt: '#f7c9d9' },
  { sky: ['#7cc3ff', '#e6f5ff'], ground: '#cdb27e', groundD: '#b3955f', dirt: '#e8d4a6' },
  { sky: ['#ffae84', '#ffe9c9'], ground: '#8fcf7a', groundD: '#6fb35d', dirt: '#c9a26b' },
  { sky: ['#9fd4ff', '#eef8ff'], ground: '#a9a9b8', groundD: '#8d8da0', dirt: '#c8c8d6' },
];
const REGIONS = [ // 여행 스테이지: 파리 → 이집트 → 일본
  { sky: ['#7cc3ff', '#e6f5ff'], ground: '#b9b2a6', groundD: '#9b9488', dirt: '#d8d1c4' },
  { sky: ['#ffb45e', '#fff0c9'], ground: '#e6c27f', groundD: '#cfa760', dirt: '#f3dca8' },
  { sky: ['#9ec9ff', '#ffe6f0'], ground: '#a7d394', groundD: '#86b873', dirt: '#f3c4d6' },
];
const region = () => Math.min(2, Math.floor(growth / STORY.stages.find(x => x.key === 'traveler').goal * 3));
function cloud(x, y, s) { ctx.beginPath(); ctx.arc(x, y, 22 * s, 0, 7); ctx.arc(x + 24 * s, y - 10 * s, 26 * s, 0, 7); ctx.arc(x + 50 * s, y, 20 * s, 0, 7); ctx.fill(); }
function skyColors(si) { return si === 5 ? REGIONS[region()] : THEMES[si]; }
function farObj(si, x, n) {
    if (si === 0) { // 언덕 + 놀이터
      ctx.fillStyle = '#a6dc8f'; ctx.beginPath(); ctx.ellipse(x + 130, GROUND, 170, 110 + (n % 3) * 20, 0, Math.PI, 0); ctx.fill();
      if (n % 3 === 0) { ctx.strokeStyle = '#ff6b3d'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + 60, GROUND); ctx.lineTo(x + 60, GROUND - 110); ctx.lineTo(x + 150, GROUND); ctx.stroke(); ctx.strokeStyle = '#3d8bff'; ctx.beginPath(); ctx.moveTo(x + 40, GROUND); ctx.lineTo(x + 40, GROUND - 110); ctx.lineTo(x + 80, GROUND - 110); ctx.stroke(); }
      if (n % 3 === 1) { // 모래놀이터: 나무 틀 + 모래 둔덕 + 양동이
        ctx.fillStyle = '#e9cf8f'; ctx.beginPath(); ctx.moveTo(x + 46, GROUND - 14); ctx.quadraticCurveTo(x + 100, GROUND - 44, x + 154, GROUND - 14); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#b07a46'; ctx.fillRect(x + 36, GROUND - 16, 128, 16); ctx.fillStyle = '#946136'; ctx.fillRect(x + 36, GROUND - 16, 128, 4);
        ctx.fillStyle = '#3d8bff'; ctx.beginPath(); ctx.moveTo(x + 118, GROUND - 40); ctx.lineTo(x + 138, GROUND - 40); ctx.lineTo(x + 134, GROUND - 20); ctx.lineTo(x + 122, GROUND - 20); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#3d8bff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + 128, GROUND - 40, 9, Math.PI, 0); ctx.stroke(); }
    } else if (si === 1) { // 학교
      if (n % 2 === 0) {
        ctx.fillStyle = '#f4e2c6'; ctx.fillRect(x, GROUND - 200, 240, 200); ctx.fillStyle = '#d8b892'; ctx.fillRect(x, GROUND - 210, 240, 14);
        ctx.fillStyle = '#8ec5e8'; for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) ctx.fillRect(x + 16 + c * 45, GROUND - 180 + r * 55, 30, 34);
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 120, GROUND - 228, 16, 0, 7); ctx.fill(); ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 120, GROUND - 228); ctx.lineTo(x + 120, GROUND - 238); ctx.moveTo(x + 120, GROUND - 228); ctx.lineTo(x + 128, GROUND - 228); ctx.stroke();
      } else { ctx.fillStyle = '#7fb069'; ctx.beginPath(); ctx.arc(x + 130, GROUND - 90, 50, 0, 7); ctx.fill(); ctx.fillStyle = '#8b5e3c'; ctx.fillRect(x + 124, GROUND - 50, 12, 50); }
    } else if (si === 2) { // 캠퍼스 밤 (불 켜진 건물)
      const h = 160 + (n % 3) * 50;
      ctx.fillStyle = '#3b3470'; ctx.fillRect(x + 10, GROUND - h, 200, h);
      for (let r = 0; r < h / 40 - 1; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = ((n + r * 3 + c) % 4) ? '#ffe38a' : '#4a4285'; ctx.fillRect(x + 28 + c * 45, GROUND - h + 18 + r * 40, 24, 22); }
    } else if (si === 4) { // 결혼식 정원
      if (n % 3 === 0) { // 꽃 아치
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + 50, GROUND); ctx.lineTo(x + 50, GROUND - 120); ctx.arc(x + 110, GROUND - 120, 60, Math.PI, 0); ctx.lineTo(x + 170, GROUND); ctx.stroke();
        for (let a = 0; a <= 10; a++) { const g = Math.PI + a * Math.PI / 10; ctx.fillStyle = a % 2 ? '#ff9ec0' : '#ffffff'; ctx.beginPath(); ctx.arc(x + 110 + Math.cos(g) * 60, GROUND - 120 + Math.sin(g) * 60, 11, 0, 7); ctx.fill(); }
      } else if (n % 3 === 1) { // 하얀 식장
        ctx.fillStyle = '#fffdf8'; ctx.fillRect(x + 20, GROUND - 170, 200, 170); ctx.beginPath(); ctx.moveTo(x + 10, GROUND - 170); ctx.lineTo(x + 120, GROUND - 240); ctx.lineTo(x + 230, GROUND - 170); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffd6e5'; rr(x + 95, GROUND - 90, 50, 90, 25); ctx.fill(); ctx.fillStyle = '#c9e6ff'; [40, 170].forEach(wx => { rr(x + wx, GROUND - 140, 30, 50, 15); ctx.fill(); });
        ctx.fillStyle = '#f2c94c'; ctx.beginPath(); ctx.arc(x + 120, GROUND - 195, 12, 0, 7); ctx.fill();
      } else { ctx.fillStyle = '#ffb7d0'; ctx.beginPath(); ctx.arc(x + 130, GROUND - 100, 55, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd1e1'; ctx.beginPath(); ctx.arc(x + 105, GROUND - 120, 30, 0, 7); ctx.fill(); ctx.fillStyle = '#8b5e3c'; ctx.fillRect(x + 124, GROUND - 55, 12, 55); }
    } else if (si === 5) { // 세계 여행
      const rg = REG_DRAW;
      if (rg === 0) {
        if (n % 3 === 0) { // 에펠탑
          const cx = x + 130, top = GROUND - 300; ctx.strokeStyle = '#7a6450'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(cx - 70, GROUND); ctx.quadraticCurveTo(cx - 20, GROUND - 120, cx - 4, top); ctx.lineTo(cx + 4, top); ctx.quadraticCurveTo(cx + 20, GROUND - 120, cx + 70, GROUND); ctx.stroke();
          ctx.lineWidth = 4; [[GROUND - 70, 52], [GROUND - 150, 26], [GROUND - 220, 12]].forEach(([yy, ww]) => { ctx.beginPath(); ctx.moveTo(cx - ww, yy); ctx.lineTo(cx + ww, yy); ctx.stroke(); });
          ctx.beginPath(); ctx.arc(cx, GROUND, 40, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx, top); ctx.lineTo(cx, top - 24); ctx.stroke();
        } else { ctx.fillStyle = '#efe3cf'; ctx.fillRect(x + 20, GROUND - 150, 200, 150); ctx.fillStyle = '#5a6e8c'; ctx.fillRect(x + 14, GROUND - 162, 212, 16);
          ctx.fillStyle = '#9cc3e6'; for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) ctx.fillRect(x + 34 + c * 48, GROUND - 135 + r * 50, 22, 32);
          ctx.fillStyle = '#e8433a'; for (let c = 0; c < 6; c++) ctx.fillRect(x + 30 + c * 30, GROUND - 60, 16, 8); }
      } else if (rg === 1) {
        if (n % 2 === 0) { [[0, 150], [120, 100]].forEach(([dx, hh]) => { ctx.fillStyle = '#e3b864'; ctx.beginPath(); ctx.moveTo(x + dx, GROUND); ctx.lineTo(x + dx + hh, GROUND - hh); ctx.lineTo(x + dx + hh * 2, GROUND); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#c99a48'; ctx.beginPath(); ctx.moveTo(x + dx + hh, GROUND - hh); ctx.lineTo(x + dx + hh * 2, GROUND); ctx.lineTo(x + dx + hh * 1.3, GROUND); ctx.closePath(); ctx.fill(); }); }
        else { ctx.strokeStyle = '#8b5e3c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + 120, GROUND); ctx.quadraticCurveTo(x + 110, GROUND - 80, x + 130, GROUND - 150); ctx.stroke();
          ctx.fillStyle = '#4f9a4a'; for (let a = 0; a < 5; a++) { const g = -Math.PI * 0.95 + a * Math.PI * 0.45; ctx.beginPath(); ctx.ellipse(x + 130 + Math.cos(g) * 30, GROUND - 150 + Math.sin(g) * 14, 34, 9, g, 0, 7); ctx.fill(); }
          ctx.drawImage(emo('🐪', 60), x + 160, GROUND - 76); }
      } else {
        if (n % 3 === 0) { ctx.fillStyle = '#7a8fbf'; ctx.beginPath(); ctx.moveTo(x - 60, GROUND); ctx.lineTo(x + 100, GROUND - 230); ctx.lineTo(x + 160, GROUND - 230); ctx.lineTo(x + 320, GROUND); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x + 100, GROUND - 230); ctx.lineTo(x + 160, GROUND - 230); ctx.lineTo(x + 195, GROUND - 180); ctx.lineTo(x + 150, GROUND - 195); ctx.lineTo(x + 120, GROUND - 178); ctx.lineTo(x + 66, GROUND - 180); ctx.closePath(); ctx.fill(); }
        else if (n % 3 === 1) { ctx.fillStyle = '#e8433a'; ctx.fillRect(x + 70, GROUND - 150, 12, 150); ctx.fillRect(x + 170, GROUND - 150, 12, 150); rr(x + 50, GROUND - 165, 152, 14, 6); ctx.fill(); ctx.fillRect(x + 62, GROUND - 130, 128, 9); }
        else { ctx.fillStyle = '#ffb7d0'; ctx.beginPath(); ctx.arc(x + 130, GROUND - 100, 52, 0, 7); ctx.fill(); ctx.fillStyle = '#8b5e3c'; ctx.fillRect(x + 124, GROUND - 52, 12, 52); }
      }
    } else if (si === 7) { // 취준생: 도서관이랑 회사 건물
      if (n % 3 === 0) { ctx.fillStyle = '#c9715a'; ctx.fillRect(x + 10, GROUND - 190, 220, 190); ctx.fillStyle = '#a95a45'; ctx.fillRect(x + 4, GROUND - 200, 232, 14);
        ctx.fillStyle = '#fff6dc'; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) ctx.fillRect(x + 28 + c * 50, GROUND - 170 + r * 50, 28, 32);
        ctx.fillStyle = '#2b2140'; ctx.fillRect(x + 70, GROUND - 236, 100, 32); ctx.fillStyle = '#fff'; ctx.font = '20px Galmuri11'; ctx.textAlign = 'center'; ctx.fillText('도서관', x + 120, GROUND - 213); }
      else if (n % 3 === 1) { ctx.fillStyle = '#7fb069'; ctx.beginPath(); ctx.arc(x + 130, GROUND - 90, 50, 0, 7); ctx.fill(); ctx.fillStyle = '#8b5e3c'; ctx.fillRect(x + 124, GROUND - 50, 12, 50); }
      else { ctx.fillStyle = '#6f9ccf'; ctx.fillRect(x + 50, GROUND - 280, 150, 280); ctx.fillStyle = '#bfe0ff'; for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) ctx.fillRect(x + 62 + c * 35, GROUND - 266 + r * 30, 24, 18);
        ctx.fillStyle = '#ff6b3d'; ctx.fillRect(x + 60, GROUND - 120, 130, 28); ctx.fillStyle = '#fff'; ctx.font = '18px Galmuri11'; ctx.textAlign = 'center'; ctx.fillText('신입 채용', x + 125, GROUND - 100); }
    } else if (si === 6) { // 노을 공원
      if (n % 3 === 0) { ctx.fillStyle = '#6fae5f'; ctx.beginPath(); ctx.arc(x + 120, GROUND - 110, 60, 0, 7); ctx.arc(x + 80, GROUND - 90, 40, 0, 7); ctx.fill(); ctx.fillStyle = '#8b5e3c'; ctx.fillRect(x + 113, GROUND - 60, 14, 60); }
      else if (n % 3 === 1) { // 정자
        ctx.fillStyle = '#8b3a2e'; ctx.beginPath(); ctx.moveTo(x + 20, GROUND - 150); ctx.quadraticCurveTo(x + 120, GROUND - 200, x + 220, GROUND - 150); ctx.lineTo(x + 200, GROUND - 135); ctx.lineTo(x + 40, GROUND - 135); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#b5523e'; [50, 110, 170].forEach(px => ctx.fillRect(x + px, GROUND - 135, 12, 135)); ctx.fillStyle = '#c9a26b'; ctx.fillRect(x + 40, GROUND - 40, 160, 10);
      } else { ctx.fillStyle = '#9a6b45'; ctx.fillRect(x + 60, GROUND - 40, 120, 10); ctx.fillRect(x + 60, GROUND - 62, 120, 8); ctx.fillStyle = '#5c4030'; ctx.fillRect(x + 70, GROUND - 30, 8, 30); ctx.fillRect(x + 162, GROUND - 30, 8, 30); }
    } else { // 도시
      const h = 180 + (n % 4) * 45;
      ctx.fillStyle = (n % 2) ? '#c97b62' : '#b56a55'; ctx.fillRect(x + 6, GROUND - h, 120, h);
      ctx.fillStyle = (n % 2) ? '#9e5a4b' : '#a7624f'; ctx.fillRect(x + 140, GROUND - h * 0.7, 110, h * 0.7);
      ctx.fillStyle = 'rgba(255,240,200,.7)';
      for (let r = 0; r < h / 30 - 1; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x + 20 + c * 35, GROUND - h + 14 + r * 30, 18, 14);
    }
  }
let REG_DRAW = 0;
function drawBG(si, X) {
  const rg = si === 5 ? region() : 0, th = skyColors(si);
  // 하늘: 계단식 그라데이션 + 해/달
  blit(sprite(`sky:${si}:${rg}`, W, GROUND + 6, 0, 0, () => {
    const c1 = th.sky[0], c2 = th.sky[1], h2 = n => [1, 3, 5].map(i => parseInt(n.slice(i, i + 2), 16));
    const A = h2(c1), Bc = h2(c2), bands = 9;
    for (let i = 0; i < bands; i++) { const f = i / (bands - 1); ctx.fillStyle = `rgb(${A.map((v, j) => Math.round(v + (Bc[j] - v) * f)).join(',')})`; ctx.fillRect(0, i * GROUND / bands, W, GROUND / bands + 6); }
    if (si === 2) { ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(800, 90, 38, 0, 7); ctx.fill(); ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(785, 80, 34, 0, 7); ctx.fill(); }
    else { ctx.fillStyle = si === 3 ? '#fff3b0' : '#fff7c2'; ctx.beginPath(); ctx.arc(si === 3 ? 760 : 820, si === 3 ? 230 : 80, si === 3 ? 70 : 44, 0, 7); ctx.fill(); }
  }), 0, 0);
  if (si === 2) { ctx.fillStyle = '#fff'; for (let i = 0; i < 50; i++) { if (Math.sin(T * 2 + i) < -0.3) continue; ctx.fillRect(pxr(((i * 137 - X * 0.03) % W + W) % W), pxr((i * 53) % 260), PX, PX); } }
  else { const cl = sprite('clouds', 1300, 240, 0, 0, () => { ctx.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) cloud(i * 260 + 40, 70 + (i % 3) * 40, 0.8 + (i % 2) * 0.4); });
    const o = pxr((X * 0.08) % 1300); blit(cl, -o, 0); blit(cl, 1300 - o, 0); }
  // 먼 배경 물체: 12칸(3120px)짜리 띠를 미리 그려 두고 이어 붙인다
  REG_DRAW = rg;
  const far = sprite(`far:${si}:${rg}`, 3120, GROUND + 6, 0, 0, () => { for (let i = -1; i <= 12; i++) farObj(si, i * 260, ((i % 12) + 12) % 12); });
  const fo = pxr((X * 0.25) % 3120); blit(far, -fo, 0); blit(far, 3120 - fo, 0);
  // 땅
  const gt = sprite(`gnd:${si}:${rg}`, 80, H - GROUND, 0, 0, () => {
    ctx.fillStyle = th.ground; ctx.fillRect(0, 0, 80, H - GROUND); ctx.fillStyle = th.groundD; ctx.fillRect(0, 0, 80, 9);
    ctx.fillStyle = th.dirt; ctx.fillRect(0, 30, 39, 9); ctx.fillRect(30, 60, 30, 6);
  });
  const go = pxr(X % 80); for (let i = 0; i < 14; i++) blit(gt, i * 80 - go, GROUND);
}

/* ---------- 장애물/아이템 ---------- */
function label(txt, x, y) {
  if (ctx === LCTX) { const m = ctx.getTransform(); const sx = m.a * PX, tx = m.e * PX, ty = m.f * PX;
    UIQ.push(() => label(txt, x * sx + tx, y * sx + ty)); return; }
  ctx.font = '15px Galmuri11'; ctx.textAlign = 'center';
  const w = ctx.measureText(txt).width + 14;
  ctx.fillStyle = 'rgba(43,33,64,.9)'; ctx.fillRect(x - w / 2, y - 14, w, 20);
  ctx.fillStyle = '#fff'; ctx.fillText(txt, x, y + 1);
}
function drawObsShape(o) {
  const { x, y, w, h } = o, B = STORY.stages[st].bgi;
  if (o.k === 'low') {
    if (B === 0) { ctx.fillStyle = '#8d8d95'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 0.6, w / 2, h * 0.55, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b4b4bc'; ctx.beginPath(); ctx.ellipse(x + w / 2 - 8, y + h * 0.4, 12, 7, -0.3, 0, 7); ctx.fill(); }
    else if (B === 1) ctx.drawImage(emo('🎤', 46), x - 6, y - 14);
    else if (B === 2) ctx.drawImage(emo('🐛', 50), x - 8, y - 20);
    else if (STORY.stages[st].lowE && STORY.stages[st].lowE !== '📄') ctx.drawImage(emo(STORY.stages[st].lowE, 48), x - 8, y - 18);
    else { ctx.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#f2f2f2' : '#fff'; ctx.fillRect(x + (i % 2) * 3, y + h - (i + 1) * 9, w - 4, 8); ctx.strokeStyle = '#999'; ctx.strokeRect(x + (i % 2) * 3, y + h - (i + 1) * 9, w - 4, 8); } }
  } else if (o.k === 'tall') {
    if (B === 0) { // 돌담
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = (r + c) % 2 ? '#9c9aa3' : '#86848e'; rr(x + c * 30 + (r % 2) * 4 - 2, y + h - (r + 1) * 25, 30, 24, 8); ctx.fill(); }
    } else if (B === 1) { for (let i = 0; i < 15; i++) { ctx.fillStyle = '#fff'; ctx.fillRect(x + (i % 3) * 2, y + h - (i + 1) * 10, w - 4, 9); ctx.fillStyle = '#e74c3c'; ctx.fillRect(x + 6 + (i % 3) * 2, y + h - (i + 1) * 10 + 3, 10, 2); } }
    else { ctx.fillStyle = ['', '', '#e74c3c', '#4b4f5c', '#e98bb0', '#5a7bd8', '#9a8c7a', '#6b7fa8'][B] || '#4b4f5c'; rr(x, y, w, h, 8); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '22px Galmuri11'; ctx.textAlign = 'center';
      ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(o.label, 0, 8); ctx.restore(); }
  } else {
    const yy = y;
    if (B === 1) { ctx.fillStyle = '#fff'; rr(x, yy, w, h, 6); ctx.fill(); ctx.fillStyle = '#2b2140'; ctx.font = '30px Galmuri11'; ctx.textAlign = 'center'; ctx.fillText('ENGLISH', x + w / 2, yy + 52); ctx.fillStyle = '#e74c3c'; ctx.font = '44px Galmuri11'; ctx.fillText('✗', x + w / 2, yy + 100); }
    else if (B === 2) { ctx.fillStyle = '#4a4285'; rr(x, yy, w, h, 30); ctx.fill(); ctx.fillStyle = '#ffe38a'; ctx.font = '64px Galmuri11'; ctx.textAlign = 'center'; ctx.fillText('? ? ?', x + w / 2, yy + 80); }
    else { ctx.fillStyle = B === 4 ? '#f4a6c3' : '#5b5f6b'; rr(x, yy, w, h, 30); ctx.fill(); ctx.drawImage(emo(STORY.stages[st].overE || '🔥', 54), x + w / 2 - 38, yy + 22); }
  }
}
function drawObs(o) {
  const sp = sprite(`ob:${st}:${o.k}`, o.w + 60, o.h + 60, 30, 30, () => drawObsShape({ ...o, x: 0, y: 0 }));
  if (o.k === 'over') {
    const yy = o.y + pxr(Math.sin(T * 4 + o.x * 0.01) * 4);
    ctx.fillStyle = '#5a4a6a'; ctx.fillRect(pxr(o.x + 20), 0, PX, yy); ctx.fillRect(pxr(o.x + o.w - 20), 0, PX, yy);
    blit(sp, o.x, yy); label('↓ 숙여! ' + o.label, o.x + o.w / 2, yy + o.h + 18);
  } else { blit(sp, o.x, o.y); label(o.label, o.x + o.w / 2, o.y - 14); }
}
function drawItem(o) {
  const b = pxr(Math.sin(T * 5 + o.bob) * 4);
  if (o.star && Math.floor(T * 6) % 2) blit(sprite('starglow', 70, 70, 35, 35, () => { ctx.strokeStyle = '#ffe36b'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 27, 0, 7); ctx.stroke(); }), o.x, o.y + b);
  blit(emoPix(o.e), o.x, o.y + b);
}

/* ---------- HUD ---------- */
function hud() {
  const S = STORY.stages[st];
  ctx.drawImage(emo('❤️', 26), 10, 8);
  ctx.fillStyle = '#2b2140'; ctx.fillRect(46, 14, 236, 26);
  ctx.fillStyle = hp > 30 ? '#ff5d5d' : (Math.floor(T * 6) % 2 ? '#ff5d5d' : '#fff');
  const hw = Math.floor(228 * Math.max(0, hp) / 100 / 12) * 12; ctx.fillRect(50, 18, hw, 18);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(50, 18, hw, 5);
  ctx.fillStyle = '#2b2140'; ctx.fillRect(298, 10, 404, 34);
  ctx.fillStyle = '#4fd1a5'; ctx.fillRect(302, 14, Math.floor(396 * Math.min(1, growth / S.goal) / 6) * 6, 26);
  ctx.fillStyle = '#fff'; ctx.font = '15px Galmuri11'; ctx.textAlign = 'center';
  ctx.fillText(`${S.time}  ${S.name}  먹은 것 ${Math.floor(Math.min(growth, S.goal))}/${S.goal}`, 500, 32);
  for (let i = 0; i <= LAST; i++) { ctx.fillStyle = i < st ? '#ffd43b' : i === st ? '#fff' : 'rgba(255,255,255,.35)'; ctx.fillRect(712 + i * 16, 22, 10, 10); }
  ctx.fillStyle = '#2b2140'; ctx.fillRect(842, 12, 108, 30); ctx.fillStyle = '#fff'; ctx.fillRect(845, 15, 102, 24);
  ctx.fillStyle = '#2b2140'; ctx.font = '15px Galmuri11'; ctx.textAlign = 'right'; ctx.fillText(`🍀 ${eaten}`, 935, 32);
}

/* ---------- 메인 렌더 ---------- */
function render() {
  // 1) 게임 세계는 도트 캔버스(1/3 크기)에 스프라이트로
  ctx = LCTX; UIQ = [];
  ctx.setTransform(1 / PX, 0, 0, 1 / PX, 0, 0); ctx.imageSmoothingEnabled = false;
  if (state === 'ending') renderEnding(); else drawWorld();
  // 2) 픽셀 그대로 크게 (뭉개지 않음)
  HCTX.setTransform(1, 0, 0, 1, 0, 0); HCTX.imageSmoothingEnabled = false;
  HCTX.drawImage(low, 0, 0, cv.width, cv.height);
  // 3) 얼굴 사진과 글씨는 선명하게
  ctx = HCTX; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  UIQ.forEach(f => f());
  if (state !== 'ending' && state !== 'title') drawUI();
  if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${Math.max(0, flash)})`; ctx.fillRect(0, 0, W, H); }
}
function drawWorld() {
  const si = state === 'title' ? 0 : STORY.stages[st].bgi;
  const wob = state === 'play' && ev && ev.type === 'wobble';
  ctx.save();
  if (wob) { ctx.translate(pxr(Math.sin(T * 3.1) * 14), pxr(Math.sin(T * 4.7) * 6)); }
  drawBG(si, bgX);
  if (snowOn && state !== 'title') { ctx.fillStyle = 'rgba(28,36,96,.42)'; ctx.fillRect(0, 0, W, GROUND); ctx.fillStyle = 'rgba(255,255,255,.9)'; snowP.forEach(f => ctx.fillRect(pxr(f.x), pxr(f.y), PX * (f.r > 2.5 ? 2 : 1), PX * (f.r > 2.5 ? 2 : 1))); }
  if (petalOn && state !== 'title') { ctx.fillStyle = '#ffb7d0'; snowP.forEach(f => ctx.fillRect(pxr(f.x), pxr(f.y), PX * 2, PX)); }
  if (state !== 'title') {
    objs.forEach(o => o.t === 'obs' ? drawObs(o) : drawItem(o));
    if (state !== 'levelup' || !morphed) drawBuddies();
    if (state === 'faint') drawObs({ k: 'tall', x: Math.max(205, W - (W - 205) * Math.min(1, ev.t)), y: GROUND - 150, w: 60, h: 150, label: '돌담' });
    drawPlayer();
    parts.forEach(p => { ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.col; ctx.fillRect(pxr(p.x), pxr(p.y), PX * 2, PX * 2); }); ctx.globalAlpha = 1;
    if (state === 'levelup') for (let i = 0; i < 3; i++) { const a = T * 3 + i * 2.1; blit(emoPix('✨', 30), 170 + Math.cos(a) * 80, P.y - 90 + Math.sin(a) * 80); }
  } else {
    STORY.stages.map(x => x.key).forEach((k, i) => {
      ctx.save(); ctx.translate(62 + i * 119, GROUND); ctx.scale(BODY[k].s * 0.72, BODY[k].s * 0.72);
      drawChar(k, P.run + i * 0.3, false); ctx.restore();
    });
  }
  ctx.restore();
}
function drawUI() {
  const wob = state === 'play' && ev && ev.type === 'wobble';
  if (wob && Math.floor(T * 1.4) % 3 === 0) bigText('딸꾹!', 230, P.y - 190, 22, '#ffd6e8');
  pops.forEach(p => { ctx.globalAlpha = Math.min(1, p.life * 2); bigText(p.txt, p.x, p.y, 16, '#fff'); });
  ctx.globalAlpha = 1;
  hud();
  if (evBanner && state === 'play') {
    const a = Math.min(1, evBanner.t * 2), y = 62;
    ctx.globalAlpha = a; pixBox(W / 2 - 250, y, 500, 78, '#ff6b3d');
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = '28px Galmuri11'; ctx.fillText(evBanner.title, W / 2, y + 36);
    ctx.font = '15px Galmuri11'; ctx.fillText(evBanner.sub, W / 2, y + 62); ctx.globalAlpha = 1;
  }
  if (state === 'qte') drawQTE();
  if (state === 'pick') drawPick();
  if (diary && state === 'play') drawDiary();
  if (state === 'faint') drawFaint();
  if (banner > 0 && state === 'play') {
    const S = STORY.stages[st], a = Math.min(1, banner);
    ctx.globalAlpha = a; ctx.fillStyle = 'rgba(20,14,40,.82)'; ctx.fillRect(0, 170, W, 120);
    ctx.fillStyle = '#ffe36b'; ctx.font = '38px Galmuri11'; ctx.textAlign = 'center';
    ctx.fillText(`STAGE ${st + 1}  ${S.name}`, W / 2, 228);
    ctx.fillStyle = '#fff'; ctx.font = '17px Galmuri11'; ctx.fillText(`${S.time}  ${S.sub}`, W / 2, 265);
    ctx.globalAlpha = 1;
  }
  if (state === 'clear') {
    const y = 210 - Math.min(1, lvT * 3) * 30;
    bigText(`STAGE ${st + 1} CLEAR!`, W / 2, y, 52, '#ffe36b');
    bigText('이 시절 이야기가 한 칸 쌓인다', W / 2, y + 44, 22, '#fff');
  }
  if (state === 'levelup') {
    const y = 200 - Math.min(1, lvT * 3) * 30;
    bigText('LEVEL UP!', W / 2, y, 56, '#ffe36b'); bigText('띠롱띠롱', W / 2, y + 46, 26, '#fff');
  }
}
function pixBox(x, y, w, h, col) {
  ctx.fillStyle = '#2b2140'; ctx.fillRect(x + 6, y + 6, w, h);
  ctx.fillStyle = col; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
}

function bigText(t, x, y, size, col) {
  ctx.font = `${size}px Galmuri11`; ctx.textAlign = 'center';
  const o = Math.max(2, Math.round(size / 12));
  ctx.fillStyle = '#2b2140'; [[-o, 0], [o, 0], [0, -o], [0, o], [o, o], [o * 2, o * 2]].forEach(([dx, dy]) => ctx.fillText(t, x + dx, y + dy));
  ctx.fillStyle = col; ctx.fillText(t, x, y);
}
function wrapText(t, maxW) {
  const out = []; let line = '';
  for (const w of t.split(' ')) { const tryL = line ? line + ' ' + w : w; if (ctx.measureText(tryL).width > maxW && line) { out.push(line); line = w; } else line = tryL; }
  if (line) out.push(line); return out;
}
function drawDiary() {
  const D = diary, a = Math.min(1, D.life * 1.5, (7 - D.life) * 4), x = 190, y = 464, w = 580;
  ctx.globalAlpha = a;
  ctx.fillStyle = '#2b2140'; ctx.fillRect(x + 5, y + 5, w, 68); ctx.fillStyle = '#fffaf0'; ctx.fillRect(x, y, w, 68);
  ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, 68);
  ctx.fillStyle = '#f4d5dd'; ctx.fillRect(x + 8, y + 8, 120, 22);
  ctx.fillStyle = '#c0392b'; ctx.font = '13px Galmuri11'; ctx.textAlign = 'left'; ctx.fillText('📔 ' + D.d, x + 14, y + 24);
  ctx.fillStyle = '#2b2140'; ctx.font = '15px "Gowun Dodum", sans-serif';
  const shown = D.t.slice(0, Math.floor(D.shown));
  wrapText(shown, w - 150).slice(0, 2).forEach((l, i) => ctx.fillText(l, x + 140, y + 26 + i * 22));
  ctx.globalAlpha = 1;
}
function drawPick() {
  const E = ev;
  ctx.fillStyle = 'rgba(20,14,40,.6)'; ctx.fillRect(0, 0, W, H);
  pixBox(130, 90, 700, 330, '#fffaf0');
  ctx.fillStyle = '#7a5cff'; ctx.fillRect(400, 104, 160, 24); ctx.fillStyle = '#fff'; ctx.font = '14px Galmuri11'; ctx.textAlign = 'center'; ctx.fillText('직접 고르기', W / 2, 121);
  ctx.fillStyle = '#ff6b3d'; ctx.font = '28px Galmuri11'; ctx.fillText(E.title, W / 2, 166);
  ctx.fillStyle = '#3b3150'; ctx.font = '16px Galmuri11'; ctx.fillText(E.sub, W / 2, 194);
  E.options.forEach((op, i) => {
    const bx = i ? 500 : 160, sel = E.chosen === i, dim = E.chosen >= 0 && !sel;
    ctx.globalAlpha = dim ? 0.35 : 1;
    ctx.fillStyle = '#2b2140'; ctx.fillRect(bx + 6, 222, 300, 90);
    ctx.fillStyle = sel ? '#ffd43b' : (Math.floor(T * 3) % 2 && E.chosen < 0 ? '#c9f2e3' : '#8be0c6'); ctx.fillRect(bx, 216, 300, 90);
    ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4; ctx.strokeRect(bx, 216, 300, 90);
    ctx.fillStyle = '#2b2140'; ctx.font = '17px Galmuri11'; ctx.fillText(op.label, bx + 150, 258);
    ctx.font = '13px Galmuri11'; ctx.fillStyle = '#5a4a6a'; ctx.fillText(i ? '→ 키 / 오른쪽 탭' : '← 키 / 왼쪽 탭', bx + 150, 288);
    ctx.globalAlpha = 1;
  });
  if (E.chosen >= 0) {
    ctx.fillStyle = '#2b2140'; ctx.font = '16px "Gowun Dodum", sans-serif';
    wrapText(E.options[E.chosen].reply, 620).forEach((l, i) => ctx.fillText(l, W / 2, 350 + i * 24));
  } else { ctx.fillStyle = '#7a6f8a'; ctx.font = '14px Galmuri11'; ctx.fillText('어느 쪽을 골라도 괜찮다. 내 인생이니까.', W / 2, 360); }
}
function drawQTE() {
  const E = ev, interview = E.jitter > 0.5;
  ctx.fillStyle = 'rgba(20,14,40,.55)'; ctx.fillRect(0, 0, W, H);
  pixBox(170, 120, 620, 270, '#fffaf0');
  const icon = E.icon || (interview ? '🎤' : (picked && picked.id === 'security' ? '🛡️' : '🔧'));
  const sh = interview ? Math.sin(T * 45) * 3 : 0;
  ctx.drawImage(emo(icon, 46), 200 + sh, 140);
  ctx.fillStyle = '#ff6b3d'; ctx.font = '34px Galmuri11'; ctx.textAlign = 'center'; ctx.fillText(E.title, W / 2, 178);
  ctx.fillStyle = '#3b3150'; ctx.font = '17px Galmuri11'; ctx.fillText(E.sub, W / 2, 210);
  const bx = 240, by = 248, bw = 480, bh = 38;
  ctx.fillStyle = '#e9e1cf'; ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = '#8be0c6'; ctx.fillRect(bx + (E.z - E.zw / 2) * bw, by, E.zw * bw, bh);
  ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4; ctx.strokeRect(bx, by, bw, bh);
  const jit = interview && !E.done ? Math.sin(T * 63) * 5 + Math.sin(T * 41) * 3 : 0;
  const nx = bx + E.n * bw + jit;
  ctx.fillStyle = '#e8433a'; ctx.fillRect(nx - 4, by - 10, 8, bh + 20);
  for (let i = 0; i < E.need; i++) { ctx.fillStyle = i < E.hits ? '#ffd43b' : '#d9cfbb'; const qx = W / 2 - (E.need - 1) * 18 + i * 36; ctx.fillRect(qx - 10, 308, 20, 20); ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 3; ctx.strokeRect(qx - 10, 308, 20, 20); }
  ctx.fillStyle = '#7a6f8a'; ctx.font = '15px Galmuri11';
  ctx.fillText(E.done ? '' : `남은 기회 ${E.tries - E.tried}번  (스페이스나 화면 탭)`, W / 2, 360);
  if (E.msgT > 0 && !E.done) bigText(E.msg, W / 2, 112, 30, '#fff');
  if (E.done) bigText(E.hits >= E.need ? E.ok : '어찌저찌 해냈다!! ' + E.ok, W / 2, 365, 30, '#ffe36b');
}
function drawFaint() {
  const t = ev.t;
  if (t > 1 && t < 1.8) bigText('쿵!!', 260, GROUND - 200 - (t - 1) * 40, 56, '#ff6b3d');
  let a = 0;
  if (t > 1.4) a = Math.min(0.93, (t - 1.4) / 0.8);
  if (t > 3.6) a = Math.max(0, 0.93 - (t - 3.6) / 0.8);
  if (a > 0) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
  if (t > 1.9 && t < 3.6) {
    ctx.globalAlpha = Math.min(1, (t - 1.9) * 2);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = '40px Galmuri11'; ctx.fillText('. . . 기절', W / 2, H / 2 - 10);
    ctx.font = '18px Galmuri11'; ctx.fillStyle = '#cfc6e0'; ctx.fillText('이마가 찢어졌다. 태어나서 처음 해 보는 기절', W / 2, H / 2 + 28);
    ctx.globalAlpha = 1;
  }
  if (t > 3.9) bigText('어? 이거 좀 신기한데?', W / 2, 170, 38, '#ffe36b');
  if (t > 1.2 && t < 4.4) for (let i = 0; i < 3; i++) { const g = T * 4 + i * 2.1; ctx.drawImage(emo('⭐', 22), 60 + Math.cos(g) * 30, GROUND - 60 + Math.sin(g) * 12); }
}

let endDur = 30;
function renderEnding() {
  const dim = Math.min(0.82, Math.max(0, (T - endDur * 0.45) / (endDur * 0.6)) * 0.82);
  // 방 (한 번만 그려서 도트로 저장)
  blit(sprite('room', W, H, 0, 0, () => {
    ctx.fillStyle = '#f1d9bd'; ctx.fillRect(0, 0, W, 240); ctx.fillStyle = '#ebcfb0'; ctx.fillRect(0, 240, W, 120); ctx.fillStyle = '#e2c19c'; ctx.fillRect(0, 360, W, 110);
    ctx.fillStyle = '#b9875a'; ctx.fillRect(0, 470, W, 70); ctx.fillStyle = '#a5744a'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 90, 470, 6, 70);
    ctx.fillStyle = '#1f2550'; ctx.fillRect(620, 40, 270, 170);
    ctx.fillStyle = '#fff5c4'; ctx.beginPath(); ctx.arc(840, 90, 24, 0, 7); ctx.fill(); ctx.fillStyle = '#1f2550'; ctx.beginPath(); ctx.arc(830, 82, 22, 0, 7); ctx.fill();
    ctx.strokeStyle = '#8a6040'; ctx.lineWidth = 9; ctx.strokeRect(620, 40, 270, 170); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(755, 40); ctx.lineTo(755, 210); ctx.stroke();
    ctx.fillStyle = '#e99ab4'; ctx.beginPath(); ctx.moveTo(600, 30); ctx.quadraticCurveTo(640, 120, 615, 225); ctx.lineTo(596, 225); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(910, 30); ctx.quadraticCurveTo(870, 120, 895, 225); ctx.lineTo(914, 225); ctx.closePath(); ctx.fill();
    STORY.stages.forEach((S, i) => { const fx = 488 + i * 55, fy = 250; ctx.fillStyle = '#8a6040'; ctx.fillRect(fx, fy, 50, 62); ctx.fillStyle = '#fffaf0'; ctx.fillRect(fx + 5, fy + 5, 40, 52); });
    ctx.fillStyle = '#9a6b45'; ctx.fillRect(380, 380, 80, 90); ctx.fillStyle = '#7d5435'; ctx.fillRect(388, 415, 64, 6);
    ctx.fillStyle = '#c9a26b'; ctx.fillRect(415, 330, 9, 50); ctx.fillStyle = '#fff1c9'; ctx.beginPath(); ctx.moveTo(396, 335); ctx.lineTo(444, 335); ctx.lineTo(434, 300); ctx.lineTo(406, 300); ctx.closePath(); ctx.fill();
    const c = emo('📸', 30); ctx.drawImage(c, 398, 350);
    ctx.fillStyle = '#8a5a3a'; ctx.fillRect(472, 330, 36, 145);
    ctx.fillStyle = '#7a4c30'; ctx.fillRect(500, 440, 420, 30); ctx.fillRect(905, 410, 16, 62);
    ctx.fillStyle = '#fffaf2'; ctx.fillRect(500, 410, 415, 36);
    ctx.fillStyle = '#ffffff'; rr(512, 392, 100, 34, 14); ctx.fill(); ctx.strokeStyle = '#e0d2bf'; ctx.lineWidth = 4; ctx.stroke();
  }), 0, 0);
  // 반짝이는 별
  ctx.fillStyle = '#fff'; for (let i = 0; i < 26; i++) if (Math.sin(T * 1.3 + i) > -0.2) ctx.fillRect(pxr(633 + (i * 97) % 240), pxr(52 + (i * 53) % 145), PX, PX);
  // 스탠드 불빛 (계단식)
  const lv = 1 - dim; [[150, 0.08], [105, 0.1], [65, 0.12]].forEach(([r, al]) => { ctx.fillStyle = `rgba(255,222,150,${al * lv})`; ctx.beginPath(); ctx.arc(420, 330, r, 0, 7); ctx.fill(); });
  // 액자 속 얼굴은 선명하게
  STORY.stages.forEach((S, i) => { const fx = 488 + i * 55, fy = 250, img = FACES[S.key];
    if (img && img.naturalWidth) hiRes(() => { ctx.save(); ctx.beginPath(); ctx.rect(fx + 5, fy + 5, 40, 52); ctx.clip(); ctx.drawImage(img, fx - 4, fy + 2, 58, 58 * img.naturalHeight / img.naturalWidth); ctx.restore(); }); });
  // 누워 있는 할머니 예빈 (머리는 베개 쪽)
  ctx.save(); ctx.translate(705, 418); ctx.rotate(-Math.PI / 2); ctx.scale(0.9, 0.9);
  drawChar('senior', 0, false, { stand: true }); ctx.restore();
  // 이불 (숨 쉴 때마다 살짝)
  const br = Math.sin(T * 1.2) > 0 ? 1 : 0;
  blit(sprite('blanket' + br, 330, 80, 0, 0, () => {
    ctx.fillStyle = '#f5b6c9'; ctx.beginPath(); ctx.moveTo(12, 30 - br * 3); ctx.quadraticCurveTo(160, 10 - br * 3, 312, 34); ctx.lineTo(316, 82); ctx.lineTo(6, 82); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(6, 28 - br * 3); ctx.quadraticCurveTo(20, 24, 40, 27 - br * 3); ctx.lineTo(40, 82); ctx.lineTo(6, 82); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fde0ea'; for (let i = 0; i < 6; i++) ctx.fillRect(74 + i * 40, 50, 12, 12);
  }), 600, 370);
  if (T > endDur * 0.5) for (let i = 0; i < 3; i++) { const zt = (T * 0.6 + i * 0.33) % 1, zx = 560 + zt * 40 + i * 10, zy = 360 - zt * 60 - i * 12, zs = 16 + i * 4;
    UIQ.push(() => { ctx.globalAlpha = 1 - zt; ctx.fillStyle = '#fff'; ctx.font = `${zs}px Galmuri11`; ctx.textAlign = 'center'; ctx.fillText('z', zx, zy); ctx.globalAlpha = 1; }); }
  // 점점 어두워지는 건 얼굴까지 같이 덮어야 해서 선명한 레이어 맨 위에
  if (dim > 0) UIQ.push(() => { ctx.fillStyle = `rgba(10,8,25,${dim})`; ctx.fillRect(0, 0, W, H); });
}

/* ---------- 루프 ---------- */
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  update(dt); render();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
