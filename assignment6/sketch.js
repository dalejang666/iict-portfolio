const W = 1280;
const H = 800;
const LAST_AGE = 21;

const events = [
  { age: 1, title: 'LA에서 태어나다', body: '2006년 6월 5일 오후 3시 33분, LA에서 태어났다. 한국 시간으로는 6월 6일이었다.' },
  { age: 2, title: '세례를 받다', body: '세례명 니고데모.' },
  { age: 3, title: '서울로 오다', body: '2008년, 미국에서 서울로 왔다.' },
  { age: 4, title: '괌에서의 첫 기억', body: '2009년 괌을 여행했다. 수영장 물 위에 떠다니던 장면은 지금까지 남아 있는 가장 오래된 기억이다.' },
  { age: 5, title: '한영유치원에 다니다', body: '2010년 서울에서 한영유치원에 다녔다. 닌텐도 Wii도 처음 접했다.' },
  { age: 6, title: '대전과 야구를 만나다', body: '6살 때 대전으로 이사해 새싹나라유치원에 다녔다. 이 무렵 야구에도 흥미가 생겼다.' },
  { age: 7, title: '태권도를 시작하다', body: '새싹나라유치원에 다니던 2012년, 태권도를 시작했다. F1에도 조금 관심이 생겼다.' },
  { age: 8, title: '초등학교에 들어가다', body: '대전반석초등학교에 입학했다. 초등학교 내내 레고를 정말 좋아했다.' },
  { age: 9, title: '스타워즈를 좋아하다', body: '초등학교 2학년부터 스타워즈를 정말 좋아했다.' },
  { age: 10, title: '유희왕을 좋아하다', body: '초등학교 3학년에는 레고와 스타워즈를 좋아했고, 유희왕에도 잠시 빠졌다.' },
  { age: 12, title: '초5 때 퀸을 좋아하다', body: '초등학교 5학년 때 퀸을 가장 좋아했다. PS4도 이때부터 함께했다.' },
  { age: 13, title: '축구에 관심이 생기다', body: '초등학교 6학년 무렵 야구에 대한 흥미가 줄었고, 축구에 관심이 생겼다. 레고도 여전히 좋아했다.' },
  { age: 14, title: '중학생이 되다', body: '대전외삼중학교에 입학했다. 태권도는 중학교 1학년 때까지 했고, 가장 좋아한 밴드는 오아시스였다.' },
  { age: 15, title: 'F1이 선명해지다', body: '2020년에는 F1에 대한 관심이 뚜렷해졌고, 코로나바이러스의 영향을 받기 시작했다.' },
  { age: 16, title: 'F1을 즐겨 보다', body: '2021년에도 F1에 대한 관심이 선명했다. 고등학교 진학이 다가옴과 함께 마음속 불안도 커지기 시작했다.' },
  { age: 17, title: '외고에 들어가다', body: '대전외국어고등학교 러시아어과에 입학했다. 고등학교 때는 부활을 좋아했다.' },
  { age: 18, title: '축구가 멀어지다', body: '고등학교 2학년 무렵, 축구를 거의 챙겨 보지 않게 되었다.' },
  { age: 19, title: '입시와 롤', body: '고등학교 3학년, 대학 입시를 준비하며 불안이 다시 커졌다. 이때 리그 오브 레전드를 시작했다.' },
  { age: 20, title: '다시 서울로 오다', body: '서울대학교 노어노문학과에 입학했다. 2025년 인문대학 원어연극제에 참여했다. 프랑스와 스페인도 여행했다.' },
  { age: 21, title: '노어노문학과 2학년', body: '서울대학교 노어노문학과 2학년. 2026년 원어연극제에도 참여했다. 롤에 대한 흥미는 줄고 패션에 관심이 생겼다.' }
];

let screen = 'intro';
let age = 1;
let camera;
let ballAlpha = 0;
let footballAlpha = 0;
let lolAlpha = 0;
let f1Alpha = 0;
let starWarsAlpha = 0;
let queenAlpha = 0;
let oasisAlpha = 0;
let boohwalAlpha = 0;
let fashionAlpha = 0;
let logos = {};
let paperDots = [];
let myLines = [];
let drawing = false;
let chartReturnScreen = 'age';
let randomAge = null;

function preload() {
  logos.banseok = loadImage(LOGO_DATA.banseok);
  logos.oesam = loadImage(LOGO_DATA.oesam);
  logos.flhs = loadImage(LOGO_DATA.flhs);
  logos.snu = loadImage(LOGO_DATA.snu);
  logos.lol = loadImage(LOGO_DATA.lol);
  logos.uniqlo = loadImage(LOGO_DATA.uniqlo);
  logos.starwars = loadImage(LOGO_DATA.starwars);
  logos.lego = loadImage(LOGO_DATA.lego);
  logos.f1 = loadImage(LOGO_DATA.f1);
  logos.hanwha = loadImage(LOGO_DATA.hanwha);
  logos.hanwhaOld = loadImage(LOGO_DATA.hanwhaOld);
  logos.usFlag = loadImage(LOGO_DATA.usFlag);
  logos.guam = loadImage(LOGO_DATA.guam);
  logos.wii = loadImage(LOGO_DATA.wii);
  logos.ps4 = loadImage(LOGO_DATA.ps4);
  logos.yugioh = loadImage(LOGO_DATA.yugioh);
  logos.anxiety = loadImage(LOGO_DATA.anxiety);
  logos.theatre2025 = loadImage(LOGO_DATA.theatre2025);
  logos.theatre2026 = loadImage(LOGO_DATA.theatre2026);
  logos.arsenal = loadImage(LOGO_DATA.arsenal);
  logos.atletico2017 = loadImage(LOGO_DATA.atletico2017);
  logos.atletico2024 = loadImage(LOGO_DATA.atletico2024);
  logos.saessak = loadImage(LOGO_DATA.saessak);
  logos.queen = loadImage(LOGO_DATA.queen);
  logos.oasis = loadImage(LOGO_DATA.oasis);
  logos.boohwal = loadImage(LOGO_DATA.boohwal);
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(2);
  textFont('Gmarket Sans Medium');
  if (typeof document !== 'undefined' && document.fonts) {
    document.fonts.load('16px "Gmarket Sans Medium"');
    document.fonts.load('16px "Gmarket Sans Bold"');
  }
  for (let i = 0; i < 250; i++) {
    paperDots.push([random(W), random(H), random(0.5, 1.3)]);
  }
  startCamera();
}

function draw() {
  background(237, 234, 226);
  updateInterestOpacity();
  const s = min(width / W, height / H);
  push();
  translate((width - W * s) / 2, (height - H * s) / 2);
  scale(s);
  drawPaper();
  if (screen === 'intro') drawIntro();
  if (screen === 'age') drawAgeScreen();
  if (screen === 'random') drawRandomScreen();
  if (screen === 'chart') drawChartScreen();
  pop();
}

function updateInterestOpacity() {
  const baseballTarget = age < 6 ? 0 : age < 13 ? 235 : age === 13 ? 78 : 24;
  const footballTarget = age < 13 ? 0 : age < 17 ? 230 : age === 17 ? 125 : age === 18 ? 58 : 24;
  const f1Target = age < 7 ? 0 : age < 15 ? 50 : age < 17 ? 230 : max(42, 190 - (age - 17) * 37);
  const lolTarget = age < 19 ? 0 : age < 21 ? 235 : 67;
  const starWarsTarget = age < 9 ? 0 : age <= 11 ? 235 : age === 12 ? 90 : 18;
  const queenTarget = age < 12 ? 0 : age === 12 ? 225 : age === 13 ? 80 : 25;
  const oasisTarget = age < 14 ? 0 : age <= 16 ? 225 : 25;
  const boohwalTarget = age < 17 ? 0 : age <= 18 ? 225 : age === 19 ? 65 : 25;
  const fashionTarget = age === 21 ? 235 : 0;
  ballAlpha += (baseballTarget - ballAlpha) * 0.06;
  footballAlpha += (footballTarget - footballAlpha) * 0.06;
  f1Alpha += (f1Target - f1Alpha) * 0.06;
  lolAlpha += (lolTarget - lolAlpha) * 0.06;
  starWarsAlpha += (starWarsTarget - starWarsAlpha) * 0.06;
  queenAlpha += (queenTarget - queenAlpha) * 0.06;
  oasisAlpha += (oasisTarget - oasisAlpha) * 0.06;
  boohwalAlpha += (boohwalTarget - boohwalAlpha) * 0.06;
  fashionAlpha += (fashionTarget - fashionAlpha) * 0.06;
}

function drawPaper() {
  noStroke();
  fill(85, 80, 71, 29);
  for (const dot of paperDots) circle(dot[0], dot[1], dot[2]);
  stroke(197, 190, 177);
  strokeWeight(1);
  line(48, 107, 1232, 107);
  line(48, 745, 1232, 745);
}

function drawHeader() {
  noStroke();
  fill(40, 40, 37);
  textFont('Gmarket Sans Bold');
  textSize(30);
  text('진정한 나를 보여주는 거울', 56, 74);
  textFont('Gmarket Sans Medium');
}

function drawIntro() {
  noStroke();
  fill(147, 68, 49);
  textSize(26);
  text('연도별로 내 진정한 모습을 보여주는 거울이 존재한다면?', 82, 158);
  fill(36, 38, 35);
  textFont('Gmarket Sans Bold');
  textSize(54);
  textLeading(75);
  text('2006—2026\n장대일', 77, 261);
  drawButton(82, 455, 221, 58, '거울 들여다보기', true);
  drawIntroGlass();
  fill(107, 101, 93);
  textFont('Gmarket Sans Bold');
  textSize(16);
  text('2025-10342 장대일', 82, 719);
  textFont('Gmarket Sans Medium');
}

function drawIntroGlass() {
  push();
  translate(731, 132);
  noStroke();
  fill(89, 87, 77, 40);
  rect(14, 16, 390, 542, 5);
  fill(150, 152, 142);
  rect(0, 0, 390, 542, 5);
  fill(217, 219, 210);
  rect(9, 9, 372, 524, 2);
  fill(181, 193, 185);
  rect(18, 18, 354, 506);
  drawCameraFeed(18, 18, 354, 506);
  stroke(247, 245, 235, 160);
  strokeWeight(2);
  line(34, 444, 247, 27);
  line(101, 510, 350, 64);
  pop();
}

function drawAgeScreen() {
  drawHeader();
  drawButton(1009, 47, 211, 42, '그래프 보기', false);
  drawAgePanel();
  drawMirror();
  drawInfoPanel();
}

function placeAtAge() {
  if (age < 3) return '미국';
  if (age < 6) return '서울';
  if (age < 20) return '대전';
  return '서울';
}

function drawAgePanel() {
  noStroke();
  fill(251, 249, 243, 230);
  rect(48, 132, 270, 582, 5);
  fill(39, 39, 36);
  textFont('Gmarket Sans Bold');
  textSize(91);
  text(nf(age, 2), 65, 275);
  textFont('Gmarket Sans Medium');
  textSize(18);
  text('살', 205, 269);
  fill(115, 106, 93);
  textSize(13);

  stroke(201, 193, 178);
  strokeWeight(2);
  line(94, 324, 94, 605);
  stroke(165, 69, 50);
  strokeWeight(3);
  line(94, 324, 94, 324 + (age - 1) * 14);
  for (let n = 1; n <= LAST_AGE; n++) {
    const y = 324 + (n - 1) * 14;
    const event = events.some(e => e.age === n);
    noStroke();
    fill(n === age ? color(165, 69, 50) : event ? color(124, 111, 96) : color(209, 202, 189));
    circle(94, y, n === age ? 13 : event ? 7 : 3);
  }
  fill(113, 105, 92);
  textSize(12);
  text('출생', 117, 328);
  text('현재', 117, 607);
  drawLocationRoute();

  drawButton(68, 643, 109, 45, '− 1살', false, age > 1 && screen === 'age');
  drawButton(189, 643, 109, 45, '+ 1살', true, age < LAST_AGE && screen === 'age');
}

function drawLocationRoute() {
  const stops = [
    { age: 1, x: 176, y: 354, label: '미국' },
    { age: 3, x: 247, y: 414, label: '서울' },
    { age: 6, x: 176, y: 474, label: '대전' },
    { age: 20, x: 247, y: 534, label: '서울' }
  ];
  noStroke();
  fill(116, 108, 95);
  textSize(11);
  text('이동 경로', 158, 325);
  for (let i = 0; i < stops.length - 1; i++) {
    stroke(age >= stops[i + 1].age ? color(165, 69, 50) : color(202, 195, 182));
    strokeWeight(age >= stops[i + 1].age ? 2.5 : 1.4);
    line(stops[i].x, stops[i].y, stops[i + 1].x, stops[i + 1].y);
  }
  for (const stop of stops) {
    const reached = age >= stop.age;
    stroke(reached ? color(165, 69, 50) : color(195, 187, 173));
    strokeWeight(2);
    fill(reached ? color(165, 69, 50) : color(250, 248, 242));
    circle(stop.x, stop.y, 13);
    noStroke();
    fill(reached ? color(67, 59, 51) : color(167, 160, 146));
    textAlign(CENTER);
    textSize(12);
    text(stop.label, stop.x, stop.y + 27);
    textAlign(LEFT);
  }
}

function drawMirror() {
  const x = 341, y = 132, w = 530, h = 582;
  noStroke();
  fill(73, 70, 61, 43);
  rect(x + 10, y + 12, w, h, 5);
  fill(150, 151, 140);
  rect(x, y, w, h, 5);
  fill(216, 218, 210);
  rect(x + 8, y + 8, w - 16, h - 16, 2);
  drawGlass(x + 18, y + 18, w - 36, h - 36);
  stroke(247, 246, 238, 168);
  strokeWeight(1.5);
  line(x + 27, y + 35, x + 27, y + h - 29);
  line(x + w - 27, y + 35, x + w - 27, y + h - 29);
}

function drawGlass(x, y, w, h) {
  noStroke();
  if (age < 3) fill(173, 187, 193);
  else if (age < 6) fill(194, 188, 177);
  else if (age < 20) fill(176, 189, 180);
  else fill(192, 182, 187);
  rect(x, y, w, h);
  if (drawCameraFeed(x, y, w, h)) {
    fill(227, 225, 211, 34);
    rect(x, y, w, h);
  }
  if (age >= 16 && logos.anxiety) {
    const strength = age === 16 || age === 18 || age === 19 ? 115 : age === 21 ? 75 : 48;
    tint(255, strength);
    image(logos.anxiety, x, y, w, h);
    noTint();
  }
  if (age === 2) drawBaptismFrame(x, y, w, h);
  drawGlassDetails(x, y, w, h);
}

function drawBaptismFrame(x, y, w, h) {
  push();
  noFill();
  stroke(235, 222, 194, 220);
  strokeWeight(14);
  line(x + 12, y + 125, x + 12, y + h - 12);
  line(x + w - 12, y + 125, x + w - 12, y + h - 12);
  line(x + 12, y + h - 12, x + w - 12, y + h - 12);
  bezier(x + 12, y + 125, x + 23, y + 61, x + w / 2 - 61, y + 20, x + w / 2, y + 14);
  bezier(x + w / 2, y + 14, x + w / 2 + 61, y + 20, x + w - 23, y + 61, x + w - 12, y + 125);
  stroke(103, 83, 73, 200);
  strokeWeight(2);
  line(x + 21, y + 129, x + 21, y + h - 21);
  line(x + w - 21, y + 129, x + w - 21, y + h - 21);
  bezier(x + 21, y + 129, x + 36, y + 70, x + w / 2 - 56, y + 32, x + w / 2, y + 27);
  bezier(x + w / 2, y + 27, x + w / 2 + 56, y + 32, x + w - 36, y + 70, x + w - 21, y + 129);
  noStroke();
  const colors = [[78, 110, 147], [176, 106, 91], [194, 159, 86]];
  for (let i = 0; i < 5; i++) {
    const c = colors[i % colors.length];
    fill(c[0], c[1], c[2], 180);
    rect(x + 6, y + 157 + i * 69, 11, 36);
    rect(x + w - 17, y + 157 + i * 69, 11, 36);
  }
  stroke(181, 140, 75, 235);
  strokeWeight(3);
  line(x + w / 2, y + 47, x + w / 2, y + 82);
  line(x + w / 2 - 12, y + 59, x + w / 2 + 12, y + 59);
  pop();
}

function drawCameraFeed(x, y, w, h) {
  if (!camera || !camera.elt || camera.elt.readyState < 2) return false;
  const vw = camera.elt.videoWidth || camera.width || 1280;
  const vh = camera.elt.videoHeight || camera.height || 720;
  const sw = min(vw, vh * w / h);
  const sh = min(vh, vw * h / w);
  push();
  translate(x + w, y);
  scale(-1, 1);
  image(camera, 0, 0, w, h, (vw - sw) / 2, (vh - sh) / 2, sw, sh);
  pop();
  return true;
}

function drawGlassDetails(x, y, w, h) {
  const stage = placeAtAge();
  noStroke();
  textFont('Gmarket Sans Bold');
  stroke(30, 30, 29, 160);
  strokeWeight(3);
  fill(255);
  textSize(19);
  text(stage, x + 22, y + 42);
  noStroke();
  textFont('Gmarket Sans Medium');

  if (age <= 2 && logos.usFlag) image(logos.usFlag, x + w - 112, y + 24, 84, 44);
  if (age === 3) drawSeoulTower(x + w - 137, y + 91);
  if (age === 4 && logos.guam) image(logos.guam, x + 58, y + 107, w - 116, 246);

  if (age >= 7) drawF1(x + 42, y + 99);
  if (age >= 9) drawStarWars(x + 120, y + 55);
  if (age >= 8 && age <= 13) drawLego(x + w - 102, y + 97);
  if (age >= 19) drawLoL(x + w - 190, y + 72);
  if (age >= 17) drawRussianFlag(x + w - 112, y + 164);
  if (age === 20 && logos.theatre2025) image(logos.theatre2025, x + w - 155, y + 214, 140, 140);
  if (age === 21 && logos.theatre2026) image(logos.theatre2026, x + w - 152, y + 214, 126, 158);
  if (age >= 15 && age <= 18) drawCovid(x + 38, y + 236);
  if (age >= 7 && age <= 14) drawTaekwondo(x + w - 129, y + 230);
  if (age >= 6) drawBaseball(x + 92, y + h - 135);
  if (age >= 13) drawFootball(x + w - 92, y + h - 135);
  if (age >= 12) drawMusic(x + 42, y + h - 240);
  if (age === 21) drawUniqlo(x + w - 105, y + h - 78);
  drawGameLogos(x, y, w, h);

  const schoolName = age < 5 ? '' : age === 5 ? '한영유치원' : age < 8 ? '새싹나라유치원' : age < 14 ? '대전반석초등학교' : age < 17 ? '대전외삼중학교' : age < 20 ? '대전외국어고등학교 러시아어과' : '서울대학교 노어노문학과';
  if (schoolName) {
    stroke(28, 30, 28, 160);
    strokeWeight(3);
    fill(255);
    textAlign(CENTER);
    textFont('Gmarket Sans Bold');
    textSize(16);
    text(schoolName, x + w / 2, y + h - 197);
    textAlign(LEFT);
    noStroke();
    textFont('Gmarket Sans Medium');
  }

}

function drawSeoulTower(x, y) {
  push();
  stroke(255, 245, 224, 220);
  strokeWeight(2);
  fill(39, 57, 67, 210);
  triangle(x + 42, y + 144, x + 62, y + 32, x + 82, y + 144);
  rect(x + 45, y + 20, 34, 15);
  line(x + 62, y + 20, x + 62, y - 16);
  fill(255, 239, 194, 220);
  rect(x + 48, y + 24, 28, 5);
  pop();
}

function drawBaseball(cx, cy) {
  const emblem = 2005 + age < 2025 ? logos.hanwhaOld : logos.hanwha;
  if (!emblem) return;
  tint(255, ballAlpha);
  image(emblem, cx - 52, cy - 44, 104, 89);
  noTint();
}

function drawFootball(cx, cy) {
  tint(255, footballAlpha);
  if (logos.arsenal) image(logos.arsenal, cx - 79, cy - 42, 70, 82);
  const atletico = 2005 + age < 2024 ? logos.atletico2017 : logos.atletico2024;
  if (atletico) image(atletico, cx + 2, cy - 43, 71, 84);
  noTint();
}

function drawF1(x, y) {
  if (!logos.f1) return;
  tint(255, f1Alpha);
  image(logos.f1, x, y - 33, 119, 30);
  noTint();
}

function drawLoL(x, y) {
  if (logos.lol) {
    tint(255, lolAlpha);
    image(logos.lol, x, y, 167, 71);
    noTint();
  }
}

function drawStarWars(x, y) {
  if (logos.starwars) {
    tint(255, starWarsAlpha);
    image(logos.starwars, x, y, 254, 143);
    noTint();
  }
}

function drawLego(x, y) {
  if (logos.lego) image(logos.lego, x, y, 82, 82);
}

function drawRussianFlag(x, y) {
  push();
  stroke(71, 67, 63);
  strokeWeight(1);
  fill(255);
  rect(x, y, 80, 48);
  noStroke();
  fill(255);
  rect(x + 1, y + 1, 78, 15);
  fill(0, 57, 166);
  rect(x + 1, y + 16, 78, 16);
  fill(213, 43, 30);
  rect(x + 1, y + 32, 78, 15);
  fill(255, 250, 240);
  textAlign(CENTER);
  textSize(12);
  text('러시아어', x + 40, y + 65);
  pop();
}

function drawCovid(x, y) {
  push();
  noStroke();
  textFont('Gmarket Sans Bold');
  textSize(30);
  fill(130, 34, 35, age === 18 ? 60 : 230);
  text('COVID-19', x, y);
  pop();
}

function drawTaekwondo(x, y) {
  push();
  stroke(46, 49, 50, 220);
  strokeWeight(2);
  fill(248, 247, 239, 235);
  triangle(x + 29, y + 12, x + 4, y + 30, x + 20, y + 57);
  triangle(x + 69, y + 12, x + 94, y + 30, x + 78, y + 57);
  rect(x + 27, y + 12, 44, 62, 2);
  rect(x + 30, y + 73, 17, 25);
  rect(x + 51, y + 73, 17, 25);
  fill(227, 226, 218, 235);
  triangle(x + 47, y + 13, x + 33, y + 18, x + 48, y + 49);
  triangle(x + 51, y + 13, x + 65, y + 18, x + 50, y + 49);
  noStroke();
  fill(21, 24, 27, 245);
  rect(x + 23, y + 59, 52, 9);
  rect(x + 47, y + 68, 8, 27);
  rect(x + 58, y + 68, 8, 22);
  pop();
}

function drawMusic(x, y) {
  if (age <= 13) {
    tint(255, queenAlpha);
    if (logos.queen) image(logos.queen, x, y - 34, 155, 36);
  } else if (age <= 16) {
    tint(255, oasisAlpha);
    if (logos.oasis) image(logos.oasis, x, y - 47, 160, 74);
  } else if (age <= 19) {
    tint(255, boohwalAlpha);
    if (logos.boohwal) image(logos.boohwal, x, y - 50, 91, 81);
  } else {
    tint(255, queenAlpha);
    if (logos.queen) image(logos.queen, x, y - 19, 100, 23);
    tint(255, oasisAlpha);
    if (logos.oasis) image(logos.oasis, x + 108, y - 29, 90, 42);
    tint(255, boohwalAlpha);
    if (logos.boohwal) image(logos.boohwal, x + 205, y - 30, 47, 42);
  }
  noTint();
}

function drawUniqlo(x, y) {
  if (logos.uniqlo) {
    tint(255, fashionAlpha);
    image(logos.uniqlo, x, y, 67, 67);
    noTint();
  }
}

function drawInfoPanel() {
  const x = 894, y = 132, w = 338, h = 582;
  noStroke();
  fill(251, 249, 243, 230);
  rect(x, y, w, h, 5);
  const event = events.find(e => e.age === age);
  const school = age < 5 ? '입학 전' : age === 5 ? '한영유치원' : age < 8 ? '새싹나라유치원' : age < 14 ? '대전반석초등학교' : age < 17 ? '대전외삼중학교' : age < 20 ? '대전외국어고등학교 러시아어과' : '서울대학교 노어노문학과';
  const place = placeAtAge();
  const logo = age < 6 ? null : age < 8 ? logos.saessak : age < 14 ? logos.banseok : age < 17 ? logos.oesam : age < 20 ? logos.flhs : logos.snu;

  fill(153, 70, 51);
  textFont('Gmarket Sans Bold');
  textSize(35);
  text((2005 + age) + '년', x + 28, y + 61);
  textFont('Gmarket Sans Medium');
  if (logo && logo.width > 0) {
    const s = min(72 / logo.width, 72 / logo.height);
    image(logo, x + w - 100 + (72 - logo.width * s) / 2, y + 26 + (72 - logo.height * s) / 2, logo.width * s, logo.height * s);
  }
  fill(42, 40, 37);
  textFont('Gmarket Sans Bold');
  textSize(28);
  text(event ? event.title : school, x + 26, y + 121, w - 50, 78);
  textFont('Gmarket Sans Medium');
  fill(76, 72, 65);
  textSize(15);
  textLeading(25);
  const body = event ? event.body : age < 3 ? '미국에서 지내던 시기였다.' : age < 6 ? '서울에서 지내던 시기였다.' : age >= 9 && age <= 11 ? '대전반석초등학교에 다니며 레고와 스타워즈를 좋아했다.' : school + '에 다니던 시기였다.';
  text(body, x + 28, y + 209, w - 56, 114);

  stroke(209, 200, 185);
  line(x + 28, y + 358, x + w - 28, y + 358);
  noStroke();
  infoRow(x + 28, y + 380, '장소', place);
  infoRow(x + 28, y + 424, '학교', school);

  if (age === LAST_AGE) {
    drawButton(x + 28, y + 493, w - 56, 39, '이 장면 저장하기', false);
    drawButton(x + 28, y + 539, w - 56, 39, '랜덤 나이 그리기', true);
  } else {
    drawButton(x + 28, y + 539, w - 56, 39, '이 장면 저장하기', false);
  }
}

function drawGameLogos(x, y, w, h) {
  const bottom = y + h - 66;
  if (age >= 5 && age <= 11 && logos.wii) {
    tint(255, age === 5 || age === 11 ? 80 : 230);
    image(logos.wii, x + w - 128, bottom, 91, 41);
  }
  if (age >= 12 && age <= 16 && logos.ps4) {
    tint(255, 230);
    image(logos.ps4, x + w - 151, bottom + 6, 118, 25);
  }
  if (age === 10 && logos.yugioh) {
    tint(255, 230);
    image(logos.yugioh, x + w - 272, bottom, 126, 44);
  }
  noTint();
}

function infoRow(x, y, label, value) {
  fill(128, 116, 102);
  textSize(12);
  text(label, x, y);
  fill(49, 47, 43);
  textSize(value.length > 14 ? 13 : 15);
  text(value, x, y + 24);
}

function drawRandomScreen() {
  drawHeader();
  drawRandomAgePanel();
  drawRandomMirror();
  drawUserLines();
  drawRandomPanel();
}

function drawRandomAgePanel() {
  const x = 48, y = 132;
  noStroke();
  fill(251, 249, 243, 230);
  rect(x, y, 270, 582, 5);
  fill(129, 72, 57);
  textFont('Gmarket Sans Medium');
  textSize(17);
  text('랜덤으로 고른 나이', x + 26, y + 55);
  fill(39, 39, 36);
  textFont('Gmarket Sans Bold');
  textSize(86);
  text(randomAge + '살', x + 23, y + 193);
}

function drawRandomMirror() {
  const x = 341, y = 132, w = 530, h = 582;
  noStroke();
  fill(73, 70, 61, 43);
  rect(x + 10, y + 12, w, h, 5);
  fill(150, 151, 140);
  rect(x, y, w, h, 5);
  fill(216, 218, 210);
  rect(x + 8, y + 8, w - 16, h - 16, 2);
  fill(250, 249, 245);
  rect(x + 18, y + 18, w - 36, h - 36);
  drawCameraFeed(x + 18, y + 18, w - 36, h - 36);
}

function drawUserLines() {
  push();
  noFill();
  for (const path of myLines) {
    stroke(185, 53, 40);
    strokeWeight(4);
    beginShape();
    for (const p of path) vertex(p[0], p[1]);
    endShape();
  }
  pop();
}

function drawRandomPanel() {
  const x = 894, y = 132, w = 338, h = 582;
  noStroke();
  fill(251, 249, 243, 230);
  rect(x, y, w, h, 5);
  fill(42, 40, 37);
  textFont('Gmarket Sans Bold');
  textSize(23);
  textLeading(39);
  text('2025-10342 장대일의\n거울은 여기까지입니다.', x + 26, y + 73);
  textFont('Gmarket Sans Medium');
  fill(87, 81, 72);
  textSize(15);
  textLeading(27);
  text('이제 무작위 나이 거울 위에 마우스로 자유롭게 당신의 진정한 거울을 그려 보세요.', x + 28, y + 190, w - 56, 82);
  drawButton(x + 28, y + 310, w - 56, 48, '다른 나이 랜덤 선택', true);
  drawButton(x + 28, y + 376, w - 56, 42, '모두 지우기', false);
  drawButton(x + 28, y + 442, w - 56, 48, '이 장면 저장하기', false);
  drawButton(x + 28, y + 510, w - 56, 42, '돌아가기', false);
}

function chooseRandomAge() {
  let next = Math.floor(random(100));
  if (next === randomAge) next = (next + 1) % 100;
  randomAge = next;
  myLines = [];
  drawing = false;
}

function drawButton(x, y, w, h, label, solid, enabled = true) {
  stroke(enabled ? color(157, 70, 51) : color(188, 181, 171));
  strokeWeight(1.5);
  fill(solid && enabled ? color(157, 70, 51) : color(249, 247, 240));
  rect(x, y, w, h, 3);
  noStroke();
  fill(enabled ? solid ? color(255, 250, 241) : color(122, 58, 45) : color(175, 167, 154));
  textFont('Gmarket Sans Bold');
  textStyle(BOLD);
  textSize(15);
  textAlign(CENTER, CENTER);
  text(label, x + w / 2, y + h / 2 - 1);
  textAlign(LEFT, BASELINE);
  textStyle(NORMAL);
}

function interestLevel(kind, n) {
  if (kind === 'baseball') return n < 6 ? 0 : n < 13 ? 1 : n === 13 ? 0.35 : 0.12;
  if (kind === 'football') return n < 13 ? 0 : n < 17 ? 1 : n === 17 ? 0.55 : n === 18 ? 0.25 : 0.1;
  if (kind === 'f1') return n < 7 ? 0 : n < 15 ? 0.22 : n < 17 ? 1 : max(0.15, 0.8 - (n - 17) * 0.16);
  if (kind === 'starwars') return n < 9 ? 0 : n <= 11 ? 1 : n === 12 ? 0.4 : 0.08;
  if (kind === 'lego') return n >= 8 && n <= 13 ? 1 : 0;
  if (kind === 'taekwondo') return n >= 7 && n <= 14 ? 1 : 0;
  if (kind === 'music') return n < 12 ? 0 : n === 12 ? 1 : n === 13 ? 0.35 : n <= 18 ? 1 : n === 19 ? 0.28 : 0.1;
  if (kind === 'lol') return n < 19 ? 0 : n < 21 ? 1 : 0.28;
  if (kind === 'fashion') return n === 21 ? 1 : 0;
  if (kind === 'russian') return n >= 17 ? 1 : 0;
  if (kind === 'covid') return n < 15 ? 0 : n <= 17 ? 1 : n === 18 ? 0.25 : 0;
  if (kind === 'wii') return n < 5 ? 0 : n === 5 || n === 11 ? 0.35 : n <= 10 ? 1 : 0;
  if (kind === 'ps4') return n >= 12 && n <= 16 ? 1 : 0;
  if (kind === 'yugioh') return n === 10 ? 1 : 0;
  return 0;
}

function drawChartScreen() {
  drawHeader();
  drawButton(1009, 47, 211, 42, '거울로 돌아가기', false);
  fill(181, 193, 185);
  noStroke();
  rect(1034, 119, 154, 103);
  drawCameraFeed(1034, 119, 154, 103);
  noStroke();
  fill(39, 39, 36);
  textFont('Gmarket Sans Bold');
  textSize(44);
  text('연도별 기록', 69, 169);
  textFont('Gmarket Sans Medium');
  fill(94, 89, 82);
  textSize(15);
  text('색이 진할수록 그 시기에 더 선명했던 것', 73, 204);

  const rows = [
    ['야구', 'baseball', [220, 100, 36]],
    ['축구', 'football', [43, 95, 160]],
    ['F1', 'f1', [200, 41, 43]],
    ['스타워즈', 'starwars', [181, 145, 38]],
    ['레고', 'lego', [211, 39, 47]],
    ['Wii', 'wii', [75, 126, 153]],
    ['유희왕', 'yugioh', [140, 82, 139]],
    ['PS4', 'ps4', [42, 91, 173]],
    ['태권도', 'taekwondo', [53, 76, 94]],
    ['음악', 'music', [104, 67, 142]],
    ['롤', 'lol', [34, 122, 113]],
    ['패션', 'fashion', [73, 70, 73]],
    ['러시아어', 'russian', [57, 78, 160]],
    ['COVID-19', 'covid', [132, 56, 69]]
  ];
  const left = 256, step = 43.5, top = 244, rowStep = 31;
  for (const n of [1, 6, 11, 16, 21]) {
    const xx = left + (n - 1) * step;
    fill(111, 104, 95);
    textSize(14);
    text((2005 + n) + '년', xx, 232);
  }
  for (let r = 0; r < rows.length; r++) {
    const yy = top + r * rowStep;
    const [label, kind, rgb] = rows[r];
    fill(47, 45, 42);
    textFont('Gmarket Sans Bold');
    textSize(15);
    text(label, 74, yy + 18);
    for (let n = 1; n <= LAST_AGE; n++) {
      const level = interestLevel(kind, n);
      fill(225, 220, 209);
      rect(left + (n - 1) * step, yy, 39, 23, 2);
      if (level > 0) {
        fill(rgb[0], rgb[1], rgb[2], 42 + level * 213);
        rect(left + (n - 1) * step, yy, 39, 23, 2);
      }
    }
  }
  noFill();
  stroke(164, 68, 51);
  strokeWeight(2.5);
  rect(left + (age - 1) * step - 3, top - 11, 45, rowStep * rows.length - 4, 3);
  noStroke();
  fill(164, 68, 51);
  textFont('Gmarket Sans Bold');
  textSize(17);
  text((2005 + age) + '년', left + (age - 1) * step - 10, 699);
  textFont('Gmarket Sans Medium');
}

function pointInCanvas() {
  const s = min(width / W, height / H);
  return { x: (mouseX - (width - W * s) / 2) / s, y: (mouseY - (height - H * s) / 2) / s };
}

function inside(p, x, y, w, h) {
  return p.x >= x && p.x <= x + w && p.y >= y && p.y <= y + h;
}

function mousePressed() {
  const p = pointInCanvas();
  if (screen === 'chart') {
    if (inside(p, 1009, 47, 211, 42)) screen = chartReturnScreen;
    return;
  }
  if (screen === 'intro' && inside(p, 82, 455, 221, 58)) {
    screen = 'age';
    return;
  }
  if (screen === 'age') {
    if (inside(p, 1009, 47, 211, 42)) {
      chartReturnScreen = 'age';
      screen = 'chart';
      return;
    }
    if (inside(p, 68, 643, 109, 45) && age > 1) age--;
    else if (inside(p, 189, 643, 109, 45) && age < LAST_AGE) age++;
    else if (age === LAST_AGE && inside(p, 922, 625, 282, 39)) {
      saveCanvas('timeMirror_age21', 'png');
    }
    else if (inside(p, 922, 671, 282, 39)) {
      if (age === LAST_AGE) {
        chooseRandomAge();
        screen = 'random';
      } else {
        saveCanvas('timeMirror_age' + age, 'png');
      }
    }
    return;
  }
  if (screen === 'random') {
    if (inside(p, 922, 442, 282, 48)) {
      chooseRandomAge();
    } else if (inside(p, 922, 508, 282, 42)) {
      myLines = [];
      drawing = false;
    } else if (inside(p, 922, 574, 282, 48)) {
      saveCanvas('mirror_' + randomAge + 'sal', 'png');
    } else if (inside(p, 922, 642, 282, 42)) {
      screen = 'age';
    } else if (inside(p, 359, 150, 494, 546)) {
      myLines.push([[p.x, p.y]]);
      drawing = true;
    }
  }
}

function mouseDragged() {
  if (!drawing || screen !== 'random') return;
  const p = pointInCanvas();
  myLines[myLines.length - 1].push([constrain(p.x, 359, 853), constrain(p.y, 150, 696)]);
  return false;
}

function mouseReleased() {
  drawing = false;
}

function startCamera() {
  if (camera) return;
  try {
    camera = createCapture({ video: { width: { ideal: 1920 }, height: { ideal: 1080 }, facingMode: 'user' }, audio: false });
    camera.hide();
  } catch (e) {
    camera = null;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
