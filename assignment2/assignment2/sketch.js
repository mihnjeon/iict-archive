// 첫 번째 불꽃
let firework1X;
let firework1Y;
let firework1Size;
let firework1R;
let firework1G;
let firework1B;

// 두 번째 불꽃
let firework2X;
let firework2Y;
let firework2Size;
let firework2R;
let firework2G;
let firework2B;

// 세 번째 불꽃
let firework3X;
let firework3Y;
let firework3Size;
let firework3R;
let firework3G;
let firework3B;

function setup() {
createCanvas(1000, 700);

// 처음 불꽃 조합 만들기
createNewScene();

// 클릭할 때만 새 화면을 그림
noLoop();
}

function draw() {
// 배경과 강
background(42, 42, 45);
noStroke();
fill(5, 61, 122);
rect(0, 585,1000,200);

//다리
stroke(190, 135, 255);
strokeWeight(3);

// 다리 상판
line(0, 545, 1000, 545);
line(0, 565, 1000, 565);

// 다리 기둥
strokeWeight(12);
line(165, 390, 165, 620);
line(835, 390, 835, 620);

// 기둥 아래 받침
strokeWeight(8);
line(140, 620, 190, 620);
line(810, 620, 860, 620);

// 다리 케이블
strokeWeight(2);
line(0, 475, 165, 390);
line(165, 390, 500, 520);
line(500, 520, 835, 390);
line(835, 390, 1000, 495);

// 케이블 세로줄
line(35, 460, 35, 545);
line(70, 440, 70, 545);
line(115, 420, 115, 545);
line(200, 410, 200, 545);
line(240, 425, 240, 545);
line(280, 442, 280, 545);
line(320, 458, 320, 545);
line(360, 474, 360, 545);
line(400, 490, 400, 545);
line(450, 506, 450, 545);
line(500, 520, 500, 545);

line(550, 506, 550, 545);
line(600, 490, 600, 545);
line(640, 474, 640, 545);
line(680, 458, 680, 545);
line(720, 442, 720, 545);
line(760, 425, 760, 545);
line(800, 410, 800, 545);
line(885, 430, 885, 545);
line(930, 455, 930, 545);
line(970, 485, 970, 545);

// 불꽃 세 개 그리기
drawFirework(firework1X,firework1Y,firework1Size, 
firework1R,firework1G,firework1B);

drawFirework(firework2X,firework2Y,firework2Size,
firework2R,firework2G,firework2B);

drawFirework(firework3X,firework3Y,firework3Size,
firework3R,firework3G,firework3B);
}

// 불꽃 하나를 만드는 함수
function drawFirework(x, y, size, r, g, b) {
let lineNumber = 42;

// 중심에서 선 42개를 원형으로 퍼뜨림
for (let lineindex = 0; lineindex < lineNumber; lineindex++) {
let angle = TWO_PI / lineNumber * lineindex;

// 선마다 길이가 약간씩 다름
let lineLength = random(size * 0.75, size);

// 선 끝점의 x, y 위치 계산
let endX = x + cos(angle) * lineLength;
let endY = y + sin(angle) * lineLength;

stroke(r, g, b);
strokeWeight(random(0.6, 4.5));
line(x, y, endX, endY);
}

// 불꽃 주변의 잔광 점
noStroke();

for (let dotNumber = 0; dotNumber < 22; dotNumber++) {
let dotAngle = random(TWO_PI);
let dotDistance = random(size * 0.7, size * 1.85);

let dotX = x + cos(dotAngle) * dotDistance;
let dotY = y + sin(dotAngle) * dotDistance;

fill(r, g, b);
circle(dotX, dotY, random(2, 5));
}

// 불꽃의 밝은 중심
fill(255);
circle(x, y, 13);
}

// 클릭할 때마다 새로운 랜덤 장면 생성
function mousePressed() {
createNewScene();
redraw();
}

// 불꽃의 위치·크기·색을 랜덤으로 다시 정하는 함수
function createNewScene() {
firework1X = random(140, 400);
firework1Y = random(110, 320);
firework1Size = random(65, 120);
firework1R = random(170, 255);
firework1G = random(150, 230);
firework1B = random(40, 120);

firework2X = random(370, 630);
firework2Y = random(90, 300);
firework2Size = random(65, 125);
firework2R = random(200, 255);
firework2G = random(60, 180);
firework2B = random(100, 210);

firework3X = random(650, 860);
firework3Y = random(110, 320);
firework3Size = random(65, 120);
firework3R = random(50, 150);
firework3G = random(160, 230);
firework3B = random(200, 255);
}