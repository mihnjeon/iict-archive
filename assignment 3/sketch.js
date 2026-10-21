// 음료 위치와 색
let drinks = [
  { x: 105, y: 70,  drinkColor: [235, 85, 85] },
  { x: 155, y: 70,  drinkColor: [250, 185, 65] },
  { x: 205, y: 70,  drinkColor: [85, 175, 120] },
  { x: 105, y: 145, drinkColor: [95, 145, 230] },
  { x: 155, y: 145, drinkColor: [210, 100, 180] },
  { x: 205, y: 145, drinkColor: [240, 130, 65] }
];

// 버튼 크기
let buttonW = 34;
let buttonH = 18;

// 남은 음료 수
let drinkCount = 5;

// 배출 중인 음료의 상태
let isDropping = false;
let drinkDispensed = false;
let fallingX = 0;
let fallingY = 0;
let fallingColor = [85, 175, 120];
let fallingSpeed = 0;

// 현재 켜진 버튼 번호
let activeButton = -1;
let message = "";

function setup() {
  createCanvas(400, 500);
}

function draw() {
  background(245, 240, 225);

  drawVendingMachine();
  drawDrinksAndButtons();
  drawDispenser();
  drawFallingDrink();
  drawInstructions();
}

// 자판기 본체와 남은 음료 수
function drawVendingMachine() {
  fill(65, 83, 110);
  stroke(35, 45, 65);
  strokeWeight(3);
  rect(25, 10, 350, 455, 18);

  // 음료 진열 창
  fill(220, 235, 240);
  stroke(35, 45, 65);
  strokeWeight(2);
  rect(45, 35, 230, 205, 8);

  // 남은 음료 수
  noStroke();
  fill(255);
  textAlign(LEFT, CENTER);
  textSize(15);
  text("남은 음료: " + drinkCount, 48, 260);

  // 자판기 이름
  textAlign(CENTER, CENTER);
  textSize(18);
  text("DRINK", 200, 15);
}

// 음료와 각 음료 아래의 버튼
function drawDrinksAndButtons() {
  for (let i = 0; i < drinks.length; i++) {
    let drink = drinks[i];

    drawCan(drink.x, drink.y, drink.drinkColor);

    let buttonX = drink.x - 3;
    let buttonY = drink.y + 52;
    let hovering = isMouseOverDrinkButton(drink);

    let currentW = buttonW;
    let currentH = buttonH;

    // 마우스를 올리면 버튼이 커짐
    if (hovering) {
      currentW = buttonW + 8;
      currentH = buttonH + 6;
    }

    // 클릭한 버튼: 쨍한 빨간색
    if (activeButton === i) {
      fill(255, 20, 25);
      stroke(255, 100, 100);
      strokeWeight(2);
    }
    // 마우스를 올린 버튼: 밝은 검붉은색
    else if (hovering) {
      fill(165, 40, 50);
      stroke(220, 100, 100);
      strokeWeight(2);
    }
    // 기본 버튼: 어두운 검붉은색
    else {
      fill(105, 20, 30);
      stroke(55, 10, 15);
      strokeWeight(1);
    }

    // 버튼의 중심을 기준으로 크기가 바뀌게 그림
    rect(
      buttonX + buttonW / 2 - currentW / 2,
      buttonY + buttonH / 2 - currentH / 2,
      currentW,
      currentH,
      4
    );
  }
}

// 캔 모양
function drawCan(x, y, canColor) {
  fill(canColor[0], canColor[1], canColor[2]);
  stroke(60);
  strokeWeight(1);
  rect(x, y, 28, 48, 6);

  // 캔 윗부분
  fill(220);
  ellipse(x + 14, y + 3, 24, 6);

  // 캔 가운데 장식
  noStroke();
  fill(255);
  rect(x + 5, y + 18, 18, 10, 3);
}

// 음료 배출구
function drawDispenser() {
  fill(30, 38, 50);
  stroke(20);
  strokeWeight(2);
  rect(105, 305, 190, 75, 8);

  noStroke();
  fill(15, 20, 28);
  rect(125, 315, 150, 55, 5);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(12);
  text("음료 배출구", 200, 390);
}

// 선택한 음료가 떨어지고, 도착한 뒤에는 계속 보이게 함
function drawFallingDrink() {
  if (isDropping) {
    drawCan(fallingX, fallingY, fallingColor);

    fallingY = fallingY + fallingSpeed;
    fallingSpeed = fallingSpeed + 0.2;

    // 음료가 배출구에 도착하면 그 자리에 멈춤
    if (fallingY >= 320) {
      fallingY = 320;
      isDropping = false;
      drinkDispensed = true;
      activeButton = -1;
      message = "음료가 나왔어요!";
    }
  } else if (drinkDispensed) {
    // 배출된 음료를 화면에 계속 표시
    drawCan(fallingX, fallingY, fallingColor);
  }

  if (message !== "") {
    noStroke();
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(14);
    text(message, 200, 420);
  }
}

// 마우스가 음료 버튼 위에 있는지 확인
function isMouseOverDrinkButton(drink) {
  let buttonX = drink.x - 3;
  let buttonY = drink.y + 52;

  return (
    mouseX > buttonX &&
    mouseX < buttonX + buttonW &&
    mouseY > buttonY &&
    mouseY < buttonY + buttonH
  );
}

// 음료 버튼을 클릭했을 때
function mousePressed() {
  // 음료가 떨어지는 중이거나 음료가 없으면 작동하지 않음
  if (isDropping || drinkCount <= 0) {
    return;
  }

  for (let i = 0; i < drinks.length; i++) {
    let drink = drinks[i];

    if (isMouseOverDrinkButton(drink)) {
      activeButton = i;

      // 클릭한 버튼에 해당하는 음료의 위치와 색 지정
      fallingX = drink.x;
      fallingY = 250;
      fallingColor = drink.drinkColor;
      fallingSpeed = 1;

      isDropping = true;
      drinkDispensed = false;
      drinkCount = drinkCount - 1;
      message = "";
      return;
    }
  }
}

// R 키를 누르면 처음 상태로 초기화
function keyPressed() {
  if (key === "r" || key === "R") {
    drinkCount = 5;

    isDropping = false;
    drinkDispensed = false;
    fallingX = 0;
    fallingY = 0;
    fallingSpeed = 0;

    activeButton = -1;
    message = "";
  }
}

// 화면 아래 안내 문구
function drawInstructions() {
  noStroke();
  fill(50);
  textAlign(CENTER, CENTER);
  textSize(11);
  text("음료 아래 버튼을 클릭하세요  |  R 키: 처음으로", 200, 485);
}