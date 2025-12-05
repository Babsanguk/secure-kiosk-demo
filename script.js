// --- 1. 설정 및 상태 변수 ---
let currentInput = ""; // 실제 입력된 값 저장
const MAX_LENGTH = 13; // 주민번호 길이 제한
const displayField = document.getElementById('display-field');
const securityToggle = document.getElementById('security-toggle');
const keys = document.querySelectorAll('.key-btn');

// --- 2. 시간 업데이트 (UI 요소) ---
function updateTime() {
    const now = new Date();
    document.getElementById('date-str').textContent = now.toLocaleDateString('ko-KR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    document.getElementById('time-str').textContent = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
}
setInterval(updateTime, 1000);
updateTime();

// --- 3. 이벤트 리스너 등록 ---
keys.forEach(key => {
    // 마우스 클릭 및 터치 이벤트 처리
    key.addEventListener('mousedown', (e) => handleKeyPress(e, key));
    key.addEventListener('touchstart', (e) => {
        e.preventDefault(); // 모바일 터치 시 더블 클릭 방지
        handleKeyPress(e, key);
    });
});

// --- 4. 키 입력 처리 로직 ---
function handleKeyPress(event, keyElement) {
    const keyValue = keyElement.getAttribute('data-key');
    const isSecureMode = securityToggle.checked;

    // 1) 기능 키 처리
    if (keyValue === 'clear') {
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
        return;
    }
    if (keyValue === 'submit') {
        if (currentInput.length === 0) alert("번호를 입력해주세요.");
        else {
            alert(`[전송 완료]\n실제 전송된 데이터: ${currentInput}\n(외부에서는 무엇을 입력했는지 알 수 없습니다)`);
            currentInput = "";
            updateDisplay();
        }
        return;
    }

    // 2) 숫자 키 처리
    if (currentInput.length < MAX_LENGTH) {
        currentInput += keyValue;
        updateDisplay();

        // ★ 핵심: 보안 모드가 켜져있으면 가짜 버튼 효과 발동
        if (isSecureMode) {
            triggerDecoyEffect(keyElement);
        }
    }
}

// --- 5. 디코이(미끼) 효과 구현 함수 ---
function triggerDecoyEffect(realKeyElement) {
    // 전체 숫자 버튼(0~9)만 대상 (기능키 제외)
    const numberKeys = Array.from(document.querySelectorAll('.key-btn:not(.action-btn)'));
    
    // 현재 눌린 진짜 버튼을 제외한 나머지 버튼 리스트 생성
    const candidates = numberKeys.filter(btn => btn !== realKeyElement);

    // 무작위로 2개 ~ 3개의 가짜 버튼 선택
    const decoyCount = Math.floor(Math.random() * 2) + 2; // 2 or 3
    const decoys = [];
    
    for (let i = 0; i < decoyCount; i++) {
        if (candidates.length === 0) break;
        const randomIndex = Math.floor(Math.random() * candidates.length);
        decoys.push(candidates[randomIndex]);
        candidates.splice(randomIndex, 1); // 중복 선택 방지
    }

    // 가짜 버튼들에 '눌림 효과' 클래스 적용
    decoys.forEach(decoyBtn => {
        decoyBtn.classList.add('fake-active');
    });

    // 150ms 후에 효과 제거 (사용자가 누르는 시간과 비슷하게 맞춤)
    setTimeout(() => {
        decoys.forEach(decoyBtn => {
            decoyBtn.classList.remove('fake-active');
        });
    }, 150);
}

// --- 6. 화면 표시 업데이트 (마스킹 처리) ---
function updateDisplay() {
    if (currentInput.length === 0) {
        displayField.innerHTML = '<span class="placeholder">번호를 입력하세요</span>';
        return;
    }

    // 화면에도 숫자를 그대로 보여주지 않고 마스킹 처리하여 보안 강화
    // 예: 마지막 입력만 잠시 보여주고 나머지는 * 처리
    let maskedStr = "";
    for (let i = 0; i < currentInput.length; i++) {
        // 실제로는 전체를 *로 보여주거나, 마지막 글자만 1초 뒤에 *로 바뀌는 로직을 쓰기도 함
        // 여기서는 보안 강조를 위해 입력 즉시 '*'로 표시 (가장 안전)
        maskedStr += "●"; 
    }
    displayField.textContent = maskedStr;
}