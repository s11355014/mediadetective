(() => {
  const STORAGE_KEY = "media_detective_state_v2_3";
  const DEV_MODE_KEY = "media_detective_dev_mode";

  // 第1站資料
  const M1_ITEMS = [
    {
      id: "m1_1",
      tag: "陷阱 01",
      title: "資訊過載與標題誘餌",
      desc: "社群貼文、短影音和即時通訊不斷推播，為了搶注意力，標題往往把話說得非常絕對。當大腦沒時間細想時，最容易直接相信第一眼看到的結論。"
    },
    {
      id: "m1_2",
      tag: "陷阱 02",
      title: "舊圖重發與錯置脈絡",
      desc: "很多假消息並不是把照片 P 得很假，而是拿「真實但發生在兩年前或別的國家」的舊照片，配上全新的聳動故事重新流傳，非常容易騙過直覺。"
    },
    {
      id: "m1_3",
      tag: "陷阱 03",
      title: "AI 生成內容門檻變低",
      desc: "現在用 AI 幾秒鐘就能生成逼真的照片、語音或看起來很專業的文章。只靠「看起來像不像真的」已經不夠用了，必須學會查證來源與原始資料。"
    },
    {
      id: "m1_4",
      tag: "陷阱 04",
      title: "演算法推播與同溫層",
      desc: "平台演算法會優先推送能引發情緒或符合你立場的內容。看久了會以為「大家都在講同一件事」，誤把重複曝光當成事實本身。"
    }
  ];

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

  const m1Grid = document.getElementById("m1Grid");
  const m1Modal = document.getElementById("m1Modal");
  const m1ProgressText = document.getElementById("m1ProgressText");
  const btnRevealCompare = document.getElementById("btnRevealCompare");
  const comparePanel = document.getElementById("comparePanel");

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

  // ===== 第1站 渲染與互動 =====
  function renderM1() {
    m1Grid.innerHTML = "";
    M1_ITEMS.forEach((item) => {
      const isRead = state.m1Read.includes(item.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "m1-card" + (isRead ? " read" : "");
      card.innerHTML = `
        <h3>${item.title}</h3>
        ${isRead ? '<span class="m1-read-badge">✓ 已閱讀</span>' : ""}
      `;
      card.addEventListener("click", () => {
        sfx.click();
        document.getElementById("m1ModalTag").textContent = item.tag;
        document.getElementById("m1ModalTitle").textContent = item.title;
        document.getElementById("m1ModalDesc").textContent = item.desc;
        if (!state.m1Read.includes(item.id)) {
          state.m1Read.push(item.id);
          saveState();
          renderM1();
        }
        m1Modal.classList.remove("hidden");
      });
      m1Grid.appendChild(card);
    });

    const count = state.m1Read.length;
    m1ProgressText.textContent = `閱讀進度：${count} / ${M1_ITEMS.length}`;

    const allRead = devMode || count >= M1_ITEMS.length;
    if (allRead && comparePanel.classList.contains("hidden")) {
      btnRevealCompare.classList.remove("hidden");
    } else if (!allRead) {
      btnRevealCompare.classList.add("hidden");
      comparePanel.classList.add("hidden");
    }
  }

  function closeM1Modal() {
    sfx.click();
    m1Modal.classList.add("hidden");
  }

  document.getElementById("btnCloseM1Modal").addEventListener("click", closeM1Modal);
  document.getElementById("btnOkM1Modal").addEventListener("click", closeM1Modal);
  m1Modal.addEventListener("click", (e) => {
    if (e.target === m1Modal) closeM1Modal();
  });

  btnRevealCompare.addEventListener("click", () => {
    sfx.success();
    btnRevealCompare.classList.add("hidden");
    comparePanel.classList.remove("hidden");
  });

  document.getElementById("btnCompleteM1").addEventListener("click", () => {
    state.progress.m1 = true;
    saveState();
    sfx.success();
    setTimeout(() => {
      window.location.href = "seclect.html";
    }, 220);
  });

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
      renderM1();
      return;
    }

    logoNavTimer = setTimeout(() => {
      logoClickCount = 0;
      window.location.href = "index.html";
    }, 380);
  });

  // ===== 返回選擇頁面 seclect.html =====
  document.querySelectorAll("[data-back-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.click();
      setTimeout(() => {
        window.location.href = "seclect.html";
      }, 90);
    });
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
    renderM1();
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
    switchView("view-m1");
  });

  function syncUI() {
    loadState();
    loadDevMode();
    devBadge.classList.toggle("hidden", !devMode);
    toggleMusic.checked = state.musicEnabled;
    toggleSfx.checked = state.sfxEnabled;
    renderM1();
  }

  // 初始化與瀏覽器上一頁返回同步
  syncUI();
  window.addEventListener("pageshow", syncUI);
})();