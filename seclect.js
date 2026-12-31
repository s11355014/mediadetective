(() => {
  const STORAGE_KEY = "media_detective_state_v2_3";
  const DEV_MODE_KEY = "media_detective_dev_mode";

  const STAGE_URLS = {
    m1: "stage01.html",
    m2: "stage02.html",
    m3: "stage03.html"
  };

  const MODULES = {
    m4: {
      eyebrow: "最終任務",
      title: "最終任務：案件偵探小遊戲",
      desc: "恭喜解鎖！這裡將進入案件偵探小遊戲與隨機題庫挑戰。"
    }
  };

  let state = {
    progress: { m1: false, m2: false, m3: false },
    m1Read: [],
    m2Learned: [],
    m3Mastered: [],
    musicEnabled: false,
    sfxEnabled: true
  };

  let devMode = false;
  let logoClickCount = 0;
  let logoClickTimer = null;
  let logoNavTimer = null;

  let currentView = "view-select";
  let lastViewBeforeCredits = "view-select";
  let activeModuleId = null;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") {
        state = {
          ...saved,
          progress: { m1: false, m2: false, m3: false, ...(saved.progress || {}) },
          m1Read: Array.isArray(saved.m1Read) ? saved.m1Read : [],
          m2Learned: Array.isArray(saved.m2Learned) ? saved.m2Learned : [],
          m3Mastered: Array.isArray(saved.m3Mastered) ? saved.m3Mastered : [],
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

  function loadDevMode() {
    try {
      devMode = sessionStorage.getItem(DEV_MODE_KEY) === "1";
    } catch (_) {
      devMode = false;
    }
  }

  function saveDevMode() {
    try {
      sessionStorage.setItem(DEV_MODE_KEY, devMode ? "1" : "0");
    } catch (_) {}
  }

  // ===== Web Audio API 輕量音效 =====
  let audioCtx = null;
  function playTone(freq, duration = 0.08, type = "sine") {
    if (!state.sfxEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.07, audioCtx.currentTime);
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
      setTimeout(() => playTone(180, 0.16, "sawtooth"), 110);
    }
  };

  // ===== DOM 參照 =====
  const views = document.querySelectorAll(".view");
  const finalZone = document.getElementById("finalZone");
  const finalBtnLabel = document.getElementById("finalBtnLabel");
  const finalSubText = document.getElementById("finalSubText");
  const optionsModal = document.getElementById("optionsModal");
  const warningModal = document.getElementById("warningModal");
  const toggleMusic = document.getElementById("toggleMusic");
  const toggleSfx = document.getElementById("toggleSfx");
  const devBadge = document.getElementById("devBadge");
  const devToast = document.getElementById("devToast");

  let toastTimer = null;
  function showToast(msg) {
    devToast.textContent = msg;
    devToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => devToast.classList.add("hidden"), 2200);
  }

  finalZone.addEventListener("animationend", () => {
    finalZone.classList.remove("flash-red");
  });

  function switchView(targetId) {
    finalZone.classList.remove("flash-red");
    views.forEach((v) => v.classList.remove("active"));
    const next = document.getElementById(targetId);
    if (next) {
      next.classList.add("active");
      next.scrollTop = 0;
      currentView = targetId;
    }
  }

  function isAllUnlocked() {
    return devMode || (state.progress.m1 && state.progress.m2 && state.progress.m3);
  }

  // ===== 選擇頁面渲染 =====
  function renderSelectPage() {
    ["m1", "m2", "m3"].forEach((id) => {
      const btn = document.querySelector(`.module-btn[data-module="${id}"]`);
      const statusEl = document.getElementById(`status-${id}`);
      const done = devMode || Boolean(state.progress[id]);
      btn.classList.toggle("completed", done);
      statusEl.textContent = devMode && !state.progress[id] ? "已解鎖 (DEV)" : done ? "已完成 ✓" : "未完成";
    });

    const unlocked = isAllUnlocked();
    finalZone.classList.toggle("unlocked", unlocked);
    finalZone.classList.toggle("locked", !unlocked);
    finalZone.classList.remove("flash-red");

    if (unlocked) {
      finalBtnLabel.textContent = "進入最終任務";
      finalSubText.textContent = devMode ? "開發者模式已解鎖！點擊進入" : "已解鎖！點擊開始挑戰";
    } else {
      finalBtnLabel.textContent = "最終任務";
      finalSubText.textContent = "需完成上方三個站點後解鎖";
    }
  }

  // ===== 頂部標題：單擊回首頁 index.html / 連點 5 次開關開發者模式 =====
  document.getElementById("btnHomeLogo").addEventListener("click", () => {
    sfx.click();
    logoClickCount++;
    clearTimeout(logoClickTimer);
    clearTimeout(logoNavTimer);
    logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 1200);

    if (logoClickCount >= 5) {
      logoClickCount = 0;
      devMode = !devMode;
      saveDevMode();
      devBadge.classList.toggle("hidden", !devMode);
      showToast(devMode ? "開發者模式已開啟（全部解鎖）" : "開發者模式已關閉");
      renderSelectPage();
      return;
    }

    logoNavTimer = setTimeout(() => {
      logoClickCount = 0;
      window.location.href = "index.html";
    }, 380);
  });

  // ===== 返回選擇頁（從最終任務佔位頁返回） =====
  document.querySelectorAll("[data-back-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.click();
      renderSelectPage();
      switchView("view-select");
    });
  });

  // ===== 站點按鈕：m1 → stage01.html、m2 → stage02.html、m3 → stage03.html =====
  document.querySelectorAll(".module-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.click();
      const id = btn.dataset.module;
      activeModuleId = id;
      const targetUrl = STAGE_URLS[id];
      if (targetUrl) {
        setTimeout(() => { window.location.href = targetUrl; }, 90);
      }
    });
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

  // ===== 最終任務按鈕 =====
  document.getElementById("btnFinalChallenge").addEventListener("click", () => {
    if (!isAllUnlocked()) {
      sfx.warn();
      finalZone.classList.remove("flash-red");
      void finalZone.offsetWidth;
      finalZone.classList.add("flash-red");
      warningModal.classList.remove("hidden");
      return;
    }
    sfx.success();
    activeModuleId = "m4";
    const info = MODULES.m4;
    document.getElementById("moduleStageEyebrow").textContent = info.eyebrow;
    document.getElementById("moduleStageTitle").textContent = info.title;
    document.getElementById("moduleStageDesc").textContent = info.desc;
    document.getElementById("btnCompleteModule").style.display = "none";
    switchView("view-module");
  });

  document.getElementById("btnCloseWarning").addEventListener("click", () => {
    sfx.click();
    warningModal.classList.add("hidden");
  });
  warningModal.addEventListener("click", (e) => {
    if (e.target === warningModal) {
      sfx.click();
      warningModal.classList.add("hidden");
    }
  });

  // ===== 選項彈窗 =====
  function openOptions() {
    sfx.click();
    toggleMusic.checked = state.musicEnabled;
    toggleSfx.checked = state.sfxEnabled;
    optionsModal.classList.remove("hidden");
  }

  function closeOptions() {
    sfx.click();
    optionsModal.classList.add("hidden");
  }

  document.getElementById("btnToolbarOptions").addEventListener("click", openOptions);
  document.getElementById("btnCloseOptions").addEventListener("click", closeOptions);
  optionsModal.addEventListener("click", (e) => {
    if (e.target === optionsModal) closeOptions();
  });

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

  document.getElementById("btnResetProgress").addEventListener("click", () => {
    state.progress = { m1: false, m2: false, m3: false };
    state.m1Read = [];
    state.m2Learned = [];
    state.m3Mastered = [];
    saveState();
    sfx.warn();
    renderSelectPage();
    showToast("遊戲進度已重置");
    closeOptions();
  });

  // ===== 版權滾動頁 =====
  document.getElementById("btnOpenCredits").addEventListener("click", () => {
    sfx.click();
    lastViewBeforeCredits = currentView;
    optionsModal.classList.add("hidden");
    switchView("view-credits");
    const track = document.getElementById("creditsTrack");
    track.style.animation = "none";
    void track.offsetWidth;
    track.style.animation = "";
  });

  document.getElementById("btnCloseCredits").addEventListener("click", () => {
    sfx.click();
    switchView(lastViewBeforeCredits);
  });

  function syncUI() {
    loadState();
    loadDevMode();
    devBadge.classList.toggle("hidden", !devMode);
    toggleMusic.checked = state.musicEnabled;
    toggleSfx.checked = state.sfxEnabled;
    renderSelectPage();
  }

  // 初始化與瀏覽器上一頁返回同步
  syncUI();
  window.addEventListener("pageshow", syncUI);
})();