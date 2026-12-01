/* =========================================================
   예빈 RUN : 나의 인생 연출 계획
   ---------------------------------------------------------
   ✏️ 문구 수정은 아래 STORY 객체만 고치면 됩니다.
   스테이지를 클리어할 때마다 "스토리 블록"이 열리고,
   그 이야기를 읽은 뒤에 [성장하기]를 눌러 다음 모습으로 자랍니다.
   ========================================================= */
const STORY = {
  title: '예빈 RUN',
  subtitle: '인생에는 되감기 버튼이 없다. 그래서 나는 앞을 보고 달린다.',

  // 왜 이 형식인가 (표현 형식·전달력)
  why: [
    ['달리기', '러닝 게임은 멈출 수도, 뒤로 갈 수도 없어요. 시간도 그래요. 그래서 과거는 짧게 지나가고, 화면은 늘 "앞(미래)"을 향해요.'],
    ['먹기', '할머니 밥, 책, 친구, 실전 업무… 먹은 것들이 성장 게이지를 채워요. 지금의 나는 내가 먹고 겪은 것들로 만들어졌어요.'],
    ['장애물', '돌담, 영어, 떨리는 목소리, 진로 고민… 전부 내가 실제로 부딪힌 것들이에요. 부딪혀도 게임오버는 없고 "다시 일어나기"만 있어요.'],
    ['스토리 블록', '스테이지를 넘을 때마다 그 시절 이야기가 한 블록씩 쌓여요. 이야기를 읽고 나서야 다음 모습으로 성장해요.'],
    ['갈림길', '현재 스테이지 끝에서 진로를 직접 골라요. 선택에 따라 미래 스테이지의 아이템과 엔딩이 달라져요.'],
  ],

  // 4개의 스테이지 (과거 → 과거 → 현재 → 미래)
  stages: [
    {
      key: 'kid', time: '과거', block: '🧒 어린 시절', name: '유치원생 예빈',
      sub: '할머니·할아버지 손에서, 온 동네를 뛰어다니던 시절',
      goal: 26, speed: 330,
      items: [['🍖','고기'],['🍚','할머니 밥'],['🥛','우유'],['🍎','사과'],['🩹','씩씩함']],
      low: '돌멩이', tall: '돌담', over: null,
      story: () => ({
        title: '뛰다가 넘어지고, 또 뛰던 아이',
        paras: [
          '엄마 아빠는 두 분 다 일을 하셨고, 나는 할머니 할아버지 손에서 자랐다.',
          '나는 가만히 있지를 못하는 아이였다. 길만 보이면 뛰었다. 그래서 내 무릎에는 그때 생긴 흉터가 지금도 남아 있다.',
          '한 번은 돌담에 걸려 넘어져 이마가 찢어졌다. 몇 바늘이나 꿰맸고, 그때 처음으로 기절이라는 걸 해 봤다. 그런데 무섭기보다… 솔직히 너무 신기했다.',
        ],
        point: '다쳐도 "신기하다"고 느끼던 아이. 넘어져도 다시 뛰는 힘은 여기서 시작됐다.',
      }),
    },
    {
      key: 'student', time: '과거', block: '📚 학창 시절', name: '학생 예빈',
      sub: '전교 1등, 그리고 단 하나의 약점 — 영어',
      goal: 30, speed: 370,
      items: [['📚','책'],['🥇','전교 1등'],['✏️','연필'],['🔤','영어 단어'],['🎤','면접 연습']],
      low: '떨리는 목소리', tall: '수능', over: 'ENGLISH',
      story: () => ({
        title: '떨리는 목소리로 연 문',
        paras: [
          '지방에 살았지만 중학교 때는 전교 1등이었고, 고등학교 때도 늘 상위권을 지켰다. 공부를 못하는 편은 아니었다.',
          '딱 하나, 영어가 약했다. 다른 과목보다 늘 낮았던 영어 점수는 결국 수능에서 내 발목을 잡았다.',
          '그래서 생기부로, 면접으로 중앙대학교에 도전했다. 나는 말을 길게 하면 목소리가 무조건 떨린다. 면접 날도 목소리가 엄청 떨려서 "망했다" 싶었다.',
          '그런데 다행히, 합격했다. 순탄하지 않았던 그 과정이 내 인생의 첫 번째 큰 고비였다.',
        ],
        point: '약점이 있어도, 목소리가 떨려도, 끝까지 문을 두드리면 열린다.',
      }),
    },
    {
      key: 'adult', time: '현재', block: '🏫 지금의 나', name: '대학생 예빈 (지금!)',
      sub: '소프트웨어학부 2학년 끝자락 · 잘 놀고, 잘 해내는 중',
      goal: 40, speed: 410,
      items: [['💻','코딩'],['🎭','ACT 수업'],['🤝','친구들'],['🏠','기숙사'],['📈','높은 학점'],['🍻','놀기']],
      low: '버그', tall: '시험 기간', over: '진로 고민',
      story: () => ({
        title: '노는 게 좋은 나, 그래도 해내는 나',
        paras: [
          '어느덧 2학년을 거의 다 마쳤다. 대학에도 많이 적응했고, 친구도 많이 사귀었고, ACT 수업을 들으며 재밌는 학교생활을 하고 있다.',
          '솔직히 말하면 나는 노는 게 너무 좋다. 술도 아직 많이 마신다. 그래도 지난 학기에 높은 학점을 받아서 기숙사에 들어왔고, 지금 기숙사 생활이 정말 재밌다.',
          '그런데 진로를 생각해야 할 나이가 됐다. 임베디드는 하고 싶은 사람이 너무 많고, 보안은 취업에서 많이 뽑지 않는다. 소프트웨어학부의 전망도 생각만큼 밝아 보이지 않아서, 요즘 작은 슬럼프가 왔다.',
          '하지만 이건 나만의 문제가 아니다. 전공을 불문하고, 지금 청년이라면 누구나 겪고 있는 고민이라고 생각한다.',
        ],
        point: '잘 노는 것과 잘 해내는 것, 둘 다 할 수 있다는 건 학점으로 이미 증명했다. 그렇다면 이 고민도 "해내는 쪽"으로.',
      }),
    },
    {
      key: 'office', time: '미래', block: '💼 미래의 나', name: '회사원 예빈',
      sub: '취준 먼저! 현장의 전설, 그리고 설렘 가득한 크리스마스',
      goal: 46, speed: 450,
      items: null, // 갈림길 선택에 따라 결정
      low: '서류 탈락', tall: '취업 경쟁', over: '번아웃',
      story: o => ({
        title: '그리고, 전설이 시작됐다',
        paras: [
          '대학원? 고민도 안 했다. 나는 졸업장을 받자마자 취업 시장 한복판으로 뛰어들었다. 서류 탈락 메일이 쌓여도 겁나지 않았다. 떨리는 목소리로 중앙대 면접을 뚫은 사람이 바로 나니까. 최종 합격 문자가 온 날, 친구들과 밤새 축배를 들었다.',
          o.epic,
          '책으로 배운 것보다 현장에서 몸으로 익힌 실력이 훨씬 빨랐다. 이제는 후배들이 나를 찾아와 진로가 막막하다고 털어놓는다. 나는 웃으며 말해 준다. "나도 그랬어. 일단 부딪혀 봐."',
          '그리고 대망의 그날. 크리스마스이브, 함박눈이 내리는 거리. 내 옆에는 내 손을 꼭 잡은 사람이 있다. "취업하면 무조건 연애한다"던 2학년 기숙사 시절의 다짐은, 이렇게 이루어졌다. 🎄',
        ],
        point: '넘어지며 배운 아이, 떨리면서도 도전한 학생, 놀면서도 해낸 대학생. 그 모두가 모여, 마침내 전설이 된 회사원 예빈.',
      }),
    },
  ],

  // 갈림길 (선택 · 갈등 · 결정)
  choice: {
    title: '임베디드? 보안? 나는 어디로 달릴까',
    sub: '어느 쪽이든 결정은 같아요 — 대학원 대신, 취업에 먼저 뛰어든다!',
    options: [
      {
        id: 'embedded', em: '🔌', name: '임베디드 개발자',
        who: '내 코드로 "손에 잡히는 기계"를 움직이는 사람',
        hard: '하고 싶은 사람이 너무 많다',
        plan: '경쟁이 치열한 만큼 프로젝트로 나만의 무기 만들기 → 취준 먼저 → 회사에서 실무 익히기',
        epic: '입사 3년 차. 내가 짠 펌웨어가 들어간 기계가 지금 이 순간에도 전국 곳곳에서 돌아가고 있다. 모두가 포기한 "절대 안 켜지는 보드"를 밤새 붙잡고 기어이 살려낸 날, 팀장님이 말했다. "예빈 씨 없었으면 이 프로젝트 끝났어."',
        items: [['🔌','회로'],['🔧','납땜'],['🤖','로봇'],['💾','펌웨어'],['💼','실전 업무'],['💕','설렘']],
        vow: '내 코드로 화면 밖 세상을 움직이는 사람'
      },
      {
        id: 'security', em: '🛡️', name: '보안 전문가',
        who: '보이지 않는 곳에서 사람들의 일상을 "지키는" 사람',
        hard: '취업에서 많이 뽑지 않는다',
        plan: '자리가 적은 만큼 CPPG·BoB로 준비된 사람 되기 → 취준 먼저 → 회사에서 실무 익히기',
        epic: '입사 3년 차, 새벽 3시. 회사 서버를 노린 해킹 공격에 모두가 얼어붙은 순간, 조용히 노트북을 연 건 나였다. 47분 만에 공격을 막아 낸 그날 이후, 사내에서 나는 "방패 박예빈"으로 통한다.',
        items: [['🔒','자물쇠'],['🛡️','방패'],['🔑','열쇠'],['🔍','분석'],['💼','실전 업무'],['💕','설렘']],
        vow: '보이지 않는 곳에서 사람들의 일상을 지키는 사람'
      }
    ]
  },

  // 엔딩 (인생 연출로서의 결론 — 여운/다짐)
  ending: (o, stats) => [
    ['big', '회사원 예빈, 오늘도 전설을 쓰는 중'],
    ['', stats.falls ? `이번 러닝에서 ${stats.falls}번 부딪혔고, ${stats.falls}번 다시 일어났어요.`
                     : '이번 러닝은 한 번도 안 부딪혔지만, 진짜 인생에선 여러 번 넘어졌고 그때마다 다시 일어났어요.'],
    ['', '돌담에 넘어져 이마를 꿰매고도 "신기하다"던 아이는, 떨리는 목소리로 문을 연 학생이 되었고,'],
    ['', `이제 <b>${o.vow}</b>이 되려고 달린다.`],
    ['', '정답이 정해진 길은 없다. 일단 부딪혀 보고, 일하면서 배운다.'],
    ['', '그리고 이번 크리스마스, 나는 혼자가 아니다. 🎄'],
    ['big', 'Next Stage : ???'],
    ['credit', '이 게임은 여기서 끝나지만, 나의 러닝은 계속됩니다.'],
    ['credit', '감독 · 주연 · 각본 — 박예빈'],
  ],

  fall: [
    '돌담에 넘어져 이마를 꿰매고도 다시 뛰던 아이였잖아요. 무릎 털고 다시!',
    '부딪혔다는 건, 앞으로 달리고 있었다는 증거예요.',
    '목소리가 떨려도 합격했던 것처럼, 넘어져도 다시 가면 돼요.',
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
  state = 'play';
}

/* ---------- 패턴 생성 (쿠키런식 젤리 배치) ---------- */
function addItem(x, y) {
  const list = itemsNow();
  const star = Math.random() < 0.05;
  const it = star ? ['⭐', '나다움'] : list[(Math.random() * list.length) | 0];
  objs.push({ t: 'item', x, y, e: it[0], name: it[1], star, bob: Math.random() * 6 });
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

function resetAll() { picked = null; eaten = 0; falls = 0; dist = 0; }

function openChoice() {
  state = 'choice';
  const C = STORY.choice; $('chTitle').textContent = C.title; $('chSub').textContent = C.sub;
  $('chBox').innerHTML = C.options.map((o, i) => `
    <div class="choice" data-i="${i}">
      <div class="em">${o.em}</div><h3>${o.name}</h3>
      <p><b>되고 싶은 나</b> · ${o.who}</p>
      <p><b>어려움</b> · ${o.hard}</p>
      <p><b>계획</b> · ${o.plan}</p>
    </div>`).join('');
  $('chBox').querySelectorAll('.choice').forEach(d => d.onclick = () => {
    audio(); picked = C.options[+d.dataset.i];
    STORY.stages[3].name = `회사원 예빈 · ${picked.name}`;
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
  if (state !== 'play') return;

  const S = STORY.stages[st];
  bgX += speed * dt; dist += speed * dt; P.run += dt;
  if (banner > 0) banner -= dt;
  if (dist >= nextSpawn) spawn();

  // 플레이어
  P.slide = (slideKey || slidePad) && P.y >= GROUND - 1;
  P.vy += 2400 * dt; P.y += P.vy * dt;
  if (P.y >= GROUND) { P.y = GROUND; P.vy = 0; P.jumps = 0; }
  if (P.inv > 0) P.inv -= dt;

  hp -= 3.6 * dt;

  const hb = hitbox();
  objs.forEach(o => {
    o.x -= speed * dt;
    if (o.dead) return;
    if (o.t === 'item') {
      const cx = Math.max(hb.x, Math.min(o.x, hb.x + hb.w)), cy = Math.max(hb.y, Math.min(o.y, hb.y + hb.h));
      if ((cx - o.x) ** 2 + (cy - o.y) ** 2 < 24 * 24) {
        o.dead = true; eaten++;
        if (o.star) { growth += 2; hp = Math.min(100, hp + 20); SFX.star(); burst(o.x, o.y, '#ffe36b', 18); }
        else { growth += 1; hp = Math.min(100, hp + 3); SFX.eat(); burst(o.x, o.y, '#fff6c8', 6); }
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
    state = 'clear'; lvT = 0; SFX.star(); burst(170, P.y - 80, '#ffe36b', 30);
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
  $('stTag').textContent = `CHAPTER ${st + 1} · ${S.name} 통과!`;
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

function limb(x, y, len, ang, w, col, endCol, endKind) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = col; rr(-w / 2, 0, w, len, w / 2); ctx.fill();
  if (endKind === 'hand') { ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(0, len, w * 0.55, 0, 7); ctx.fill(); }
  if (endKind === 'shoe') { ctx.fillStyle = endCol; rr(-w / 2 - 1, len - 6, w + 10, 9, 4); ctx.fill(); }
  ctx.restore();
}

// 캐릭터: 발 위치가 (0,0), 오른쪽을 봄
function drawChar(k, t, air, opt = {}) {
  const B = BODY[k], L = B.leg, TO = B.torso, HW = B.head;
  const sw = air ? 0 : Math.sin(t * 15) * 0.65;
  const hip = -L, sh = -L - TO + 8, neck = -L - TO;
  const O = {
    kid:     { top: '#ffd43b', topD: '#f0b800', pants: SKIN, shoe: '#e8433a', sock: '#fff', sleeve: '#ffd43b' },
    student: { top: '#1f2a5a', topD: '#151d40', pants: SKIN, shoe: '#1a1a1a', sock: '#fff', sleeve: '#1f2a5a' },
    adult:   { top: '#76767e', topD: '#5d5d64', pants: '#3e64a8', shoe: '#f4f4f4', sleeve: '#76767e' },
    office:  { top: '#2b2d33', topD: '#1c1d22', pants: '#2b2d33', shoe: '#111', sleeve: '#2b2d33' },
  }[k];
  const legA1 = air ? -0.5 : sw, legA2 = air ? 0.7 : -sw;

  // 긴 머리(뒤)
  if (k !== 'kid') {
    ctx.fillStyle = HAIR; rr(-HW * 0.46, neck - HW * 0.95, HW * 0.92, HW * 1.25, 30); ctx.fill();
  } else { ctx.fillStyle = HAIR; ctx.beginPath(); ctx.ellipse(-4, neck - HW * 0.55, HW * 0.5, HW * 0.55, 0, 0, 7); ctx.fill(); }

  // 가방(뒤)
  if (k === 'kid') { ctx.fillStyle = '#ff7a3d'; rr(-30, sh - 4, 22, 36, 9); ctx.fill(); ctx.fillStyle = '#ddd'; rr(-30, sh + 16, 22, 10, 4); ctx.fill(); }
  if (k === 'student') { ctx.fillStyle = '#6b4a2b'; rr(-32, sh, 20, 34, 6); ctx.fill(); }
  if (k === 'adult') { ctx.fillStyle = '#e8dcc4'; rr(-30, sh + 4, 18, 30, 5); ctx.fill(); }

  // 뒷다리, 뒷팔
  const legCol = (k === 'adult' || k === 'office') ? O.pants : SKIN;
  limb(-4, hip, L, legA2, 13, legCol, O.shoe, 'shoe');
  if (k === 'kid' || k === 'student') limb(-4, hip + L * 0.55, L * 0.42, legA2, 13.5, O.sock, O.shoe);
  limb(-4, sh, TO * 0.72, air ? -2.2 : -sw * 0.9, 12, O.sleeve, null, 'hand');

  // 몸통
  if (k === 'kid') {
    ctx.fillStyle = O.top; ctx.beginPath();
    ctx.moveTo(-15, neck + 2); ctx.lineTo(15, neck + 2); ctx.lineTo(24, hip + 8); ctx.lineTo(-24, hip + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, neck + 5, 14, 7, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#fff'; rr(4, neck + 16, 14, 9, 2); ctx.fill();
    ctx.fillStyle = '#e8433a'; ctx.font = 'bold 6px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('예빈', 11, neck + 23);
    ctx.strokeStyle = '#ff7a3d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, neck + 3); ctx.lineTo(-12, hip - 2); ctx.stroke();
  } else if (k === 'student') {
    ctx.fillStyle = '#3d4b7a'; ctx.beginPath(); // 치마
    ctx.moveTo(-17, hip - 6); ctx.lineTo(17, hip - 6); ctx.lineTo(23, hip + 16); ctx.lineTo(-23, hip + 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2b365c'; ctx.lineWidth = 1.5; for (let i = -15; i <= 15; i += 7) { ctx.beginPath(); ctx.moveTo(i, hip - 4); ctx.lineTo(i * 1.35, hip + 15); ctx.stroke(); }
    ctx.fillStyle = O.top; rr(-17, neck, 34, TO - 4, 8); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-8, neck); ctx.lineTo(8, neck); ctx.lineTo(0, neck + 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(-3, neck + 3); ctx.lineTo(3, neck + 3); ctx.lineTo(4, neck + 22); ctx.lineTo(0, neck + 26); ctx.lineTo(-4, neck + 22); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd43b'; ctx.beginPath(); ctx.arc(10, neck + 14, 3, 0, 7); ctx.fill(); // 교표
  } else if (k === 'adult') {
    ctx.fillStyle = O.top; rr(-19, neck, 38, TO + 4, 12); ctx.fill();
    ctx.fillStyle = O.topD; rr(-12, neck + TO * 0.55, 24, 12, 5); ctx.fill(); // 후드 주머니
    ctx.strokeStyle = '#ddd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, neck + 2); ctx.lineTo(-5, neck + 16); ctx.moveTo(4, neck + 2); ctx.lineTo(5, neck + 16); ctx.stroke();
  } else {
    ctx.fillStyle = O.top; rr(-19, neck, 38, TO + 6, 8); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-9, neck); ctx.lineTo(9, neck); ctx.lineTo(0, neck + 24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2f6fb5'; ctx.beginPath(); ctx.moveTo(-3, neck + 3); ctx.lineTo(3, neck + 3); ctx.lineTo(4, neck + 24); ctx.lineTo(0, neck + 29); ctx.lineTo(-4, neck + 24); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ccc'; ctx.beginPath(); ctx.arc(0, neck + 32, 1.6, 0, 7); ctx.arc(0, neck + 42, 1.6, 0, 7); ctx.fill();
    ctx.strokeStyle = '#3a8dde'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-7, neck); ctx.lineTo(10, neck + 26); ctx.stroke(); // 사원증 줄
    ctx.fillStyle = '#fff'; rr(7, neck + 25, 11, 14, 2); ctx.fill(); ctx.fillStyle = '#3a8dde'; ctx.fillRect(8, neck + 26, 9, 3);
  }

  // 앞다리
  limb(5, hip, L, legA1, 13, legCol, O.shoe, 'shoe');
  if (k === 'kid' || k === 'student') limb(5, hip + L * 0.55, L * 0.42, legA1, 13.5, O.sock, O.shoe);
  if (k === 'office' || k === 'adult') { ctx.fillStyle = O.pants; rr(-18, hip - 4, 36, 14, 6); ctx.fill(); }
  // 앞팔 (+ 서류가방)
  const armA = air ? -2.4 : sw * 0.9;
  limb(6, sh, TO * 0.72, armA, 12, O.sleeve, null, 'hand');
  if (k === 'office') {
    const hx = 6 + Math.sin(-armA) * TO * 0.72, hy = sh + Math.cos(armA) * TO * 0.72;
    ctx.fillStyle = '#5a3a22'; rr(hx - 12, hy + 3, 24, 17, 3); ctx.fill(); ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 2.5; ctx.strokeRect(hx - 5, hy - 1, 10, 5);
  }
  // 목 + 얼굴
  ctx.fillStyle = SKIN; rr(-6, neck - 8, 12, 12, 4); ctx.fill();
  const img = FACES[k];
  const fh = (img && img.naturalWidth) ? HW * img.naturalHeight / img.naturalWidth : HW * 1.3;
  if (img && img.complete && img.naturalWidth) ctx.drawImage(img, -HW / 2, neck - fh * 0.8 + 4, HW, fh);
  else { ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(0, neck - fh / 2, HW / 2, 0, 7); ctx.fill(); }
  // 유치원 노란 모자
  if (k === 'kid' && !opt.noHat) {
    ctx.fillStyle = '#ffd43b'; ctx.strokeStyle = '#e0a800'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, neck - fh * 0.8 + 18, HW * 0.44, 14, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10, neck - fh * 0.8 + 18, HW * 0.36, 5, 0, 0, 7); ctx.fill(); ctx.stroke();
  }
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
  } else {
    let bounce = 0; if (state === 'levelup') bounce = -Math.abs(Math.sin(lvT * 9)) * 30;
    ctx.translate(170, P.y + bounce); ctx.scale(s, s);
    drawChar(k, P.run, P.y < GROUND - 1 || state === 'levelup' || state === 'clear');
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
      if (n % 3 === 1) { ctx.fillStyle = '#f7e3a1'; rr(x + 40, GROUND - 30, 120, 30, 10); ctx.fill(); }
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
    label('↓ 슬라이드! ' + o.label, x + w / 2, yy + h + 18);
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
  ctx.fillText(`[${S.time}] ${S.name} · 성장 ${Math.min(growth, S.goal)}/${S.goal}`, 500, 33);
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
  drawBG(si, bgX);
  if (state !== 'title') {
    objs.forEach(o => o.t === 'obs' ? drawObs(o) : drawItem(o));
    drawPlayer();
    parts.forEach(p => { ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, 5, 5); }); ctx.globalAlpha = 1;
    pops.forEach(p => { ctx.globalAlpha = Math.min(1, p.life * 2); ctx.font = '18px Jua'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = '#2b2140'; ctx.strokeText(p.txt, p.x, p.y); ctx.fillStyle = '#fff'; ctx.fillText(p.txt, p.x, p.y); });
    ctx.globalAlpha = 1;
    hud();
    if (banner > 0 && state === 'play') {
      const S = STORY.stages[st], a = Math.min(1, banner);
      ctx.globalAlpha = a; ctx.fillStyle = 'rgba(43,33,64,.75)'; ctx.fillRect(0, 170, W, 120);
      ctx.fillStyle = '#ffe36b'; ctx.font = '44px Jua'; ctx.textAlign = 'center';
      ctx.fillText(`STAGE ${st + 1} · ${S.name}`, W / 2, 228);
      ctx.fillStyle = '#fff'; ctx.font = '20px "Gowun Dodum", sans-serif'; ctx.fillText(`[${S.time}] ${S.sub}`, W / 2, 265);
      ctx.globalAlpha = 1;
    }
    if (state === 'clear') {
      ctx.fillStyle = '#ffe36b'; ctx.font = '60px Jua'; ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = '#2b2140';
      const y = 210 - Math.min(1, lvT * 3) * 30, t = `STAGE ${st + 1} CLEAR!`;
      ctx.strokeText(t, W / 2, y); ctx.fillText(t, W / 2, y);
      ctx.font = '26px Jua'; ctx.fillStyle = '#fff'; ctx.strokeText('이 시절의 이야기가 한 블록 쌓여요…', W / 2, y + 44); ctx.fillText('이 시절의 이야기가 한 블록 쌓여요…', W / 2, y + 44);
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
  if (flash > 0) { ctx.fillStyle = `rgba(255,255,255,${Math.max(0, flash)})`; ctx.fillRect(0, 0, W, H); }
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
    drawChar(kk, last ? P.run : 0, false); ctx.restore();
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
