# 🏥 Secure Keypad Kiosk Demo (Anti-Shoulder Surfing)

> **숄더 서핑(Shoulder Surfing) 방지를 위한 디코이(Decoy) 입력 키오스크 시뮬레이션** > HTML/CSS/JS 기반의 병원 도착 확인 키오스크 UI 및 보안 로직 구현

![Project Status](https://img.shields.io/badge/Status-Prototype-blue)
![Language](https://img.shields.io/badge/Language-HTML_CSS_JS-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## 📖 프로젝트 개요 (Overview)
병원이나 관공서 등 공공장소에 비치된 키오스크에서 개인정보(주민등록번호 등)를 입력할 때, 뒤에 서 있는 사람들에게 입력값이 노출되는 **숄더 서핑(Shoulder Surfing)** 보안 위협이 존재합니다.

이 프로젝트는 실제 의료원 키오스크 UI를 웹 표준 기술로 정밀하게 모사(Clone)하고, **시각적 난독화(Visual Obfuscation)** 기법을 적용하여 제3자가 사용자의 실제 입력값을 파악하기 어렵게 만드는 **'안심 보안 모드'**를 제안 및 구현한 프로토타입입니다.


## ✨ 주요 기능 (Key Features)

1.  **UI/UX 정밀 구현 (Pixel Perfect)**
    * Flexbox와 Grid Layout을 활용하여 실제 키오스크 화면 비율과 디자인을 완벽하게 복원.
    * 반응형 디자인 및 터치 인터페이스 고려.

2.  **안심 보안 모드 (Decoy Input Logic)**
    * 사용자가 특정 키를 누를 때, 시스템이 무작위로 선택한 2~3개의 다른 키(Decoy)에도 동시에 '눌림 효과'를 부여.
    * 사용자는 촉각/위치 감각으로 본인의 입력을 알 수 있지만, 시각 정보에 의존하는 제3자는 실제 입력을 구분하기 어려움.

3.  **데이터 마스킹 (Masking)**
    * 입력된 데이터는 화면에 노출되지 않도록 즉시 마스킹(`●`) 처리.


## 📂 디렉토리 구조 (Directory Structure)

```bash
.
├── index.html      # 메인 UI 구조
├── style.css       # 스타일 및 애니메이션 (Fake Active 효과 포함)
├── script.js       # 디코이 알고리즘 및 이벤트 처리 로직
└── README.md       # 프로젝트 문서