/* =========================================================
   예빈 RUN : 나의 인생 연출 계획
   문구는 전부 아래 STORY 안에 있다. 여기만 고치면 게임 전체에 반영된다.
   ========================================================= */
const STORY = {
  title: '예빈 RUN',
  subtitle: '인생에는 되감기가 없다. 그래서 그냥 앞만 보고 달린다.',

  why: [
    ['달리기', '러닝 게임은 멈출 수도 없고 뒤로 갈 수도 없다. 시간도 똑같다. 그래서 과거는 빨리 지나가고 화면은 계속 앞으로 간다.'],
    ['먹기', '할머니 밥이랑 책이랑 친구들까지. 내가 먹고 겪은 것들이 게이지를 채운다. 지금의 나는 그걸로 만들어졌다.'],
    ['장애물', '돌담이랑 영어랑 떨리는 목소리랑 진로 고민까지 전부 내가 진짜 부딪혔던 것들이다. 그래도 게임오버는 없다. 넘어지면 다시 일어나면 된다.'],
    ['이벤트', '시기마다 진짜 있었던 일이 이벤트로 튀어나온다. 기절도 하고 면접도 보고 크리스마스도 맞는다.'],
    ['갈림길', '지금 스테이지가 끝나면 진로를 직접 고른다. 고른 길에 따라 미래가 달라진다.'],
  ],

  stages: [
    {
      key: 'kid', time: '과거', block: '🧒 어린 시절', name: '유치원생 예빈',
      sub: '할머니 할아버지 손에서 온 동네를 뛰어다니던 때',
      goal: 40, speed: 330,
      items: [['🍖','고기'],['🍚','할머니 밥'],['🥛','우유'],['🍎','사과'],['🩹','씩씩함']],
      low: '돌멩이', tall: '돌담', over: null,
      events: [
        { at: 0.3, type: 'rain', title: '할머니가 밥 먹으래!', sub: '하늘에서 반찬이 쏟아진다', dur: 6,
          items: [['🍚','할머니 밥'],['🍖','고기'],['🥚','계란'],['🥛','우유']] },
        { at: 0.65, type: 'faint', title: '쿵!!', sub: '돌담에 걸려 넘어졌다' },
      ],
      story: () => ({
        title: '뛰다가 넘어지고 또 뛰던 아이',
        paras: [
          '엄마 아빠는 두 분 다 일을 하셨다. 그래서 나는 할머니 할아버지 손에서 컸다.',
          '나는 진짜 가만히 있질 못하는 애였다. 길만 보이면 뛰었다. 무릎에 있는 흉터는 그때 생긴 건데 아직도 안 없어졌다.',
          '한 번은 돌담에 걸려서 제대로 넘어졌다. 이마가 찢어져서 몇 바늘이나 꿰맸다. 그때 태어나서 처음으로 기절이란 걸 해 봤는데 무섭다는 생각보다 신기하다는 생각이 먼저 들었다.',
        ],
        point: '다쳐도 신기하다고 생각하던 애였다. 넘어져도 다시 뛰는 건 그때부터 몸에 붙은 습관 같다.',
      }),
    },
    {
      key: 'student', time: '과거', block: '📚 학창 시절', name: '학생 예빈',
      sub: '전교 1등 그리고 영어라는 약점',
      goal: 48, speed: 370,
      items: [['📚','책'],['🥇','전교 1등'],['✏️','연필'],['🔤','영어 단어'],['🎤','면접 연습']],
      low: '떨리는 목소리', tall: '수능', over: 'ENGLISH',
      events: [
        { at: 0.3, type: 'fever', title: '전교 1등 모드!', sub: '잠깐 무적이다 다 먹어라', dur: 6 },
        { at: 0.65, type: 'qte', title: '면접 시작', sub: '목소리 떨림을 잡아라! 바늘이 초록색일 때 점프',
          need: 3, tries: 6, jitter: 1, ok: '떨렸지만 합격!! 🎉', bonus: 6 },
      ],
      story: () => ({
        title: '목소리가 떨려도',
        paras: [
          '지방에 살았지만 공부는 꽤 했다. 중학교 때는 전교 1등이었고 고등학교 때도 계속 상위권이었다.',
          '근데 영어만큼은 진짜 안 됐다. 다른 과목보다 늘 점수가 낮았고 결국 수능에서 영어가 발목을 잡았다.',
          '그래서 생기부로 중앙대 면접을 봤다. 나는 말을 길게 하면 목소리가 무조건 떨린다. 면접 날도 엄청 떨려서 나오자마자 망했다고 생각했다.',
          '근데 붙었다. 지금 생각해 보면 그게 내 인생 첫 번째 고비였던 것 같다.',
        ],
        point: '약점이 있어도 끝까지 해 보면 된다. 떨리는 목소리로도 문은 열렸다.',
      }),
    },
    {
      key: 'adult', time: '현재', block: '🏫 지금의 나', name: '대학생 예빈',
      sub: '소프트웨어학부 2학년 끝자락',
      goal: 62, speed: 410,
      items: [['💻','코딩'],['🎭','ACT 수업'],['🤝','친구들'],['🏠','기숙사'],['📈','학점'],['🍻','놀기']],
      low: '버그', tall: '시험 기간', over: '진로 고민',
      events: [
        { at: 0.28, type: 'wobble', title: '술자리 이벤트 🍻', sub: '화면이 좀 흔들린다 조심', dur: 7,
          items: [['🍻','짠'],['🍗','치킨'],['🍜','해장 라면']] },
        { at: 0.62, type: 'rain', title: '학점 발표 날!', sub: '놀았는데 학점이 잘 나왔다 기숙사 합격', dur: 6,
          items: [['🅰️','A+'],['🏠','기숙사'],['📈','학점']] },
      ],
      story: () => ({
        title: '노는 것도 좋고 해내는 것도 좋고',
        paras: [
          '벌써 2학년이 거의 끝났다. 학교에도 많이 적응했고 친구도 많이 생겼다. 요즘은 ACT 수업 듣는 게 제일 재밌다.',
          '솔직히 나는 노는 게 너무 좋다. 술도 아직 많이 마신다. 그래도 저번 학기에 학점을 잘 받아서 기숙사에 들어왔고 기숙사 생활이 생각보다 훨씬 재밌다.',
          '문제는 진로다. 임베디드는 하고 싶은 사람이 너무 많고 보안은 뽑는 데가 별로 없다. 소프트웨어학부 전망도 생각보다 밝아 보이지 않아서 요즘 살짝 슬럼프가 왔다.',
          '근데 이건 나만 그런 게 아니다. 전공 상관없이 요즘 청년이면 다 하는 고민이라고 생각한다.',
        ],
        point: '놀면서도 학점은 챙겼다. 그러니까 진로도 어떻게든 해낼 수 있을 것 같다.',
      }),
    },
    {
      key: 'office', time: '미래', block: '💼 미래의 나', name: '회사원 예빈',
      sub: '취업 그리고 설레는 크리스마스',
      goal: 72, speed: 450,
      items: null,
      low: '서류 탈락', tall: '취업 경쟁', over: '번아웃',
      events: [
        { at: 0.3, type: 'qte', title: o => o.bossTitle, sub: o => o.bossSub,
          need: 4, tries: 8, jitter: 0.4, ok: o => o.bossOk, bonus: 8 },
        { at: 0.65, type: 'snow', title: '크리스마스이브 🎄', sub: '올해는 옆에 누가 있다', dur: 9,
          items: [['💕','설렘'],['🎁','선물'],['🎄','크리스마스']] },
      ],
      story: o => ({
        title: '그리고 전설이 시작됐다',
        paras: [
          '대학원은 처음부터 생각도 안 했다. 졸업하자마자 바로 취업 준비에 뛰어들었다. 서류 탈락 메일이 계속 와도 별로 안 무서웠다. 목소리 떨면서도 중앙대 면접 붙은 사람이 나니까. 최종 합격 문자 받은 날은 친구들이랑 밤새 마셨다.',
          o.epic,
          '책으로 배운 것보다 회사에서 몸으로 배운 게 훨씬 빨랐다. 요즘은 후배들이 진로 때문에 막막하다고 나한테 찾아온다. 그럼 나는 웃으면서 말해 준다. 나도 그랬어 일단 부딪혀 봐.',
          '그리고 크리스마스이브. 눈이 엄청 오는 날 내 옆에 내 손 꼭 잡은 사람이 있다. 취업하면 무조건 연애할 거라고 기숙사에서 떠들던 2학년의 나한테 말해 주고 싶다. 진짜 됐다고.',
        ],
        point: '넘어지면서 크고 떨면서 도전하고 놀면서도 해냈다. 그게 다 쌓여서 지금 출근하는 내가 됐다.',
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
        plan: '경쟁이 세니까 프로젝트로 나만의 무기 만들기 → 취준 먼저 → 회사에서 실무 배우기',
        epic: '입사 3년 차. 내가 짠 펌웨어가 들어간 기계가 지금도 전국에서 돌아가고 있다. 다들 포기한 절대 안 켜지는 보드를 밤새 붙잡고 결국 살려 낸 날 팀장님이 그랬다. 예빈 씨 없었으면 이 프로젝트 끝났다고.',
        bossTitle: '절대 안 켜지는 보드', bossSub: '납땜 포인트에 딱 맞춰 점프! 4번 성공하면 살아난다', bossOk: '보드 살렸다!! 팀장님 감동',
        items: [['🔌','회로'],['🔧','납땜'],['🤖','로봇'],['💾','펌웨어'],['💼','실전 업무'],['💕','설렘']],
        vow: '내 코드로 세상을 움직이는 사람'
      },
      {
        id: 'security', em: '🛡️', name: '보안 전문가',
        who: '안 보이는 곳에서 사람들 일상을 지키는 사람',
        hard: '뽑는 데가 별로 없다',
        plan: '자리가 적으니까 CPPG랑 BoB로 준비된 사람 되기 → 취준 먼저 → 회사에서 실무 배우기',
        epic: '입사 3년 차 새벽 3시. 회사 서버에 해킹 공격이 들어왔고 다들 얼어 있었다. 그때 조용히 노트북 연 게 나였다. 47분 만에 막았고 그 뒤로 회사에서 나는 방패 박예빈으로 불린다.',
        bossTitle: '새벽 3시 해킹 공격', bossSub: '공격이 들어오는 순간에 맞춰 점프! 4번 막으면 끝', bossOk: '47분 만에 막았다!! 방패 박예빈',
        items: [['🔒','자물쇠'],['🛡️','방패'],['🔑','열쇠'],['🔍','분석'],['💼','실전 업무'],['💕','설렘']],
        vow: '사람들 일상을 지키는 사람'
      }
    ]
  },

  ending: (o, stats) => [
    ['big', '회사원 예빈 오늘도 출근 중'],
    ['', stats.falls ? `이번 판에서 ${stats.falls}번 넘어졌고 ${stats.falls}번 다시 일어났다.`
                     : '이번 판은 한 번도 안 넘어졌다. 진짜 인생에선 엄청 넘어졌는데.'],
    ['', '돌담에 넘어져서 이마를 꿰매고도 신기하다던 애가'],
    ['', '떨리는 목소리로 면접 보던 고3이 되고'],
    ['', `이제는 <b>${o.vow}</b>이 되려고 달린다.`],
    ['', '정해진 길은 없었다. 일단 부딪혀 보고 일하면서 배우면 된다.'],
    ['', '아 그리고 이번 크리스마스는 혼자 아니다 🎄'],
    ['big', 'Next Stage ???'],
    ['credit', '게임은 여기서 끝이지만 나는 계속 달린다.'],
    ['credit', '감독 주연 각본 박예빈'],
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
const ctx = cv.getContext('2d');
let DPR = 1;
function fit() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  stageEl.style.transform = `scale(${s})`;
  stageEl.style.left = (innerWidth - W * s) / 2 + 'px';
  stageEl.style.top = (innerHeight - H * s) / 2 + 'px';
  DPR = Math.min(2.5, (window.devicePixelRatio || 1) * s);
  cv.width = W * DPR; cv.height = H * DPR;
}
addEventListener('resize', fit); fit();
const $ = id => document.getElementById(id);

// 얼굴 이미지
const FACES = {};
// assets 폴더 안 → 없으면 저장소 맨 바깥에서 찾기 (업로드 방식 상관없이 작동)
[['kid', 'face_kid.png'], ['student', 'face_student.png'], ['adult', 'face_adult.png']]
  .forEach(([k, f]) => {
    const i = new Image();
    i.onerror = () => { if (!i.dataset.retry) { i.dataset.retry = 1; i.src = f; } };
    i.src = 'assets/' + f; FACES[k] = i;
  });
FACES.office = FACES.adult;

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

/* ---------- 사운드 (WebAudio, 파일 없이) ---------- */
let AC = null;
function audio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); }
function tone(f, t0, dur, type = 'sine', vol = 0.15, f2) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + t0;
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.02);
}
const SFX = {
  jump: () => tone(420, 0, 0.14, 'square', 0.06, 760),
  jump2: () => tone(600, 0, 0.14, 'square', 0.06, 1100),
  eat: () => { tone(1046, 0, 0.07, 'triangle', 0.12); tone(1568, 0.05, 0.09, 'triangle', 0.1); },
  star: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.05, 0.12, 'triangle', 0.12)),
  hit: () => tone(240, 0, 0.3, 'sawtooth', 0.12, 70),
  // 띠롱띠롱 ✨
  level: () => { [988, 1319, 988, 1319].forEach((f, i) => tone(f, i * 0.13, 0.16, 'triangle', 0.18));
                 [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.58 + i * 0.03, 0.7, 'sine', 0.09)); },
  fall: () => [523, 440, 349].forEach((f, i) => tone(f, i * 0.15, 0.2, 'triangle', 0.12)),
};

/* ---------- 게임 상태 ---------- */
let state = 'title';   // title | play | levelup | card | choice | fall | ending
let st = 0;            // 현재 스테이지 인덱스
let picked = null;     // 갈림길 선택
let growth = 0, hp = 100, eaten = 0, falls = 0;
let speed = 330, bgX = 0, dist = 0, nextSpawn = 0, T = 0, banner = 0, flash = 0, lvT = 0;
let objs = [], pops = [], parts = [];
const P = { y: GROUND, vy: 0, jumps: 0, slide: false, inv: 0, run: 0 };
let morphed = false;
let ev = null, evIdx = 0, evBanner = null, bandage = false, snowOn = false, snowP = [];
const val = x => typeof x === 'function' ? x(picked || STORY.choice.options[0]) : x;

const BODY = { // 스테이지별 체형 (성장!)
  kid:     { s: 0.78, leg: 30, torso: 40, head: 100 },
  student: { s: 0.9,  leg: 42, torso: 48, head: 90 },
  adult:   { s: 1.0,  leg: 48, torso: 52, head: 88 },
  office:  { s: 1.0,  leg: 48, torso: 54, head: 88 },
};
const key = () => STORY.stages[st].key;

function itemsNow() {
  const S = STORY.stages[st];
  return S.items || (picked ? picked.items : STORY.choice.options[0].items);
}

function startStage(i) {
  st = i; const S = STORY.stages[i];
  speed = S.speed; growth = 0; hp = 100; objs = []; pops = []; parts = [];
  nextSpawn = dist + 500; banner = 2.6; P.y = GROUND; P.vy = 0; P.jumps = 0; P.inv = 0;
  evIdx = 0; ev = null; evBanner = null; snowOn = false; snowP = [];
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
  const E = { ...e, title: val(e.title), sub: val(e.sub), ok: val(e.ok), t: 0, spawnT: 0 };
  ev = E; EV_SFX();
  if (e.type === 'qte') {
    state = 'qte'; Object.assign(E, { hits: 0, tried: 0, n: 0, dir: 1, z: 0.3 + Math.random() * 0.4, zw: 0.17, msg: '', msgT: 0, done: false, doneT: 0 });
    P.y = GROUND; P.vy = 0;
    return;
  }
  if (e.type === 'faint') { state = 'faint'; P.y = GROUND; P.vy = 0; objs = objs.filter(o => o.t === 'item' && !o.fall && o.x > 300); return; }
  evBanner = { title: E.title, sub: E.sub, t: 2.6 };
  if (e.type === 'rain') objs = objs.filter(o => o.t === 'item' || o.x < 260);
  if (e.type === 'snow') snowOn = true;
}
function qteHit() {
  const E = ev; if (!E || E.done) return;
  E.tried++;
  if (Math.abs(E.n - E.z) < E.zw / 2) {
    E.hits++; SFX.eat(); E.msg = ['좋아!', '오 나이스', '그렇지!', '완벽'][E.hits % 4]; burst(480, 300, '#8be0c6', 14);
    E.z = 0.2 + Math.random() * 0.6;
  } else { SFX.hit(); E.msg = ['삐끗!', '아 떨려', '다시!'][E.tried % 3]; flash = 0.25; }
  E.msgT = 0.7;
  if (E.hits >= E.need || E.tried >= E.tries) {
    E.done = true; E.doneT = 0; growth += E.bonus; SFX.level();
    pops.push({ x: 480, y: 150, txt: `+${E.bonus} 성장`, life: 1.6 });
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
  if (state !== 'play') return;
  audio();
  if (P.jumps === 0) { P.vy = -830; P.jumps = 1; SFX.jump(); P.slide = false; }
  else if (P.jumps === 1) { P.vy = -740; P.jumps = 2; SFX.jump2(); burst(170, P.y - 20, '#fff', 8); }
}
let slideKey = false, slidePad = false;
addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) { e.preventDefault(); if (!e.repeat) jump(); }
  if (['ArrowDown', 'KeyS'].includes(e.code)) { e.preventDefault(); slideKey = true; }
  if (e.code === 'Enter') { const b = document.querySelector('.ov.show .btn'); if (b) b.click(); }
});
addEventListener('keyup', e => { if (['ArrowDown', 'KeyS'].includes(e.code)) slideKey = false; });
cv.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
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
$('btnWhy').onclick = () => show('why');
$('btnWhyClose').onclick = () => show('title');
$('btnStart').onclick = () => { audio(); SFX.eat(); resetAll(); show(null); startStage(0); };
$('btnUp').onclick = () => { audio(); show(null); hp = 100; P.inv = 2; objs = objs.filter(o => o.t !== 'obs' || o.x > 420); state = 'play'; };
$('btnGrow').onclick = () => {
  audio();
  if (st === 2) { openChoice(); return; }
  if (st === 3) { openEnding(); return; }
  grow();
};
$('btnAgain').onclick = () => { show('title'); state = 'title'; st = 0; };

function resetAll() { picked = null; eaten = 0; falls = 0; dist = 0; bandage = false; }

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
    STORY.stages[3].name = `회사원 예빈 (${picked.name})`;
    grow();
  });
  show('choice');
}

function openEnding() {
  state = 'ending'; T = 0;
  show('ending');
  const lines = STORY.ending(picked || STORY.choice.options[0], { falls, eaten });
  $('endLines').innerHTML = lines.map(([c, t]) => `<div class="l ${c}">${t}</div>`).join('');
  const ls = [...document.querySelectorAll('#endLines .l')];
  ls.forEach((l, i) => setTimeout(() => l.classList.add('on'), 900 + i * 1500));
  $('endBtns').classList.remove('on');
  setTimeout(() => $('endBtns').classList.add('on'), 900 + ls.length * 1500);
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
  if (state === 'faint') {
    const E = ev; E.t += dt;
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
  if (ev) {
    ev.t += dt;
    if (ev.items && (ev.spawnT -= dt) <= 0) { addEvItem(ev.items); ev.spawnT = ev.type === 'rain' ? 0.26 : 0.4; }
    if (ev.type === 'fever') P.inv = Math.max(P.inv, 0.05);
    if (ev.t > ev.dur) ev = null;
  }
  const sp = speed * (ev && ev.type === 'fever' ? 1.35 : 1);
  bgX += sp * dt; dist += sp * dt; P.run += dt;
  if (banner > 0) banner -= dt;
  if (dist >= nextSpawn) { if (ev && ev.type === 'rain') nextSpawn = dist + 200; else spawn(); }
  if (snowOn) { if (snowP.length < 90) snowP.push({ x: Math.random() * W, y: -10, v: 40 + Math.random() * 60, r: 1.5 + Math.random() * 2.5 });
    snowP.forEach(f => { f.y += f.v * dt; f.x -= sp * 0.15 * dt; if (f.x < 0) f.x += W; }); snowP = snowP.filter(f => f.y < GROUND + 10); }

  // 플레이어
  P.slide = (slideKey || slidePad) && P.y >= GROUND - 1;
  P.vy += 2400 * dt; P.y += P.vy * dt;
  if (P.y >= GROUND) { P.y = GROUND; P.vy = 0; P.jumps = 0; }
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
        if (o.star) { growth += 2; hp = Math.min(100, hp + 20); SFX.star(); burst(o.x, o.y, '#ffe36b', 18); }
        else { growth += (ev && ev.type === 'fever') ? 2 : 1; hp = Math.min(100, hp + 3); SFX.eat(); burst(o.x, o.y, '#fff6c8', 6); }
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
    state = 'clear'; lvT = 0; ev = null; evBanner = null; SFX.star(); burst(170, P.y - 80, '#ffe36b', 30);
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
  const d = S.story(o);
  $('stTag').textContent = `CHAPTER ${st + 1}  ${S.name} 통과!`;
  $('stBlocks').innerHTML = STORY.stages.map((x, i) =>
    `<span class="blk ${i < st ? 'done' : i === st ? 'now' : ''}">${i <= st ? x.block : '❔ ???'}</span>`).join('<i>→</i>');
  $('stTitle').innerHTML = d.title;
  $('stParas').innerHTML = d.paras.map(t => `<p>${t}</p>`).join('');
  $('stPoint').innerHTML = `<b>성장 포인트</b>${d.point}`;
  $('btnGrow').textContent = st < 2 ? '성장하기 ✨' : st === 2 ? '갈림길로 →' : '엔딩 보기 →';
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
  const B = BODY[k], L = B.leg, TO = B.torso, HW = B.head;
  const O = {
    kid:     { top: '#ffd43b', topD: '#e8b400', leg: SKIN, sock: '#ffffff', shoe: '#e8433a', sole: '#fff', sleeve: '#ffd43b' },
    student: { top: '#1f2a5a', topD: '#151d40', leg: SKIN, sock: '#ffffff', shoe: '#2a2220', sole: '#555', sleeve: '#1f2a5a' },
    adult:   { top: '#7b7b84', topD: '#5d5d64', leg: '#3e64a8', sock: null, shoe: '#f4f4f4', sole: '#c9c9c9', sleeve: '#7b7b84' },
    office:  { top: '#2b2d33', topD: '#1c1d22', leg: '#2b2d33', sock: null, shoe: '#151515', sole: '#444', sleeve: '#2b2d33' },
  }[k];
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

  // 긴 머리 (뒤)
  ctx.fillStyle = HAIR;
  if (k !== 'kid') { rr(-HW * 0.42, neck - HW * 0.9, HW * 0.84, HW * 1.08, 26); ctx.fill(); }
  else { ctx.beginPath(); ctx.ellipse(-4, neck - HW * 0.55, HW * 0.48, HW * 0.55, 0, 0, 7); ctx.fill(); }
  // 가방 (뒤)
  if (k === 'kid') { ctx.fillStyle = '#ff7a3d'; rr(-31, sh - 4, 22, 36, 9); fillOut(); ctx.fillStyle = '#ffd1b0'; rr(-29, sh + 16, 18, 9, 4); ctx.fill(); }
  if (k === 'student') { ctx.fillStyle = '#6b4a2b'; rr(-33, sh, 20, 34, 6); fillOut(); }
  if (k === 'adult') { ctx.fillStyle = '#e8dcc4'; rr(-31, sh + 4, 18, 30, 5); fillOut(); }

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
  if (k === 'office') { ctx.fillStyle = '#6b4426'; rr(hand[0] - 12, hand[1] + 4, 24, 17, 3); fillOut(2); ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; ctx.strokeRect(hand[0] - 5, hand[1], 10, 5); }

  // 목 + 얼굴
  ctx.fillStyle = SKIN; rr(-6, neck - 8, 12, 12, 4); ctx.fill();
  const img = FACES[k];
  const fh = (img && img.naturalWidth) ? HW * img.naturalHeight / img.naturalWidth : HW * 1.3;
  if (img && img.complete && img.naturalWidth) ctx.drawImage(img, -HW / 2, neck - fh * 0.8 + 4, HW, fh);
  else { ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(0, neck - fh / 2, HW / 2, 0, 7); ctx.fill(); }
  if (k === 'kid' && !opt.noHat) {
    ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = OUT; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, neck - fh * 0.8 + 18, HW * 0.44, 14, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10, neck - fh * 0.8 + 18, HW * 0.36, 5, 0, 0, 7); ctx.fill(); ctx.stroke();
  }
  if (k === 'kid' && bandage) ctx.drawImage(emo('🩹', 22), -24, neck - fh * 0.8 + 22);
  ctx.restore();
}

function drawPlayer() {
  const k = (state === 'levelup' && morphed && st < 3) ? STORY.stages[st + 1].key : key();
  const B = BODY[k], s = B.s;
  if (P.inv > 0 && state === 'play' && Math.floor(T * 14) % 2) ctx.globalAlpha = 0.35;
  ctx.save();
  // 그림자
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath();
  const sh = Math.max(0.35, 1 - (GROUND - P.y) / 300);
  ctx.ellipse(172, GROUND + 4, 30 * sh, 7 * sh, 0, 0, 7); ctx.fill();
  if (P.slide && state === 'play') {
    ctx.translate(250, GROUND - 20 * s); ctx.rotate(-1.45); ctx.scale(s, s);
    drawChar(k, 0, true);
  } else if (state === 'faint') {
    const t = ev.t, f = t < 1 ? 0 : t < 1.35 ? (t - 1) / 0.35 : t < 4.4 ? 1 : Math.max(0, 1 - (t - 4.4) / 0.5);
    ctx.translate(170, GROUND); ctx.rotate(-1.45 * f); ctx.scale(s, s);
    drawChar(k, P.run, f > 0, { stand: f > 0 });
  } else {
    if (ev && ev.type === 'fever' && state === 'play') {
      ctx.fillStyle = `rgba(255,215,64,${0.25 + 0.12 * Math.sin(T * 12)})`; ctx.beginPath(); ctx.arc(170, P.y - 85 * s, 95 * s, 0, 7); ctx.fill();
    }
    let bounce = 0; if (state === 'levelup') bounce = -Math.abs(Math.sin(lvT * 9)) * 30;
    ctx.translate(170, P.y + bounce); ctx.scale(s, s);
    drawChar(k, P.run, P.y < GROUND - 1 || state === 'levelup' || state === 'clear', { stand: state === 'qte' });
  }
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ---------- 배경 ---------- */
const THEMES = [
  { sky: ['#8fd3ff', '#dff4ff'], ground: '#7cc96a', groundD: '#5aa94b', dirt: '#c99a63' },
  { sky: ['#ffd9a8', '#fff1dc'], ground: '#c8714f', groundD: '#a95a3d', dirt: '#e8c9a0' },
  { sky: ['#2a2366', '#6b56b8'], ground: '#6d6a80', groundD: '#55526a', dirt: '#3c3a4c' },
  { sky: ['#ff9a6b', '#ffe0a8'], ground: '#8a8f99', groundD: '#6e737d', dirt: '#4d5059' },
];
function cloud(x, y, s) { ctx.beginPath(); ctx.arc(x, y, 22 * s, 0, 7); ctx.arc(x + 24 * s, y - 10 * s, 26 * s, 0, 7); ctx.arc(x + 50 * s, y, 20 * s, 0, 7); ctx.fill(); }
function drawBG(si, X) {
  const th = THEMES[si];
  const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, th.sky[0]); g.addColorStop(1, th.sky[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  if (si === 2) { // 밤하늘 별 + 달
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 50; i++) { const x = ((i * 137 - X * 0.03) % W + W) % W, y = (i * 53) % 260; ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(T * 2 + i)); ctx.fillRect(x, y, 2, 2); }
    ctx.globalAlpha = 1; ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.arc(800, 90, 38, 0, 7); ctx.fill();
    ctx.fillStyle = th.sky[0]; ctx.beginPath(); ctx.arc(785, 80, 34, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = si === 3 ? '#fff3b0' : '#fff7c2'; ctx.beginPath(); ctx.arc(si === 3 ? 760 : 820, si === 3 ? 230 : 80, si === 3 ? 70 : 44, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = 0; i < 5; i++) cloud(((i * 260 - X * 0.08) % 1300 + 1300) % 1300 - 150, 70 + (i % 3) * 40, 0.8 + (i % 2) * 0.4);
  }

  const P1 = X * 0.25;
  for (let i = -1; i < 8; i++) {
    const per = 260, x = i * per - (P1 % per);
    const n = Math.floor((P1) / per) + i;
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
    } else { // 도시
      const h = 180 + (n % 4) * 45;
      ctx.fillStyle = (n % 2) ? '#c97b62' : '#b56a55'; ctx.fillRect(x + 6, GROUND - h, 120, h);
      ctx.fillStyle = (n % 2) ? '#9e5a4b' : '#a7624f'; ctx.fillRect(x + 140, GROUND - h * 0.7, 110, h * 0.7);
      ctx.fillStyle = 'rgba(255,240,200,.7)';
      for (let r = 0; r < h / 30 - 1; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x + 20 + c * 35, GROUND - h + 14 + r * 30, 18, 14);
    }
  }
  // 바닥
  ctx.fillStyle = th.ground; ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.fillStyle = th.groundD; ctx.fillRect(0, GROUND, W, 10);
  ctx.fillStyle = th.dirt;
  for (let i = -1; i < 14; i++) { const x = i * 80 - (X % 80); ctx.fillRect(x, GROUND + 30, 40, 8); ctx.fillRect(x + 30, GROUND + 60, 30, 6); }
}

/* ---------- 장애물/아이템 ---------- */
function label(txt, x, y) {
  ctx.font = '15px Jua, sans-serif'; ctx.textAlign = 'center';
  const w = ctx.measureText(txt).width + 14;
  ctx.fillStyle = 'rgba(43,33,64,.85)'; rr(x - w / 2, y - 14, w, 20, 8); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillText(txt, x, y + 1);
}
function drawObs(o) {
  const { x, y, w, h } = o;
  if (o.k === 'low') {
    if (st === 0) { ctx.fillStyle = '#8d8d95'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 0.6, w / 2, h * 0.55, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b4b4bc'; ctx.beginPath(); ctx.ellipse(x + w / 2 - 8, y + h * 0.4, 12, 7, -0.3, 0, 7); ctx.fill(); }
    else if (st === 1) ctx.drawImage(emo('🎤', 46), x - 6, y - 14);
    else if (st === 2) ctx.drawImage(emo('🐛', 50), x - 8, y - 20);
    else { ctx.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#f2f2f2' : '#fff'; ctx.fillRect(x + (i % 2) * 3, y + h - (i + 1) * 9, w - 4, 8); ctx.strokeStyle = '#999'; ctx.strokeRect(x + (i % 2) * 3, y + h - (i + 1) * 9, w - 4, 8); } }
    label(o.label, x + w / 2, y - 14);
  } else if (o.k === 'tall') {
    if (st === 0) { // 돌담
      for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = (r + c) % 2 ? '#9c9aa3' : '#86848e'; rr(x + c * 30 + (r % 2) * 4 - 2, y + h - (r + 1) * 25, 30, 24, 8); ctx.fill(); }
    } else if (st === 1) { for (let i = 0; i < 15; i++) { ctx.fillStyle = '#fff'; ctx.fillRect(x + (i % 3) * 2, y + h - (i + 1) * 10, w - 4, 9); ctx.fillStyle = '#e74c3c'; ctx.fillRect(x + 6 + (i % 3) * 2, y + h - (i + 1) * 10 + 3, 10, 2); } }
    else { ctx.fillStyle = st === 2 ? '#e74c3c' : '#4b4f5c'; rr(x, y, w, h, 8); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '22px Jua'; ctx.textAlign = 'center';
      ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(o.label, 0, 8); ctx.restore(); }
    label(o.label, x + w / 2, y - 14);
  } else {
    const yy = y + Math.sin(T * 4 + x * 0.01) * 4;
    ctx.strokeStyle = 'rgba(43,33,64,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 20, 0); ctx.lineTo(x + 20, yy); ctx.moveTo(x + w - 20, 0); ctx.lineTo(x + w - 20, yy); ctx.stroke();
    if (st === 1) { ctx.fillStyle = '#fff'; rr(x, yy, w, h, 6); ctx.fill(); ctx.fillStyle = '#2b2140'; ctx.font = '30px Jua'; ctx.textAlign = 'center'; ctx.fillText('ENGLISH', x + w / 2, yy + 52); ctx.fillStyle = '#e74c3c'; ctx.font = '44px Jua'; ctx.fillText('✗', x + w / 2, yy + 100); }
    else if (st === 2) { ctx.fillStyle = '#4a4285'; rr(x, yy, w, h, 30); ctx.fill(); ctx.fillStyle = '#ffe38a'; ctx.font = '64px Jua'; ctx.textAlign = 'center'; ctx.fillText('? ? ?', x + w / 2, yy + 80); }
    else { ctx.fillStyle = '#5b5f6b'; rr(x, yy, w, h, 30); ctx.fill(); ctx.drawImage(emo('🔥', 54), x + w / 2 - 38, yy + 22); }
    label('↓ 숙여! ' + o.label, x + w / 2, yy + h + 18);
  }
}
function drawItem(o) {
  const b = Math.sin(T * 5 + o.bob) * 3;
  if (o.star) { ctx.fillStyle = 'rgba(255,227,107,.45)'; ctx.beginPath(); ctx.arc(o.x, o.y + b, 26 + Math.sin(T * 8) * 3, 0, 7); ctx.fill(); }
  const c = emo(o.e, 34); ctx.drawImage(c, o.x - c.width / 2, o.y + b - c.height / 2);
}

/* ---------- HUD ---------- */
function hud() {
  const S = STORY.stages[st];
  // HP
  ctx.drawImage(emo('❤️', 26), 10, 8);
  ctx.fillStyle = 'rgba(43,33,64,.8)'; rr(48, 16, 230, 22, 11); ctx.fill();
  ctx.fillStyle = hp > 30 ? '#ff6b6b' : (Math.floor(T * 6) % 2 ? '#ff6b6b' : '#fff');
  rr(51, 19, 224 * Math.max(0, hp) / 100, 16, 8); ctx.fill();
  // 성장 게이지
  ctx.fillStyle = 'rgba(43,33,64,.8)'; rr(300, 10, 400, 34, 17); ctx.fill();
  ctx.fillStyle = '#8be0c6'; rr(304, 14, 392 * Math.min(1, growth / S.goal), 26, 13); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = '17px Jua'; ctx.textAlign = 'center';
  ctx.fillText(`${S.time}  ${S.name}  성장 ${Math.min(growth, S.goal)}/${S.goal}`, 500, 33);
  // 스테이지 점
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i < st ? '#ffd43b' : i === st ? '#fff' : 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(730 + i * 22, 27, 7, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#2b2140'; ctx.font = '18px Jua'; ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,.85)'; rr(830, 12, 120, 30, 15); ctx.fill();
  ctx.fillStyle = '#2b2140'; ctx.fillText(`🍀 ${eaten}`, 935, 34);
}

/* ---------- 메인 렌더 ---------- */
function render() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (state === 'ending') { renderEnding(); return; }
  const si = state === 'title' ? 0 : st;
  const wob = state === 'play' && ev && ev.type === 'wobble';
  ctx.save();
  if (wob) { ctx.translate(W / 2, H / 2); ctx.rotate(Math.sin(T * 2.3) * 0.035); ctx.scale(1.04, 1.04); ctx.translate(-W / 2, -H / 2); }
  drawBG(si, bgX);
  if (snowOn && state !== 'title') { ctx.fillStyle = 'rgba(28,36,96,.42)'; ctx.fillRect(0, 0, W, GROUND); ctx.fillStyle = 'rgba(255,255,255,.9)'; snowP.forEach(f => { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill(); }); }
  if (state !== 'title') {
    objs.forEach(o => o.t === 'obs' ? drawObs(o) : drawItem(o));
    if (state === 'faint') drawObs({ k: 'tall', x: Math.max(205, W - (W - 205) * Math.min(1, ev.t)), y: GROUND - 150, w: 60, h: 150, label: '돌담' });
    drawPlayer();
    if (wob && Math.floor(T * 1.4) % 3 === 0) { ctx.font = '24px Jua'; ctx.textAlign = 'center'; ctx.lineWidth = 5; ctx.strokeStyle = '#2b2140'; ctx.strokeText('딸꾹!', 230, P.y - 190); ctx.fillStyle = '#ffd6e8'; ctx.fillText('딸꾹!', 230, P.y - 190); }
    parts.forEach(p => { ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, 5, 5); }); ctx.globalAlpha = 1;
    pops.forEach(p => { ctx.globalAlpha = Math.min(1, p.life * 2); ctx.font = '18px Jua'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = '#2b2140'; ctx.strokeText(p.txt, p.x, p.y); ctx.fillStyle = '#fff'; ctx.fillText(p.txt, p.x, p.y); });
    ctx.globalAlpha = 1;
    hud();
    if (evBanner && state === 'play') {
      const a = Math.min(1, evBanner.t * 2), y = 62;
      ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,107,61,.92)'; rr(W / 2 - 250, y, 500, 78, 18); ctx.fill();
      ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = '32px Jua'; ctx.fillText(evBanner.title, W / 2, y + 36);
      ctx.font = '17px "Gowun Dodum", sans-serif'; ctx.fillText(evBanner.sub, W / 2, y + 62); ctx.globalAlpha = 1;
    }
    if (state === 'qte') drawQTE();
    if (state === 'faint') drawFaint();
    if (banner > 0 && state === 'play') {
      const S = STORY.stages[st], a = Math.min(1, banner);
      ctx.globalAlpha = a; ctx.fillStyle = 'rgba(43,33,64,.75)'; ctx.fillRect(0, 170, W, 120);
      ctx.fillStyle = '#ffe36b'; ctx.font = '44px Jua'; ctx.textAlign = 'center';
      ctx.fillText(`STAGE ${st + 1}  ${S.name}`, W / 2, 228);
      ctx.fillStyle = '#fff'; ctx.font = '20px "Gowun Dodum", sans-serif'; ctx.fillText(`${S.time}  ${S.sub}`, W / 2, 265);
      ctx.globalAlpha = 1;
    }
    if (state === 'clear') {
      ctx.fillStyle = '#ffe36b'; ctx.font = '60px Jua'; ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = '#2b2140';
      const y = 210 - Math.min(1, lvT * 3) * 30, t = `STAGE ${st + 1} CLEAR!`;
      ctx.strokeText(t, W / 2, y); ctx.fillText(t, W / 2, y);
      ctx.font = '26px Jua'; ctx.fillStyle = '#fff'; ctx.strokeText('이 시절 이야기가 한 칸 쌓인다', W / 2, y + 44); ctx.fillText('이 시절 이야기가 한 칸 쌓인다', W / 2, y + 44);
    }
    if (state === 'levelup') {
      ctx.fillStyle = '#ffe36b'; ctx.font = '64px Jua'; ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = '#2b2140';
      const y = 200 - Math.min(1, lvT * 3) * 30; ctx.strokeText('LEVEL UP!', W / 2, y); ctx.fillText('LEVEL UP!', W / 2, y);
      ctx.font = '30px Jua'; ctx.strokeText('띠롱띠롱 ✨', W / 2, y + 46); ctx.fillStyle = '#fff'; ctx.fillText('띠롱띠롱 ✨', W / 2, y + 46);
      for (let i = 0; i < 3; i++) { const a = T * 3 + i * 2.1; ctx.drawImage(emo('✨', 30), 170 + Math.cos(a) * 80 - 20, P.y - 90 + Math.sin(a) * 80 - 20); }
    }
  } else {
    // 타이틀: 성장 라인업
    ['kid', 'student', 'adult', 'office'].forEach((k, i) => {
      ctx.save(); ctx.translate(140 + i * 230, GROUND); ctx.scale(BODY[k].s * 0.95, BODY[k].s * 0.95);
      drawChar(k, P.run + i * 0.3, false); ctx.restore();
    });
  }
  ctx.restore();
  if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${Math.max(0, flash)})`; ctx.fillRect(0, 0, W, H); }
}

function bigText(t, x, y, size, col) {
  ctx.font = `${size}px Jua`; ctx.textAlign = 'center'; ctx.lineWidth = size / 6; ctx.strokeStyle = '#2b2140';
  ctx.strokeText(t, x, y); ctx.fillStyle = col; ctx.fillText(t, x, y);
}
function drawQTE() {
  const E = ev, interview = E.jitter > 0.5;
  ctx.fillStyle = 'rgba(20,14,40,.55)'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fffaf0'; rr(170, 120, 620, 270, 22); ctx.fill(); ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 4; ctx.stroke();
  const icon = interview ? '🎤' : (picked && picked.id === 'security' ? '🛡️' : '🔧');
  const sh = interview ? Math.sin(T * 45) * 3 : 0;
  ctx.drawImage(emo(icon, 46), 200 + sh, 140);
  ctx.fillStyle = '#ff6b3d'; ctx.font = '34px Jua'; ctx.textAlign = 'center'; ctx.fillText(E.title, W / 2, 178);
  ctx.fillStyle = '#3b3150'; ctx.font = '17px "Gowun Dodum", sans-serif'; ctx.fillText(E.sub, W / 2, 210);
  const bx = 240, by = 248, bw = 480, bh = 38;
  ctx.fillStyle = '#e9e1cf'; rr(bx, by, bw, bh, 12); ctx.fill();
  ctx.fillStyle = '#8be0c6'; rr(bx + (E.z - E.zw / 2) * bw, by, E.zw * bw, bh, 8); ctx.fill();
  ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 3; rr(bx, by, bw, bh, 12); ctx.stroke();
  const jit = interview && !E.done ? Math.sin(T * 63) * 5 + Math.sin(T * 41) * 3 : 0;
  const nx = bx + E.n * bw + jit;
  ctx.fillStyle = '#e8433a'; rr(nx - 4, by - 10, 8, bh + 20, 4); ctx.fill();
  for (let i = 0; i < E.need; i++) { ctx.fillStyle = i < E.hits ? '#ffd43b' : '#d9cfbb'; ctx.beginPath(); ctx.arc(W / 2 - (E.need - 1) * 18 + i * 36, 318, 11, 0, 7); ctx.fill(); ctx.strokeStyle = '#2b2140'; ctx.lineWidth = 2.5; ctx.stroke(); }
  ctx.fillStyle = '#7a6f8a'; ctx.font = '15px "Gowun Dodum", sans-serif';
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
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = '40px Jua'; ctx.fillText('. . . 기절', W / 2, H / 2 - 10);
    ctx.font = '18px "Gowun Dodum", sans-serif'; ctx.fillStyle = '#cfc6e0'; ctx.fillText('이마가 찢어졌다. 태어나서 처음 해 보는 기절', W / 2, H / 2 + 28);
    ctx.globalAlpha = 1;
  }
  if (t > 3.9) bigText('어? 이거 좀 신기한데?', W / 2, 170, 38, '#ffe36b');
  if (t > 1.2 && t < 4.4) for (let i = 0; i < 3; i++) { const g = T * 4 + i * 2.1; ctx.drawImage(emo('⭐', 22), 60 + Math.cos(g) * 30, GROUND - 60 + Math.sin(g) * 12); }
}

function renderEnding() {
  // 해가 떠오르는 새벽 → 아침
  const k = Math.min(1, T / 14);
  const g = ctx.createLinearGradient(0, 0, 0, GROUND);
  g.addColorStop(0, `rgb(${40 + k * 80},${30 + k * 120},${90 + k * 140})`);
  g.addColorStop(1, `rgb(255,${150 + k * 70},${110 + k * 60})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sy = GROUND - 40 - k * 170;
  ctx.fillStyle = 'rgba(255,240,180,.35)'; ctx.beginPath(); ctx.arc(W / 2, sy, 120, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff1b0'; ctx.beginPath(); ctx.arc(W / 2, sy, 70, 0, 7); ctx.fill();
  // 길
  ctx.fillStyle = '#5d5f69'; ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.fillStyle = '#ffe36b'; for (let i = -1; i < 12; i++) ctx.fillRect(i * 100 - (bgX % 100), GROUND + 40, 50, 6);
  // 성장 라인업 (과거 → 미래)
  const L = [['kid', '과거'], ['student', '과거'], ['adult', '현재'], ['office', '미래']];
  L.forEach(([kk, tag], i) => {
    const x = 90 + i * 95, last = i === 3;
    ctx.globalAlpha = last ? 1 : 0.55 + i * 0.12;
    ctx.save(); ctx.translate(x, GROUND); ctx.scale(BODY[kk].s * 0.62, BODY[kk].s * 0.62);
    drawChar(kk, last ? P.run : 0, false, { stand: !last }); ctx.restore();
    ctx.globalAlpha = 1; label(tag, x, GROUND + 24);
    if (!last) { ctx.fillStyle = '#fff'; ctx.font = '26px Jua'; ctx.textAlign = 'center'; ctx.fillText('→', x + 48, GROUND - 50); }
  });
  ctx.drawImage(emo('🏢', 120), 760, GROUND - 160);
}

/* ---------- 루프 ---------- */
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.033, (now - last) / 1000); last = now;
  update(dt); render();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
