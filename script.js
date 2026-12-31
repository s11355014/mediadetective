(() => {
  const STORAGE_KEY = "media_detective_state_v2";

  const MODULES = {
    m1: { title: "第一部分：媒體識讀重要性", desc: "這裡放置 2-1 的視窗化互動教材。" },
    m2: { title: "第二部分：相關理論", desc: "這裡放置 2-2 的九大理論彈窗與互動術語教材。" },
    m3: { title: "第三部分：通用辨別與溯源方法", desc: "這裡放置 2-3 的 SIFT 辨別方法與互動練習。" },
    m4: { title: "第四部分：最終挑戰（案件偵探小遊戲）", desc: "恭喜解鎖！這裡將進入 2-4 案件偵探小遊戲。" }
  };

  // 預設狀態
  let state = {
    progress: { m1: false, m2: false, m3: false },
    musicEnabled: false,
    sfxEnabled: true
  };

  let currentView = "view-home";
  let lastViewBeforeCredits = "view-home";
  let activeModuleId = null;

  // 讀取本機進度
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        state = {
          progress: { m1: false, m2: false, m3: false, ...(saved.progress || {}) },
          musicEnabled: Boolean(saved.musicEnabled),
          sfxEnabled: saved.sfxEnabled !== undefined ? Boolean(saved.sfxEnabled) : true
        };
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // ===== 輕量音效（Web Audio API） =====
  let audioCtx = null;
  function playTone(freq, duration = 0.08, type = "sine") {
    if (!state.sfxEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {}
  }

  const sfx = {
    click: () => playTone(520, 0.06, "triangle"),
    success: () => {
      playTone(523.25, 0.09, "sine");
      setTimeout(() => playTone(659.25, 0.12, "sine"), 80);
    },
    warn: () => {
      playTone(220, 0.14, "sawtooth");
      setTimeout(() => playTone(180, 0.18, "sawtooth"), 110);
    }
  };

  // ===== DOM 參照 =====
  const views = {
    home: document.getElementById("view-home"),
    select: document.getElementById("view-select"),
    module: document.getElementById("view-module"),
    credits: document.getElementById("view-credits")
  };

  const optionsModal = document.getElementById("optionsModal");
  const warningModal = document.getElementById("warningModal");
  const finalZone = document.getElementById("finalZone");
  const btnFinalChallenge = document.getElementById("btnFinalChallenge");
  const finalSubText = document.getElementById("finalSubText");
  const toggleMusic = document.getElementById("toggleMusic");
  const toggleSfx = document.getElementById("toggleSfx");

  // ===== 頁面切換 =====
  function switchView(targetId) {
    Object.values(views).forEach((el) => el.classList.remove("active"));
    const next = document.getElementById(targetId);
    if (next) {
      next.classList.add("active");
      currentView = targetId;
    }
  }

  // ===== 更新選擇頁面 UI =====
  function renderSelectPage() {
    ["m1", "m2", "m3"].forEach((id) => {
      const btn = document.querySelector(`.module-btn[data-module="${id}"]`);
      const statusEl = document.getElementById(`status-${id}`);
      const done = Boolean(state.progress[id]);
      btn.classList.toggle("completed", done);
      statusEl.textContent = done ? "已完成 ✓" : "未完成";
    });

    const allDone = state.progress.m1 && state.progress.m2 && state.progress.m3;
    finalZone.classList.toggle("unlocked", allDone);
    finalZone.classList.toggle("locked", !allDone);

    if (allDone) {
      btnFinalChallenge.childNodes[0].nodeValue = "進入第四部分（最終挑戰）";
      finalSubText.textContent = "已解鎖！點擊開始挑戰";
    } else {
      btnFinalChallenge.childNodes[0].nodeValue = "第四部分（最終挑戰）";
      finalSubText.textContent = "需完成上方三個學習部分後解鎖";
    }
  }

  function syncOptionToggles() {
    toggleMusic.checked = state.musicEnabled;
    toggleSfx.checked = state.sfxEnabled;
  }

  function openOptions() {
    sfx.click();
    syncOptionToggles();
    optionsModal.classList.remove("hidden");
  }

  function closeOptions() {
    sfx.click();
    optionsModal.classList.add("hidden");
  }

  // ===== 事件綁定 =====
  // 工具列標題回首頁
  document.getElementById("btnHomeLogo").addEventListener("click", () => {
    sfx.click();
    switchView("view-home");
  });

  // 工具列齒輪 & 首頁選項按鈕
  document.getElementById("btnToolbarOptions").addEventListener("click", openOptions);
  document.getElementById("btnHomeOptions").addEventListener("click", openOptions);
  document.getElementById("btnCloseOptions").addEventListener("click", closeOptions);

  // 首頁「開始學習」→ 選擇頁面
  document.getElementById("btnStartLearning").addEventListener("click", () => {
    sfx.click();
    renderSelectPage();
    switchView("view-select");
  });

  // 選擇頁面：上方三個學習部分
  document.querySelectorAll(".module-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.click();
      activeModuleId = btn.dataset.module;
      const info = MODULES[activeModuleId];
      document.getElementById("moduleStageTitle").textContent = info.title;
      document.getElementById("moduleStageDesc").textContent = info.desc;
      document.getElementById("btnCompleteModule").style.display = "inline-block";
      switchView("view-module");
    });
  });

  // 單元內返回 / 完成並變綠
  document.getElementById("btnBackToSelect").addEventListener("click", () => {
    sfx.click();
    renderSelectPage();
    switchView("view-select");
  });

  document.getElementById("btnCompleteModule").addEventListener("click", () => {
    if (activeModuleId && ["m1", "m2", "m3"].includes(activeModuleId)) {
      state.progress[activeModuleId] = true;
      saveState();
    }
    sfx.success();
    renderSelectPage();
    switchView("view-select");
  });

  // 下方第四部分（最終挑戰）
  btnFinalChallenge.addEventListener("click", () => {
    const allDone = state.progress.m1 && state.progress.m2 && state.progress.m3;
    if (!allDone) {
      sfx.warn();
      // 觸發區塊紅色閃爍
      finalZone.classList.remove("flash-red");
      void finalZone.offsetWidth; // 重新觸發動畫
      finalZone.classList.add("flash-red");
      warningModal.classList.remove("hidden");
      return;
    }

    sfx.success();
    activeModuleId = "m4";
    document.getElementById("moduleStageTitle").textContent = MODULES.m4.title;
    document.getElementById("moduleStageDesc").textContent = MODULES.m4.desc;
    document.getElementById("btnCompleteModule").style.display = "none";
    switchView("view-module");
  });

  document.getElementById("btnCloseWarning").addEventListener("click", () => {
    sfx.click();
    warningModal.classList.add("hidden");
  });

  // 選項：音樂開關 / 音效開關
  toggleMusic.addEventListener("change", () => {
    state.musicEnabled = toggleMusic.checked;
    saveState();
    sfx.click();
  });

  toggleSfx.addEventListener("change", () => {
    state.sfxEnabled = toggleSfx.checked;
    saveState();
    if (state.sfxEnabled) sfx.click();
  });

  // 選項：重置遊戲進度
  document.getElementById("btnResetProgress").addEventListener("click", () => {
    state.progress = { m1: false, m2: false, m3: false };
    saveState();
    sfx.warn();
    renderSelectPage();
    closeOptions();
  });

  // 選項：版權滾動頁連結
  document.getElementById("btnOpenCredits").addEventListener("click", () => {
    sfx.click();
    lastViewBeforeCredits = currentView;
    optionsModal.classList.add("hidden");
    // 重新啟動滾動動畫
    const track = document.getElementById("creditsTrack");
    track.style.animation = "none";
    void track.offsetWidth;
    track.style.animation = "";
    switchView("view-credits");
  });

  document.getElementById("btnCloseCredits").addEventListener("click", () => {
    sfx.click();
    switchView(lastViewBeforeCredits);
  });

  // ===== 初始化 =====
  loadState();
  syncOptionToggles();
  renderSelectPage();
})();