(() => {
  // 상태 관리
  const state = {
    currentClusterIdx: 0,
    currentScriptIdx: 0,
    currentSwitchIdx: 0,
    currentSentenceIdx: 0,
    voices: [],
    selectedVoiceName: localStorage.getItem("opic_voice") || "",
    rate: parseFloat(localStorage.getItem("opic_rate") || "0.95"),
    showKorean: localStorage.getItem("opic_show_ko") !== "false",
    highlight: true,
    repeatSentence: false,
    blindMode: "off", // off | partial | strict
    isPlaying: false,
    isShadowing: false,
    shadowTimerId: null,
    shadowIntervalId: null,
    userName: localStorage.getItem("opic_name") || "Minseok",
    livePeriod: localStorage.getItem("opic_period") || "two years",
    doneMap: JSON.parse(localStorage.getItem(getTodayKey()) || "{}"),
    timerSeconds: 40 * 60,
    timerRunning: false,
    timerInterval: null,
    mediaRecorder: null,
    recordedChunks: [],
    isRecording: false
  };

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `opic_done_${y}-${m}-${day}`;
  }

  // DOM 요소
  const el = {
    clusterNav: document.getElementById("clusterNav"),
    cheatChips: document.getElementById("cheatChips"),
    scriptClusterTag: document.getElementById("scriptClusterTag"),
    scriptTypeTag: document.getElementById("scriptTypeTag"),
    scriptTitle: document.getElementById("scriptTitle"),
    scriptTip: document.getElementById("scriptTip"),
    scriptFlow: document.getElementById("scriptFlow"),
    markDoneBtn: document.getElementById("markDoneBtn"),
    switchBar: document.getElementById("switchBar"),
    switchButtons: document.getElementById("switchButtons"),
    playAllBtn: document.getElementById("playAllBtn"),
    shadowModeBtn: document.getElementById("shadowModeBtn"),
    stopBtn: document.getElementById("stopBtn"),
    voiceSelect: document.getElementById("voiceSelect"),
    rateSlider: document.getElementById("rateSlider"),
    rateValue: document.getElementById("rateValue"),
    showKoreanToggle: document.getElementById("showKoreanToggle"),
    highlightToggle: document.getElementById("highlightToggle"),
    repeatSentenceToggle: document.getElementById("repeatSentenceToggle"),
    blindBtns: document.querySelectorAll(".seg-btn"),
    recordBtn: document.getElementById("recordBtn"),
    recordedAudio: document.getElementById("recordedAudio"),
    shadowStatus: document.getElementById("shadowStatus"),
    shadowPhaseBadge: document.getElementById("shadowPhaseBadge"),
    shadowStatusMsg: document.getElementById("shadowStatusMsg"),
    shadowProgressBar: document.getElementById("shadowProgressBar"),
    sentenceList: document.getElementById("sentenceList"),
    timerDisplay: document.getElementById("timerDisplay"),
    timerToggleBtn: document.getElementById("timerToggleBtn"),
    timerResetBtn: document.getElementById("timerResetBtn"),
    todayProgress: document.getElementById("todayProgress"),
    userNameInput: document.getElementById("userNameInput"),
    livePeriodInput: document.getElementById("livePeriodInput")
  };

  function getCurrentCluster() {
    return OPIC_CLUSTERS[state.currentClusterIdx];
  }

  function getCurrentScript() {
    return getCurrentCluster().scripts[state.currentScriptIdx];
  }

  function resolveSentence(raw) {
    const script = getCurrentScript();
    let text = raw
      .replace(/\{NAME\}/g, state.userName.trim() || "Minseok")
      .replace(/\{PERIOD\}/g, state.livePeriod.trim() || "two years");
    if (text.includes("{SWITCH}") && script.switches && script.switches.length > 0) {
      const sw = script.switches[state.currentSwitchIdx] || script.switches[0];
      text = text.replace("{SWITCH}", sw.text);
    }
    return text;
  }

  function getResolvedSentences() {
    return getCurrentScript().sentences.map(resolveSentence);
  }

  function resolveKorean(raw) {
    if (!raw) return "";
    const script = getCurrentScript();
    let text = raw
      .replace(/\{NAME\}/g, state.userName.trim() || "Minseok")
      .replace(/\{PERIOD\}/g, state.livePeriod.trim() || "2년");
    if (text.includes("{SWITCH}") && script.switches && script.switches.length > 0) {
      const sw = script.switches[state.currentSwitchIdx] || script.switches[0];
      text = text.replace("{SWITCH}", sw.ko || sw.text);
    }
    return text;
  }

  function getResolvedKorean() {
    const script = getCurrentScript();
    if (!script.ko) return [];
    return script.ko.map(resolveKorean);
  }

  // 원어민 영어 음성 목록 로드 (Natural / Online / US English 우선)
  function loadVoices() {
    const allVoices = window.speechSynthesis.getVoices();
    const enVoices = allVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith("en"));
    enVoices.sort((a, b) => scoreVoice(b) - scoreVoice(a));
    state.voices = enVoices.length ? enVoices : allVoices;

    el.voiceSelect.innerHTML = "";
    state.voices.forEach(v => {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = `${v.name} (${v.lang})`;
      el.voiceSelect.appendChild(opt);
    });

    if (state.selectedVoiceName && state.voices.some(v => v.name === state.selectedVoiceName)) {
      el.voiceSelect.value = state.selectedVoiceName;
    } else if (state.voices.length > 0) {
      state.selectedVoiceName = state.voices[0].name;
      el.voiceSelect.value = state.selectedVoiceName;
    }
  }

  function scoreVoice(v) {
    const name = v.name.toLowerCase();
    let score = 0;
    if (v.lang.toLowerCase() === "en-us") score += 40;
    if (name.includes("natural") || name.includes("online")) score += 50;
    if (name.includes("aria") || name.includes("ava") || name.includes("andrew") || name.includes("jenny")) score += 25;
    if (name.includes("google us english")) score += 35;
    return score;
  }

  function getSelectedVoice() {
    return state.voices.find(v => v.name === state.selectedVoiceName) || state.voices[0] || null;
  }

  // TTS 재생
  function speakText(text, onEnd) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = getSelectedVoice();
    if (voice) utter.voice = voice;
    utter.lang = voice ? voice.lang : "en-US";
    utter.rate = state.rate;
    utter.pitch = 1.0;
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    window.speechSynthesis.speak(utter);
  }

  function stopPlayback() {
    window.speechSynthesis.cancel();
    state.isPlaying = false;
    state.isShadowing = false;
    clearTimeout(state.shadowTimerId);
    clearInterval(state.shadowIntervalId);
    el.shadowStatus.classList.add("hidden");
    el.playAllBtn.textContent = "전체 재생";
    el.shadowModeBtn.textContent = "쉐도잉 모드 (듣고 따라 말하기)";
    updateActiveCardUI(-1, false);
  }

  function playSingleSentence(idx) {
    stopPlayback();
    state.currentSentenceIdx = idx;
    const sentences = getResolvedSentences();
    updateActiveCardUI(idx, false);
    speakText(sentences[idx], () => {
      if (state.repeatSentence) {
        state.shadowTimerId = setTimeout(() => playSingleSentence(idx), 600);
      }
    });
  }

  function playFrom(idx, shadowing) {
    stopPlayback();
    state.isPlaying = true;
    state.isShadowing = shadowing;
    state.currentSentenceIdx = idx;

    if (shadowing) {
      el.shadowModeBtn.textContent = "쉐도잉 진행 중 (중지)";
      el.shadowStatus.classList.remove("hidden");
    } else {
      el.playAllBtn.textContent = "재생 중 (중지)";
    }

    runStep(idx);
  }

  function runStep(idx) {
    if (!state.isPlaying) return;
    const sentences = getResolvedSentences();
    if (idx >= sentences.length) {
      stopPlayback();
      return;
    }

    state.currentSentenceIdx = idx;
    const text = sentences[idx];
    updateActiveCardUI(idx, false);

    if (state.isShadowing) {
      el.shadowPhaseBadge.textContent = `원어민 듣기 (${idx + 1}/${sentences.length})`;
      el.shadowPhaseBadge.classList.remove("speak");
      el.shadowStatusMsg.textContent = "원어민의 강세와 호흡을 주의 깊게 들으세요.";
      el.shadowProgressBar.style.width = "0%";
    }

    const startTime = Date.now();
    speakText(text, () => {
      if (!state.isPlaying) return;

      if (!state.isShadowing) {
        const nextIdx = state.repeatSentence ? idx : idx + 1;
        state.shadowTimerId = setTimeout(() => runStep(nextIdx), 450);
        return;
      }

      // 쉐도잉 따라 말하기 대기 시간 계산 (실제 발화 시간 + 1.2초 여유)
      const spokenMs = Math.max(2000, Date.now() - startTime);
      const waitMs = Math.min(12000, Math.round(spokenMs * 1.15 + 1200));
      updateActiveCardUI(idx, true);

      el.shadowPhaseBadge.textContent = `따라 말하기 (${(waitMs / 1000).toFixed(1)}초)`;
      el.shadowPhaseBadge.classList.add("speak");
      el.shadowStatusMsg.textContent = "지금 소리 내어 똑같이 따라 말해보세요!";

      const waitStart = Date.now();
      clearInterval(state.shadowIntervalId);
      state.shadowIntervalId = setInterval(() => {
        const elapsed = Date.now() - waitStart;
        const pct = Math.min(100, (elapsed / waitMs) * 100);
        el.shadowProgressBar.style.width = `${pct}%`;
      }, 60);

      state.shadowTimerId = setTimeout(() => {
        clearInterval(state.shadowIntervalId);
        el.shadowProgressBar.style.width = "100%";
        if (!state.isPlaying) return;
        const nextIdx = state.repeatSentence ? idx : idx + 1;
        runStep(nextIdx);
      }, waitMs);
    });
  }

  function updateActiveCardUI(idx, isSpeakPhase) {
    const cards = el.sentenceList.querySelectorAll(".sentence-card");
    cards.forEach((card, i) => {
      card.classList.toggle("active", i === idx);
      card.classList.toggle("shadow-speak", i === idx && isSpeakPhase);
      if (i === idx) {
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  // 텍스트 하이라이팅 & 블라인드(암기 가림) 렌더링
  function formatSentenceHTML(text) {
    if (state.blindMode !== "off") {
      return formatBlindHTML(text, state.blindMode);
    }
    if (!state.highlight) return escapeHTML(text);

    let html = escapeHTML(text);

    // 필러 강조
    OPIC_FILLERS.forEach(phrase => {
      const re = new RegExp(`(${escapeRegex(phrase)})`, "gi");
      html = html.replace(re, `<span class="hl-filler">$1</span>`);
    });

    // 과거 시제 동사 강조 (이미 태그 안에 있는 것은 피함)
    OPIC_PAST_VERBS.forEach(verb => {
      const re = new RegExp(`(?![^<]*>)\\b(${escapeRegex(verb)})\\b`, "gi");
      html = html.replace(re, `<span class="hl-past">$1</span>`);
    });

    return html;
  }

  function formatBlindHTML(text, mode) {
    // 문장을 단어 단위로 쪼개어 핵심어/필러만 남기고 마스킹
    const words = text.split(/(\s+)/);
    return words.map((token, idx) => {
      if (/^\s+$/.test(token)) return token;
      const clean = token.replace(/[^a-zA-Z']/g, "").toLowerCase();
      const isFillerWord = ["well", "honestly", "actually", "usually", "however", "overall", "surprisingly", "long", "story", "short", "used", "back"].includes(clean);
      const isKeep = mode === "partial"
        ? (idx % 4 === 0 || isFillerWord || clean.length <= 2)
        : (idx === 0 || isFillerWord);

      if (isKeep) {
        return isFillerWord
          ? `<span class="hl-filler">${escapeHTML(token)}</span>`
          : escapeHTML(token);
      }
      return `<span class="masked-word" onclick="event.stopPropagation(); this.classList.toggle('revealed')">${escapeHTML(token)}</span>`;
    }).join("");
  }

  function escapeHTML(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // 렌더링
  function renderSidebar() {
    el.clusterNav.innerHTML = "";
    let totalScripts = 0;
    let doneCount = 0;

    OPIC_CLUSTERS.forEach((cluster, cIdx) => {
      const group = document.createElement("div");
      const title = document.createElement("div");
      title.className = "cluster-group-title";
      title.innerHTML = `<span>${cluster.name}</span><span>${cluster.badge}</span>`;
      group.appendChild(title);

      cluster.scripts.forEach((script, sIdx) => {
        totalScripts++;
        const isDone = Boolean(state.doneMap[script.id]);
        if (isDone) doneCount++;

        const btn = document.createElement("button");
        btn.className = "script-nav-btn";
        if (cIdx === state.currentClusterIdx && sIdx === state.currentScriptIdx) {
          btn.classList.add("active");
        }
        btn.innerHTML = `<span>${script.title}</span><span class="done-dot ${isDone ? "done" : ""}"></span>`;
        btn.onclick = () => {
          stopPlayback();
          state.currentClusterIdx = cIdx;
          state.currentScriptIdx = sIdx;
          state.currentSwitchIdx = 0;
          state.currentSentenceIdx = 0;
          renderAll();
        };
        group.appendChild(btn);
      });

      el.clusterNav.appendChild(group);
    });

    el.todayProgress.textContent = `${doneCount} / ${totalScripts} 완료`;
  }

  function renderCheatChips() {
    el.cheatChips.innerHTML = "";
    const all = [...OPIC_CHEAT_KEYS.intro, ...OPIC_CHEAT_KEYS.transition, ...OPIC_CHEAT_KEYS.closing];
    all.forEach(phrase => {
      const chip = document.createElement("button");
      chip.className = "cheat-chip";
      chip.textContent = phrase;
      chip.title = "클릭하면 원어민 발음 재생";
      chip.onclick = () => speakText(phrase);
      el.cheatChips.appendChild(chip);
    });
  }

  function renderMain() {
    const cluster = getCurrentCluster();
    const script = getCurrentScript();

    el.scriptClusterTag.textContent = `${cluster.name} (${cluster.topics})`;
    el.scriptTypeTag.textContent = script.type;
    el.scriptTitle.textContent = script.title;
    el.scriptTip.textContent = script.tip || "";
    el.scriptFlow.textContent = script.flow ? `답변 뼈대: ${script.flow}` : "";
    el.scriptFlow.classList.toggle("hidden", !script.flow);

    const isDone = Boolean(state.doneMap[script.id]);
    el.markDoneBtn.textContent = isDone ? "오늘 완료됨" : "오늘 완료 체크";
    el.markDoneBtn.classList.toggle("done", isDone);

    // 돌려막기 스위치
    if (script.switches && script.switches.length > 0) {
      el.switchBar.classList.remove("hidden");
      el.switchButtons.innerHTML = "";
      script.switches.forEach((sw, idx) => {
        const b = document.createElement("button");
        b.className = `switch-btn ${idx === state.currentSwitchIdx ? "active" : ""}`;
        b.textContent = sw.label;
        b.onclick = () => {
          stopPlayback();
          state.currentSwitchIdx = idx;
          renderMain();
        };
        el.switchButtons.appendChild(b);
      });
    } else {
      el.switchBar.classList.add("hidden");
    }

    // 문장 카드
    const sentences = getResolvedSentences();
    const koList = getResolvedKorean();
    el.sentenceList.innerHTML = "";
    sentences.forEach((text, idx) => {
      const koText = koList[idx] || "";
      const koHTML = (state.showKorean && koText)
        ? `<div class="sentence-ko">${escapeHTML(koText)}</div>`
        : "";
      const card = document.createElement("div");
      card.className = "sentence-card";
      card.innerHTML = `
        <div class="sentence-num">${idx + 1}</div>
        <div class="sentence-body">
          <div class="sentence-text">${formatSentenceHTML(text)}</div>
          ${koHTML}
        </div>
        <div class="sentence-actions">
          <button class="icon-btn" title="이 문장만 듣기">듣기</button>
          <button class="icon-btn shadow-from-btn" title="이 문장부터 쉐도잉">쉐도잉</button>
        </div>
      `;
      card.onclick = () => playSingleSentence(idx);
      card.querySelector(".shadow-from-btn").onclick = (e) => {
        e.stopPropagation();
        playFrom(idx, true);
      };
      el.sentenceList.appendChild(card);
    });
  }

  function renderAll() {
    renderSidebar();
    renderMain();
  }

  // 40분 타이머
  function updateTimerDisplay() {
    const mins = String(Math.floor(state.timerSeconds / 60)).padStart(2, "0");
    const secs = String(state.timerSeconds % 60).padStart(2, "0");
    el.timerDisplay.textContent = `${mins}:${secs}`;
  }

  function toggleTimer() {
    if (state.timerRunning) {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
      el.timerToggleBtn.textContent = "재개";
    } else {
      state.timerRunning = true;
      el.timerToggleBtn.textContent = "일시정지";
      state.timerInterval = setInterval(() => {
        if (state.timerSeconds > 0) {
          state.timerSeconds--;
          updateTimerDisplay();
        } else {
          clearInterval(state.timerInterval);
          state.timerRunning = false;
          el.timerToggleBtn.textContent = "완료!";
          alert("오늘 40분 오픽 쉐도잉 목표를 달성했습니다!");
        }
      }, 1000);
    }
  }

  // 내 음성 녹음 (마이크)
  async function toggleRecording() {
    if (state.isRecording && state.mediaRecorder) {
      state.mediaRecorder.stop();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.recordedChunks = [];
      state.mediaRecorder = new MediaRecorder(stream);

      state.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) state.recordedChunks.push(e.data);
      };

      state.mediaRecorder.onstop = () => {
        const blob = new Blob(state.recordedChunks, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        el.recordedAudio.src = url;
        el.recordedAudio.classList.remove("hidden");
        stream.getTracks().forEach(t => t.stop());
        state.isRecording = false;
        el.recordBtn.textContent = "내 쉐도잉 녹음";
        el.recordBtn.classList.remove("recording");
      };

      state.mediaRecorder.start();
      state.isRecording = true;
      el.recordBtn.textContent = "녹음 중지";
      el.recordBtn.classList.add("recording");
    } catch (err) {
      alert("마이크 권한이 필요합니다. 브라우저 상단 주소창에서 마이크를 허용해주세요.");
    }
  }

  // 이벤트 바인딩
  el.playAllBtn.onclick = () => {
    if (state.isPlaying && !state.isShadowing) {
      stopPlayback();
    } else {
      playFrom(0, false);
    }
  };

  el.shadowModeBtn.onclick = () => {
    if (state.isPlaying && state.isShadowing) {
      stopPlayback();
    } else {
      playFrom(0, true);
    }
  };

  el.stopBtn.onclick = stopPlayback;

  el.voiceSelect.onchange = (e) => {
    state.selectedVoiceName = e.target.value;
    localStorage.setItem("opic_voice", state.selectedVoiceName);
  };

  el.rateSlider.oninput = (e) => {
    state.rate = parseFloat(e.target.value);
    el.rateValue.textContent = `${state.rate.toFixed(2)}x`;
    localStorage.setItem("opic_rate", String(state.rate));
  };

  el.showKoreanToggle.checked = state.showKorean;
  el.showKoreanToggle.onchange = (e) => {
    state.showKorean = e.target.checked;
    localStorage.setItem("opic_show_ko", String(state.showKorean));
    renderMain();
  };

  el.highlightToggle.onchange = (e) => {
    state.highlight = e.target.checked;
    renderMain();
  };

  el.repeatSentenceToggle.onchange = (e) => {
    state.repeatSentence = e.target.checked;
  };

  el.blindBtns.forEach(btn => {
    btn.onclick = () => {
      el.blindBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.blindMode = btn.dataset.blind;
      renderMain();
    };
  });

  el.markDoneBtn.onclick = () => {
    const id = getCurrentScript().id;
    state.doneMap[id] = !state.doneMap[id];
    localStorage.setItem(getTodayKey(), JSON.stringify(state.doneMap));
    renderAll();
  };

  el.timerToggleBtn.onclick = toggleTimer;
  el.timerResetBtn.onclick = () => {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    state.timerSeconds = 40 * 60;
    el.timerToggleBtn.textContent = "시작";
    updateTimerDisplay();
  };

  el.recordBtn.onclick = toggleRecording;

  el.userNameInput.value = state.userName;
  el.livePeriodInput.value = state.livePeriod;

  el.userNameInput.oninput = (e) => {
    state.userName = e.target.value;
    localStorage.setItem("opic_name", state.userName);
    renderMain();
  };

  el.livePeriodInput.oninput = (e) => {
    state.livePeriod = e.target.value;
    localStorage.setItem("opic_period", state.livePeriod);
    renderMain();
  };

  // 키보드 단축키
  document.addEventListener("keydown", (e) => {
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    const sentences = getResolvedSentences();

    if (e.code === "Space") {
      e.preventDefault();
      if (state.isPlaying) stopPlayback();
      else playFrom(state.currentSentenceIdx, false);
    } else if (e.key.toLowerCase() === "r") {
      e.preventDefault();
      playSingleSentence(state.currentSentenceIdx);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = Math.min(sentences.length - 1, state.currentSentenceIdx + 1);
      playSingleSentence(next);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = Math.max(0, state.currentSentenceIdx - 1);
      playSingleSentence(prev);
    } else if (e.key.toLowerCase() === "m") {
      e.preventDefault();
      toggleRecording();
    }
  });

  // 초기화
  el.rateSlider.value = String(state.rate);
  el.rateValue.textContent = `${state.rate.toFixed(2)}x`;
  updateTimerDisplay();
  renderCheatChips();
  renderAll();

  loadVoices();
  if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
})();
