(() => {
const { ALL_ENDINGS_OVERVIEW, ASSETS, CHARACTER_NAMES, CURTAIN_CAST, NODES, SUMMARY_ITEMS } = window.HONGXIAN_DATA;

const SAVE_KEY = "hongxian_choice_save_v1";

const state = {
  nodeId: "prologue",
  stepIndex: 0,
  leftChar: null,
  rightChar: null,
  soundEnabled: true,
  voiceEnabled: true,
  largeFont: false,
  mode: "prologue", // prologue | title | story | choice | ending | summary | curtain
  summaryIndex: 0,
  summaryTimer: null
};

const el = {
  stage: document.getElementById("stage"),
  bgImg: document.getElementById("bg-img"),
  bgTint: document.getElementById("bg-tint"),
  crowdImg: document.getElementById("crowd-img"),
  flagImg: document.getElementById("flag-img"),
  propImg: document.getElementById("prop-img"),

  charLeft: document.getElementById("char-left"),
  charLeftImg: document.getElementById("char-left-img"),
  nameplateLeft: document.getElementById("nameplate-left"),

  charRight: document.getElementById("char-right"),
  charRightImg: document.getElementById("char-right-img"),
  nameplateRight: document.getElementById("nameplate-right"),

  charVoice: document.getElementById("char-voice"),
  charVoiceImg: document.getElementById("char-voice-img"),
  nameplateVoice: document.getElementById("nameplate-voice"),

  hud: document.getElementById("hud"),
  metaDate: document.getElementById("meta-date"),
  metaTag: document.getElementById("meta-tag"),
  soundBtn: document.getElementById("sound-btn"),
  voiceBtn: document.getElementById("voice-btn"),
  fontBtn: document.getElementById("font-btn"),
  restartBtn: document.getElementById("restart-btn"),
  fullscreenBtn: document.getElementById("fullscreen-btn"),

  dialogueBox: document.getElementById("dialogue-box"),
  dialogueText: document.getElementById("dialogue-text"),
  narrationZone: document.getElementById("narration-zone"),
  narrationText: document.getElementById("narration-text"),

  documentOverlay: document.getElementById("document-overlay"),
  documentBg: document.getElementById("document-bg"),
  docKicker: document.getElementById("doc-kicker"),
  docTitle: document.getElementById("doc-title"),
  docBody: document.getElementById("doc-body"),
  docFooter: document.getElementById("doc-footer"),

  choiceOverlay: document.getElementById("choice-overlay"),
  choiceQuestion: document.getElementById("choice-question"),
  choiceGrid: document.getElementById("choice-grid"),

  advanceBtn: document.getElementById("advance-btn"),
  advanceLabel: document.getElementById("advance-label"),

  prologueYearLayer: document.getElementById("prologue-year-layer"),
  prologueYearText: document.getElementById("prologue-year-text"),

  titleScreen: document.getElementById("title-screen"),
  startBtn: document.getElementById("start-btn"),
  continueBtn: document.getElementById("continue-btn"),
  titleEndingsBtn: document.getElementById("title-endings-btn"),

  endingOverlay: document.getElementById("ending-overlay"),
  endingTitle: document.getElementById("ending-title"),
  endingText: document.getElementById("ending-text"),
  toEndingsGalleryBtn: document.getElementById("to-endings-gallery-btn"),
  endingCurtainBtn: document.getElementById("ending-curtain-btn"),
  endingRestartBtn: document.getElementById("ending-restart-btn"),
  endingTitleBtn: document.getElementById("ending-title-btn"),

  endingsGalleryScreen: document.getElementById("endings-gallery-screen"),
  endingsGalleryGrid: document.getElementById("endings-gallery-grid"),
  galleryToCurtainBtn: document.getElementById("gallery-to-curtain-btn"),
  galleryBackBtn: document.getElementById("gallery-back-btn"),

  summaryScreen: document.getElementById("summary-screen"),
  summaryBody: document.getElementById("summary-body"),
  summaryFooter: document.getElementById("summary-footer"),
  toCurtainBtn: document.getElementById("to-curtain-btn"),

  curtainScreen: document.getElementById("curtain-screen"),
  curtainCast: document.getElementById("curtain-cast"),
  curtainCenter: document.getElementById("curtain-center"),
  playAgainBtn: document.getElementById("play-again-btn"),
  endGameBtn: document.getElementById("end-game-btn"),

  fadeCurtain: document.getElementById("fade-curtain")
};

// ================= 16:9 缩放与竖屏检测 =================
function updateViewportScale() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isPortraitMobile = vh > vw && vw <= 1024;
  document.body.classList.toggle("is-portrait", isPortraitMobile);

  const scale = Math.min(vw / 1600, vh / 900);
  document.documentElement.style.setProperty("--scale", String(scale));
}

window.addEventListener("resize", updateViewportScale);
window.addEventListener("orientationchange", updateViewportScale);

// 每个剧情步骤使用单独录音；跳转、返回标题和关闭语音时立即停止。
let currentVoice = null;
let voiceUnlocked = false;
let pendingVoice = null;
function stopVoice() {
  pendingVoice = null;
  if (currentVoice) {
    currentVoice.pause();
    currentVoice.currentTime = 0;
    currentVoice = null;
  }
}
function playStepVoice() {
  stopVoice();
  if (!state.voiceEnabled) return;
  if (NODES[state.nodeId]?.steps[state.stepIndex]?.type === "choice") return;
  const entry = window.HONGXIAN_VOICES_V2?.[`${state.nodeId}_${state.stepIndex}`];
  if (!entry) return;
  pendingVoice = entry;
  if (!voiceUnlocked) return;
  const audio = new Audio(entry.file);
  audio.playbackRate = 1.2;
  audio.preservesPitch = true;
  currentVoice = audio;
  audio.onended = () => {
    if (currentVoice === audio) currentVoice = null;
  };
  audio.play().then(() => {
    if (currentVoice === audio) pendingVoice = null;
  }).catch(() => {
    if (currentVoice === audio) {
      currentVoice = null;
      pendingVoice = entry;
    }
  });
}
function unlockVoice() {
  voiceUnlocked = true;
  if (pendingVoice && !currentVoice) playStepVoice();
}
document.addEventListener("pointerdown", unlockVoice, { capture: true });
document.addEventListener("keydown", unlockVoice, { capture: true });
window.addEventListener("pagehide", stopVoice);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopVoice();
});

// ================= 简易历史音效合成 (WebAudio) =================
let audioCtx = null;
function playSfx(kind) {
  if (!state.soundEnabled || !kind) return;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    if (kind === "telegraph") {
      [0, 0.09, 0.22, 0.31].forEach((offset, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.value = 920;
        gain.gain.setValueAtTime(0.035, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + (idx % 2 === 0 ? 0.05 : 0.08));
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.09);
      });
    } else if (kind === "salute") {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.55);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.62);
    } else if (kind === "gunfire") {
      const bufferSize = audioCtx.sampleRate * 0.16;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
      }
      const src = audioCtx.createBufferSource();
      const gain = audioCtx.createGain();
      src.buffer = buffer;
      gain.gain.value = 0.12;
      src.connect(gain).connect(audioCtx.destination);
      src.start(now);
    } else if (kind === "train") {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(310, now);
      osc.frequency.linearRampToValueAtTime(270, now + 0.45);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    }
  } catch {
    // 忽略浏览器音频自动播放限制
  }
}

// ================= 自动存档 =================
function saveProgress() {
  if (state.nodeId === "prologue" || state.mode === "title") return;
  try {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({
        nodeId: state.nodeId,
        stepIndex: state.stepIndex,
        leftChar: state.leftChar,
        rightChar: state.rightChar
      })
    );
  } catch {
    // 忽略存储异常
  }
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && NODES[parsed.nodeId]) return parsed;
  } catch {
    // 忽略
  }
  return null;
}

// ================= 界面状态清理与渲染 =================
function hideAllOverlays() {
  stopVoice();
  el.dialogueBox.classList.add("hidden");
  el.narrationZone.classList.add("hidden");
  el.documentOverlay.classList.add("hidden");
  el.choiceOverlay.classList.add("hidden");
  el.prologueYearLayer.classList.add("hidden");
  el.titleScreen.classList.add("hidden");
  el.endingOverlay.classList.add("hidden");
  el.endingsGalleryScreen.classList.add("hidden");
  el.summaryScreen.classList.add("hidden");
  el.curtainScreen.classList.add("hidden");
  el.advanceBtn.classList.add("hidden");
}

function setCharacterSlot(slotEl, imgEl, nameplateEl, charKey, animClass = "", emotion = "") {
  if (!charKey || !ASSETS.chars[charKey]) {
    slotEl.classList.add("hidden");
    nameplateEl.classList.add("hidden");
    slotEl.classList.remove("is-speaking", "is-dimmed", "choice-dimmed", "slide-in-left", "slide-in-right", "emotion-angry", "emotion-shocked", "emotion-defeated");
    return;
  }
  imgEl.src = ASSETS.chars[charKey];
  imgEl.alt = CHARACTER_NAMES[charKey] || "";
  nameplateEl.querySelector(".nameplate-name").textContent = CHARACTER_NAMES[charKey] || "";
  slotEl.classList.remove("hidden", "choice-dimmed", "slide-in-left", "slide-in-right", "emotion-angry", "emotion-shocked", "emotion-defeated");
  nameplateEl.classList.remove("hidden");
  if (animClass) {
    void slotEl.offsetWidth;
    slotEl.classList.add(animClass);
  }
  if (emotion) {
    slotEl.classList.add(`emotion-${emotion}`);
  }
}

function updateCharacterFocus(activeSide) {
  el.charLeft.classList.remove("is-speaking", "is-dimmed");
  el.charRight.classList.remove("is-speaking", "is-dimmed");
  if (activeSide === "left") {
    el.charLeft.classList.add("is-speaking");
    el.charRight.classList.add("is-dimmed");
  } else if (activeSide === "right") {
    el.charRight.classList.add("is-speaking");
    el.charLeft.classList.add("is-dimmed");
  }
}

function setDeco(imgEl, src, animClass = "", stepType = "") {
  if (!src || stepType === "year" || stepType === "choice" || stepType === "document" || stepType === "ending") {
    imgEl.classList.add("hidden");
    imgEl.classList.remove("flag-rising", "flag-lowering", "prop-sinking", "prop-center", "prop-desk");
    return;
  }
  imgEl.src = src;
  imgEl.classList.remove("hidden", "flag-rising", "flag-lowering", "prop-sinking", "prop-center", "prop-desk");
  if (imgEl === el.propImg) {
    imgEl.classList.add(stepType === "dialogue" ? "prop-desk" : "prop-center");
  }
  if (animClass) {
    void imgEl.offsetWidth;
    imgEl.classList.add(animClass);
  }
}

function renderStep() {
  const node = NODES[state.nodeId];
  if (!node) return;
  const step = node.steps[state.stepIndex];
  if (!step) {
    if (node.next) {
      enterNode(node.next, 0);
    }
    return;
  }

  hideAllOverlays();
  el.hud.classList.remove("hidden");
  el.metaDate.textContent = node.meta.date;
  if (node.meta.tag) {
    el.metaTag.textContent = node.meta.tag;
    el.metaTag.classList.remove("hidden");
  } else {
    el.metaTag.classList.add("hidden");
  }

  // 背景与滤镜
  const bgSrc = step.bg || node.bg;
  if (bgSrc) el.bgImg.src = bgSrc;
  el.bgImg.className = step.bgClass !== undefined ? step.bgClass : (node.bgClass || "");
  el.bgTint.className = step.tint !== undefined ? step.tint : (node.tint || "");

  // 剪影 / 旗帜 / 道具
  setDeco(el.crowdImg, step.crowd !== undefined ? step.crowd : node.crowd, "", step.type);
  setDeco(el.flagImg, step.flag !== undefined ? step.flag : node.flag, step.flagAnim || "", step.type);
  setDeco(el.propImg, step.prop !== undefined ? step.prop : node.prop, step.propAnim || "", step.type);

  // 人物进退场
  if (step.left !== undefined) state.leftChar = step.left;
  if (step.right !== undefined) state.rightChar = step.right;

  setCharacterSlot(
    el.charLeft,
    el.charLeftImg,
    el.nameplateLeft,
    state.leftChar,
    step.enterLeft ? "slide-in-left" : "",
    step.leftEmotion || ""
  );
  setCharacterSlot(
    el.charRight,
    el.charRightImg,
    el.nameplateRight,
    state.rightChar,
    step.enterRight ? "slide-in-right" : "",
    step.rightEmotion || ""
  );
  el.charVoice.classList.add("hidden");

  if (step.sfx) playSfx(step.sfx);

  // 根据步骤类型进入对应独立界面状态
  if (step.type === "year") {
    state.mode = "prologue";
    el.prologueYearText.textContent = step.year;
    el.prologueYearLayer.classList.remove("hidden");
    el.narrationText.textContent = step.text;
    el.narrationZone.classList.remove("hidden");
    el.advanceLabel.textContent = "继续剧情";
    el.advanceBtn.classList.remove("hidden");
  } else if (step.type === "title_end") {
    showTitleScreen();
    return;
  } else if (step.type === "narration") {
    state.mode = "story";
    updateCharacterFocus(null);
    el.narrationText.textContent = step.text;
    el.narrationZone.classList.remove("hidden");
    el.advanceLabel.textContent = "继续剧情";
    el.advanceBtn.classList.remove("hidden");
  } else if (step.type === "voiceover") {
    state.mode = "story";
    el.charLeft.classList.add("is-dimmed");
    el.charRight.classList.add("is-dimmed");
    if (step.voiceChar && ASSETS.chars[step.voiceChar]) {
      el.charVoiceImg.src = ASSETS.chars[step.voiceChar];
      el.nameplateVoice.querySelector(".nameplate-name").textContent = CHARACTER_NAMES[step.voiceChar] || "";
      el.charVoice.classList.remove("hidden");
      el.nameplateVoice.classList.remove("hidden");
    }
    el.narrationText.textContent = `“${step.text}”`;
    el.narrationZone.classList.remove("hidden");
    el.advanceLabel.textContent = "继续剧情";
    el.advanceBtn.classList.remove("hidden");
  } else if (step.type === "dialogue") {
    state.mode = "story";
    updateCharacterFocus(step.side);
    el.dialogueBox.classList.remove("pos-left", "pos-right", "pos-center");
    if (step.side === "left") {
      el.dialogueBox.classList.add("pos-left");
    } else if (step.side === "right") {
      el.dialogueBox.classList.add("pos-right");
    } else {
      el.dialogueBox.classList.add("pos-center");
    }
    el.dialogueText.textContent =
      step.speaker === "officials" ? `群臣齐呼：“${step.text}”` : step.text;
    el.dialogueBox.classList.remove("hidden");
    el.advanceLabel.textContent = "继续剧情";
    el.advanceBtn.classList.remove("hidden");
  } else if (step.type === "document") {
    state.mode = "story";
    el.charLeft.classList.add("choice-dimmed");
    el.charRight.classList.add("choice-dimmed");
    el.documentBg.src = step.docBg;
    el.docKicker.textContent = step.kicker || "";
    el.docTitle.textContent = step.title || "";
    el.docBody.textContent = step.body || "";
    el.docFooter.textContent = step.footer || "";
    el.documentOverlay.classList.remove("hidden");
    el.advanceLabel.textContent = "收起文件";
    el.advanceBtn.classList.remove("hidden");
  } else if (step.type === "choice") {
    state.mode = "choice";
    el.bgImg.classList.add("dimmed-bg");
    el.charLeft.classList.add("choice-dimmed");
    el.charRight.classList.add("choice-dimmed");
    el.choiceQuestion.textContent = step.question;
    renderChoices(step.options);
    el.choiceOverlay.classList.remove("hidden");
  } else if (step.type === "ending") {
    state.mode = "ending";
    el.bgImg.classList.add("dimmed-bg");
    el.endingTitle.textContent = step.title;
    el.endingText.textContent = step.text;
    el.endingOverlay.classList.remove("hidden");
  } else if (step.type === "curtain_trigger") {
    showCurtainCall();
    return;
  }

  playStepVoice();
  saveProgress();
}

function renderChoices(options) {
  el.choiceGrid.innerHTML = "";
  el.choiceGrid.className = "";
  if (options.length === 2) {
    el.choiceGrid.classList.add("cols-2");
  } else if (options.length === 3) {
    el.choiceGrid.classList.add("cols-3");
  } else {
    el.choiceGrid.classList.add("cols-4");
  }

  options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.index = String(idx);
    btn.innerHTML = `
      <span class="choice-key">${idx + 1}</span>
      <span class="choice-label">${opt.label}</span>
    `;
    btn.addEventListener("click", () => selectChoice(opt.next));
    el.choiceGrid.appendChild(btn);
  });
}

function selectChoice(nextNodeId) {
  enterNode(nextNodeId, 0);
}

function enterNode(nodeId, stepIndex = 0, preservedLeft = null, preservedRight = null) {
  state.nodeId = nodeId;
  state.stepIndex = stepIndex;
  state.leftChar = preservedLeft;
  state.rightChar = preservedRight;
  renderStep();
}

function advanceStep() {
  if (state.mode !== "story" && state.mode !== "prologue") return;
  state.stepIndex += 1;
  renderStep();
}

function showTitleScreen() {
  state.mode = "title";
  hideAllOverlays();
  el.hud.classList.add("hidden");
  el.charLeft.classList.add("hidden");
  el.charRight.classList.add("hidden");
  el.charVoice.classList.add("hidden");
  el.crowdImg.classList.add("hidden");
  el.flagImg.classList.add("hidden");
  el.propImg.classList.add("hidden");

  el.bgImg.src = ASSETS.bgs.montage;
  el.bgImg.className = "sepia-filter";
  el.bgTint.className = "dark-gold";
  el.titleScreen.classList.remove("hidden");

  const saved = loadProgress();
  if (saved) {
    el.continueBtn.classList.remove("hidden");
  } else {
    el.continueBtn.classList.add("hidden");
  }
}

// ================= 四大结局总览 =================
let galleryReturnTarget = "title";

function showEndingsGallery(from = "title") {
  galleryReturnTarget = from;
  state.mode = "gallery";
  hideAllOverlays();
  el.hud.classList.remove("hidden");
  el.metaDate.textContent = "1916年　四种结局";
  el.metaTag.textContent = "设计意图总览";
  el.metaTag.classList.remove("hidden");

  el.endingsGalleryGrid.innerHTML = "";
  ALL_ENDINGS_OVERVIEW.forEach((item) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.innerHTML = `
      <div class="gallery-card-top">
        <h3 class="gallery-card-title">${item.title}</h3>
        <span class="gallery-card-route">${item.routeLabel}</span>
      </div>
      <p class="gallery-card-summary">“${item.summary}”</p>
      <p class="gallery-card-meaning">${item.meaning}</p>
      <div class="gallery-card-actions">
        <button type="button" class="gallery-play-btn" data-ending="${item.id}">▶ 演示此结局剧情</button>
      </div>
    `;
    card.querySelector(".gallery-play-btn").addEventListener("click", () => {
      enterNode(item.id, 0);
    });
    el.endingsGalleryGrid.appendChild(card);
  });

  el.endingsGalleryScreen.classList.remove("hidden");
}

// ================= 历史总结 =================
function showSummaryScreen() {
  state.mode = "summary";
  hideAllOverlays();
  el.charLeft.classList.add("hidden");
  el.charRight.classList.add("hidden");
  el.crowdImg.classList.add("hidden");
  el.flagImg.classList.add("hidden");
  el.propImg.classList.add("hidden");

  el.bgImg.src = ASSETS.bgs.map;
  el.bgImg.className = "sepia-filter";
  el.bgTint.className = "dark-gold";
  el.metaDate.textContent = "1916年　历史总结";
  el.metaTag.textContent = "帝制不可重来";
  el.metaTag.classList.remove("hidden");

  el.summaryBody.innerHTML = "";
  el.summaryFooter.classList.add("hidden");
  el.summaryScreen.classList.remove("hidden");

  if (state.summaryTimer) clearTimeout(state.summaryTimer);
  let idx = 0;
  function revealNext() {
    if (state.mode !== "summary" || idx >= SUMMARY_ITEMS.length) {
      el.summaryFooter.classList.remove("hidden");
      return;
    }
    const item = SUMMARY_ITEMS[idx];
    const p = document.createElement("p");
    p.className = `summary-item ${item.type}`;
    p.textContent = item.text;
    el.summaryBody.appendChild(p);
    el.summaryBody.scrollTop = el.summaryBody.scrollHeight;
    idx += 1;
    const delay = item.pauseMs ? item.pauseMs : 350;
    state.summaryTimer = setTimeout(revealNext, delay);
  }
  revealNext();
}

// ================= 谢幕画面 =================
function showCurtainCall() {
  state.mode = "curtain";
  hideAllOverlays();
  el.hud.classList.add("hidden");
  el.bgImg.src = ASSETS.bgs.stage;
  el.bgImg.className = "";
  el.bgTint.className = "";

  el.curtainCast.innerHTML = "";
  el.curtainCenter.classList.add("hidden");
  el.curtainScreen.classList.remove("curtains-open", "hidden");

  setTimeout(() => {
    el.curtainScreen.classList.add("curtains-open");
  }, 80);

  CURTAIN_CAST.forEach((member, idx) => {
    const img = document.createElement("img");
    img.src = ASSETS.chars[member.key];
    img.alt = member.name;
    img.className = "pixel-img curtain-char";
    el.curtainCast.appendChild(img);
    setTimeout(() => {
      img.classList.add("visible");
    }, 550 + idx * 160);
  });

  setTimeout(() => {
    el.curtainCenter.classList.remove("hidden");
  }, 550 + CURTAIN_CAST.length * 160 + 250);
}

function endGameToTitle() {
  el.curtainScreen.classList.remove("curtains-open");
  setTimeout(() => {
    el.fadeCurtain.classList.remove("hidden");
    el.fadeCurtain.classList.add("active");
    setTimeout(() => {
      showTitleScreen();
      el.fadeCurtain.classList.remove("active");
      setTimeout(() => el.fadeCurtain.classList.add("hidden"), 400);
    }, 850);
  }, 1100);
}

// ================= 事件绑定 =================
el.advanceBtn.addEventListener("click", advanceStep);

el.startBtn.addEventListener("click", () => {
  enterNode("ch1_jurentang", 0);
});

el.continueBtn.addEventListener("click", () => {
  const saved = loadProgress();
  if (saved) {
    enterNode(saved.nodeId, saved.stepIndex, saved.leftChar, saved.rightChar);
  }
});

el.restartBtn.addEventListener("click", () => {
  showTitleScreen();
});

el.endingRestartBtn.addEventListener("click", () => {
  enterNode("prologue", 0);
});

el.endingTitleBtn.addEventListener("click", () => {
  showTitleScreen();
});

el.toEndingsGalleryBtn.addEventListener("click", () => showEndingsGallery("ending"));
el.titleEndingsBtn.addEventListener("click", () => showEndingsGallery("title"));
el.endingCurtainBtn.addEventListener("click", showCurtainCall);
el.galleryToCurtainBtn.addEventListener("click", showCurtainCall);
el.galleryBackBtn.addEventListener("click", () => {
  if (galleryReturnTarget === "ending") {
    hideAllOverlays();
    state.mode = "ending";
    el.endingOverlay.classList.remove("hidden");
  } else {
    showTitleScreen();
  }
});
el.toCurtainBtn.addEventListener("click", showCurtainCall);

el.playAgainBtn.addEventListener("click", () => {
  enterNode("prologue", 0);
});

el.endGameBtn.addEventListener("click", endGameToTitle);

el.fontBtn.addEventListener("click", () => {
  state.largeFont = !state.largeFont;
  document.body.classList.toggle("font-large", state.largeFont);
  el.fontBtn.textContent = state.largeFont ? "字号：放大" : "字号：标准";
});

el.soundBtn.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  el.soundBtn.textContent = state.soundEnabled ? "音效：开" : "音效：关";
});

el.voiceBtn.addEventListener("click", () => {
  state.voiceEnabled = !state.voiceEnabled;
  el.voiceBtn.textContent = state.voiceEnabled ? "语音：开" : "语音：关";
  el.voiceBtn.setAttribute("aria-pressed", String(state.voiceEnabled));
  if (state.voiceEnabled && ["story", "prologue", "ending"].includes(state.mode)) playStepVoice();
  else stopVoice();
});

el.fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
});

document.addEventListener("keydown", (e) => {
  if (state.mode === "choice") {
    const idx = Number(e.key) - 1;
    if (idx >= 0 && idx <= 3) {
      const btn = el.choiceGrid.querySelector(`.choice-btn[data-index="${idx}"]`);
      if (btn) btn.click();
    }
    return;
  }
  if ((state.mode === "story" || state.mode === "prologue") && (e.key === " " || e.key === "Enter" || e.key === "ArrowRight")) {
    e.preventDefault();
    advanceStep();
  }
});

// 初始化
updateViewportScale();
enterNode("prologue", 0);
})();
