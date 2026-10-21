function setup() {
createCanvas(700,1000);
}

function draw() {
// 1. 배경
background(45, 45, 45);

// 2. 천장 - 갈색 곡선
noFill();
// 첫 번째 천장-오른쪽
stroke(150, 108, 74);
strokeWeight(28);
arc(350, 100, 760, 420, 10, 170);

// 두 번째 천장
stroke(116, 83, 60);
strokeWeight(25);
ellipse(350, 130, 620, 330);

// 세 번째 천장
stroke(120,80,80,170);
strokeWeight(25);
ellipse(350, 130, 810, 430);

// 3. 천장의 흰색 조명
// 위에서 감싸고 오른쪽 아래가 끊긴 느낌
stroke(245, 235, 215);
strokeWeight(8);
arc(350, 80, 850, 470, 15, 165);
arc(350, 110, 600, 330, 20, 160);
arc(350, 135, 410, 220, 115, 225);

noFill();
stroke(150, 108, 74);
strokeWeight(10);
arc(350, 125, 260, 145, 150, 350);

stroke(170, 125, 85,70);
strokeWeight(10);
arc(350, 125, 220, 100, 190, 350);

// 중앙 작은 조명
fill(245, 235, 215, 100);
noStroke();
ellipse(350, 130, 100, 50);
 
// 4. 천장에 직선 구조 추가
stroke(210, 180, 140,200);
strokeWeight(2);
line(350, 130, 200, 450);
line(350, 130, 240, 800);
line(350, 130, 560, 400);
line(350, 130, 550, 900);
line(350, 130, 420, 550);

//천장에 원 추가
noStroke();
fill(245, 235, 215);
ellipse(70, 120, 16, 9);
ellipse(190, 175, 14, 8);
ellipse(520, 140, 15, 8);
ellipse(610, 190, 16, 9);

// 5. 큰 조명 1 - 청록색
push();
translate(370,410);
rotate();

noFill();
stroke(0,105,120);
strokeWeight(30);
ellipse(0,0,380,180);
pop();

// 6. 큰 조명 2 - 하늘색
push();
translate(380, 475);
rotate(160);

noFill();
stroke(80, 140, 210);
strokeWeight(28);
ellipse(0, 0, 330, 145);
pop();

// 7. 큰 조명 3 - 파란색
push();
translate(400, 560);
rotate(60);

noFill();
stroke(170, 215, 245,230);
strokeWeight(28);
ellipse(0, 0, 280,120);
pop();

//8.파동1
push();
translate(250,790);
rotate(60);
noFill();

stroke(160, 210, 255, 220);
strokeWeight(8);
arc(0, 0, 180, 100, 20, 160);
arc(0, 0, 220, 135, 10, 170);
arc(0, 0, 270, 170, 0, 180);

arc(0, 0, 180, 100, 200, 340);
arc(0, 0, 220, 135, 190, 350);
arc(0, 0, 270, 170, 180, 360);

// 다른 색 arc 추가
stroke(70, 120, 220, 160);
strokeWeight(8);
arc(0, 0, 310, 190, 270, 60);

stroke(60, 180, 220, 100);
strokeWeight(8);
arc(0, 0, 330, 235, 60, 110);

// 가운데
stroke(190, 220, 255);
strokeWeight(3);
ellipse(0, 0, 100, 45);
pop();

// 10. 아래쪽 파동2
push();
translate(550, 920);
rotate(-10);
noFill();

// 안쪽
stroke(145, 180, 245, 200);
strokeWeight(5);
ellipse(0, 0, 110, 50);

// 파동 1
stroke(110, 150, 240, 190);
strokeWeight(7);
arc(0, 0, 180, 110, 20, 150);
arc(0, 0, 180, 110, 200, 330);

// 파동 2
stroke(75, 120, 220, 150);
arc(0, 0, 240, 160, 15, 145);
arc(0, 0, 240, 160, 200, 335);

// 파동 3 - 투명도 더 낮게
stroke(100, 90, 210, 100);
arc(0, 0, 300, 210, 10, 140);
arc(0, 0, 300, 210, 205, 340);
// 바깥쪽 큰 arc
stroke(55, 100, 200, 160);
strokeWeight(7);
arc(0, 0, 340, 240, 200, 280);
arc(0, 0, 360, 255, 20, 110);

stroke(95, 85, 210, 120);
strokeWeight(7);
arc(0, 0, 390, 280, 190, 260);
arc(0, 0, 410, 300, 30, 120);

stroke(130, 110, 230, 90);
strokeWeight(5);
arc(0, 0, 450, 330, 200, 250);
arc(0, 0, 470, 340, 40, 100);
pop();
}