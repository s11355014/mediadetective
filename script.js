(() => {
  const STORAGE_KEY = "media_detective_state_v2_1";

  // 2-1 資料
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

  // 2-2 資料（9 個理論 + 專屬 Canvas 互動小遊戲類型）
  const M2_THEORIES = [
    {
      id: "t1",
      num: "THEORY 01",
      title: "布魯姆認知層次",
      en: "Bloom's Taxonomy",
      short: "從死背定義，一路往上進階到真正能評鑑資訊真偽。",
      desc: "學習不是只有死背（記憶、理解），更重要的是能真正把方法用出來（應用）、拆解線索（分析），最後做出合理的判斷（評鑑）。",
      example: "背完「要查證五步驟」只算理解；真的點開工具找到舊圖日期並判斷不可信，才是高層次的學習。",
      hint: "拖動滑桿體驗不同認知層次",
      lab: "bloom"
    },
    {
      id: "t2",
      num: "THEORY 02",
      title: "鷹架理論",
      en: "Scaffolding",
      short: "新手期先給提示輔助，熟練後就能獨立完成查證。",
      desc: "就像蓋房子時的鷹架一樣，在你還不熟悉的時候先給你提示與輔助，等你上手之後就能靠自己獨立完成。",
      example: "遊戲裡的「證據進度條」跟提示你至少要找 2 個線索才能結案，就是在幫你慢慢建立查證習慣。",
      hint: "調整熟練度，觀察提示鷹架的變化",
      lab: "scaffolding"
    },
    {
      id: "t3",
      num: "THEORY 03",
      title: "認知負荷理論",
      en: "Cognitive Load Theory",
      short: "畫面一次塞太多文字，大腦就會直接當機不想看。",
      desc: "人的大腦一次能處理的資訊量有限，如果畫面上塞滿密密麻麻的文字，大腦會直接當機、讓人完全不想看。",
      example: "把專有名詞解釋藏進「可點擊術語」裡、把理論做成需要點開才顯示的彈窗，畫面清爽也更好吸收。",
      hint: "切換資訊呈現密度，看看負荷比例",
      lab: "cognitive"
    },
    {
      id: "t4",
      num: "THEORY 04",
      title: "情境式學習",
      en: "Situated Learning",
      short: "放進貼近真實生活的情境，比背課本更記得住。",
      desc: "在貼近真實生活的情境裡面學東西，比坐在教室聽乾巴巴的定義更容易理解，也比較不容易忘記。",
      example: "把查證技巧包進「今天拍的彩色天空照片」、「學習效率提升 80% 圖表」這種平常滑手機就會遇到的案件。",
      hint: "點擊圓餅圖觀察不同學習方式的留存率",
      lab: "situated"
    },
    {
      id: "t5",
      num: "THEORY 05",
      title: "確認偏誤",
      en: "Confirmation Bias",
      short: "只愛看符合自己想法的資訊，自動忽略反面證據。",
      desc: "人很容易只相信「跟自己原本想法一樣」的資訊，看到不合自己胃口的就會自動忽略或覺得對方在胡說。",
      example: "本來就很討厭某間飲料店的人，看到匿名爆料說它衛生很差，連查都不查就直接按分享。",
      hint: "拖動滑桿改變立場，觀察篩選後留下的比例",
      lab: "confirmation"
    },
    {
      id: "t6",
      num: "THEORY 06",
      title: "回音室效應",
      en: "Echo Chamber",
      short: "同溫層越厚，越容易誤以為全世界都跟你一樣。",
      desc: "演算法只會一直推播你愛看的東西，久了之後你身邊看到的都是同一種聲音，還以為全世界都跟你想的一樣。",
      example: "在同一個社團或同溫層滑了一整週，發現大家都在轉同一篇貼文，就誤以為那就是事實本身。",
      hint: "調整同溫層封閉程度，看聲音組成圓餅圖",
      lab: "echo"
    },
    {
      id: "t7",
      num: "THEORY 07",
      title: "橫向閱讀",
      en: "Lateral Reading",
      short: "別只死盯可疑網頁，開新分頁查別人怎麼評價它。",
      desc: "查證時不要一直盯著同一個可疑網頁往下滑（垂直閱讀），而是要開一個新分頁去搜尋「別人怎麼評價它」。",
      example: "看到某網站寫「專家證實超有效」，先開新分頁查這個網站的背景跟其他可靠媒體有沒有報導。",
      hint: "切換垂直閱讀與橫向閱讀，看查證準確率",
      lab: "lateral"
    },
    {
      id: "t8",
      num: "THEORY 08",
      title: "辛普森悖論",
      en: "Simpson's Paradox",
      short: "全部加總看的結論，拆開分組看居然完全相反！",
      desc: "把不同群體的數據「全部加在一起」看時，算出來的結果可能會跟「分開來看」完全相反！很容易被拿來誤導人。",
      example: "某課程宣稱「整體錄取率 A 班比 B 班高」，但拆開「基礎組」跟「進階組」各自比較，其實反而是 B 班每一組都比較高。",
      hint: "切換「合併總計」與「分組檢視」",
      lab: "simpson"
    },
    {
      id: "t9",
      num: "THEORY 09",
      title: "睡眠者效應",
      en: "Sleeper Effect",
      short: "久了會忘記是誰說的，只記得「好像有這件事」。",
      desc: "剛看到一則來源很差的消息時，我們會警覺它不可信；但過一陣子後，大腦會忘記「是誰說的」，只記得「好像有這件事」，反而開始相信它。",
      example: "兩個月前滑過一個沒聽過的農場帳號說某食物致癌，當時覺得很假；現在聚餐卻忍不住說「我好像聽過這個不能吃」。",
      hint: "拖動時間軸，觀察兩條曲線如何交叉",
      lab: "sleeper"
    }
  ];

  const MODULES = {
    m3: {
      eyebrow: "SECTION 2-3",
      title: "第三部分：通用辨別與溯源方法",
      desc: "這裡放置 SIFT 四步驟查證法、反向圖片搜尋與 DOI 原始研究查詢教學。"
    },
    m4: {
      eyebrow: "SECTION 2-4",
      title: "第四部分：最終挑戰（案件偵探小遊戲）",
      desc: "恭喜解鎖！這裡將進入案件偵探小遊戲與隨機題庫挑戰。"
    }
  };

  // 狀態
  let state = {
    progress: { m1: false, m2: false, m3: false },
    m1Read: [],
    m2Learned: [],
    musicEnabled: false,
    sfxEnabled: true
  };

  let currentView = "view-home";
  let lastViewBeforeCredits = "view-home";
  let activeModuleId = null;
  let activeM2Id = null;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        state = {
          progress: { m1: false, m2: false, m3: false, ...(saved.progress || {}) },
          m1Read: Array.isArray(saved.m1Read) ? saved.m1Read : [],
          m2Learned: Array.isArray(saved.m2Learned) ? saved.m2Learned : [],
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

  // 清除閃紅 class，避免返回選擇頁時再次觸發動畫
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

  // ===== 選擇頁面渲染 =====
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
    finalZone.classList.remove("flash-red");

    if (allDone) {
      finalBtnLabel.textContent = "進入第四部分（最終挑戰）";
      finalSubText.textContent = "已解鎖！點擊開始挑戰";
    } else {
      finalBtnLabel.textContent = "第四部分（最終挑戰）";
      finalSubText.textContent = "需完成上方三個學習部分後解鎖";
    }
  }

  // ===== 2-1 渲染與互動 =====
  const m1Grid = document.getElementById("m1Grid");
  const m1Modal = document.getElementById("m1Modal");
  const m1ProgressText = document.getElementById("m1ProgressText");
  const btnRevealCompare = document.getElementById("btnRevealCompare");
  const comparePanel = document.getElementById("comparePanel");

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

    const allRead = count >= M1_ITEMS.length;
    if (allRead && comparePanel.classList.contains("hidden")) {
      btnRevealCompare.classList.remove("hidden");
    } else if (!allRead) {
      btnRevealCompare.classList.add("hidden");
      comparePanel.classList.add("hidden");
    }
  }

  document.getElementById("btnCloseM1Modal").addEventListener("click", () => m1Modal.classList.add("hidden"));
  document.getElementById("btnOkM1Modal").addEventListener("click", () => m1Modal.classList.add("hidden"));
  m1Modal.addEventListener("click", (e) => { if (e.target === m1Modal) m1Modal.classList.add("hidden"); });

  btnRevealCompare.addEventListener("click", () => {
    sfx.success();
    btnRevealCompare.classList.add("hidden");
    comparePanel.classList.remove("hidden");
  });

  document.getElementById("btnCompleteM1").addEventListener("click", () => {
    state.progress.m1 = true;
    saveState();
    sfx.success();
    renderSelectPage();
    switchView("view-select");
  });

  // ===== 2-2 渲染與互動 =====
  const m2Grid = document.getElementById("m2Grid");
  const m2Modal = document.getElementById("m2Modal");
  const m2ProgressText = document.getElementById("m2ProgressText");
  const m2ProgressFill = document.getElementById("m2ProgressFill");
  const btnCompleteM2 = document.getElementById("btnCompleteM2");
  const canvas = document.getElementById("theoryCanvas");
  const ctx = canvas.getContext("2d");
  const canvasControls = document.getElementById("canvasControls");

  function renderM2() {
    m2Grid.innerHTML = "";
    M2_THEORIES.forEach((t) => {
      const learned = state.m2Learned.includes(t.id);
      const card = document.createElement("article");
      card.className = "m2-card" + (learned ? " learned" : "");
      card.innerHTML = `
        <h3>${t.title}</h3>
        ${learned ? '<span class="learned-tag">（已學會）</span>' : ""}
        <p class="m2-short">${t.short}</p>
      `;
      card.addEventListener("click", () => openM2Modal(t));
      m2Grid.appendChild(card);
    });

    const count = state.m2Learned.length;
    m2ProgressText.textContent = `已學會：${count} / ${M2_THEORIES.length}`;
    m2ProgressFill.style.width = `${Math.round((count / M2_THEORIES.length) * 100)}%`;
    btnCompleteM2.classList.toggle("hidden", count < M2_THEORIES.length);
  }

  function openM2Modal(t) {
    sfx.click();
    activeM2Id = t.id;
    document.getElementById("m2ModalNum").textContent = t.num;
    document.getElementById("m2ModalTitle").textContent = t.title;
    document.getElementById("m2ModalEn").textContent = t.en;
    document.getElementById("m2ModalDesc").textContent = t.desc;
    document.getElementById("m2ModalExample").textContent = t.example;
    document.getElementById("canvasHint").textContent = t.hint;

    setupCanvasLab(t.lab);
    m2Modal.classList.remove("hidden");
    m2Modal.querySelector(".modal-scroll-body").scrollTop = 0;
  }

  // 右上角 X 只單純離開，不標記已學會
  document.getElementById("btnCloseM2Modal").addEventListener("click", () => {
    sfx.click();
    m2Modal.classList.add("hidden");
  });
  m2Modal.addEventListener("click", (e) => {
    if (e.target === m2Modal) m2Modal.classList.add("hidden");
  });

  // 按「我了解了」才會標記（已學會）並回到卡片區
  document.getElementById("btnMarkLearned").addEventListener("click", () => {
    if (activeM2Id && !state.m2Learned.includes(activeM2Id)) {
      state.m2Learned.push(activeM2Id);
      saveState();
    }
    sfx.success();
    m2Modal.classList.add("hidden");
    renderM2();
  });

  document.getElementById("btnCompleteM2").addEventListener("click", () => {
    state.progress.m2 = true;
    saveState();
    sfx.success();
    renderSelectPage();
    switchView("view-select");
  });

  // ===== Canvas 互動教學小遊戲繪製 =====
  function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function drawPie(cx, cy, r, values, colors, labels) {
    const total = values.reduce((a, b) => a + b, 0) || 1;
    let start = -Math.PI / 2;
    values.forEach((v, i) => {
      const slice = (v / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + slice);
      ctx.closePath();
      ctx.fillStyle = colors[i];
      ctx.fill();
      start += slice;
    });
    // 圖例
    ctx.font = "bold 13px 'Noto Sans TC', sans-serif";
    labels.forEach((label, i) => {
      const ly = 65 + i * 32;
      ctx.fillStyle = colors[i];
      ctx.fillRect(280, ly - 11, 14, 14);
      ctx.fillStyle = "#1d2329";
      const pct = Math.round((values[i] / total) * 100);
      ctx.fillText(`${label}：${pct}%`, 302, ly + 1);
    });
  }

  function setupCanvasLab(type) {
    canvasControls.innerHTML = "";
    clearCanvas();

    if (type === "bloom") {
      const levels = ["記憶", "理解", "應用", "分析", "評鑑"];
      const tips = [
        "背誦 SIFT 四步驟名稱",
        "知道為什麼要查證來源",
        "實際使用反向圖片搜尋",
        "拆解數據與日期的矛盾",
        "綜合證據做出合理判斷"
      ];
      canvasControls.innerHTML = `<label>層次滑桿 <input type="range" id="labRange" min="0" max="4" value="2"></label>`;
      const render = (lv) => {
        clearCanvas();
        levels.forEach((name, i) => {
          const bw = 90 + i * 52;
          const x = (canvas.width - bw) / 2;
          const y = 175 - i * 34;
          ctx.fillStyle = i <= lv ? "#c45535" : "#e6e2d8";
          ctx.fillRect(x, y, bw, 28);
          ctx.fillStyle = i <= lv ? "#fff" : "#5a6168";
          ctx.font = "bold 13px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(name, canvas.width / 2, y + 19);
        });
        ctx.textAlign = "center";
        ctx.fillStyle = "#244d61";
        ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
        ctx.fillText(`目前行為：${tips[lv]}`, canvas.width / 2, 24);
        ctx.textAlign = "left";
      };
      render(2);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    } else if (type === "scaffolding") {
      canvasControls.innerHTML = `<label>你的熟練度 <input type="range" id="labRange" min="0" max="100" value="30"></label>`;
      const render = (skill) => {
        clearCanvas();
        const support = 100 - skill;
        ctx.fillStyle = "#e6e2d8";
        ctx.fillRect(60, 70, 400, 32);
        ctx.fillStyle = "#244d61";
        ctx.fillRect(60, 70, 4 * support, 32);
        ctx.fillStyle = "#1d2329";
        ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
        ctx.fillText(`系統鷹架（提示輔助）：${support}%`, 60, 58);

        ctx.fillStyle = "#e6e2d8";
        ctx.fillRect(60, 150, 400, 32);
        ctx.fillStyle = "#3e7656";
        ctx.fillRect(60, 150, 4 * skill, 32);
        ctx.fillStyle = "#1d2329";
        ctx.fillText(`自主查證能力：${skill}%`, 60, 138);
      };
      render(30);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    } else if (type === "cognitive") {
      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn active" data-mode="high">滿版純文字（高負荷）</button>
          <button class="canvas-mini-btn" data-mode="low">互動彈窗拆分（低負荷）</button>
        </div>`;
      const render = (mode) => {
        clearCanvas();
        if (mode === "high") {
          drawPie(145, 115, 76, [68, 22, 10], ["#a64646", "#d49a2a", "#3e7656"], ["無關視覺干擾", "資訊整理耗損", "有效理解"]);
        } else {
          drawPie(145, 115, 76, [12, 18, 70], ["#a64646", "#d49a2a", "#3e7656"], ["無關視覺干擾", "資訊整理耗損", "有效理解"]);
        }
      };
      render("high");
      canvasControls.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          canvasControls.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          render(b.dataset.mode);
        });
      });
    } else if (type === "situated") {
      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn active" data-mode="lecture">純聽講定義</button>
          <button class="canvas-mini-btn" data-mode="case">真實情境實作</button>
        </div>`;
      const render = (mode) => {
        clearCanvas();
        const remember = mode === "case" ? 75 : 22;
        drawPie(145, 115, 76, [remember, 100 - remember], ["#3e7656", "#dcd7cc"], ["實際記住並應用", "很快遺忘"]);
      };
      render("lecture");
      canvasControls.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          canvasControls.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          render(b.dataset.mode);
        });
      });
    } else if (type === "confirmation") {
      canvasControls.innerHTML = `<label>只相信原本立場的程度 <input type="range" id="labRange" min="10" max="95" value="80"></label>`;
      const render = (bias) => {
        clearCanvas();
        drawPie(145, 115, 76, [bias, 100 - bias], ["#c45535", "#244d61"], ["符合預設立場", "反向客觀證據"]);
      };
      render(80);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    } else if (type === "echo") {
      canvasControls.innerHTML = `<label>演算法同溫層封閉度 <input type="range" id="labRange" min="10" max="98" value="85"></label>`;
      const render = (val) => {
        clearCanvas();
        drawPie(145, 115, 76, [val, 100 - val], ["#a46b24", "#3e7656"], ["同一種立場聲音", "多元不同觀點"]);
      };
      render(85);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    } else if (type === "lateral") {
      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn active" data-mode="vertical">垂直閱讀（只看原頁）</button>
          <button class="canvas-mini-btn" data-mode="lateral">橫向閱讀（開新分頁查證）</button>
        </div>`;
      const render = (mode) => {
        clearCanvas();
        const right = mode === "lateral" ? 86 : 38;
        drawPie(145, 115, 76, [right, 100 - right], ["#3e7656", "#a64646"], ["正確辨識可信度", "被表面包裝誤導"]);
      };
      render("vertical");
      canvasControls.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          canvasControls.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          render(b.dataset.mode);
        });
      });
    } else if (type === "simpson") {
      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn active" data-mode="total">合併看總錄取率</button>
          <button class="canvas-mini-btn" data-mode="split">拆開分組比較</button>
        </div>`;
      const render = (mode) => {
        clearCanvas();
        ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
        if (mode === "total") {
          ctx.fillStyle = "#c45535";
          ctx.fillRect(110, 190 - 120, 80, 120);
          ctx.fillStyle = "#244d61";
          ctx.fillRect(300, 190 - 95, 80, 95);
          ctx.fillStyle = "#1d2329";
          ctx.fillText("A 班：60%", 112, 58);
          ctx.fillText("B 班：48%", 302, 83);
          ctx.fillText("合併看：似乎 A 班比較高！", 155, 215);
        } else {
          // 基礎組
          ctx.fillStyle = "#c45535"; ctx.fillRect(70, 190 - 130, 52, 130);
          ctx.fillStyle = "#244d61"; ctx.fillRect(132, 190 - 150, 52, 150);
          // 進階組
          ctx.fillStyle = "#c45535"; ctx.fillRect(290, 190 - 50, 52, 50);
          ctx.fillStyle = "#244d61"; ctx.fillRect(352, 190 - 70, 52, 70);
          ctx.fillStyle = "#1d2329";
          ctx.fillText("基礎組 (A < B)", 75, 215);
          ctx.fillText("進階組 (A < B)", 295, 215);
          ctx.fillText("拆開後其實每一組都是 B 班高！", 145, 26);
        }
      };
      render("total");
      canvasControls.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          canvasControls.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          render(b.dataset.mode);
        });
      });
    } else if (type === "sleeper") {
      canvasControls.innerHTML = `<label>經過時間（週） <input type="range" id="labRange" min="1" max="12" value="1"></label>`;
      const render = (week) => {
        clearCanvas();
        const sourceMem = Math.max(10, 95 - week * 7.5);
        const msgMem = Math.max(45, 85 - week * 2.5);
        ctx.fillStyle = "#e6e2d8";
        ctx.fillRect(60, 75, 400, 28);
        ctx.fillStyle = "#a64646";
        ctx.fillRect(60, 75, sourceMem * 4, 28);
        ctx.fillStyle = "#1d2329";
        ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
        ctx.fillText(`記得「來源很差」：${Math.round(sourceMem)}%`, 60, 62);

        ctx.fillStyle = "#e6e2d8";
        ctx.fillRect(60, 145, 400, 28);
        ctx.fillStyle = "#244d61";
        ctx.fillRect(60, 145, msgMem * 4, 28);
        ctx.fillStyle = "#1d2329";
        ctx.fillText(`記得「訊息內容」：${Math.round(msgMem)}%`, 60, 132);
        ctx.fillText(`第 ${week} 週後：${msgMem > sourceMem + 15 ? "只記得內容，開始相信了！" : "仍保有警覺"}`, 60, 205);
      };
      render(1);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    }
  }

  // ===== 全域事件綁定 =====
  document.getElementById("btnHomeLogo").addEventListener("click", () => {
    sfx.click();
    switchView("view-home");
  });

  document.getElementById("btnStartLearning").addEventListener("click", () => {
    sfx.click();
    renderSelectPage();
    switchView("view-select");
  });

  document.querySelectorAll("[data-back-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.click();
      renderSelectPage();
      switchView("view-select");
    });
  });

  document.querySelectorAll(".module-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.click();
      const id = btn.dataset.module;
      activeModuleId = id;
      if (id === "m1") {
        renderM1();
        switchView("view-m1");
      } else if (id === "m2") {
        renderM2();
        switchView("view-m2");
      } else {
        const info = MODULES[id];
        document.getElementById("moduleStageEyebrow").textContent = info.eyebrow;
        document.getElementById("moduleStageTitle").textContent = info.title;
        document.getElementById("moduleStageDesc").textContent = info.desc;
        document.getElementById("btnCompleteModule").style.display = "inline-block";
        switchView("view-module");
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

  // 第四部分（最終挑戰）按鈕
  document.getElementById("btnFinalChallenge").addEventListener("click", () => {
    const allDone = state.progress.m1 && state.progress.m2 && state.progress.m3;
    if (!allDone) {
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

  // 選項 Modal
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
    saveState();
    sfx.warn();
    renderSelectPage();
    renderM1();
    renderM2();
    closeOptions();
  });

  document.getElementById("btnOpenCredits").addEventListener("click", () => {
    sfx.click();
    lastViewBeforeCredits = currentView;
    optionsModal.classList.add("hidden");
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

  // 初始化
  loadState();
  renderSelectPage();
  renderM1();
  renderM2();
})();