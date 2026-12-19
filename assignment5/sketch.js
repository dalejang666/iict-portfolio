let table, mediumFont, boldFont;
let players = [];
let page = -1;
let tab = 0;
let progress = 0;
let votes = {};

const pages = [
  { id: 'alMvp', title: '아메리칸리그 MVP', short: 'AL MVP', type: 'hit' },
  { id: 'nlMvp', title: '내셔널리그 MVP', short: 'NL MVP', type: 'hit' },
  { id: 'alCy', title: '아메리칸리그 사이영상', short: 'AL CY YOUNG', type: 'pitch' },
  { id: 'nlCy', title: '내셔널리그 사이영상', short: 'NL CY YOUNG', type: 'pitch' }
];

function preload() {
  table = loadTable('stats.csv', 'csv', 'header');
  mediumFont = loadFont('fonts/GmarketSansTTFMedium.ttf');
  boldFont = loadFont('fonts/GmarketSansTTFBold.ttf');
}

function number(row, key) {
  return Number(row.getString(key));
}

function setup() {
  createCanvas(1200, 760);
  for (let row of table.getRows()) {
    players.push({
      category: row.getString('category'), name: row.getString('name'),
      team: row.getString('team'), primary: row.getString('primary'),
      secondary: row.getString('secondary'), avg: number(row, 'avg'),
      obp: number(row, 'obp'), slg: number(row, 'slg'), ops: number(row, 'ops'),
      hr: number(row, 'hr'), sb: number(row, 'sb'), war: number(row, 'war'),
      wrc: number(row, 'wrc'), era: number(row, 'era'), xera: number(row, 'xera'),
      whip: number(row, 'whip'), so: number(row, 'so'), ip: row.getString('ip'),
      outs: number(row, 'outs'), k9: number(row, 'k9'), eraplus: number(row, 'eraplus')
    });
  }
  noStroke();
}

function draw() {
  background('#f3f2ec');
  progress = min(1, progress + 0.055);
  if (page === -1) drawMenu();
  else drawDetail();
}

function txt(words, x, y, size, ink, heavy, align) {
  textFont(heavy ? boldFont : mediumFont);
  textSize(size);
  textAlign(align || LEFT, CENTER);
  fill(ink);
  text(words, x, y);
}

function panel(x, y, w, h, ink) {
  fill(ink);
  rect(x, y, w, h, 16);
}

function group(id) {
  let found = [];
  for (let p of players) if (p.category === id) found.push(p);
  return found;
}

function inside(x, y, w, h) {
  return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
}

function drawMenu() {
  fill('#202329');
  rect(60, 60, 34, 7, 2);
  txt('2026 MLB 어워즈', 106, 64, 15, '#51565c', true);
  txt('당신의 선택은?', 58, 120, 53, '#202329', true);
  for (let i = 0; i < 4; i++) {
    let x = 60 + (i % 2) * 550;
    let y = 228 + floor(i / 2) * 235;
    let active = inside(x, y, 530, 212);
    panel(x, y, 530, 212, active ? '#fffdf8' : '#ffffff');
    stroke('#d9dbd8');
    strokeWeight(1);
    noFill();
    rect(x, y, 530, 212, 16);
    noStroke();
    fill(i < 2 ? '#db5d39' : '#3d6278');
    rect(x + 26, y + 26, 8, 8, 2);
    txt(pages[i].short, x + 45, y + 31, 13, '#777d82', true);
    txt(pages[i].title, x + 27, y + 83, 28, '#202329', true);
    txt(i < 2 ? '타격 · 주루 · 종합 가치 비교' : '실제 기록 · 기대 기록 · 종합 가치 비교', x + 29, y + 119, 15, '#64696c');
    let candidates = group(pages[i].id);
    for (let j = 0; j < candidates.length; j++) {
      fill(candidates[j].primary);
      rect(x + 29 + j * 158, y + 149, 105, 8, 4);
      fill(candidates[j].secondary);
      if (candidates[j].secondary === '#ffffff') {
        stroke(candidates[j].primary);
        strokeWeight(1);
      }
      rect(x + 134 + j * 158, y + 149, 25, 8, 4);
      noStroke();
      txt(candidates[j].name, x + 29 + j * 158, y + 172, 12, '#45494c');
    }
    txt(votes[pages[i].id] === undefined ? '비교하고 투표하기  →' : '나의 선택: ' + votes[pages[i].id] + '  →', x + 29, y + 198, 13, '#3d505b', true);
  }
  txt('자료: 2026 MLB 정규시즌', 60, 726, 12, '#7c8081');
}

function drawDetail() {
  let current = pages[page];
  panel(60, 26, 116, 42, '#202329');
  txt('←  처음으로', 78, 49, 14, '#ffffff', true);
  txt(current.title, 60, 111, 38, '#202329', true);
  let names = current.type === 'hit' ? ['OPS 구성', '홈런 · 도루', 'WAR · wRC+'] : ['ERA · xERA · WHIP', '탈삼진 · 이닝', 'WAR · ERA+'];
  for (let i = 0; i < 3; i++) {
    let x = 60 + i * 365;
    panel(x, 178, 350, 44, tab === i ? '#202329' : '#ffffff');
    txt(names[i], x + 175, 201, 17, tab === i ? '#ffffff' : '#53595e', true, CENTER);
  }
  panel(60, 240, 1080, 448, '#ffffff');
  let subset = group(current.id);
  if (current.type === 'hit') {
    if (tab === 0) drawRows(subset, [['avg', '타율', 0.65], ['obp', '출루율', 0.65], ['slg', '장타율', 0.65]], 'ops');
    if (tab === 1) drawRows(subset, [['hr', '홈런', 50], ['sb', '도루', 50]], '');
    if (tab === 2) drawRows(subset, [['war', 'WAR', 11], ['wrc', 'wRC+', 200]], '');
  } else {
    if (tab === 0) drawRows(subset, [['era', 'ERA', 4], ['xera', 'xERA', 4], ['whip', 'WHIP', 2]], 'gap');
    if (tab === 1) drawRows(subset, [['so', '탈삼진', 270], ['outs', '투구 이닝', 660], ['k9', 'K/9', 14]], '');
    if (tab === 2) drawRows(subset, [['war', 'WAR', 9], ['eraplus', 'ERA+', 250]], '');
  }
  let notes = current.type === 'hit'
    ? ['OPS=출루율+장타율. 타율·출루율·장타율을 따로 표시했습니다.', '홈런과 도루 기록을 나란히 비교합니다.', 'WAR=bWAR(대체선수 대비 승리 기여). wRC+=구장 보정 타격. 오타니 WAR은 투타 합산입니다.']
    : ['ERA·xERA·WHIP는 낮을수록 좋습니다. xERA=타구 질을 반영한 기대값, WHIP=이닝당 출루 허용.', 'K/9는 9이닝당 탈삼진입니다. 투구 이닝의 .1은 아웃 1개입니다.', 'WAR=bWAR(대체선수 대비 승리 기여). ERA+=구장 보정 평균자책점입니다.'];
  txt(notes[tab], 62, 709, 13, '#4e555a');
  txt('출처: MLB Stats API · Baseball-Reference · FanGraphs · Baseball Savant', 62, 737, 11, '#929696');
}

function drawRows(subset, metrics, extra) {
  txt('선수 · 소속 팀', 82, 266, 12, '#83888b', true);
  txt(extra === 'ops' ? '타율 / 출루율 / 장타율' : extra === 'gap' ? '실제 ERA / 기대 ERA' : '선택한 기록', 376, 266, 12, '#83888b', true);
  if (extra) txt(extra === 'ops' ? 'OPS' : '차이', 1096, 266, 12, '#83888b', true, RIGHT);
  for (let i = 0; i < subset.length; i++) {
    let p = subset[i];
    let y = 292 + i * 130;
    if (i > 0) {
      stroke('#e9eae6');
      line(82, y - 15, 1118, y - 15);
      noStroke();
    }
    fill(p.primary);
    rect(82, y + 2, 7, 37, 2);
    fill(p.secondary);
    if (p.secondary === '#ffffff') {
      stroke(p.primary);
      strokeWeight(1);
    }
    rect(82, y + 39, 7, 12, 2);
    noStroke();
    txt(p.name, 101, y + 12, 20, '#202329', true);
    txt(p.team, 101, y + 43, 13, '#7a8082');
    panel(101, y + 66, 145, 28, votes[p.category] === p.name ? p.primary : '#f1f2ef');
    txt(votes[p.category] === p.name ? '나의 선택 ✓' : '선택', 173, y + 81, 12, votes[p.category] === p.name ? '#ffffff' : '#50585c', true, CENTER);
    for (let j = 0; j < metrics.length; j++) {
      let m = metrics[j];
      let value = p[m[0]];
      let by = y + 2 + j * 31;
      txt(m[1], 352, by + 9, 13, '#5c6468', true, RIGHT);
      fill('#eef0ee');
      rect(375, by, 515, 18, 9);
      let barW = map(value, 0, m[2], 0, 515) * progress;
      fill(p.primary);
      rect(375, by, barW, 18, 9);
      if (barW > 9) {
        fill(p.secondary);
        rect(375, by, barW, 3, 2);
        rect(375 + barW - 9, by, 9, 18, 3);
      }
      txt(valueText(p, m[0]), 972, by + 9, 17, '#202329', true, RIGHT);
    }
    if (extra === 'ops') txt(p.ops.toFixed(3), 1103, y + 51, 28, p.primary, true, RIGHT);
    if (extra === 'gap') {
      let d = p.era - p.xera;
      txt((d > 0 ? '+' : '') + d.toFixed(2), 1103, y + 51, 24, p.primary, true, RIGHT);
    }
  }
}

function valueText(p, key) {
  if (key === 'avg' || key === 'obp' || key === 'slg') return p[key].toFixed(3).replace(/^0/, '');
  if (key === 'era' || key === 'xera') return p[key].toFixed(2);
  if (key === 'whip') return p[key].toFixed(3);
  if (key === 'war' || key === 'k9') return p[key].toFixed(1);
  if (key === 'outs') return p.ip;
  return String(p[key]);
}

function mousePressed() {
  if (page === -1) {
    for (let i = 0; i < 4; i++) {
      let x = 60 + (i % 2) * 550;
      let y = 228 + floor(i / 2) * 235;
      if (inside(x, y, 530, 212)) { page = i; tab = 0; progress = 0; }
    }
  } else {
    if (inside(60, 26, 116, 42)) { page = -1; progress = 0; return; }
    for (let i = 0; i < 3; i++) {
      if (inside(60 + i * 365, 178, 350, 44)) { tab = i; progress = 0; return; }
    }
    let subset = group(pages[page].id);
    for (let i = 0; i < subset.length; i++) {
      if (inside(101, 358 + i * 130, 145, 28)) votes[pages[page].id] = subset[i].name;
    }
  }
}
