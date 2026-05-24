/* ==========================================================================
   온결 프로젝트 (ON-GYEOL PROJECT 2050)
   Strictly Safeguarded Immersive Game Engine (Crash-Proof)
   ========================================================================== */

// 1. Core Simulation State
const gameState = {
  currentDayIndex: 0, // Day 1, 7, 16, 23, 30
  currentDialogueIndex: 0,
  
  // Relationship stats
  bond: 2,
  trust: 12,
  
  // Senior (박순자) Stats
  loneliness: 86,
  credit: 0,
  connections: 0,
  hasTalentCard: false,
  
  // Youth (이준혁) Stats
  stress: 20,
  coin: 0,
  responsibility: 10,
  
  isWaitingForInput: false
};

const daysSeq = [1, 7, 16, 23, 30];

// 2. Dialogue Data Sequence
const dialoguesData = [
  // -------------------- DAY 1 (스마트폰 조율) --------------------
  {
    day: 1,
    brief: "첫 만남. 순자님이 스마트폰 화면 글씨가 너무 작아 카카오톡 메신저를 읽기 힘들어하십니다.",
    steps: [
      { speaker: "박순자 어르신", text: "어이구, 어서 와요 준혁 학생. 우리 집 찾느라 고생 많았지? 골목길이 참 꼬불꼬불하고 복잡해." },
      { speaker: "이준혁 청년", text: "안녕하세요, 할머님! 골목이 고즈넉하고 참 따뜻한 느낌이에요. 오늘 스마트폰 글자 크기 조정하는 법부터 친근하게 도와드릴게요!" },
      { speaker: "박순자 어르신", text: "고마워라... 늙은이가 눈이 침침해져서 자식들이 글을 보내도 찌푸려 읽어야 하고, 답장 한 번 치기가 여간 답답한 게 아니었어. 어떻게 하면 시원하게 보일까?" },
      { speaker: "SYSTEM", text: "순자 할머님과 함께할 스마트폰 조정 및 교류 활동을 아래 제안창에 직접 적어주세요. (예: '스마트폰 글씨를 2배로 키우고 즐겨찾기를 등록해 드렸다')" },
      { speaker: "이준혁 청년", text: "할머님, 여기 설정 창에서 가독성 폰트 기능을 켜고 글씨 크기를 최대로 늘려드렸어요! 어떠신가요?" },
      { speaker: "박순자 어르신", text: "세상에나! 화면이 돋보기 쓴 것처럼 아주 훤하게 잘 보이네! 준혁 학생 덕분에 이제 속이 다 시원해. 정말 똑똑하고 착하구먼." },
      { speaker: "SYSTEM", text: "성공적으로 Day 1 활동을 마무리했습니다. 관계 수치가 업데이트되었습니다. [다음]을 눌러 Day 7로 이동합니다." }
    ]
  },
  
  // -------------------- DAY 7 (Talent Card 획득 및 요리) --------------------
  {
    day: 7,
    brief: "김치전 교환. 순자님이 고마움의 보답으로 준혁이에게 황금 비율 김치전 비법을 교육합니다.",
    steps: [
      { speaker: "박순자 어르신", text: "준혁 학생, 매번 이렇게 늙은이 도와주기만 하니 미안해서 어쩌나. 오늘 내가 기가 막힌 김치전을 좀 부쳐 주려는데, 요리 배워보고 싶다고 했었지?" },
      { speaker: "이준혁 청년", text: "우와, 할머님! 들어오자마자 고소하고 매콤한 냄새가 진동해서 군침이 돌았어요. 할머님의 특별 요리 솜씨가 정말 기대됩니다!" },
      { speaker: "박순자 어르신", text: "우리 어머니 때부터 내려온, 밀가루 적게 넣고 김치 국물로 반죽 간을 맞추는 명품 황금 비법이지. 자, 프라이팬 달구고 뒤집는 타이밍을 잘 보게나." },
      { speaker: "SYSTEM", text: "🍳 박순자 어르신의 노하우가 전수됩니다... (특수 카드 획득 연출 발생)" },
      { speaker: "이준혁 청년", text: "와... 겉은 엄청 바삭바삭하고 속은 쫄깃한 게 제가 살면서 먹어본 김치전 중에 단연 최고예요! 면접 실패하고 우울했던 기분이 다 풀리네요." },
      { speaker: "박순자 어르신", text: "내 음식을 이렇게 맛있게 먹어주고 레시피까지 눈을 반짝이며 받아 적으니 참 보람차네. 외로움이 싹 도망가는 것 같구먼." },
      { speaker: "SYSTEM", text: "성공적으로 Day 7 활동을 마쳤습니다. 박순자 님의 [집밥 기억 카드] 능력이 가동되어 유대 시너지가 대폭 향상되었습니다." }
    ]
  },
  
  // -------------------- DAY 16 (커피와 깊은 속내 대화) --------------------
  {
    day: 16,
    brief: "정서 깊은 대화. 준혁이가 순자님의 믹스커피 설탕 비율을 기억해 오고, 취업 불안을 털어놓습니다.",
    steps: [
      { speaker: "이준혁 청년", text: "할머님! 오늘도 달달한 다방 믹스커피 두 잔 타왔습니다. 설탕은 딱 할머님 취향대로 세 스푼 가득 채웠어요!" },
      { speaker: "박순자 어르신", text: "어이구, 내 식성을 귀신같이 기억해 줬네. 고마워, 준혁 학생... 그런데 오늘따라 준혁이 얼굴이 좀 피곤하고 어두워 보이네. 무슨 고민이라도 있는가?" },
      { speaker: "이준혁 청년", text: "사실... 어제도 최종 서류 합격 단계에서 떨어졌어요. 벌써 다섯 번째라, 제가 세상에 필요 없는 사람인 것 같고 부모님 뵙기도 죄송해서 막막해요." },
      { speaker: "박순자 어르신", text: "무슨 그런 모진 소리를 해. 내 비록 배운 건 없어도 사람 보는 눈은 정확해. 우리 준혁이처럼 예의 바르고 남을 위하는 따뜻한 청년은 어딜 가든 반드시 세상에 환한 등불이 될 게야. 조급해 말게." },
      { speaker: "SYSTEM", text: "준혁의 고뇌를 듣고 두 사람이 정서적 치유를 나눌 후속 교류 활동을 입력창에 적어주세요. (예: '할머님의 옛 위로 이야기를 들으며 조용히 눈물을 훔치고 따뜻하게 안아드렸다')" },
      { speaker: "이준혁 청년", text: "할머님의 인생 경험이 담긴 말씀을 들으니 억눌렸던 눈물이 왈칵 쏟아졌어요... 정말 큰 위로가 되었습니다. 힘을 내서 다시 도전해 볼게요." },
      { speaker: "박순자 어르신", text: "그래, 힘내자구. 이 늙은이가 늘 여기서 준혁이를 위해 기도하고 맛있는 밥 지어 놓을 테니, 언제든 힘들 땐 그냥 쉬러 오게나." },
      { speaker: "SYSTEM", text: "Day 16 정서 교류 완료. 청년의 스트레스가 하락하고 어르신과의 유대 수치가 크게 올라갔습니다." }
    ]
  },
  
  // -------------------- DAY 23 (돌발 위기와 극복) --------------------
  {
    day: 23,
    brief: "돌발 위기 및 회복. 면접 때문에 어르신의 종합병원 동행 약속을 깨뜨린 준혁이가 진심 어린 사과로 신뢰를 회복합니다.",
    steps: [
      { speaker: "SYSTEM", text: "🚨 돌발 상황 연출 발생 (약속 불이행으로 인한 위기 모달이 표시됩니다)" },
      { speaker: "박순자 어르신", text: "그날 눈바람도 차고 허리가 욱신거려서 길가에 주저앉아 준혁이를 기다렸는데... 올 시간이 한참 지나도 안 와서 마음이 조금 헛헛했지. 바쁜 일이 있겠거니 생각했어." },
      { speaker: "이준혁 청년", text: "할머님... 정말 고개 숙여 사죄드립니다. 대기업 최종 면접이 그날 급하게 잡히는 바람에 제 이익만 챙기느라 어르신과의 약속을 가볍게 여겼습니다. 아침 일찍부터 대문 앞에 서서 기다렸어요. 진심으로 죄송합니다." },
      { speaker: "박순자 어르신", text: "어이구, 젊은 사람이 제 갈 길을 찾아가야지! 이 늙은이 병원 데려다주는 게 대수라고. 면접은 꼭 붙어야 할 텐데... 이렇게 아침부터 편지까지 들고 찾아와주니 서운했던 마음이 눈 녹듯 사라졌네." },
      { speaker: "이준혁 청년", text: "너그럽게 용서해 주셔서 감사해요. 다음 병원 예약 날에는 아예 제 차를 대절해서 30분 일찍 대기하고 모시겠습니다!" },
      { speaker: "SYSTEM", text: "진심 어린 사과와 책임감 있는 회복 활동을 통해, 떨어졌던 신뢰도와 유대감이 더 단단하게 재건되었습니다." }
    ]
  },
  
  // -------------------- DAY 30 (최종 커뮤니티 추천 및 엔딩) --------------------
  {
    day: 30,
    brief: "프로젝트 완료. AI가 순자님의 요리 솜씨를 토대로 동네 소모임 리더로 매칭하며 아름다운 연결을 완성합니다.",
    steps: [
      { speaker: "이준혁 청년", text: "할머님, 벌써 30일이 지나 온결 프로젝트의 공식 등록 기간이 끝나는 날이네요. 처음에 어색했던 모습이 엊그제 같은데 시간이 너무 빨리 흘렀어요." },
      { speaker: "박순자 어르신", text: "그러게나 말이야. 내 인생 마지막 노을을 쓸쓸히 방구석에서 보낼 줄 알았는데, 준혁이 덕분에 다시 사는 재미를 느꼈어. 이제 자주 못 보는 것인가 섭섭해서 눈물이 나네..." },
      { speaker: "이준혁 청년", text: "에이, 할머님! 프로젝트는 끝나는 거지만 저는 앞으로 매주 주말마다 할머님 손자 하러 올 거예요! 맛있는 찌개 끓여 먹기로 약속했잖아요." },
      { speaker: "박순자 어르신", text: "어이구 정말 고마운 소리네! 게다가 AI 시스템이 내 요리 카드를 추천해 줘서, 이번 주부터 구청 '동네 집밥 모임' 요리 강사로 일하게 되었네. 내 인생이 다시 주민들과 연결되다니 꿈만 같아." },
      { speaker: "SYSTEM", text: "🎉 축하합니다! 온결 프로젝트 30일 시뮬레이션이 성공적으로 마쳤습니다. 최종 관계 결과를 정밀 진단합니다. [다음]을 누르면 엔딩 스토리를 감상할 수 있습니다." }
    ]
  }
];

// 3. Custom Evaluation Keywords Matcher
const keywordDB = {
  cooking: ["요리", "김치전", "밑반찬", "식사", "찌개", "밥", "음식", "먹", "레시피", "반찬", "라면"],
  tech: ["스마트폰", "폰", "글씨", "기기", "인터넷", "조정", "배움", "앱", "기능", "돋보기", "화면"],
  talk: ["대화", "이야기", "소통", "커피", "고민", "진로", "차", "음료", "눈물", "안아", "위로", "인생"],
  neglect: ["취소", "안감", "약속 안지킴", "바빠서", "거절", "무시"]
};

// 4. Update UI gauges and text indicators smoothly (Strict presence checks)
function updateStatsUI() {
  const levelText = document.getElementById("relation-level-text");
  const headerLevel = document.getElementById("header-level");
  
  let relationName = "어색한 사이 🍂";
  let badgeColor = "#fee2e2";
  let badgeText = "#ef4444";
  let borderCol = "rgba(239, 68, 68, 0.25)";
  
  if (gameState.bond < 21) {
    relationName = "어색한 사이 🍂";
  } else if (gameState.bond < 41) {
    relationName = "그냥 아는 사람 🌱";
    badgeColor = "#fef3c7";
    badgeText = "#d97706";
    borderCol = "rgba(245, 158, 11, 0.25)";
  } else if (gameState.bond < 61) {
    relationName = "반가운 얼굴 🌤️";
    badgeColor = "#ffedd5";
    badgeText = "#ea580c";
    borderCol = "rgba(234, 88, 12, 0.25)";
  } else if (gameState.bond < 81) {
    relationName = "편한 사이 🧡";
    badgeColor = "#e8f5e9";
    badgeText = "#16a34a";
    borderCol = "rgba(22, 163, 74, 0.25)";
  } else if (gameState.bond < 100) {
    relationName = "가족 같은 사이 ✨";
    badgeColor = "#dcfce7";
    badgeText = "#15803d";
    borderCol = "rgba(21, 128, 61, 0.35)";
  } else {
    relationName = "진짜 가족 ❤️";
    badgeColor = "#fee2e2";
    badgeText = "#be123c";
    borderCol = "rgba(190, 18, 60, 0.4)";
  }
  
  if (levelText) levelText.textContent = relationName;
  if (headerLevel) {
    headerLevel.textContent = relationName;
    headerLevel.style.backgroundColor = badgeColor;
    headerLevel.style.color = badgeText;
    headerLevel.style.borderColor = borderCol;
  }
  
  // Gauges
  const valBond = document.getElementById("val-bond");
  const barBond = document.getElementById("bar-bond");
  if (valBond) valBond.textContent = `${gameState.bond} / 100`;
  if (barBond) barBond.style.width = `${gameState.bond}%`;
  
  const valTrust = document.getElementById("val-trust");
  const barTrust = document.getElementById("bar-trust");
  if (valTrust) valTrust.textContent = `${gameState.trust} / 100`;
  if (barTrust) barTrust.style.width = `${gameState.trust}%`;
  
  // Senior (박순자) mini-stats
  const barLonely = document.getElementById("bar-lonely");
  const valLonely = document.getElementById("val-lonely");
  const valCredit = document.getElementById("val-credit");
  const valConnect = document.getElementById("val-connect");
  if (barLonely) barLonely.style.width = `${gameState.loneliness}%`;
  if (valLonely) valLonely.textContent = `${gameState.loneliness}/100`;
  if (valCredit) valCredit.textContent = `${gameState.credit} cp`;
  if (valConnect) valConnect.textContent = `${gameState.connections}개`;
  
  // Actor Card Grandma mini-dashboard
  const actorLonelyNum = document.getElementById("actor-lonely-num");
  const actorLonelyBar = document.getElementById("actor-lonely-bar");
  const actorCreditNum = document.getElementById("actor-credit-num");
  if (actorLonelyNum) actorLonelyNum.textContent = `${gameState.loneliness}/100`;
  if (actorLonelyBar) actorLonelyBar.style.width = `${gameState.loneliness}%`;
  if (actorCreditNum) actorCreditNum.textContent = `${gameState.credit} cp`;
  
  // Youth (이준혁) mini-stats
  const barStress = document.getElementById("bar-stress");
  const valStress = document.getElementById("val-stress");
  const valCoin = document.getElementById("val-coin");
  const valResp = document.getElementById("val-responsibility");
  if (barStress) barStress.style.width = `${gameState.stress}%`;
  if (valStress) valStress.textContent = `${gameState.stress}/100`;
  if (valCoin) valCoin.textContent = `${gameState.coin} VC`;
  if (valResp) valResp.textContent = `${gameState.responsibility}/100`;

  // Actor Card Youth mini-dashboard
  const actorStressNum = document.getElementById("actor-stress-num");
  const actorStressBar = document.getElementById("actor-stress-bar");
  const actorCoinNum = document.getElementById("actor-coin-num");
  if (actorStressNum) actorStressNum.textContent = `${gameState.stress}/100`;
  if (actorStressBar) actorStressBar.style.width = `${gameState.stress}%`;
  if (actorCoinNum) actorCoinNum.textContent = `${gameState.coin} VC`;
  
  // Day badges
  const headerDay = document.getElementById("header-day");
  const currentDayBadge = document.getElementById("current-day-badge");
  if (headerDay) headerDay.textContent = `DAY ${daysSeq[gameState.currentDayIndex]}`;
  if (currentDayBadge) currentDayBadge.textContent = `Day ${daysSeq[gameState.currentDayIndex]}`;
}

// 5. Dialogue Typewriter Engine with cleared buffers
let typewriterTimer = null;

function renderDialogueStep() {
  const currentDay = dialoguesData[gameState.currentDayIndex];
  const step = currentDay.steps[gameState.currentDialogueIndex];
  
  // Clear any active typing timers to prevent duplicates
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
  
  // Get all three speech bubbles
  const bubbleLeft = document.getElementById("chat-bubble-left");
  const bubbleRight = document.getElementById("chat-bubble-right");
  const bubbleCenter = document.getElementById("chat-bubble-center");
  
  if (bubbleLeft) bubbleLeft.classList.add("hidden-panel");
  if (bubbleRight) bubbleRight.classList.add("hidden-panel");
  if (bubbleCenter) bubbleCenter.classList.add("hidden-panel");
  
  let activeBubble = null;
  let activeTextEl = null;
  
  if (step.speaker === "박순자 어르신") {
    activeBubble = bubbleLeft;
    activeTextEl = document.getElementById("chat-text-left");
  } else if (step.speaker === "이준혁 청년") {
    activeBubble = bubbleRight;
    activeTextEl = document.getElementById("chat-text-right");
  } else {
    // SYSTEM speaker or anything else
    activeBubble = bubbleCenter;
    activeTextEl = document.getElementById("chat-text-center");
  }
  
  if (activeBubble) {
    activeBubble.classList.remove("hidden-panel");
  }
  if (activeTextEl) {
    activeTextEl.textContent = "";
  }
  
  // Visual Speaking Highlight outline
  const actorSenior = document.getElementById("actor-senior");
  const actorYouth = document.getElementById("actor-youth");
  
  if (actorSenior) actorSenior.classList.remove("speaking-active");
  if (actorYouth) actorYouth.classList.remove("speaking-active");
  
  if (step.speaker === "박순자 어르신" && actorSenior) {
    actorSenior.classList.add("speaking-active");
  } else if (step.speaker === "이준혁 청년" && actorYouth) {
    actorYouth.classList.add("speaking-active");
  }
  
  // Execute typing sequence
  let i = 0;
  const rawText = step.text;
  
  typewriterTimer = setInterval(() => {
    if (i < rawText.length) {
      if (activeTextEl) activeTextEl.textContent += rawText.charAt(i);
      i++;
    } else {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
  }, 12);
  
  // Custom Evaluator Slide panel trigger
  const customPanel = document.getElementById("custom-action-panel");
  const btnNext = document.getElementById("btn-dialogue-next");
  if (step.speaker === "SYSTEM" && step.text.includes("적어주세요")) {
    if (customPanel) customPanel.classList.remove("hidden-panel");
    gameState.isWaitingForInput = true;
    if (btnNext) btnNext.disabled = true;
  } else {
    if (customPanel) customPanel.classList.add("hidden-panel");
    gameState.isWaitingForInput = false;
    if (btnNext) btnNext.disabled = false;
  }
}

// Advance Dialogue Step
function advanceDialogue() {
  if (gameState.isWaitingForInput) {
    alert("두 사람이 함께할 활동을 아래 제안창에 입력하고 제안해 주세요!");
    return;
  }
  
  const currentDay = dialoguesData[gameState.currentDayIndex];
  
  // Day 7 special card popup modal
  if (gameState.currentDayIndex === 1 && gameState.currentDialogueIndex === 3) {
    showTalentCardModal();
    gameState.currentDialogueIndex++;
    return;
  }
  
  // Day 23 crisis alert modal
  if (gameState.currentDayIndex === 3 && gameState.currentDialogueIndex === 0) {
    showCrisisModal();
    gameState.currentDialogueIndex++;
    return;
  }
  
  if (gameState.currentDialogueIndex < currentDay.steps.length - 1) {
    gameState.currentDialogueIndex++;
    renderDialogueStep();
  } else {
    // Current day finished, advance day index with progressive stats improvements
    if (gameState.currentDayIndex < dialoguesData.length - 1) {
      const finishedDay = daysSeq[gameState.currentDayIndex];
      if (finishedDay === 1) {
        gameState.bond = Math.min(100, gameState.bond + 15);
        gameState.trust = Math.min(100, gameState.trust + 15);
        gameState.loneliness = Math.max(0, gameState.loneliness - 15);
        gameState.stress = Math.max(0, gameState.stress - 5);
        gameState.credit += 10;
        gameState.coin += 10;
      } else if (finishedDay === 7) {
        gameState.bond = Math.min(100, gameState.bond + 20);
        gameState.trust = Math.min(100, gameState.trust + 20);
        gameState.loneliness = Math.max(0, gameState.loneliness - 20);
        gameState.stress = Math.max(0, gameState.stress - 10);
        gameState.credit += 20;
        gameState.coin += 20;
      } else if (finishedDay === 16) {
        gameState.bond = Math.min(100, gameState.bond + 18);
        gameState.trust = Math.min(100, gameState.trust + 15);
        gameState.loneliness = Math.max(0, gameState.loneliness - 15);
        gameState.stress = Math.max(0, gameState.stress - 12);
        gameState.credit += 15;
        gameState.coin += 15;
      } else if (finishedDay === 23) {
        gameState.bond = Math.min(100, gameState.bond + 15);
        gameState.trust = Math.min(100, gameState.trust + 18);
        gameState.loneliness = Math.max(0, gameState.loneliness - 12);
        gameState.stress = Math.max(0, gameState.stress - 8);
        gameState.credit += 15;
        gameState.coin += 15;
      }

      gameState.currentDayIndex++;
      gameState.currentDialogueIndex = 0;
      
      const briefDesc = document.getElementById("current-brief-desc");
      if (briefDesc) briefDesc.textContent = dialoguesData[gameState.currentDayIndex].brief;
      updateStatsUI();
      renderDialogueStep();
    } else {
      // Completed, display Endings screen
      showEndingScreen();
    }
  }
}

// Previous Dialogue Step (이전 버튼 복구!)
function retreatDialogue() {
  if (gameState.currentDialogueIndex > 0) {
    gameState.currentDialogueIndex--;
    renderDialogueStep();
  } else if (gameState.currentDayIndex > 0) {
    gameState.currentDayIndex--;
    gameState.currentDialogueIndex = dialoguesData[gameState.currentDayIndex].steps.length - 1;
    const briefDesc = document.getElementById("current-brief-desc");
    if (briefDesc) briefDesc.textContent = dialoguesData[gameState.currentDayIndex].brief;
    updateStatsUI();
    renderDialogueStep();
  }
}

// Skip Day Sequence (건너뛰기 버튼 복구!)
function skipDay() {
  if (gameState.currentDayIndex < dialoguesData.length - 1) {
    gameState.currentDayIndex++;
    gameState.currentDialogueIndex = 0;
    
    // Auto-boost stats
    gameState.bond = Math.min(100, gameState.bond + 15);
    gameState.trust = Math.min(100, gameState.trust + 15);
    gameState.loneliness = Math.max(0, gameState.loneliness - 15);
    gameState.stress = Math.max(0, gameState.stress - 10);
    gameState.credit += 15;
    gameState.coin += 20;
    
    const briefDesc = document.getElementById("current-brief-desc");
    if (briefDesc) briefDesc.textContent = dialoguesData[gameState.currentDayIndex].brief;
    updateStatsUI();
    renderDialogueStep();
  } else {
    showEndingScreen();
  }
}

// 6. Custom Scorer Parser
function submitCustomActivity() {
  const inputEl = document.getElementById("input-custom-activity");
  if (!inputEl) return;
  const query = inputEl.value.trim();
  
  if (!query) {
    alert("활동 제안 내용을 작성해 주세요!");
    return;
  }
  
  let category = "generic";
  let bondDelta = 8;
  let trustDelta = 8;
  let lonelyDelta = 6;
  let stressDelta = 3;
  let feedbackText = "";
  
  const matchesCooking = keywordDB.cooking.some(kw => query.includes(kw));
  const matchesTech = keywordDB.tech.some(kw => query.includes(kw));
  const matchesTalk = keywordDB.talk.some(kw => query.includes(kw));
  const matchesNeglect = keywordDB.neglect.some(kw => query.includes(kw));
  
  if (matchesNeglect) {
    category = "neglect";
    bondDelta = -18;
    trustDelta = -30;
    lonelyDelta = -15; // Loneliness increases
    stressDelta = 5;
    feedbackText = "🚨 [약속 소홀] 어르신과의 교류를 회피하여 관계 수치가 급격히 하락합니다!";
  } else if (matchesCooking) {
    category = "cooking";
    bondDelta = 18;
    trustDelta = 14;
    lonelyDelta = 12;
    stressDelta = -8;
    gameState.credit += 25;
    gameState.coin += 15;
    feedbackText = "🍳 [요리 교류 완료] 순자 할머님의 황금 손맛 요리 레시피를 배우고 따뜻한 밥상을 먹으며 유대감이 대폭 강화되었습니다!";
  } else if (matchesTech) {
    category = "tech";
    bondDelta = 14;
    trustDelta = 16;
    lonelyDelta = 8;
    stressDelta = 8;
    gameState.credit += 10;
    gameState.coin += 30;
    feedbackText = "📱 [디지털 조력 성공] 스마트폰 눈 피로 방지 화면 가독성을 맞춰 드렸습니다! 어르신이 든든한 신뢰를 느낍니다.";
  } else if (matchesTalk) {
    category = "talk";
    bondDelta = 16;
    trustDelta = 12;
    lonelyDelta = 16;
    stressDelta = -12;
    gameState.credit += 15;
    gameState.coin += 10;
    feedbackText = "☕ [정서적 위로 대화] 따뜻한 커피 한 잔과 함께 취업 불안과 고독을 공유하며 서로의 소중한 의지가 되었습니다.";
  } else {
    bondDelta = 10;
    trustDelta = 10;
    lonelyDelta = 8;
    stressDelta = -2;
    gameState.credit += 10;
    gameState.coin += 15;
    feedbackText = `✨ [감성 소통] "${query}" 활동을 마쳐 마음 속 고독감을 따스한 애정으로 채웠습니다.`;
  }
  
  // Apply changes
  gameState.bond = Math.min(100, Math.max(0, gameState.bond + bondDelta));
  gameState.trust = Math.min(100, Math.max(0, gameState.trust + trustDelta));
  if (category === "neglect") {
    gameState.loneliness = Math.min(100, gameState.loneliness + 15);
  } else {
    gameState.loneliness = Math.max(0, gameState.loneliness - lonelyDelta);
  }
  gameState.stress = Math.min(100, Math.max(0, gameState.stress + stressDelta));
  gameState.responsibility = Math.min(100, gameState.responsibility + 12);
  
  // Inject calculated feedback directly into Dialogue log
  const currentDay = dialoguesData[gameState.currentDayIndex];
  const systemStep = currentDay.steps[gameState.currentDialogueIndex];
  systemStep.text = `${feedbackText} (보상: cp +15, 코인 +20). 다음을 눌러 대화를 나누어 보세요.`;
  
  // DYNAMIC CONTEXTUAL DIALOGUE SYNTHESIS ENGINE
  if (gameState.currentDayIndex === 0) { // Day 1
    const step4 = currentDay.steps[4];
    const step5 = currentDay.steps[5];
    if (category === "cooking") {
      if (step4) step4.text = "할머님, 알려주신 비법대로 노릇하고 바삭한 김치전을 부쳐 보았어요! 정말 맛있는 냄새가 온 집안에 진동하네요!";
      if (step5) step5.text = "세상에나! 겉은 바삭하고 속은 촉촉하게 아주 기가 막히게 부쳤구먼. 준혁 학생 솜씨가 요리사 뺨치네! 같이 모여 먹으니 눈도 훤해지고 속이 다 시원해.";
    } else if (category === "talk") {
      if (step4) step4.text = "할머님, 달달하고 따뜻한 믹스커피 두 잔 가득 타왔습니다. 향이 참 좋네요. 한 모금씩 마시면서 설정을 조율해 드려 볼게요!";
      if (step5) step5.text = "어이구, 준혁 학생이 타 준 믹스커피가 아주 설탕 비율이 딱 맞아 꿀맛이구먼! 따뜻하게 마시며 도란도란 얘기를 나누니 이제 속이 다 시원해.";
    } else if (category === "tech") {
      if (step4) step4.text = "할머님, 여기 설정 창에서 가독성 돋보기 폰트 기능을 켜고 글씨 크기를 최대로 늘려드렸어요! 어떠신가요?";
      if (step5) step5.text = "세상에나! 화면이 돋보기 쓴 것처럼 아주 훤하게 잘 보이네! 준혁 학생 덕분에 이제 속이 다 시원해. 정말 똑똑하고 착하구먼.";
    } else {
      if (step4) step4.text = `할머님, 제안해주신 대로 스마트폰과 함께 "${query}" 활동을 성실하게 나누며 설정을 가꿔 드렸어요! 화면이 훨씬 편안해 보이시죠?`;
      if (step5) step5.text = `아이구, 준혁이와 "${query}" 활동을 같이 하니 늙은이가 마음도 젊어지고 든든하네. 글씨도 훤히 보이고 카톡 읽기도 속이 다 시원해! 최고구먼!`;
    }
  } else if (gameState.currentDayIndex === 2) { // Day 16
    const step5 = currentDay.steps[5];
    const step6 = currentDay.steps[6];
    if (category === "cooking") {
      if (step5) step5.text = "할머님께서 부엌에서 뜨끈하고 칼칼하게 지어주신 정성스런 집밥 김치찌개를 대접받으니, 면접 실패의 쓴 피로와 번아웃 고민이 사르르 녹아내려요.";
      if (step6) step6.text = "원래 마음이 허기질 때일수록 든든하게 따뜻한 밥을 챙겨 먹어야 힘이 나는 법이야. 내 밥 든든히 먹었으니 이제 다시 씩씩하게 헤쳐나가 보게나!";
    } else if (category === "tech") {
      if (step5) step5.text = "할머님과 함께 스마트 기기 큰 화면에 옛 가족 추억 사진들을 띄워 보며 이야기를 나누니, 저만 혼자 동떨어진 사람이 아니라는 큰 용기를 얻었습니다.";
      if (step6) step6.text = "그럼, 준혁이는 세상 누구보다 귀중하고 자랑스러운 청년이야. 이렇게 기기로 옛 가족 사진을 선명히 보며 이야기꽃을 피우니 내 마음도 맑아지구먼.";
    } else if (category === "talk") {
      if (step5) step5.text = "따뜻하고 달콤한 다방 커피 한 잔과 할머님의 위로에 참아왔던 서러운 취준생 눈물이 쏟아졌어요. 이제 낙심하지 않고 다시 달리겠습니다.";
      if (step6) step6.text = "인생 커피처럼 첫맛은 씁쓸해도 삼키면 반드시 달콤함이 찾아오는 법이지. 준혁이 인생도 지금 고비를 넘기면 꼭 달고 환한 미래가 올 게야.";
    } else {
      if (step5) step5.text = `할머님과 함께 [" ${query} "] 활동을 나누고 제 슬픈 취업 불안을 털어놓으니 가슴 깊은 곳에서 따뜻한 위로와 눈물이 쏟아졌습니다.`;
      if (step6) step6.text = `준혁이와 [" ${query} "]을(를) 정답게 나누니 내 쓸쓸하던 마음도 봄바람이 부는 것 같구먼. 이 늙은이가 늘 뒤에서 준혁이 앞길을 응원함세.`;
    }
  }
  
  // Reset
  inputEl.value = "";
  const customPanel = document.getElementById("custom-action-panel");
  if (customPanel) customPanel.classList.add("hidden-panel");
  gameState.isWaitingForInput = false;
  const btnNext = document.getElementById("btn-dialogue-next");
  if (btnNext) btnNext.disabled = false;
  
  updateStatsUI();
  renderDialogueStep();
}

// 7. Split-Screen Sliding Panels Toggle
function openGuidePanel(id) {
  const worldviewPane = document.getElementById("pane-worldview");
  const systemPane = document.getElementById("pane-system");
  if (worldviewPane) worldviewPane.classList.remove("active-panel");
  if (systemPane) systemPane.classList.remove("active-panel");
  
  const targetPane = document.getElementById(id);
  if (targetPane) targetPane.classList.add("active-panel");
}

function closeGuidePanel(id) {
  const targetPane = document.getElementById(id);
  if (targetPane) targetPane.classList.remove("active-panel");
}

// 8. Popups Modals
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add("active-modal");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("active-modal");
}

// Day 7 special card acquired modal
function showTalentCardModal() {
  openModal("modal-event-card");
}

function closeCardEventModal() {
  closeModal("modal-event-card");
  
  gameState.bond = Math.min(100, gameState.bond + 16);
  gameState.trust = Math.min(100, gameState.trust + 13);
  gameState.loneliness = Math.max(0, gameState.loneliness - 10);
  gameState.credit += 20;
  gameState.hasTalentCard = true;
  
  updateStatsUI();
  renderDialogueStep();
}

// Day 23 crisis modal
function showCrisisModal() {
  openModal("modal-event-crisis");
}

function closeCrisisModal() {
  closeModal("modal-event-crisis");
  
  // Decline stats (Crisis)
  gameState.bond = Math.max(0, gameState.bond - 18);
  gameState.trust = Math.max(0, gameState.trust - 30);
  gameState.loneliness = Math.min(100, gameState.loneliness + 18);
  
  // Immediately recover (Apology & Visit)
  gameState.bond = Math.min(100, gameState.bond + 16);
  gameState.trust = Math.min(100, gameState.trust + 19);
  gameState.responsibility = Math.min(100, gameState.responsibility + 15);
  gameState.loneliness = Math.max(0, gameState.loneliness - 10);
  
  updateStatsUI();
  renderDialogueStep();
}

// 8.1 Community Network Modal Controller
function openCommunityModal() {
  const modal = document.getElementById("modal-community-network");
  if (!modal) return;
  
  const talentIcon = document.getElementById("community-talent-icon");
  const talentName = document.getElementById("community-talent-name");
  const talentDesc = document.getElementById("community-talent-desc");
  const groupTitle1 = document.getElementById("group-title-1");
  const groupDesc1 = document.getElementById("group-desc-1");
  const groupTitle2 = document.getElementById("group-title-2");
  const groupDesc2 = document.getElementById("group-desc-2");
  
  if (gameState.hasTalentCard) {
    if (talentIcon) talentIcon.textContent = "🍳";
    if (talentName) talentName.textContent = "[집밥 기억 카드] 요리 재능 보유";
    if (talentDesc) talentDesc.textContent = "30일 시뮬레이션 동안 획득한 요리 지표 기반 추천 모임입니다.";
    if (groupTitle1) groupTitle1.textContent = "은빛 집밥 요리 교실 (동대문 제1복지관)";
    if (groupDesc1) groupDesc1.textContent = "보유 재능: 요리 비법 전수 | 매주 수요일 오전 10시";
    if (groupTitle2) groupTitle2.textContent = "우리 동네 청년 밥상 나눔회 (로컬 커뮤니티)";
    if (groupDesc2) groupDesc2.textContent = "대상: 1인 가구 청년 결식 예방 | 매주 토요일 오후 5시";
  } else {
    if (talentIcon) talentIcon.textContent = "📱";
    if (talentName) talentName.textContent = "[디지털 가독성 카드] 디지털 조력 재능 보유";
    if (talentDesc) talentDesc.textContent = "스마트 기기 조율 및 메신저 설정 조력 능력을 바탕으로 추천됩니다.";
    if (groupTitle1) groupTitle1.textContent = "은빛 디지털 배움터 서포터즈 (구청 스마트 교육관)";
    if (groupDesc1) groupDesc1.textContent = "보유 재능: 스마트폰 활용 조력 | 매주 목요일 오후 2시";
    if (groupTitle2) groupTitle2.textContent = "동네 사랑방 다방 커피 소모임 (종합 실버복지회)";
    if (groupDesc2) groupDesc2.textContent = "대상: 시니어 정서 소통 및 인생 상담 | 매주 화요일 오후 3시";
  }
  
  modal.classList.add("active-modal");
}

function closeCommunityModal() {
  const modal = document.getElementById("modal-community-network");
  if (modal) modal.classList.remove("active-modal");
}

function joinCommunityGroup(num) {
  alert(`[온결 커뮤니티 연계] ${num === 1 ? '은빛 요리/서포터즈' : '청년 밥상/사랑방'} 소모임에 박순자 어르신의 공식 요리사/도우미 등록 및 연계 제안서가 성공적으로 발송되었습니다!`);
}

// 9. Matchmaking scan visual logs
function runMatchingSequence() {
  const introScreen = document.getElementById("screen-intro");
  const matchingScreen = document.getElementById("screen-matching");
  const sharedHeader = document.getElementById("shared-game-header");
  
  if (introScreen) introScreen.classList.remove("active-screen");
  if (matchingScreen) matchingScreen.classList.add("active-screen");
  if (sharedHeader) sharedHeader.classList.remove("hidden-panel"); // Reveal shared header bar!
  
  const logBox = document.getElementById("matching-log-box");
  if (logBox) logBox.innerHTML = ""; // Clear
  
  // Hide active transition button until scan completes
  const actBtn = document.getElementById("btn-activate-connection");
  if (actBtn) {
    actBtn.classList.add("hidden-panel");
    actBtn.classList.remove("glow-effect");
  }
  
  const logs = [
    { text: "> [SYSTEM] 2050 서울 복지망 정서 동반 매칭 AI 가동...", delay: 200 },
    { text: "> [INFO] 동대문구 관내 등록 노인 142명 성향 색인 중...", delay: 600 },
    { text: "> [INFO] 대학가 청년 봉사자 89명 정서 지표 동기화...", delay: 1000 },
    { text: "> [ANALYSIS] 후보자 박순자(78세) - 밭두렁 텃밭 가꾸기, 김치전 제조 특화 감지.", delay: 1400 },
    { text: "> [ANALYSIS] 후보자 이준혁(25세) - 스마트 기기 교육 지원, 취업 준비 번아웃 위험 감지.", delay: 1800 },
    { text: "> [MATCH] 공통 핵심 분모 발견: [요리], [동대문구], [보살핌 수요]", delay: 2200, highlight: true },
    { text: "> [COMPUTE] 적합 매칭 점수 산출 완료: 【 79 / 100 】점", delay: 2600, highlightGreen: true }
  ];
  
  logs.forEach(log => {
    setTimeout(() => {
      if (logBox) {
        const p = document.createElement("p");
        p.classList.add("log-line");
        p.innerHTML = log.text;
        if (log.highlight) p.classList.add("highlight");
        if (log.highlightGreen) p.classList.add("highlight-green");
        logBox.appendChild(p);
        logBox.scrollTop = logBox.scrollHeight;
      }
    }, log.delay);
  });
  
  // Automatically reveal the glows next activation button
  setTimeout(() => {
    if (actBtn) {
      actBtn.classList.remove("hidden-panel");
      actBtn.classList.add("glow-effect");
    }
  }, 3000);
}

// 10. Ending Display
function showEndingScreen() {
  const gameScreen = document.getElementById("screen-game");
  const endingScreen = document.getElementById("screen-ending");
  
  if (gameScreen) gameScreen.classList.remove("active-screen");
  if (endingScreen) endingScreen.classList.add("active-screen");
  
  const endingTitle = document.getElementById("ending-title");
  const endingSubtitle = document.querySelector(".ending-subtitle");
  const endingText = document.getElementById("ending-text");
  
  const finalBond = document.getElementById("final-bond");
  const finalTrust = document.getElementById("final-trust");
  const finalLonely = document.getElementById("final-lonely");
  const finalStress = document.getElementById("final-stress");
  const finalCredit = document.getElementById("final-credit");
  const finalCoin = document.getElementById("final-coin");
  
  if (finalBond) finalBond.textContent = `${gameState.bond} / 100`;
  if (finalTrust) finalTrust.textContent = `${gameState.trust} / 100`;
  if (finalLonely) finalLonely.textContent = `${gameState.loneliness} / 100`;
  if (finalStress) finalStress.textContent = `${gameState.stress} / 100`;
  if (finalCredit) finalCredit.textContent = `${gameState.credit} cp`;
  if (finalCoin) finalCoin.textContent = `${gameState.coin} VC`;
  
  if (gameState.bond >= 80 && gameState.trust >= 80 && gameState.loneliness < 20 && gameState.stress < 20) {
    if (endingTitle) endingTitle.textContent = "🎉 [Ending C: 공동체 복귀 성공]";
    if (endingSubtitle) endingSubtitle.textContent = "진정한 가족이 된 세대 통합의 등불 [관계 대성공]";
    if (endingText) endingText.innerHTML = `박순자 어르신은 이제 고독한 아파트 창가에서 외로이 노을을 보지 않습니다. 준혁이가 친절하게 가르쳐 준 스마트 폰 조작법을 통해 구청의 요리 모임 '동네 집밥 모임'의 공식 강사로 복귀해 이웃들과 매주 활발한 소통을 나누십니다.<br><br>준혁이 또한 순자님의 든든한 응원과 집밥 사랑에 번아웃을 극복하고 마침내 취업에 성공했으며, 주말마다 어르신을 외할머니라 부르며 자발적으로 찾아갑니다. 두 사람은 AI 지원 복지 관계망을 넘어, 세상 가장 따뜻하고 단단한 '진짜 가족'의 인연을 맺게 되었습니다.`;
  } else if (gameState.bond >= 40 && gameState.trust >= 40 && gameState.loneliness < 50 && gameState.stress < 50) {
    if (endingTitle) endingTitle.textContent = "🌤️ [Ending B: 관계 성립 유지]";
    if (endingSubtitle) endingSubtitle.textContent = "가까운 이웃집 청년과 서정적 친구 [관계 성공]";
    if (endingText) endingText.innerHTML = `프로젝트 공식 일정이 완료된 후, 박순자 어르신과 이준혁 청년은 느슨하지만 따스한 친구 관계를 맺고 있습니다. 준혁이는 격주에 한 번씩 들러 어르신의 잔고장을 봐 드리고, 순자님은 그때마다 작은 보따리에 수제 장아찌와 김치전 반죽을 정성껏 싸 줍니다.<br><br>고질적이었던 순자님의 외로움은 이웃에 말붙일 청년이 생김으로써 크게 개선되었고, 준혁이도 차가운 현대의 스펙 경쟁에서 벗어나 아늑한 쉼터를 얻게 되었습니다. 가을 노을빛은 여전히 쓸쓸하지만, 두 사람의 가슴에는 은은한 훈풍이 계속 불고 있습니다.`;
  } else {
    if (endingTitle) endingTitle.textContent = "🌫️ [Ending A: 형식적 관계 종료]";
    if (endingSubtitle) endingSubtitle.textContent = "채우지 못한 고독한 온기 [관계 미흡]";
    if (endingText) endingText.innerHTML = `30일간의 온결 프로젝트 일정이 차갑게 마감되었습니다. 박순자 어르신과 이준혁 청년은 소통의 부족과 돌발 약속 취소 등의 마찰로 인해 최소한의 봉사 기준만을 채운 채 무거운 아쉬움을 남기고 연락이 끊어지게 되었습니다.<br><br>순자님은 다시 불 꺼진 아파트 거실 소파에 앉아 아득히 저물어가는 반포대교 너머 노을을 고독하게 바라보게 되었고, 준혁이 또한 바쁜 구직 생활의 무게와 스트레스에 억눌린 채 건조한 하루를 보내게 되었습니다. 마음의 거리와 장벽을 좁히지 못한 아쉬운 마무리가 되었습니다.`;
  }
}

// Restart
function restartSimulation() {
  gameState.currentDayIndex = 0;
  gameState.currentDialogueIndex = 0;
  gameState.bond = 2;
  gameState.trust = 12;
  gameState.loneliness = 86;
  gameState.credit = 0;
  gameState.connections = 0;
  gameState.hasTalentCard = false;
  gameState.stress = 20;
  gameState.coin = 0;
  gameState.responsibility = 10;
  gameState.isWaitingForInput = false;
  
  const endingScreen = document.getElementById("screen-ending");
  const introScreen = document.getElementById("screen-intro");
  const sharedHeader = document.getElementById("shared-game-header");
  
  if (endingScreen) endingScreen.classList.remove("active-screen");
  if (introScreen) introScreen.classList.add("active-screen");
  if (sharedHeader) sharedHeader.classList.add("hidden-panel"); // Hide header bar on intro!
  
  const briefDesc = document.getElementById("current-brief-desc");
  if (briefDesc) briefDesc.textContent = dialoguesData[0].brief;
  
  updateStatsUI();
  renderDialogueStep();
}

// 11. Event Listeners Binding
window.addEventListener("DOMContentLoaded", () => {
  updateStatsUI();
  renderDialogueStep();
  
  // Worldview & System slide triggers
  const btnShowWorldview = document.getElementById("btn-show-worldview");
  const btnCloseWorldview = document.getElementById("btn-close-worldview");
  if (btnShowWorldview) btnShowWorldview.addEventListener("click", () => openGuidePanel("pane-worldview"));
  if (btnCloseWorldview) btnCloseWorldview.addEventListener("click", () => closeGuidePanel("pane-worldview"));
  
  const btnShowSystem = document.getElementById("btn-show-system");
  const btnCloseSystem = document.getElementById("btn-close-system");
  if (btnShowSystem) btnShowSystem.addEventListener("click", () => openGuidePanel("pane-system"));
  if (btnCloseSystem) btnCloseSystem.addEventListener("click", () => closeGuidePanel("pane-system"));
  
  // Start Matching
  const btnStartMatching = document.getElementById("btn-start-matching");
  if (btnStartMatching) btnStartMatching.addEventListener("click", runMatchingSequence);
  
  // Connect and start gameplay
  const btnActivate = document.getElementById("btn-activate-connection");
  if (btnActivate) {
    btnActivate.addEventListener("click", () => {
      const matchScreen = document.getElementById("screen-matching");
      const gameScreen = document.getElementById("screen-game");
      if (matchScreen) matchScreen.classList.remove("active-screen");
      if (gameScreen) gameScreen.classList.add("active-screen");
      renderDialogueStep();
    });
  }
  
  // Dialogue progression (Restored controls!)
  const btnNext = document.getElementById("btn-dialogue-next");
  const btnPrev = document.getElementById("btn-dialogue-prev");
  const btnSkip = document.getElementById("btn-dialogue-skip");
  
  if (btnNext) btnNext.addEventListener("click", advanceDialogue);
  if (btnPrev) btnPrev.addEventListener("click", retreatDialogue);
  if (btnSkip) btnSkip.addEventListener("click", skipDay);
  
  // Custom Evaluator Submit
  const btnSubmitAct = document.getElementById("btn-submit-activity");
  if (btnSubmitAct) btnSubmitAct.addEventListener("click", submitCustomActivity);
  
  // Community Recommender Modal Trigger
  const btnComm = document.getElementById("btn-community-network");
  if (btnComm) btnComm.addEventListener("click", openCommunityModal);
  
  // Restart
  const btnRestart = document.getElementById("btn-restart-simulation");
  if (btnRestart) btnRestart.addEventListener("click", restartSimulation);
  
  // Header Logo acts as Home button
  const logoHome = document.getElementById("logo-home-trigger");
  if (logoHome) logoHome.addEventListener("click", restartSimulation);
  
  // Global Enter dialogue advance
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const gameScreen = document.getElementById("screen-game");
      if (gameScreen && gameScreen.classList.contains("active-screen") && !gameState.isWaitingForInput) {
        advanceDialogue();
      }
    }
  });
});
