(() => {
  const STORAGE_KEY = "media_detective_state_v2_2";

  // 內建備援題庫（防止直接雙擊 index.html / file:// 讀不到 learning.json）
  const FALLBACK_LEARNING_DATA = {"cognitiveLoad": [{"theme": "校園生活", "target": "期中", "words": ["期中", "期末", "報告", "學分", "課表", "教室", "筆記", "點名", "選課", "社團"]}, {"theme": "咖啡店", "target": "拿鐵", "words": ["拿鐵", "美式", "奶泡", "豆子", "烘焙", "濃縮", "糖漿", "冰塊", "外帶", "杯套"]}, {"theme": "天氣變化", "target": "陣雨", "words": ["陣雨", "晴天", "多雲", "雷雨", "颱風", "氣溫", "濕度", "紫外線", "強風", "彩虹"]}, {"theme": "旅遊出行", "target": "車票", "words": ["車票", "行李", "護照", "飯店", "景點", "地圖", "導航", "班機", "高鐵", "月台"]}, {"theme": "料理廚房", "target": "食譜", "words": ["食譜", "調味料", "平底鍋", "燉煮", "烤箱", "食材", "切片", "火候", "湯匙", "擺盤"]}, {"theme": "閱讀習慣", "target": "章節", "words": ["章節", "目錄", "書籤", "作者", "譯者", "序言", "封底", "註解", "借閱", "書館"]}, {"theme": "運動健身", "target": "伸展", "words": ["伸展", "慢跑", "重訓", "熱身", "心率", "呼吸", "肌力", "瑜珈", "跳繩", "補水"]}, {"theme": "音樂演出", "target": "節奏", "words": ["節奏", "旋律", "和弦", "吉他", "鋼琴", "鼓聲", "主唱", "音箱", "舞台", "安可"]}, {"theme": "數位科技", "target": "密碼", "words": ["密碼", "備份", "更新", "雲端", "網路", "瀏覽", "帳號", "登入", "權限", "加密"]}, {"theme": "媒體查證", "target": "溯源", "words": ["溯源", "查證", "來源", "標題", "截圖", "日期", "作者", "脈絡", "證據", "比對"]}, {"theme": "職場工作", "target": "會議", "words": ["會議", "簡報", "進度", "信件", "專案", "協作", "簽核", "行程", "目標", "回報"]}, {"theme": "金融理財", "target": "記帳", "words": ["記帳", "儲蓄", "預算", "發票", "轉帳", "利率", "分期", "投資", "風險", "帳單"]}, {"theme": "居家環境", "target": "收納", "words": ["收納", "打掃", "採光", "通風", "書桌", "檯燈", "地毯", "抱枕", "窗簾", "植物"]}, {"theme": "電影觀賞", "target": "劇本", "words": ["劇本", "導演", "配樂", "剪輯", "鏡頭", "字幕", "預告", "彩蛋", "影評", "戲院"]}, {"theme": "自然生態", "target": "森林", "words": ["森林", "溪流", "苔蘚", "候鳥", "蝶類", "樹冠", "落葉", "土壤", "陽光", "露珠"]}, {"theme": "健康作息", "target": "睡眠", "words": ["睡眠", "午休", "鬧鐘", "早起", "均衡", "飲水", "眼睛", "姿勢", "壓力", "放鬆"]}, {"theme": "藝術設計", "target": "配色", "words": ["配色", "排版", "字體", "留白", "對比", "構圖", "筆觸", "海報", "草圖", "靈感"]}, {"theme": "海洋活動", "target": "潮汐", "words": ["潮汐", "海浪", "沙灘", "礁岩", "珊瑚", "浮潛", "海風", "貝殼", "燈塔", "港口"]}, {"theme": "郵件寄送", "target": "郵戳", "words": ["郵戳", "信封", "地址", "掛號", "包裹", "簽收", "寄件", "郵資", "信箱", "投遞"]}, {"theme": "攝影技巧", "target": "光圈", "words": ["光圈", "快門", "感光", "對焦", "腳架", "濾鏡", "逆光", "構圖", "景深", "連拍"]}], "situatedMatching": [{"title": "城市安全與救護", "pairs": [{"job": "消防局", "knowledge": "防火與救災"}, {"job": "醫院急診", "knowledge": "急救處置"}, {"job": "交警隊", "knowledge": "路口疏導"}, {"job": "氣象局", "knowledge": "颱風預警"}]}, {"title": "資訊傳播與媒體", "pairs": [{"job": "文字記者", "knowledge": "採訪與核實"}, {"job": "事實查核中心", "knowledge": "溯源與比對"}, {"job": "圖書館員", "knowledge": "資料檢索"}, {"job": "編輯室", "knowledge": "審稿與校對"}]}, {"title": "日常生活與民生", "pairs": [{"job": "營養師", "knowledge": "均衡飲食"}, {"job": "水電師傅", "knowledge": "電路安全"}, {"job": "藥師", "knowledge": "正確用藥"}, {"job": "清潔隊", "knowledge": "資源回收"}]}, {"title": "數位與工程領域", "pairs": [{"job": "資安工程師", "knowledge": "防範釣魚連結"}, {"job": "網頁設計師", "knowledge": "排版與RWD"}, {"job": "資料分析師", "knowledge": "解讀統計圖表"}, {"job": "客服人員", "knowledge": "排解使用問題"}]}], "confirmationBias": [{"title": "飲料店衛生爆料", "stance": "本來就不喜歡這間飲料店", "news": "網路出現一篇匿名貼文說該店冰塊不衛生", "conclusions": {"none": "先保留態度，看看衛生局公告或店家說明", "mid": "覺得很可疑，但先觀望有沒有更多證據", "high": "果然跟我猜的一樣超髒，立刻轉發避雷！"}}, {"title": "某品牌手機電池災情", "stance": "一直覺得這個牌子品質不好", "news": "論壇有人貼出一張手機發燙的截圖", "conclusions": {"none": "確認是否為個案、環境高溫或非原廠充電器", "mid": "有點擔心，決定先去搜尋其他使用者的評價", "high": "早就說這牌子會爆炸，以後絕對不買！"}}, {"title": "網傳某食物可以治失眠", "stance": "非常相信天然偏方很有效", "news": "長輩群組轉發「每天吃三顆奇異果根治失眠」", "conclusions": {"none": "查找醫學研究與營養師建議，評估實際效果", "mid": "覺得聽起來蠻合理的，想先買來試吃看看", "high": "天然的最好！馬上傳給所有睡不好的朋友"}}, {"title": "校園新政策實施", "stance": "認為學校總是在找學生麻煩", "news": "學生社團截圖公告指出「下學期將調整停車動線」", "conclusions": {"none": "先閱讀完整公告與調整原因，評估通勤影響", "mid": "先吐槽一下，再等開學看實際執行狀況", "high": "又是亂改一通！根本沒在聽學生意見"}}, {"title": "某網紅推薦理財課程", "stance": "覺得只要是喜歡的創作者就不會騙人", "news": "他發文分享「學員一個月賺回學費」的對話截圖", "conclusions": {"none": "檢視課程大綱、風險揭露與獨立第三方評價", "mid": "心動了，但決定先再多觀望幾個星期", "high": "他一定不會害我，趁早鳥優惠直接刷卡報名！"}}]};
  let learningData = FALLBACK_LEARNING_DATA;

  // 優先動態載入 learning.json
  fetch("./learning.json")
    .then((res) => (res.ok ? res.json() : Promise.reject()))
    .then((data) => {
      learningData = data;
    })
    .catch(() => {
      learningData = FALLBACK_LEARNING_DATA;
    });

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

  // 第2站資料（9 張互動理論卡）
  const M2_THEORIES = [
    {
      id: "t1",
      num: "理論 01",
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
      num: "理論 02",
      title: "鷹架理論",
      en: "Scaffolding",
      short: "新手期先給提示輔助，熟練後就能獨立完成查證。",
      desc: "就像蓋房子時的鷹架一樣，在你還不熟悉的時候先給你提示與輔助，等你上手之後就能靠自己獨立完成。",
      example: "遊戲裡的「證據進度條」跟提示你至少要找 2 個線索才能結案，就是在幫你慢慢建立查證習慣。",
      hint: "調整經驗程度，點擊右側漂浮輔助功能",
      lab: "scaffolding"
    },
    {
      id: "t3",
      num: "理論 03",
      title: "認知負荷理論",
      en: "Cognitive Load Theory",
      short: "畫面一次塞太多文字，大腦就會直接當機不想看。",
      desc: "人的大腦一次能處理的資訊量有限，如果畫面上塞滿密密麻麻的文字，大腦會直接當機、讓人完全不想看。",
      example: "把專有名詞解釋藏進「可點擊術語」裡、把理論做成需要點開才顯示的彈窗，畫面清爽也更好吸收。",
      hint: "點擊畫布上的目標字詞，共 6 局",
      lab: "cognitive"
    },
    {
      id: "t4",
      num: "理論 04",
      title: "情境式學習",
      en: "Situated Learning",
      short: "放進貼近真實生活的情境，比背課本更記得住。",
      desc: "在貼近真實生活的情境裡面學東西，比坐在教室聽乾巴巴的定義更容易理解，也比較不容易忘記。",
      example: "把查證技巧包進「今天拍的彩色天空照片」、「學習效率提升 80% 圖表」這種平常滑手機就會遇到的案件。",
      hint: "點選左側職業，再點選右側對應知識進行連線",
      lab: "situated"
    },
    {
      id: "t5",
      num: "理論 05",
      title: "確認偏誤",
      en: "Confirmation Bias",
      short: "只愛看符合自己想法的資訊，自動忽略反面證據。",
      desc: "人很容易只相信「跟自己原本想法一樣」的資訊，看到不合自己胃口的就會自動忽略或覺得對方在胡說。",
      example: "本來就很討厭某間飲料店的人，看到匿名爆料說它衛生很差，連查都不查就直接按分享。",
      hint: "開關預設立場並調整強度，觀察結論變化",
      lab: "confirmation"
    },
    {
      id: "t6",
      num: "理論 06",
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
      num: "理論 07",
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
      num: "理論 08",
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
      num: "理論 09",
      title: "睡眠者效應",
      en: "Sleeper Effect",
      short: "久了會忘記是誰說的，只記得「好像有這件事」。",
      desc: "剛看到一則來源很差的消息時，我們會警覺它不可信；但過一陣子後，大腦會忘記「是誰說的」，只記得「好像有這件事」，反而開始相信它。",
      example: "兩個月前滑過一個沒聽過的農場帳號說某食物致癌，當時覺得很假；現在聚餐卻忍不住說「我好像聽過這個不能吃」。",
      hint: "拖動時間軸，觀察兩條曲線如何變化",
      lab: "sleeper"
    }
  ];

  const MODULES = {
    m3: {
      eyebrow: "第3站",
      title: "通用辨別與溯源方法",
      desc: "這裡將放置 SIFT 四步驟查證法、反向圖片搜尋與 DOI 原始研究查詢教學。"
    },
    m4: {
      eyebrow: "最終任務",
      title: "最終任務：案件偵探小遊戲",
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

  let devMode = false;
  let logoClickCount = 0;
  let logoClickTimer = null;

  let currentView = "view-home";
  let lastViewBeforeCredits = "view-home";
  let activeModuleId = null;
  let activeM2Id = null;

  // 目前 Canvas 點擊處理器（每次切換理論時重置）
  let canvasClickHandler = null;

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

  // ===== 第1站 渲染與互動 =====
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

    const allRead = devMode || count >= M1_ITEMS.length;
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

  // ===== 第2站 渲染與互動 =====
  const m2Grid = document.getElementById("m2Grid");
  const m2Modal = document.getElementById("m2Modal");
  const m2ProgressText = document.getElementById("m2ProgressText");
  const m2ProgressFill = document.getElementById("m2ProgressFill");
  const btnCompleteM2 = document.getElementById("btnCompleteM2");
  const canvas = document.getElementById("theoryCanvas");
  const ctx = canvas.getContext("2d");
  const canvasControls = document.getElementById("canvasControls");
  const canvasStatusLine = document.getElementById("canvasStatusLine");
  const canvasProgressWrap = document.getElementById("canvasProgressWrap");
  const canvasProgressLabel = document.getElementById("canvasProgressLabel");
  const canvasProgressFill = document.getElementById("canvasProgressFill");

  canvas.addEventListener("click", (e) => {
    if (!canvasClickHandler) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    canvasClickHandler(x, y);
  });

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
    btnCompleteM2.classList.toggle("hidden", !(devMode || count >= M2_THEORIES.length));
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

  document.getElementById("btnCloseM2Modal").addEventListener("click", () => {
    sfx.click();
    m2Modal.classList.add("hidden");
  });
  m2Modal.addEventListener("click", (e) => {
    if (e.target === m2Modal) m2Modal.classList.add("hidden");
  });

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

  // ===== Canvas 小工具 =====
  function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }

  function setCanvasStatus(text) {
    if (text) {
      canvasStatusLine.textContent = text;
      canvasStatusLine.classList.remove("hidden");
    } else {
      canvasStatusLine.classList.add("hidden");
    }
  }

  function setCanvasProgress(label, pct) {
    canvasProgressWrap.classList.remove("hidden");
    canvasProgressLabel.textContent = label;
    canvasProgressFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  }

  function hideCanvasExtras() {
    setCanvasStatus("");
    canvasProgressWrap.classList.add("hidden");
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
    ctx.font = "bold 13px 'Noto Sans TC', sans-serif";
    labels.forEach((label, i) => {
      const ly = 68 + i * 32;
      ctx.fillStyle = colors[i];
      ctx.fillRect(280, ly - 11, 14, 14);
      ctx.fillStyle = "#1d2329";
      const pct = Math.round((values[i] / total) * 100);
      ctx.fillText(`${label}：${pct}%`, 302, ly + 1);
    });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function drawRoundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // ===== 9 大理論 Canvas 互動實驗室 =====
  function setupCanvasLab(type) {
    canvasClickHandler = null;
    canvasControls.innerHTML = "";
    hideCanvasExtras();
    clearCanvas();

    // 1. 布魯姆認知層次（維持原樣）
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
          const y = 185 - i * 34;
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
        ctx.fillText(`目前行為：${tips[lv]}`, canvas.width / 2, 26);
        ctx.textAlign = "left";
      };
      render(2);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    }

    // 2. 鷹架理論：經驗程度滑桿 + 人與電腦AI + 6個漂浮輔助功能按鈕 + 工作進度條
    else if (type === "scaffolding") {
      const helperNames = ["關鍵字提示", "步驟檢查表", "範例參考", "自動除錯", "來源比對", "重點標記"];
      const helperCoords = [
        { x: 248, y: 24, w: 120, h: 36 },
        { x: 382, y: 24, w: 120, h: 36 },
        { x: 248, y: 74, w: 120, h: 36 },
        { x: 382, y: 74, w: 120, h: 36 },
        { x: 248, y: 124, w: 120, h: 36 },
        { x: 382, y: 124, w: 120, h: 36 }
      ];

      let exp = 20; // 0~100
      let clicked = new Set();

      const getRequiredCount = (e) => {
        if (e < 20) return 6;
        if (e < 40) return 5;
        if (e < 60) return 4;
        if (e < 80) return 2;
        return 1;
      };

      canvasControls.innerHTML = `
        <label>經驗程度：<span id="expVal">20%</span>
          <input type="range" id="expRange" min="0" max="100" step="5" value="20">
        </label>
      `;

      const render = () => {
        clearCanvas();
        const req = getRequiredCount(exp);
        const doneCount = clicked.size;
        const pct = Math.min(100, Math.round((doneCount / req) * 100));

        // 畫桌面
        ctx.fillStyle = "#e6dfd2";
        ctx.fillRect(20, 182, 206, 14);
        ctx.fillStyle = "#c9bfb0";
        ctx.fillRect(36, 196, 12, 30);
        ctx.fillRect(198, 196, 12, 30);

        // 畫工作中的人（左側）
        ctx.fillStyle = "#244d61";
        drawRoundRect(52, 118, 44, 64, 14);
        ctx.fill();
        ctx.fillStyle = "#f2c6a0";
        ctx.beginPath();
        ctx.arc(74, 94, 21, 0, Math.PI * 2);
        ctx.fill();
        // 頭髮
        ctx.fillStyle = "#2a2e33";
        ctx.beginPath();
        ctx.arc(74, 88, 21, Math.PI, Math.PI * 2);
        ctx.fill();
        // 手臂
        ctx.strokeStyle = "#244d61";
        ctx.lineWidth = 10;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(86, 134);
        ctx.lineTo(126, 152);
        ctx.stroke();

        // 畫電腦 AI（右側桌面）
        ctx.fillStyle = "#343b42";
        drawRoundRect(128, 108, 78, 56, 8);
        ctx.fill();
        ctx.fillStyle = pct >= 100 ? "#3e7656" : "#4a7b91";
        drawRoundRect(134, 114, 66, 44, 4);
        ctx.fill();
        // 底座
        ctx.fillStyle = "#5c646c";
        ctx.fillRect(160, 164, 14, 18);
        ctx.fillRect(142, 178, 50, 5);
        // AI 文字
        ctx.fillStyle = "#fff";
        ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(pct >= 100 ? "完成 ✓" : "AI", 167, 141);

        // 經驗標籤
        ctx.fillStyle = "#525960";
        ctx.font = "bold 12px 'Noto Sans TC', sans-serif";
        ctx.fillText(exp >= 80 ? "熟練玩家" : exp >= 40 ? "學習中" : "新手入門", 74, 218);

        // 畫 6 個漂浮輔助功能按鈕
        helperNames.forEach((name, i) => {
          const b = helperCoords[i];
          const isDone = clicked.has(i);
          ctx.fillStyle = isDone ? "#3e7656" : "#f3c85b";
          ctx.strokeStyle = isDone ? "#29523b" : "#b5841f";
          ctx.lineWidth = 2;
          drawRoundRect(b.x, b.y, b.w, b.h, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = isDone ? "#fff" : "#1d2329";
          ctx.font = "bold 13px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(isDone ? `✓ ${name}` : name, b.x + b.w / 2, b.y + 23);
        });

        // 右下說明
        ctx.fillStyle = pct >= 100 ? "#3e7656" : "#c45535";
        ctx.font = "bold 13px 'Noto Sans TC', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(
          pct >= 100
            ? "任務完成！調整上方經驗滑桿可重新體驗"
            : `目前需點擊 ${req} 個輔助功能（已點 ${doneCount} 個）`,
          375,
          196
        );
        ctx.textAlign = "left";

        setCanvasProgress(`工作進度：${pct}%（需 ${req} 項輔助）`, pct);
        setCanvasStatus(
          exp >= 80
            ? "經驗豐富！只需要 1 項輔助功能就能快速完成工作。"
            : exp <= 20
            ? "新手階段：需要較多鷹架（輔助功能）協助才能完成。"
            : `經驗 ${exp}%：需要點擊 ${req} 個漂浮輔助功能按鈕。`
        );
      };

      canvasClickHandler = (x, y) => {
        const req = getRequiredCount(exp);
        if (clicked.size >= req) return;
        for (let i = 0; i < helperCoords.length; i++) {
          const b = helperCoords[i];
          if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
            if (!clicked.has(i)) {
              clicked.add(i);
              if (clicked.size >= req) sfx.success();
              else sfx.click();
              render();
            }
            break;
          }
        }
      };

      render();
      document.getElementById("expRange").addEventListener("input", (e) => {
        exp = +e.target.value;
        document.getElementById("expVal").textContent = `${exp}%`;
        // 每次經驗增減都重置工作進度以重新體驗
        clicked = new Set();
        render();
      });
    }

    // 3. 認知負荷：尋找文字（10個散落二字詞，3局無提示 + 3局紅粗底線提示）
    else if (type === "cognitive") {
      const pool = shuffle(learningData.cognitiveLoad || []).slice(0, 6);
      let roundIdx = 0; // 0~2 無提示, 3~5 高亮提示
      let wordBoxes = [];
      let finished = false;

      const buildRound = () => {
        const item = pool[roundIdx];
        const words = shuffle(item.words.slice(0, 10));
        // 固定但看起來散落的 10 個安全區域，避免重疊
        const anchors = [
          [75, 58], [190, 48], [320, 64], [435, 54],
          [110, 122], [250, 118], [390, 126],
          [85, 192], [240, 190], [405, 188]
        ];
        wordBoxes = words.map((w, i) => {
          const [ax, ay] = anchors[i];
          const jx = (Math.random() - 0.5) * 26;
          const jy = (Math.random() - 0.5) * 18;
          return { text: w, x: ax + jx, y: ay + jy, isTarget: w === item.target };
        });
      };

      const render = () => {
        clearCanvas();
        if (finished) {
          ctx.fillStyle = "#3e7656";
          ctx.font = "900 22px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("6 局挑戰完成！", canvas.width / 2, 105);
          ctx.fillStyle = "#1d2329";
          ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
          ctx.fillText("感受到「紅粗底線提示」如何大幅降低尋找負荷了嗎？", canvas.width / 2, 142);
          ctx.textAlign = "left";
          setCanvasStatus("已完成全部 6 局（無提示 3 局 + 降低負荷提示 3 局）");
          setCanvasProgress("關卡進度：6 / 6", 100);
          return;
        }

        const item = pool[roundIdx];
        const isHintPhase = roundIdx >= 3;
        setCanvasStatus(
          isHintPhase
            ? `【第 ${roundIdx + 1}/6 局 · 低負荷提示】請點擊「${item.target}」（已標紅加粗加底線）`
            : `【第 ${roundIdx + 1}/6 局 · 無提示】請從畫面中找出「${item.target}」`
        );
        setCanvasProgress(`關卡進度：${roundIdx} / 6`, Math.round((roundIdx / 6) * 100));

        wordBoxes.forEach((b) => {
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          if (isHintPhase && b.isTarget) {
            ctx.fillStyle = "#b84242";
            ctx.font = "900 24px 'Noto Sans TC', sans-serif";
            ctx.fillText(b.text, b.x, b.y);
            const w = ctx.measureText(b.text).width;
            ctx.strokeStyle = "#b84242";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(b.x - w / 2, b.y + 15);
            ctx.lineTo(b.x + w / 2, b.y + 15);
            ctx.stroke();
          } else {
            ctx.fillStyle = "#2b3137";
            ctx.font = "600 18px 'Noto Sans TC', sans-serif";
            ctx.fillText(b.text, b.x, b.y);
          }
        });
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
      };

      canvasClickHandler = (x, y) => {
        if (finished) return;
        for (const b of wordBoxes) {
          if (Math.abs(x - b.x) < 38 && Math.abs(y - b.y) < 22) {
            if (b.isTarget) {
              sfx.success();
              roundIdx++;
              if (roundIdx >= 6) {
                finished = true;
              } else {
                buildRound();
              }
              render();
            } else {
              sfx.warn();
            }
            break;
          }
        }
      };

      canvasControls.innerHTML = `<div class="canvas-btn-row"><button class="canvas-mini-btn" id="btnCogReset">重新抽 6 局挑戰</button></div>`;
      document.getElementById("btnCogReset").addEventListener("click", () => {
        roundIdx = 0;
        finished = false;
        pool.splice(0, pool.length, ...shuffle(learningData.cognitiveLoad || []).slice(0, 6));
        buildRound();
        render();
      });

      buildRound();
      render();
    }

    // 4. 情境式學習：連連看（職業與知識配對，4對一組，4組題庫）
    else if (type === "situated") {
      const groups = learningData.situatedMatching || [];
      let gIdx = 0;
      let selectedLeft = null;
      let matched = {}; // leftIdx -> rightIdx
      let rightOrder = [];

      const loadGroup = () => {
        selectedLeft = null;
        matched = {};
        rightOrder = shuffle([0, 1, 2, 3]);
      };

      const leftBox = (i) => ({ x: 26, y: 34 + i * 48, w: 158, h: 36 });
      const rightBox = (pos) => ({ x: 326, y: 34 + pos * 48, w: 168, h: 36 });

      const render = () => {
        clearCanvas();
        const grp = groups[gIdx];
        if (!grp) return;

        // 畫已連線
        Object.entries(matched).forEach(([li, riPos]) => {
          const lb = leftBox(+li);
          const rb = rightBox(+riPos);
          ctx.strokeStyle = "#3e7656";
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(lb.x + lb.w, lb.y + lb.h / 2);
          ctx.lineTo(rb.x, rb.y + rb.h / 2);
          ctx.stroke();
        });

        // 畫左邊（職業）
        grp.pairs.forEach((p, i) => {
          const b = leftBox(i);
          const isMatched = matched[i] !== undefined;
          const isSel = selectedLeft === i;
          ctx.fillStyle = isMatched ? "#dff0e5" : isSel ? "#f3c85b" : "#f6f3ec";
          ctx.strokeStyle = isMatched ? "#3e7656" : isSel ? "#b5841f" : "#c9c3b8";
          ctx.lineWidth = 2;
          drawRoundRect(b.x, b.y, b.w, b.h, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#1d2329";
          ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(p.job, b.x + b.w / 2, b.y + 23);
        });

        // 畫右邊（知識）
        rightOrder.forEach((origIdx, pos) => {
          const b = rightBox(pos);
          const isMatched = Object.values(matched).includes(pos);
          ctx.fillStyle = isMatched ? "#dff0e5" : "#eef4f7";
          ctx.strokeStyle = isMatched ? "#3e7656" : "#9db8c7";
          ctx.lineWidth = 2;
          drawRoundRect(b.x, b.y, b.w, b.h, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#1d2329";
          ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(grp.pairs[origIdx].knowledge, b.x + b.w / 2, b.y + 23);
        });

        ctx.textAlign = "left";
        const doneCount = Object.keys(matched).length;
        setCanvasStatus(
          doneCount === 4
            ? `「${grp.title}」全數配對成功！`
            : `主題：${grp.title}（已配對 ${doneCount} / 4）`
        );
      };

      canvasClickHandler = (x, y) => {
        const grp = groups[gIdx];
        if (!grp) return;
        // 檢查左邊點擊
        for (let i = 0; i < 4; i++) {
          if (matched[i] !== undefined) continue;
          const b = leftBox(i);
          if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
            selectedLeft = i;
            sfx.click();
            render();
            return;
          }
        }
        // 檢查右邊點擊
        if (selectedLeft !== null) {
          for (let pos = 0; pos < 4; pos++) {
            if (Object.values(matched).includes(pos)) continue;
            const b = rightBox(pos);
            if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
              if (rightOrder[pos] === selectedLeft) {
                matched[selectedLeft] = pos;
                selectedLeft = null;
                sfx.success();
              } else {
                sfx.warn();
              }
              render();
              return;
            }
          }
        }
      };

      canvasControls.innerHTML = `<div class="canvas-btn-row" id="sitGroupBtns"></div>`;
      const btnRow = document.getElementById("sitGroupBtns");
      groups.forEach((g, idx) => {
        const btn = document.createElement("button");
        btn.className = "canvas-mini-btn" + (idx === 0 ? " active" : "");
        btn.textContent = `第${idx + 1}組`;
        btn.addEventListener("click", () => {
          btnRow.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          btn.classList.add("active");
          gIdx = idx;
          loadGroup();
          render();
        });
        btnRow.appendChild(btn);
      });

      loadGroup();
      render();
    }

    // 5. 確認偏誤：時間軸（預設立場 -> 得知消息 -> 結論），開關預設立場 + 強度滑桿（3狀態結論），5題
    else if (type === "confirmation") {
      const cases = learningData.confirmationBias || [];
      let cIdx = 0;
      let hasStance = true;
      let strength = 75;

      const wrapText = (text, x, y, maxW, lh) => {
        let line = "";
        let cy = y;
        for (const ch of text) {
          const test = line + ch;
          if (ctx.measureText(test).width > maxW && line) {
            ctx.fillText(line, x, cy);
            line = ch;
            cy += lh;
          } else {
            line = test;
          }
        }
        if (line) ctx.fillText(line, x, cy);
      };

      const render = () => {
        clearCanvas();
        const item = cases[cIdx];
        if (!item) return;

        // 決定結論狀態
        let conclKey = "none";
        let conclColor = "#3e7656";
        let conclLabel = "客觀理性結論";
        if (hasStance) {
          if (strength >= 65) {
            conclKey = "high";
            conclColor = "#b84242";
            conclLabel = "強烈偏誤結論";
          } else if (strength >= 30) {
            conclKey = "mid";
            conclColor = "#d49a2a";
            conclLabel = "輕微偏誤結論";
          }
        }

        // 時間軸線
        ctx.strokeStyle = "#b5b0a5";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(85, 52);
        ctx.lineTo(435, 52);
        ctx.stroke();

        const nodes = [
          { x: 88, title: "1. 預設立場", color: hasStance ? "#c45535" : "#9aa3ab", body: hasStance ? item.stance : "無預設立場（保持中立）" },
          { x: 260, title: "2. 得知消息", color: "#244d61", body: item.news },
          { x: 432, title: `3. ${conclLabel}`, color: conclColor, body: item.conclusions[conclKey] }
        ];

        nodes.forEach((n) => {
          ctx.fillStyle = n.color;
          ctx.beginPath();
          ctx.arc(n.x, 52, 13, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = n.color;
          ctx.font = "900 13px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(n.title, n.x, 26);

          // 說明框
          ctx.fillStyle = "#f9f7f2";
          ctx.strokeStyle = n.color;
          ctx.lineWidth = 1.8;
          drawRoundRect(n.x - 76, 82, 152, 128, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#1d2329";
          ctx.font = "bold 12.5px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "left";
          wrapText(n.body, n.x - 66, 108, 132, 20);
        });

        setCanvasStatus(`情境：${item.title}（強度：${hasStance ? strength + "%" : "已關閉預設立場"}）`);
      };

      canvasControls.innerHTML = `
        <div class="canvas-btn-row" id="cbCaseBtns"></div>
        <label style="margin-top:4px;">
          <span>是否有預設立場</span>
          <input type="checkbox" id="cbHasStance" checked />
        </label>
        <label>
          <span>預設立場強度：<span id="cbStrVal">75%</span></span>
          <input type="range" id="cbStrRange" min="0" max="100" value="75">
        </label>
      `;

      const btnRow = document.getElementById("cbCaseBtns");
      cases.forEach((c, idx) => {
        const btn = document.createElement("button");
        btn.className = "canvas-mini-btn" + (idx === 0 ? " active" : "");
        btn.textContent = `題目${idx + 1}`;
        btn.addEventListener("click", () => {
          btnRow.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          btn.classList.add("active");
          cIdx = idx;
          render();
        });
        btnRow.appendChild(btn);
      });

      const cbToggle = document.getElementById("cbHasStance");
      const cbRange = document.getElementById("cbStrRange");
      cbToggle.addEventListener("change", () => {
        hasStance = cbToggle.checked;
        cbRange.disabled = !hasStance;
        render();
      });
      cbRange.addEventListener("input", () => {
        strength = +cbRange.value;
        document.getElementById("cbStrVal").textContent = `${strength}%`;
        render();
      });

      render();
    }

    // 6. 回音室效應（維持）
    else if (type === "echo") {
      canvasControls.innerHTML = `<label>演算法同溫層封閉度 <input type="range" id="labRange" min="10" max="98" value="85"></label>`;
      const render = (val) => {
        clearCanvas();
        drawPie(145, 120, 76, [val, 100 - val], ["#a46b24", "#3e7656"], ["同一種立場聲音", "多元不同觀點"]);
      };
      render(85);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    }

    // 7. 橫向閱讀（維持）
    else if (type === "lateral") {
      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn active" data-mode="vertical">垂直閱讀（只看原頁）</button>
          <button class="canvas-mini-btn" data-mode="lateral">橫向閱讀（開新分頁查證）</button>
        </div>`;
      const render = (mode) => {
        clearCanvas();
        const right = mode === "lateral" ? 86 : 38;
        drawPie(145, 120, 76, [right, 100 - right], ["#3e7656", "#a64646"], ["正確辨識可信度", "被表面包裝誤導"]);
      };
      render("vertical");
      canvasControls.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          canvasControls.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          render(b.dataset.mode);
        });
      });
    }

    // 8. 辛普森悖論（維持）
    else if (type === "simpson") {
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
          ctx.fillRect(110, 195 - 120, 80, 120);
          ctx.fillStyle = "#244d61";
          ctx.fillRect(300, 195 - 95, 80, 95);
          ctx.fillStyle = "#1d2329";
          ctx.fillText("A 班：60%", 112, 62);
          ctx.fillText("B 班：48%", 302, 87);
          ctx.fillText("合併看：似乎 A 班比較高！", 155, 222);
        } else {
          ctx.fillStyle = "#c45535"; ctx.fillRect(70, 195 - 130, 52, 130);
          ctx.fillStyle = "#244d61"; ctx.fillRect(132, 195 - 150, 52, 150);
          ctx.fillStyle = "#c45535"; ctx.fillRect(290, 195 - 50, 52, 50);
          ctx.fillStyle = "#244d61"; ctx.fillRect(352, 195 - 70, 52, 70);
          ctx.fillStyle = "#1d2329";
          ctx.fillText("基礎組 (A < B)", 75, 222);
          ctx.fillText("進階組 (A < B)", 295, 222);
          ctx.fillText("拆開後其實每一組都是 B 班高！", 145, 28);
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
    }

    // 9. 睡眠者效應（維持）
    else if (type === "sleeper") {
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
        ctx.fillText(`第 ${week} 週後：${msgMem > sourceMem + 15 ? "只記得內容，開始相信了！" : "仍保有警覺"}`, 60, 208);
      };
      render(1);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    }
  }

  // ===== 頂部標題：連點 5 次開關開發者模式 =====
  document.getElementById("btnHomeLogo").addEventListener("click", () => {
    sfx.click();
    logoClickCount++;
    clearTimeout(logoClickTimer);
    logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 1200);

    if (logoClickCount >= 5) {
      logoClickCount = 0;
      devMode = !devMode;
      devBadge.classList.toggle("hidden", !devMode);
      showToast(devMode ? "開發者模式已開啟（全部解鎖）" : "開發者模式已關閉");
      renderSelectPage();
      renderM1();
      renderM2();
      return;
    }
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
