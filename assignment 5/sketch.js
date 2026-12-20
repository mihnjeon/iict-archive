let heatTable;
let years = [];
let selectedIndex = -1;
let selectedPoint = null;
let startedAt = 0;

const W = 920;
const H = 850;
const chart = { x: W / 2, y: 472, inner: 78, maxR: 302 };

function preload() {
  heatTable = loadTable("heatwave_2010_2025.csv", "csv", "header");
}

function setup() {
  const canvas = createCanvas(W, H);
  canvas.parent("app");
  pixelDensity(1);
  textFont("Arial");
  if (heatTable) {
    for (let i = 0; i < heatTable.getRowCount(); i++) {
      const year = Number(heatTable.getString(i, "year"));
      const days = Number(heatTable.getString(i, "summer_heatwave_days"));
      const avgMax = Number(heatTable.getString(i, "summer_avg_max_temp_c"));
      if (Number.isFinite(year) && Number.isFinite(days) && Number.isFinite(avgMax)) {
        years.push({ year, days, avgMax });
      }
    }
  }
  startedAt = millis();
}

function draw() {
  background("#ffffff");
  drawHeading();
  drawLegend();
  drawRadialChart();
  if (selectedIndex>=0) drawSelectedPopup(years[selectedIndex]);
}

function drawHeading() {
  noStroke();
  fill("#222222");
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(30);
  text("2010–2025년 여름철 폭염 일수 비교", 42, 36);
  textStyle(NORMAL);
}

function drawLegend() {
  textAlign(RIGHT, CENTER);
  textSize(12);
  fill("#555555");
  text("폭염일수  적음", 250, 108);
  noStroke();
  const colors = ["#f3d991", "#efaa63", "#e87842", "#b8442d"];
  for (let i = 0; i < colors.length; i++) {
    fill(colors[i]);
    circle(270 + i * 22, 108, 12);
  }
  fill("#555555");
  textAlign(LEFT, CENTER);
  text("많음", 365, 108);
}

function radiusFor(days) {
  return map(days, 0, 32, chart.inner + 18, chart.maxR, true);
}

function rayHalfWidth(days, step) {
  return step * map(days, 0, 32, 0.48, 0.495, true);
}

function drawRadialChart() {
  if (!years.length) {
    fill("#333333");
    textAlign(CENTER, CENTER);
    text("CSV를 불러오지 못했어요.", W / 2, chart.y);
    return;
  }

  // Reference rings mark 10, 20, and 30 average heatwave days.
  for (const days of [10, 20, 30]) {
    const r = radiusFor(days);
    noFill();
    stroke("#dedede");
    strokeWeight(1);
    circle(chart.x, chart.y, r * 2);
    noStroke();
    fill("#666666");
    textAlign(LEFT, CENTER);
    textSize(11);
    text(`${days}일`, chart.x + 5, chart.y - r + 3);
  }

  const step = TWO_PI / years.length;
  for (let i = 0; i < years.length; i++) {
    const d = years[i];
    const angle = -HALF_PI + (i-2) * step;
    const targetR = radiusFor(d.days);
    const progress = constrain((millis() - startedAt - i * 35) / 650, 0, 1);
    const eased = 1 - pow(1 - progress, 3);
    const r = chart.inner + (targetR - chart.inner) * eased;
    const half = rayHalfWidth(d.days, step);
    const isSelected = selectedIndex === i;
    const col = heatColor(d.days);

    // A ray is a simple triangle: wide at the sun, pointed toward the outside.
    push();
    translate(chart.x, chart.y);
    rotate(angle+HALF_PI);
    noStroke();
    fill(isSelected ? lerpColor(color(col), color("#6b2f24"), 0.15) : col);
    beginShape();
    vertex(-sin(half) * chart.inner, -cos(half) * chart.inner);
    vertex(0, -r);
    vertex(sin(half) * chart.inner, -cos(half) * chart.inner);
    endShape(CLOSE);
    if (isSelected) {
      noFill();
      stroke("#6b2f24");
      strokeWeight(2.5);
      beginShape();
      vertex(-sin(half) * chart.inner, -cos(half) * chart.inner);
      vertex(0, -r);
      vertex(sin(half) * chart.inner, -cos(half) * chart.inner);
      endShape(CLOSE);
    }
    pop();

    const labelR = chart.maxR + 29;
    const lx = chart.x + cos(angle) * labelR;
    const ly = chart.y + sin(angle) * labelR;
    noStroke();
    fill(isSelected ? "#8d3924" : "#333333");
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(isSelected ? 16 : 15);
    text(String(d.year), lx, ly);
    textStyle(NORMAL);
  }

  // Sun center joins the triangle bases.
  noStroke();
  fill("#e88525");
  circle(chart.x, chart.y, 164);
  fill("#f5b52e");
  circle(chart.x, chart.y, 150);
  noFill();
  stroke("#9a4b22");
  strokeWeight(2);
  circle(chart.x, chart.y, 150);
  noStroke();
}

function hitRay(mx, my, angle, r, step, days) {
  const dx = mx - chart.x;
  const dy = my - chart.y;
  const distance = sqrt(dx * dx + dy * dy);

  if (distance < chart.inner - 8 || distance > r + 5) return false;

  // 삼각형을 그릴 때 기준으로 삼은 위쪽 방향과 같은 각도로 계산
  let a = atan2(dy,dx) - angle;

  while (a > PI) a -= TWO_PI;
  while (a < -PI) a += TWO_PI;

  return abs(a) < rayHalfWidth(days, step);
}

function heatColor(days) {
  if (days < 8) return "#f0d88e";
  if (days < 14) return "#efa45f";
  if (days < 22) return "#e87542";
  return "#b8442d";
}

function drawSelectedPopup(d) {
  const boxW = 286;
  const boxH = 112;
  let x = selectedPoint.x + 16;
  let y = selectedPoint.y - 28;
  if (x + boxW > W - 12) x = selectedPoint.x - boxW - 16;
  if (y + boxH > H - 12) y = selectedPoint.y - boxH - 16;
  x = constrain(x, 12, W - boxW - 12);
  y = constrain(y, 126, H - boxH - 12);

  noStroke();
  fill("#171717");
  rect(x, y, boxW, boxH, 10);
  fill("#ffffff");
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(15);
  text(`${d.year}년 여름`, x + 14, y + 11);
  textStyle(NORMAL);
  textSize(12);
  text(`여름철 평균 최고기온  ${d.avgMax.toFixed(1)}°C`, x + 14, y + 37);
  text(`전국 평균 폭염일수  ${d.days.toFixed(1)}일`, x + 14, y + 57);
}

function mousePressed() {
  const step = TWO_PI / years.length;
  for (let i = 0; i < years.length; i++) {
    const d = years[i];
    const angle = -HALF_PI + (i-2) * step;
    if (hitRay(mouseX, mouseY, angle, radiusFor(d.days) + 5, step, d.days)) {
      selectedIndex = i;
      selectedPoint = { x: mouseX, y: mouseY };
      return;
    }
  }
}