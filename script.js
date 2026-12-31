(() => {
  const STORAGE_KEY = "media_detective_state_v2_3";
  const DEV_MODE_KEY = "media_detective_dev_mode";

  // 狀態（與所有頁面共用同一個 STORAGE_KEY）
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
  const optionsModal = document.getElementById("optionsModal");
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

  function switchView(targetId) {
    views.forEach((v) => v.classList.remove("active"));
    const next = document.getElementById(targetId);
    if (next) {
      next.classList.add("active");
      next.scrollTop = 0;
    }
  }

  // ===== 頂部標題：回首頁 / 連點 5 次開關開發者模式 =====
  document.getElementById("btnHomeLogo").addEventListener("click", () => {
    sfx.click();
    logoClickCount++;
    clearTimeout(logoClickTimer);
    logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 1200);

    if (logoClickCount >= 5) {
      logoClickCount = 0;
      devMode = !devMode;
      saveDevMode();
      devBadge.classList.toggle("hidden", !devMode);
      showToast(devMode ? "開發者模式已開啟（全部解鎖）" : "開發者模式已關閉");
      return;
    }
    switchView("view-home");
  });

  // ===== 開始學習 → 跳轉至選擇頁面 seclect.html =====
  document.getElementById("btnStartLearning").addEventListener("click", () => {
    sfx.click();
    setTimeout(() => {
      window.location.href = "seclect.html";
    }, 90);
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
  document.getElementById("btnHomeOptions").addEventListener("click", openOptions);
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
    showToast("遊戲進度已重置");
    closeOptions();
  });

  // ===== 版權滾動頁 =====
  document.getElementById("btnOpenCredits").addEventListener("click", () => {
    sfx.click();
    optionsModal.classList.add("hidden");
    switchView("view-credits");
    const track = document.getElementById("creditsTrack");
    track.style.animation = "none";
    void track.offsetWidth;
    track.style.animation = "";
  });

  document.getElementById("btnCloseCredits").addEventListener("click", () => {
    sfx.click();
    switchView("view-home");
  });

  function syncUI() {
    loadState();
    loadDevMode();
    devBadge.classList.toggle("hidden", !devMode);
    toggleMusic.checked = state.musicEnabled;
    toggleSfx.checked = state.sfxEnabled;
  }

  // 初始化與瀏覽器上一頁返回同步
  syncUI();
  window.addEventListener("pageshow", syncUI);
})();