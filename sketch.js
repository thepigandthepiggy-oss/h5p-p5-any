/* =========================================================
   sketch.js：p5.js 畫面（分數小測驗版）
   ---------------------------------------------------------
   H5P → p5.js
     - H5P 換到第幾題，右邊就畫出那一題的分數圖（長條或圓餅）
     - 答對：圖變綠色並顯示說明；答錯：圖變紅色並左右抖動
     - 右下角得分圓環（同一題只算最後一次）
   p5.js → H5P
     - 上方的題號頁籤：點一下，H5P 跳到那一題
     - 下方按鈕：重新作答、顯示答案
   ========================================================= */
const KIND_NAME = { cp: "互動簡報", ib: "互動書", iv: "互動影片", bs: "分支情境", qs: "題組", other: "其他題型" };

/* 每一題要畫的圖：bars = 長條（n/d 代表塗滿 n 格，共 d 格）；pie = 圓餅 */
const FRAC = [
  { title: "1/4 和 1/2 誰比較大？", bars: [{ n: 1, d: 4, label: "1/4" }, { n: 1, d: 2, label: "1/2" }], note: "平分的份數越多，每一份越小" },
  { title: "3/8 個披薩", pie: { n: 3, d: 8, label: "3/8" }, note: "分母＝平分的份數，分子＝取的份數" },
  { title: "5/4 = 1 又 1/4", bars: [{ n: 4, d: 4, label: "4/4＝1" }, { n: 1, d: 4, label: "1/4" }], note: "4/4 剛好是 1 個整體，再加 1/4" },
  { title: "2/6 = ?/3", bars: [{ n: 2, d: 6, label: "2/6" }, { n: 1, d: 3, label: "1/3" }], note: "兩條一樣長，就是等值分數" },
  { title: "3/5 和 4/5", bars: [{ n: 3, d: 5, label: "3/5" }, { n: 4, d: 5, label: "4/5" }], note: "分母相同，分子越大，分數越大" }
];

let info = { kind: "", library: "等待 H5P 載入…", title: "", pages: [] };
let page = { index: -1, total: 0, label: "" };
const pageResult = {};          // 第幾頁 → 'ok' / 'ng'
let tabs = [], buttons = [];
let grow = 0;                   // 0→1：圖形填滿動畫
let shake = 0;                  // 答錯時的抖動力道
let flash = 0;                  // 答對時的閃光

function setup() {
  const holder = document.getElementById("p5-holder");
  createCanvas(holder.clientWidth || 400, 420).parent(holder);
  textFont("sans-serif");

  H5PBridge.on("ready", d => { info = d; });
  H5PBridge.on("page", p => { page = p; grow = 0; shake = 0; flash = 0; });
  H5PBridge.on("answer", r => {
    if (page.index >= 0) pageResult[page.index] = r.correct ? "ok" : "ng";
    if (r.correct) flash = 1; else shake = 1;
  });
}

function windowResized() {
  const holder = document.getElementById("p5-holder");
  resizeCanvas(holder.clientWidth || 400, 420);
}

function draw() {
  background(250, 251, 255);
  grow = min(1, grow + 0.03);
  shake *= 0.92; flash *= 0.94;
  drawHeader();
  drawTabs();
  drawFraction();
  drawScore();
  drawButtons();
}

function drawHeader() {
  noStroke(); fill(31, 59, 87); rect(0, 0, width, 54);
  fill(255); textSize(16); textAlign(LEFT, CENTER);
  text(KIND_NAME[info.kind] ? `${KIND_NAME[info.kind]}（${info.library}）` : info.library, 14, 18);
  fill(190, 210, 230); textSize(13);
  text(page.index >= 0 ? `目前：${page.label}` : "還沒有分頁資訊", 14, 38);
}

function drawTabs() {
  tabs = [];
  const n = info.pages.length;
  if (!n) return;
  const w = min(110, (width - 20) / n - 6);
  info.pages.forEach((label, i) => {
    const x = 10 + i * (w + 6), y = 64, h = 34;
    const cur = i === page.index;
    stroke(cur ? color(31, 59, 87) : 200); strokeWeight(cur ? 2 : 1);
    fill(pageResult[i] === "ok" ? color(214, 245, 226) : pageResult[i] === "ng" ? color(255, 224, 228) : cur ? color(232, 240, 250) : 255);
    rect(x, y, w, h, 6);
    noStroke(); fill(40); textSize(12); textAlign(CENTER, CENTER);
    text(fitText(label, w), x + w / 2, y + h / 2);
    tabs.push({ x, y, w, h, i });
  });
}

/* ---------- 分數圖：依 H5P 目前的頁畫出來 ---------- */
function drawFraction() {
  const f = FRAC[page.index];
  const top = 110, bottom = height - 62;
  if (!f) {
    noStroke(); fill(120); textAlign(CENTER, CENTER); textSize(14);
    text(info.kind === "qs" ? "按下左邊的「開始作答」，\n這裡會畫出每一題的分數圖" : "等待 H5P 換頁…", width / 2, (top + bottom) / 2);
    return;
  }
  const res = pageResult[page.index];
  const base = res === "ok" ? color(46, 170, 100) : res === "ng" ? color(230, 70, 90) : color(79, 140, 230);
  const dx = sin(frameCount * 0.9) * 8 * shake;            // 答錯時左右抖動

  push(); translate(dx, 0);
  noStroke(); fill(31, 59, 87); textAlign(CENTER, TOP); textSize(16);
  text(f.title, width / 2, top);

  if (f.bars) {
    const bw = width - 60, bh = 34, gap = 22;
    const y0 = top + 38;
    f.bars.forEach((b, k) => {
      const y = y0 + k * (bh + gap + 14);
      const cell = bw / b.d;
      for (let i = 0; i < b.d; i++) {
        const filled = i < b.n * min(1, grow * 1.2);
        stroke(31, 59, 87); strokeWeight(1.5);
        fill(filled ? base : 255);
        rect(30 + i * cell, y, cell, bh);
      }
      noStroke(); fill(31, 59, 87); textAlign(LEFT, TOP); textSize(13);
      text(b.label, 30, y + bh + 3);
    });
  } else if (f.pie) {
    const d = min(width - 60, bottom - top - 70, 150), cx = width / 2, cy = top + 34 + d / 2;
    const p = f.pie;
    stroke(31, 59, 87); strokeWeight(1.5); fill(255); circle(cx, cy, d);
    const slice = TWO_PI / p.d;
    for (let i = 0; i < p.d; i++) {
      if (i < p.n * min(1, grow * 1.2)) { fill(base); arc(cx, cy, d, d, -HALF_PI + i * slice, -HALF_PI + (i + 1) * slice, PIE); }
    }
    stroke(31, 59, 87); strokeWeight(1);
    for (let i = 0; i < p.d; i++) {
      const a = -HALF_PI + i * slice;
      line(cx, cy, cx + cos(a) * d / 2, cy + sin(a) * d / 2);
    }
    noStroke(); fill(31, 59, 87); textAlign(CENTER, TOP); textSize(13);
    text(p.label, cx, cy + d / 2 + 6);
  }
  pop_note(f, res);
  pop();

  if (flash > 0.02) {                                         // 答對時畫面閃一下
    noStroke(); fill(255, 255, 255, 140 * flash); rect(0, top, width, bottom - top);
  }
}

function pop_note(f, res) {
  const y = height - 92;
  noStroke(); textAlign(CENTER, CENTER); textSize(13);
  fill(res === "ok" ? color(30, 138, 80) : res === "ng" ? color(200, 40, 60) : color(90));
  text(res === "ok" ? "答對了！" + f.note : res === "ng" ? "再想一想：" + f.note : f.note, 12, y - 4, width - 24, 24);
}

function drawScore() {
  const s = H5PBridge.score();
  const cx = width - 44, cy = height - 32, d = 44;
  noFill(); stroke(230); strokeWeight(6); circle(cx, cy, d);
  if (s.max) { stroke(255, 176, 32); arc(cx, cy, d, d, -HALF_PI, -HALF_PI + TWO_PI * s.score / s.max); }
  noStroke(); fill(40); textAlign(CENTER, CENTER); textSize(11);
  text(`${s.score}/${s.max}`, cx, cy);
}

function drawButtons() {
  buttons = [
    { label: "重新作答", fn: () => { H5PBridge.reset(); for (const k in pageResult) delete pageResult[k]; grow = 0; } },
    { label: "顯示答案", fn: () => H5PBridge.showSolutions() }
  ];
  buttons.forEach((b, i) => {
    b.x = 14 + i * 110; b.y = height - 50; b.w = 100; b.h = 36;
    const hover = mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h;
    noStroke(); fill(hover ? color(45, 85, 125) : color(31, 59, 87)); rect(b.x, b.y, b.w, b.h, 8);
    fill(255); textSize(14); textAlign(CENTER, CENTER); text(b.label, b.x + b.w / 2, b.y + b.h / 2);
  });
}

function mousePressed() {
  for (const t of tabs) if (inside(t)) return H5PBridge.goTo(t.i);
  for (const b of buttons) if (inside(b)) return b.fn();
}
const inside = r => mouseX > r.x && mouseX < r.x + r.w && mouseY > r.y && mouseY < r.y + r.h;

function fitText(s, w) {
  s = String(s || "");
  if (textWidth(s) <= w - 10) return s;
  while (s.length > 1 && textWidth(s + "…") > w - 10) s = s.slice(0, -1);
  return s + "…";
}
