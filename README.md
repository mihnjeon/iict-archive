# Project Archive

전민의 **2026-2 정보문화기술입문** 개인 과제 포트폴리오입니다. p5.js로 그린 이미지, 무작위로 바뀌는 장면, 입력에 반응하는 자판기, CSV 데이터 시각화까지 네 작품을 모았습니다.

## 과제

| 과제 | 작품과 인터랙션 | 실행 | 보고서 |
| --- | --- | --- | --- |
| Assignment 01: Photo | **콘서트홀 천장 조명 그리기** · 곡선과 타원을 활용하여 천장 조명과 파동을 표현했습니다. | [프로젝트 실행](./assignment1/index.html) | [웹 보고서](./assignment1/report.html) · [Markdown](./assignment1/report.md) |
| Assignment 02: Random | **한강 불꽃놀이 축제** · 한강의 야경을 배경으로, 화면을 클릭할 때마다 불꽃의 위치, 크기, 색상이 무작위로 변하도록 구현했습니다. | [프로젝트 실행](./assignment2/index.html) | [웹 보고서](./assignment2/report.html) · [Markdown](./assignment2/report.md) |
| Assignment 03: Button | **음료 자판기** · 버튼을 누르면 고른 음료가 배출구로 떨어지고 남은 수량이 줄어듭니다. | [프로젝트 실행](./assignment%203/index.html) | [웹 보고서](./assignment%203/report.html) · [Markdown](./assignment%203/report.md) |
| Assignment 05: Data Visualization | **2010–2025년 여름철 폭염 일수 비교** · 태양 모양 차트에서 광선을 클릭하면 해당 연도의 폭염 일수와 기온을 볼 수 있습니다. | [프로젝트 실행](./assignment%205/index.html) | [웹 보고서](./assignment%205/report.html) · [Markdown](./assignment%205/report.md) |

## 실행

GitHub Pages 또는 Vercel에서 저장소 루트를 배포하면 [포트폴리오 메인 페이지](./index.html)에서 모든 과제를 열 수 있습니다. 로컬에서는 저장소 루트를 정적 HTTP 서버로 열어야 과제 5의 CSV도 브라우저에서 불러올 수 있습니다. Python이 설치되어 있다면 저장소 루트에서 `python -m http.server 8000`을 실행하고 브라우저에서 `http://localhost:8000/`을 엽니다.

## 활용 기술

- **HTML·CSS** · 포트폴리오와 보고서 페이지, 모바일에서 한 열로 전환되는 카드 그리드
- **JavaScript·p5.js** · 캔버스 드로잉, 무작위 값 생성, 마우스·키보드 입력, 방사형 차트 애니메이션
- **CSV** · 과제 5에서 연도별 여름철 전국 평균 폭염 일수와 평균 최고기온을 불러오는 데 사용
- **Markdown·PNG** · 과제 보고서 및 실제 실행 화면 캡처
