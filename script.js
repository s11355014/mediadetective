(() => {
  const STORAGE_KEY = "media_detective_state_v2_3";

  // 內建備援題庫（與新版 learning.json 結構完全同步，防止 file:// 讀檔失敗）
  const FALLBACK_LEARNING_DATA = {
    cognitiveLoad: [
      { target: "查證", words: ["查證", "謠言", "來源", "標題", "截圖", "事實", "轉發", "證據", "闢謠", "核實"] },
      { target: "疫苗", words: ["疫苗", "病毒", "抗體", "診所", "口罩", "劑量", "副作用", "篩檢", "衛福", "預防"] },
      { target: "颱風", words: ["颱風", "豪雨", "停班", "風速", "警戒", "氣象", "陣風", "淹水", "撤離", "雷達"] },
      { target: "詐騙", words: ["詐騙", "匯款", "帳號", "釣魚", "密碼", "警政", "連結", "退款", "簡訊", "車手"] },
      { target: "股市", words: ["股市", "漲停", "營收", "股息", "基金", "大盤", "財報", "報酬", "風險", "投資"] },
      { target: "食安", words: ["食安", "農藥", "檢驗", "標章", "期限", "添加", "色素", "抽查", "食藥", "冷藏"] },
      { target: "地震", words: ["地震", "震央", "規模", "餘震", "斷層", "警報", "避難", "搖晃", "強度", "測站"] },
      { target: "交通", words: ["交通", "號誌", "超速", "罰單", "路況", "施工", "改道", "壅塞", "違規", "行車"] },
      { target: "環保", words: ["環保", "減塑", "回收", "碳排", "節能", "綠電", "生態", "污染", "堆肥", "永續"] },
      { target: "法律", words: ["法律", "條文", "法院", "訴訟", "律師", "判決", "證詞", "權責", "法規", "罰則"] },
      { target: "人工", words: ["人工", "智慧", "演算法", "模型", "深偽", "合成", "辨識", "訓練", "數據", "生成"] },
      { target: "新聞", words: ["新聞", "記者", "專訪", "社論", "頭條", "報導", "匿名", "稿件", "編輯", "快訊"] },
      { target: "社群", words: ["社群", "貼文", "留言", "按讚", "分享", "追蹤", "網紅", "帶風", "演練", "社團"] },
      { target: "健康", words: ["健康", "睡眠", "飲食", "代謝", "血壓", "運動", "維他", "營養", "過敏", "體檢"] },
      { target: "教育", words: ["教育", "課綱", "學測", "評量", "教材", "校園", "輔導", "專題", "閱讀", "素養"] },
      { target: "科技", words: ["科技", "晶片", "伺服器", "雲端", "資安", "加密", "韌體", "漏洞", "藍牙", "光纖"] },
      { target: "旅遊", words: ["旅遊", "機票", "護照", "海關", "簽證", "匯率", "訂房", "行李", "航線", "景點"] },
      { target: "選舉", words: ["選舉", "政見", "投票", "民調", "開票", "選區", "候選", "造勢", "辯論", "公報"] },
      { target: "消費", words: ["消費", "網購", "退貨", "發票", "保固", "折扣", "詐騙", "客服", "評價", "合約"] },
      { target: "心理", words: ["心理", "情緒", "偏誤", "焦慮", "同理", "記憶", "錯覺", "直覺", "壓力", "專注"] }
    ],
    situatedLearning: [
      {
        title: "生活防災與醫療",
        pairs: [
          { left: "消防局", right: "防火" },
          { left: "食藥署", right: "檢驗" },
          { left: "氣象署", right: "颱風" },
          { left: "疾管署", right: "防疫" }
        ]
      },
      {
        title: "媒體查證與資安",
        pairs: [
          { left: "警政署", right: "反詐" },
          { left: "事實查核", right: "闢謠" },
          { left: "資安中心", right: "防駭" },
          { left: "圖書館", right: "文獻" }
        ]
      },
      {
        title: "經濟與法律常識",
        pairs: [
          { left: "中央銀行", right: "利率" },
          { left: "法院", right: "判決" },
          { left: "消保處", right: "申訴" },
          { left: "國稅局", right: "報稅" }
        ]
      },
      {
        title: "環境與交通管理",
        pairs: [
          { left: "環保局", right: "回收" },
          { left: "監理站", right: "駕照" },
          { left: "農糧署", right: "產銷" },
          { left: "高公局", right: "路況" }
        ]
      }
    ],
    confirmationBias: [
      {
        title: "隔夜茶致癌傳聞",
        stance: "認為「茶放隔夜一定有毒」",
        news: "報導指出正常冷藏的茶湯未驗出致癌物超標，僅須注意細菌滋生。",
        conclusions: {
          none: "只要保存衛生並留意放置時間，不需過度恐慌致癌問題。",
          mid: "雖然沒驗出超標，但放久了可能還是不太健康吧。",
          high: "這報導一定漏驗了什麼，隔夜茶絕對不能喝！"
        }
      },
      {
        title: "新交通政策上路",
        stance: "討厭「新規定太麻煩」",
        news: "實施三個月後，統計顯示該路段事故率下降 28%，尖峰略增 2 分鐘。",
        conclusions: {
          none: "事故率明顯下降是正面成效，可再微調號誌減少塞車。",
          mid: "雖然車禍少了，但多花時間通勤還是讓人有點不爽。",
          high: "根本只會製造塞車，這項政策完全是擾民！"
        }
      },
      {
        title: "某品牌手機續航力",
        stance: "深信「該牌電池都很差」",
        news: "第三方實測顯示最新一代續航力排行前三名，充電溫度也穩定。",
        conclusions: {
          none: "新一代已明顯改善電池問題，應依實測數據重新評估。",
          mid: "剛出測試可能不錯，但用半年後說不定一樣掉電很快。",
          high: "一定是拿特挑機或業配數據，我才不相信！"
        }
      },
      {
        title: "咖啡與睡眠品質",
        stance: "相信「喝咖啡會讓人失眠」",
        news: "研究指出下午兩點前適量飲用咖啡，對多數人夜間深層睡眠無顯著影響。",
        conclusions: {
          none: "只要掌握飲用時間與份量，咖啡不一定會破壞睡眠。",
          mid: "多數人沒事，但我自己還是會盡量少碰比較保險。",
          high: "這研究一定不準，喝咖啡本來就會讓人整晚睡不著！"
        }
      },
      {
        title: "遠距工作生產力",
        stance: "覺得「在家上班都在摸魚」",
        news: "公司季報顯示遠距團隊專案準時率提升 12%，離職率也明顯降低。",
        conclusions: {
          none: "數據顯示制度配合得當時，遠距工作能維持甚至提升績效。",
          mid: "這季成績雖然不錯，但長期下來可能還是難管理。",
          high: "沒在辦公室盯著怎麼可能認真，一定是報表灌水！"
        }
      }
    ],
    echoChamber: [
      {
        topic: "某牌保健品能根治慢性病",
        claims: ["親戚吃了真的好轉", "大醫院不想讓你知道", "這篇爆料超真實", "買來試試不會錯", "專家都私下推薦"],
        echoes: ["真的假的我也買", "沒錯！超有效", "推一個！快轉發", "+1 我家也在吃"]
      },
      {
        topic: "5G 基地台會散播不明病毒",
        claims: ["蓋了之後大家一直感冒", "國外早就有人抗議", "訊號強到頭痛欲裂", "新聞都不敢報真相", "靠近真的會生病"],
        echoes: ["難怪我最近頭痛", "太可怕了吧！", "快分享給家人", "真的要遠離"]
      },
      {
        topic: "喝檸檬水能改變體質抗癌",
        claims: ["鹼性體質病毒進不來", "每天喝就不怕生病", "古書早就記載過", "省錢又天然的祕方", "比吃藥有效多了"],
        echoes: ["已收藏明天喝", "對！我媽也這樣說", "+1 馬上泡一杯", "天然的最好"]
      },
      {
        topic: "某星座或血型絕對不可靠",
        claims: ["這類人天生愛說謊", "我遇過三個都這樣", "身邊朋友全都認證", "統計起來超準的", "看個性就知道"],
        echoes: ["超級準！！", "我也遇到過", "真的要遠離", "完全沒錯"]
      },
      {
        topic: "AI 已秘密控制全球金融",
        claims: ["大跌都是系統操縱的", "內部員工爆料的", "我們只是被割的韭菜", "數據早就寫好了", "背後有神秘組織"],
        echoes: ["原來是這樣！", "細思極恐", "難怪一直賠錢", "真的太黑了"]
      }
    ],
    lateralReading: [
      {
        headline: "震驚！吃隔夜菜必致癌，醫界不敢說的真相！",
        summary: "最新研究指出，放在冰箱超過 12 小時的青菜會產生劇毒。",
        wiki: "維基百科：亞硝酸鹽在一般飲食劑量下，尚無直接致癌證據。",
        gov: "衛福部/食藥署：正常冷藏保存的隔夜菜，不會產生致癌劑量。",
        paper: "論文連結：《食品化學期刊》指出加熱後硝酸鹽仍在安全值內。",
        forum: "討論區：「又是農場文，醫生都闢謠過好幾次了。」"
      },
      {
        headline: "央行宣布下月全面廢除現金，餘額恐歸零？",
        summary: "網傳秘密文件曝光，政府將強制推行數位貨幣並凍結紙鈔。",
        wiki: "維基百科：台灣現行法定貨幣仍為新台幣，無廢鈔時程。",
        gov: "中央銀行：純屬不實謠言，紙鈔與硬幣將持續正常流通。",
        paper: "論文連結：CBDC 數位貨幣研究多採「與現金雙軌並行」設計。",
        forum: "討論區：「長輩群組又在傳這個了，官網早就貼澄清公告。」"
      },
      {
        headline: "手機放床頭充電，一晚輻射等於照 10 張 X 光！",
        summary: "專家警告電磁波會破壞腦神經，睡覺務必將手機放在客廳。",
        wiki: "維基百科：手機屬非游離輻射，與 X 光的游離輻射不同。",
        gov: "國科會/衛福部：非游離輻射無足夠證據顯示會破壞 DNA。",
        paper: "論文連結：《IARC 報告》未證實睡前放手機會增加腦瘤風險。",
        forum: "討論區：「把游離跟非游離混為一談，理化老師都要哭了。」"
      },
      {
        headline: "內部流出！知名超商鮮奶其實是用奶粉泡的！",
        summary: "前員工爆料，為了省成本，架上高價鮮奶根本沒有生乳。",
        wiki: "維基百科：法規標示「鮮乳」者必須為 100% 生乳製成。",
        gov: "食藥署：定期抽驗市售鮮乳，違規標示將依法重罰。",
        paper: "論文連結：《乳品科學》說明高溫殺菌會改變風味，非還原乳。",
        forum: "討論區：「有鮮乳標章的都是 100% 生乳，造謠小心被告。」"
      },
      {
        headline: "睡覺戴耳機聽音樂，大腦 30 天內永久萎縮！",
        summary: "科學家發出警告，藍牙訊號正在慢慢煮熟你的大腦與耳朵。",
        wiki: "維基百科：藍牙耳機功率極低，遠低於微波爐等加熱裝置。",
        gov: "WHO：主要風險是音量過大傷聽力，而非藍牙訊號。",
        paper: "論文連結：《耳鼻喉期刊》指出低分貝配戴不會造成腦萎縮。",
        forum: "討論區：「腦袋沒萎縮，但側睡壓到耳朵很痛是真的。」"
      }
    ],
    simpsonParadox: [
      {
        title: "兩家飲料店好評率",
        labelA: "A 店",
        labelB: "B 店",
        g1Name: "平日",
        g2Name: "假日",
        a1: [9, 10],
        a2: [20, 100],
        b1: [80, 100],
        b2: [1, 10],
        insight: "A 店平日與假日好評率都比 B 店高，但合併後 B 店總好評率卻反超！"
      },
      {
        title: "兩位射手罰球命中率",
        labelA: "甲球員",
        labelB: "乙球員",
        g1Name: "上半季",
        g2Name: "下半季",
        a1: [10, 10],
        a2: [60, 100],
        b1: [90, 100],
        b2: [5, 10],
        insight: "兩季命中率都是甲球員較高，合併後總命中率卻是乙球員贏！"
      },
      {
        title: "兩種退燒藥治癒率",
        labelA: "新藥",
        labelB: "舊藥",
        g1Name: "輕症",
        g2Name: "重症",
        a1: [9, 10],
        a2: [40, 100],
        b1: [80, 100],
        b2: [3, 10],
        insight: "輕症與重症都是新藥治癒率高，但合併看總數卻是舊藥看起來較好！"
      },
      {
        title: "兩間補習班錄取率",
        labelA: "X 班",
        labelB: "Y 班",
        g1Name: "基礎組",
        g2Name: "進階組",
        a1: [18, 20],
        a2: [40, 100],
        b1: [80, 100],
        b2: [6, 20],
        insight: "分組看都是 X 班錄取率更高，但合併算總體卻變成 Y 班勝出！"
      },
      {
        title: "兩家外送平台準時率",
        labelA: "P 平台",
        labelB: "Q 平台",
        g1Name: "晴天",
        g2Name: "雨天",
        a1: [9, 10],
        a2: [50, 100],
        b1: [85, 100],
        b2: [4, 10],
        insight: "晴天與雨天都是 P 平台比較準時，但因為接單天氣比例不同而反轉！"
      }
    ],
    sleeperEffect: [
      {
        source: "LINE 不明長輩群組",
        message: "每天吃某牌益生菌可預防失智",
        doubt: "沒有附醫學來源，很像業配廣告"
      },
      {
        source: "匿名論壇爆料廢文",
        message: "某觀光景點下月起要收高額入園費",
        doubt: "帳號剛註冊語氣誇張，應該亂講的"
      },
      {
        source: "影音平台標題黨短影音",
        message: "充電到 100% 會讓電池壽命立刻減半",
        doubt: "影片只賣充電線沒附數據，不可信"
      },
      {
        source: "路邊傳單與內容農場",
        message: "喝某種草本茶三天就能排毒減重",
        doubt: "網站全是彈出式廣告，像詐騙"
      },
      {
        source: "社群留言區單一網友",
        message: "某連鎖咖啡店即將全面停售拿鐵",
        doubt: "只是路人留言，官方完全沒公告"
      }
    ]
  };

  let learningData = FALLBACK_LEARNING_DATA;

  // 優先動態載入 learning.json
  fetch("./learning.json")
    .then((res) => (res.ok ? res.json() : Promise.reject()))
    .then((data) => {
      learningData = { ...FALLBACK_LEARNING_DATA, ...data };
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
      hint: "調整下方滑桿，點擊右側漂浮輔助功能",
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
      hint: "點選左側單位，再點選右側對應知識進行連線",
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
      hint: "開關預設立場並調整強度，點隨機題目換題",
      lab: "confirmation"
    },
    {
      id: "t6",
      num: "理論 06",
      title: "同溫層效應",
      en: "Echo Chamber",
      short: "同溫層越厚，越容易誤以為全世界都跟你一樣。",
      desc: "演算法只會一直推播你愛看的東西，周圍重複出現相同的話語與附和，久了之後就會誤把群體共鳴當成事實本身。",
      example: "在同一個社團滑了一整週，發現大家都在轉同一篇貼文並紛紛附和，就越來越深信不疑。",
      hint: "拖動滑桿增加周圍人數（最多 9 人），觀察信任度",
      lab: "echo"
    },
    {
      id: "t7",
      num: "理論 07",
      title: "橫向閱讀",
      en: "Lateral Reading",
      short: "別只死盯可疑網頁，開新分頁查別人怎麼評價它。",
      desc: "查證時不要一直盯著同一個可疑網頁往下滑（垂直閱讀），而是要開一個新分頁去搜尋「別人怎麼評價它」。",
      example: "看到某網站寫「專家證實超有效」，先開新分頁查維基百科、權威機關、論文與討論區有沒有相關查核。",
      hint: "點擊下方開關按鈕，體驗左右分屏查證",
      lab: "lateral"
    },
    {
      id: "t8",
      num: "理論 08",
      title: "辛普森悖論",
      en: "Simpson's Paradox",
      short: "全部加總看的結論，拆開分組看居然完全相反！",
      desc: "把不同群體的數據「全部加在一起」看時，算出來的結果可能會跟「分開來看」完全相反！很容易被拿來誤導人。",
      example: "A 店平日與假日好評率都比 B 店高，但合併後 B 店總好評率卻反超！",
      hint: "切換「合併總計」與「分組檢視」，搭配圓餅圖看權重",
      lab: "simpson"
    },
    {
      id: "t9",
      num: "理論 09",
      title: "睡眠者效應",
      en: "Sleeper Effect",
      short: "久了會忘記是誰說的，只記得「好像有這件事」。",
      desc: "剛看到一則來源很差的消息時，我們會警覺它不可信；但過一陣子後，大腦會忘記「是誰說的」與當時的懷疑，只記得「好像有這件事」，反而開始相信它。",
      example: "兩個月前滑過一個沒聽過的農場帳號說某食物致癌，當時覺得很假；現在聚餐卻忍不住說「我好像聽過這個不能吃」。",
      hint: "往右拉動天數滑桿，觀察來源與懷疑如何變模糊",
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

  // 目前 Canvas 點擊處理器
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
  const m2ModalExample = document.getElementById("m2ModalExample");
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
    m2ModalExample.textContent = t.example;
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

  // ===== Canvas 繪圖小工具 =====
  function clearCanvas() {
    ctx.save();
    ctx.filter = "none";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    ctx.filter = "none";
    ctx.globalAlpha = 1;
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

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickRandomIndex(len, currentIdx) {
    if (len <= 1) return 0;
    let next = currentIdx;
    while (next === currentIdx) {
      next = Math.floor(Math.random() * len);
    }
    return next;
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

  function wrapText(text, x, y, maxW, lh, maxLines = 6) {
    let line = "";
    let cy = y;
    let lineCount = 0;
    for (const ch of String(text || "")) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line) {
        lineCount++;
        if (lineCount >= maxLines) {
          ctx.fillText(line.slice(0, -1) + "…", x, cy);
          return cy + lh;
        }
        ctx.fillText(line, x, cy);
        line = ch;
        cy += lh;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, cy);
    return cy + lh;
  }

  function drawCloud(cx, cy, rx, ry, fill, stroke) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  function drawMiniPie(cx, cy, r, v1, v2, c1, c2) {
    const total = v1 + v2 || 1;
    const a1 = (v1 / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + a1);
    ctx.closePath();
    ctx.fillStyle = c1;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, -Math.PI / 2 + a1, -Math.PI / 2 + Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = c2;
    ctx.fill();

    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // ===== 9 大理論 Canvas 互動實驗室 =====
  function setupCanvasLab(type) {
    canvasClickHandler = null;
    canvasControls.innerHTML = "";
    hideCanvasExtras();
    clearCanvas();

    // 1. 布魯姆認知層次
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
          const bw = 96 + i * 54;
          const x = (canvas.width - bw) / 2;
          const y = 204 - i * 36;
          ctx.fillStyle = i <= lv ? "#c45535" : "#e6e2d8";
          ctx.fillRect(x, y, bw, 30);
          ctx.fillStyle = i <= lv ? "#fff" : "#5a6168";
          ctx.font = "bold 13.5px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(name, canvas.width / 2, y + 20);
        });
        ctx.textAlign = "center";
        ctx.fillStyle = "#244d61";
        ctx.font = "bold 14.5px 'Noto Sans TC', sans-serif";
        ctx.fillText(`目前行為：${tips[lv]}`, canvas.width / 2, 32);
        ctx.textAlign = "left";
      };
      render(2);
      document.getElementById("labRange").addEventListener("input", (e) => render(+e.target.value));
    }

    // 2. 鷹架理論（敘述改為調整下方滑桿）
    else if (type === "scaffolding") {
      const helperNames = ["關鍵字提示", "步驟檢查表", "範例參考", "自動除錯", "來源比對", "重點標記"];
      const helperCoords = [
        { x: 248, y: 28, w: 120, h: 38 },
        { x: 382, y: 28, w: 120, h: 38 },
        { x: 248, y: 80, w: 120, h: 38 },
        { x: 382, y: 80, w: 120, h: 38 },
        { x: 248, y: 132, w: 120, h: 38 },
        { x: 382, y: 132, w: 120, h: 38 }
      ];

      let exp = 20;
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

        // 桌面
        ctx.fillStyle = "#e6dfd2";
        ctx.fillRect(20, 192, 206, 14);
        ctx.fillStyle = "#c9bfb0";
        ctx.fillRect(36, 206, 12, 32);
        ctx.fillRect(198, 206, 12, 32);

        // 工作中的人
        ctx.fillStyle = "#244d61";
        drawRoundRect(52, 128, 44, 64, 14);
        ctx.fill();
        ctx.fillStyle = "#f2c6a0";
        ctx.beginPath();
        ctx.arc(74, 104, 21, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#2a2e33";
        ctx.beginPath();
        ctx.arc(74, 98, 21, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#244d61";
        ctx.lineWidth = 10;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(86, 144);
        ctx.lineTo(126, 162);
        ctx.stroke();

        // 電腦 AI
        ctx.fillStyle = "#343b42";
        drawRoundRect(128, 118, 78, 56, 8);
        ctx.fill();
        ctx.fillStyle = pct >= 100 ? "#3e7656" : "#4a7b91";
        drawRoundRect(134, 124, 66, 44, 4);
        ctx.fill();
        ctx.fillStyle = "#5c646c";
        ctx.fillRect(160, 174, 14, 18);
        ctx.fillRect(142, 188, 50, 5);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(pct >= 100 ? "完成 ✓" : "AI", 167, 151);

        // 經驗標籤
        ctx.fillStyle = "#525960";
        ctx.font = "bold 12.5px 'Noto Sans TC', sans-serif";
        ctx.fillText(exp >= 80 ? "熟練玩家" : exp >= 40 ? "學習中" : "新手入門", 74, 232);

        // 6 個漂浮輔助按鈕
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
          ctx.fillText(isDone ? `✓ ${name}` : name, b.x + b.w / 2, b.y + 24);
        });

        // 右下說明
        ctx.fillStyle = pct >= 100 ? "#3e7656" : "#c45535";
        ctx.font = "bold 13px 'Noto Sans TC', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(
          pct >= 100
            ? "任務完成！調整下方經驗滑桿可重新體驗"
            : `目前需點擊 ${req} 個輔助功能（已點 ${doneCount} 個）`,
          375,
          212
        );
        ctx.textAlign = "left";

        setCanvasProgress(`工作進度：${pct}%（需 ${req} 項輔助）`, pct);
        setCanvasStatus(
          exp >= 80
            ? "經驗豐富！只需要 1 項輔助功能就能快速完成工作。"
            : exp <= 20
            ? "新手階段：需要較多鷹架（輔助功能）協助才能完成。"
            : `經驗 ${exp}%：調整下方滑桿體驗不同鷹架需求（目前需 ${req} 項）。`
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
        clicked = new Set();
        render();
      });
    }

    // 3. 認知負荷：尋找文字（3局無提示 + 3局紅粗底線提示）
    else if (type === "cognitive") {
      const pool = shuffle(learningData.cognitiveLoad || []).slice(0, 6);
      let roundIdx = 0;
      let wordBoxes = [];
      let finished = false;

      const buildRound = () => {
        const item = pool[roundIdx];
        const words = shuffle(item.words.slice(0, 10));
        const anchors = [
          [75, 58], [190, 50], [320, 66], [435, 56],
          [110, 132], [255, 128], [395, 136],
          [85, 206], [240, 204], [405, 202]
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
          ctx.fillText("6 局挑戰完成！", canvas.width / 2, 114);
          ctx.fillStyle = "#1d2329";
          ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
          ctx.fillText("感受到「紅粗底線提示」如何大幅降低尋找負荷了嗎？", canvas.width / 2, 152);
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
              if (roundIdx >= 6) finished = true;
              else buildRound();
              render();
            } else {
              sfx.warn();
            }
            break;
          }
        }
      };

      canvasControls.innerHTML = `<div class="canvas-btn-row"><button class="canvas-mini-btn accent-btn" id="btnCogReset">重新抽 6 局挑戰</button></div>`;
      document.getElementById("btnCogReset").addEventListener("click", () => {
        sfx.click();
        roundIdx = 0;
        finished = false;
        pool.splice(0, pool.length, ...shuffle(learningData.cognitiveLoad || []).slice(0, 6));
        buildRound();
        render();
      });

      buildRound();
      render();
    }

    // 4. 情境式學習：連連看（相容 situatedLearning {left, right} 與 situatedMatching {job, knowledge}）
    else if (type === "situated") {
      const groups = learningData.situatedLearning || learningData.situatedMatching || [];
      let gIdx = 0;
      let selectedLeft = null;
      let matched = {};
      let rightOrder = [];

      const loadGroup = () => {
        selectedLeft = null;
        matched = {};
        rightOrder = shuffle([0, 1, 2, 3]);
      };

      const leftBox = (i) => ({ x: 26, y: 30 + i * 54, w: 162, h: 38 });
      const rightBox = (pos) => ({ x: 324, y: 30 + pos * 54, w: 170, h: 38 });

      const render = () => {
        clearCanvas();
        const grp = groups[gIdx];
        if (!grp) return;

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
          ctx.fillText(p.left || p.job, b.x + b.w / 2, b.y + 24);
        });

        rightOrder.forEach((origIdx, pos) => {
          const b = rightBox(pos);
          const isMatched = Object.values(matched).includes(pos);
          const p = grp.pairs[origIdx];
          ctx.fillStyle = isMatched ? "#dff0e5" : "#eef4f7";
          ctx.strokeStyle = isMatched ? "#3e7656" : "#9db8c7";
          ctx.lineWidth = 2;
          drawRoundRect(b.x, b.y, b.w, b.h, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#1d2329";
          ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(p.right || p.knowledge, b.x + b.w / 2, b.y + 24);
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
      groups.forEach((_, idx) => {
        const btn = document.createElement("button");
        btn.className = "canvas-mini-btn" + (idx === 0 ? " active" : "");
        btn.textContent = `第${idx + 1}組`;
        btn.addEventListener("click", () => {
          sfx.click();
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

    // 5. 確認偏誤：單題展示 + 隨機題目按鈕
    else if (type === "confirmation") {
      const cases = learningData.confirmationBias || [];
      let cIdx = Math.floor(Math.random() * cases.length);
      let hasStance = true;
      let strength = 75;

      const render = () => {
        clearCanvas();
        const item = cases[cIdx];
        if (!item) return;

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

          ctx.fillStyle = "#f9f7f2";
          ctx.strokeStyle = n.color;
          ctx.lineWidth = 1.8;
          drawRoundRect(n.x - 76, 82, 152, 152, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#1d2329";
          ctx.font = "bold 12.5px 'Noto Sans TC', sans-serif";
          ctx.textAlign = "left";
          wrapText(n.body, n.x - 66, 108, 132, 20, 7);
        });

        setCanvasStatus(`情境：${item.title}（${hasStance ? "預設立場強度 " + strength + "%" : "已關閉預設立場"}）`);
      };

      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn accent-btn" id="btnCbRandom">🎲 隨機題目</button>
        </div>
        <label style="margin-top:4px;">
          <span>是否有預設立場</span>
          <input type="checkbox" id="cbHasStance" checked />
        </label>
        <label>
          <span>預設立場強度：<span id="cbStrVal">75%</span></span>
          <input type="range" id="cbStrRange" min="0" max="100" value="75">
        </label>
      `;

      document.getElementById("btnCbRandom").addEventListener("click", () => {
        sfx.click();
        cIdx = pickRandomIndex(cases.length, cIdx);
        render();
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

    // 6. 同溫層效應：中央小人 + 周圍 0~9 人（話語與附和 1:1）+ 隨機題目
    else if (type === "echo") {
      const cases = learningData.echoChamber || [];
      let eIdx = Math.floor(Math.random() * cases.length);
      let crowdCount = 4;

      const slots = [
        { x: 96, y: 46 },
        { x: 260, y: 34 },
        { x: 424, y: 46 },
        { x: 84, y: 112 },
        { x: 436, y: 112 },
        { x: 84, y: 178 },
        { x: 436, y: 178 },
        { x: 148, y: 230 },
        { x: 372, y: 230 }
      ];

      const render = () => {
        clearCanvas();
        const item = cases[eIdx];
        if (!item) return;

        const cx = 260;
        const cy = 142;
        const belief = Math.min(100, 10 + crowdCount * 10);

        // 同溫層光圈（人越多越紅越濃）
        if (crowdCount > 0) {
          const grad = ctx.createRadialGradient(cx, cy, 16, cx, cy, 42 + crowdCount * 9);
          grad.addColorStop(0, `rgba(184, 66, 66, ${0.12 + crowdCount * 0.045})`);
          grad.addColorStop(1, "rgba(184, 66, 66, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, 42 + crowdCount * 9, 0, Math.PI * 2);
          ctx.fill();
        }

        // 畫周圍人群（話語與附和 1:1 交替）
        for (let i = 0; i < crowdCount; i++) {
          const s = slots[i];
          const isClaim = i % 2 === 0;
          const text = isClaim
            ? item.claims[Math.floor(i / 2) % item.claims.length]
            : item.echoes[Math.floor(i / 2) % item.echoes.length];

          // 連線到中心
          ctx.strokeStyle = isClaim ? "rgba(196, 85, 53, 0.35)" : "rgba(164, 107, 36, 0.35)";
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(cx, cy);
          ctx.stroke();
          ctx.setLineDash([]);

          // 氣泡
          ctx.font = "bold 11.5px 'Noto Sans TC', sans-serif";
          const tw = Math.min(144, ctx.measureText(text).width + 20);
          const bx = Math.max(8, Math.min(canvas.width - tw - 8, s.x - tw / 2));
          const by = s.y - 16;

          ctx.fillStyle = isClaim ? "#fdf1ed" : "#fbf5e4";
          ctx.strokeStyle = isClaim ? "#c45535" : "#b5841f";
          ctx.lineWidth = 1.5;
          drawRoundRect(bx, by, tw, 26, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = isClaim ? "#8c331b" : "#704d10";
          ctx.textAlign = "center";
          ctx.fillText(text, bx + tw / 2, by + 17);
        }

        // 中央小人
        ctx.fillStyle = belief >= 70 ? "#b84242" : belief >= 40 ? "#c45535" : "#244d61";
        ctx.beginPath();
        ctx.arc(cx, cy + 24, 18, Math.PI, 0);
        ctx.fill();

        ctx.fillStyle = "#f2c6a0";
        ctx.strokeStyle = belief >= 70 ? "#b84242" : "#244d61";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy - 2, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // 小人表情
        ctx.fillStyle = "#1d2329";
        ctx.beginPath();
        ctx.arc(cx - 6, cy - 5, 2.2, 0, Math.PI * 2);
        ctx.arc(cx + 6, cy - 5, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#1d2329";
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (crowdCount <= 2) {
          ctx.moveTo(cx - 5, cy + 5);
          ctx.lineTo(cx + 5, cy + 5);
        } else {
          ctx.arc(cx, cy + 2, 6, 0.15 * Math.PI, 0.85 * Math.PI);
        }
        ctx.stroke();

        // 堅信程度標籤
        const stateLabel =
          crowdCount === 0
            ? "保持懷疑"
            : crowdCount <= 3
            ? "有點動搖"
            : crowdCount <= 6
            ? "開始相信"
            : "深信不疑！";

        ctx.fillStyle = belief >= 70 ? "#b84242" : "#244d61";
        ctx.font = "900 12.5px 'Noto Sans TC', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${stateLabel}（信任度 ${belief}%）`, cx, cy + 44);
        ctx.textAlign = "left";

        setCanvasStatus(`錯誤資訊主題：「${item.topic}」｜周圍共 ${crowdCount} 人`);
      };

      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn accent-btn" id="btnEchoRandom">🎲 隨機題目</button>
        </div>
        <label>
          <span>周圍同溫層人數：<span id="echoCountVal">4</span> 人</span>
          <input type="range" id="echoRange" min="0" max="9" step="1" value="4">
        </label>
      `;

      document.getElementById("btnEchoRandom").addEventListener("click", () => {
        sfx.click();
        eIdx = pickRandomIndex(cases.length, eIdx);
        render();
      });

      document.getElementById("echoRange").addEventListener("input", (e) => {
        crowdCount = +e.target.value;
        document.getElementById("echoCountVal").textContent = crowdCount;
        render();
      });

      render();
    }

    // 7. 橫向閱讀：無滑桿，開關按鈕（開啟後原視窗縮左半，右半顯示四項外部查證）+ 隨機題目
    else if (type === "lateral") {
      const cases = learningData.lateralReading || [];
      let lIdx = Math.floor(Math.random() * cases.length);
      let isOpen = false;

      const render = () => {
        clearCanvas();
        const item = cases[lIdx];
        if (!item) return;

        if (!isOpen) {
          // 關閉狀態：全寬釣魚新聞視窗
          ctx.fillStyle = "#fff8f6";
          ctx.strokeStyle = "#c45535";
          ctx.lineWidth = 2;
          drawRoundRect(20, 18, 480, 224, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#c45535";
          drawRoundRect(20, 18, 480, 32, 10);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.font = "900 13px 'Noto Sans TC', sans-serif";
          ctx.fillText("⚠ 單一可疑網頁（垂直閱讀）", 34, 39);

          ctx.fillStyle = "#1d2329";
          ctx.font = "900 17px 'Noto Sans TC', sans-serif";
          const nextY = wrapText(item.headline, 36, 82, 448, 26, 3);

          ctx.fillStyle = "#4f565c";
          ctx.font = "bold 14px 'Noto Sans TC', sans-serif";
          wrapText(item.summary, 36, nextY + 8, 448, 22, 3);

          ctx.fillStyle = "#a64646";
          ctx.font = "bold 12.5px 'Noto Sans TC', sans-serif";
          ctx.fillText("💡 提示：點擊下方「開啟橫向閱讀」看看其他來源怎麼說！", 36, 224);

          setCanvasStatus("目前狀態：只停留在原網頁（垂直閱讀），容易被聳動標題誤導。");
        } else {
          // 開啟狀態：左半原視窗 + 右半查證視窗
          ctx.fillStyle = "#fff8f6";
          ctx.strokeStyle = "#c45535";
          ctx.lineWidth = 1.8;
          drawRoundRect(12, 16, 232, 228, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#c45535";
          drawRoundRect(12, 16, 232, 28, 8);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.font = "900 12px 'Noto Sans TC', sans-serif";
          ctx.fillText("原可疑網頁（縮半）", 22, 34);

          ctx.fillStyle = "#1d2329";
          ctx.font = "900 13.5px 'Noto Sans TC', sans-serif";
          const nextY = wrapText(item.headline, 22, 66, 212, 20, 4);

          ctx.fillStyle = "#525960";
          ctx.font = "bold 12px 'Noto Sans TC', sans-serif";
          wrapText(item.summary, 22, nextY + 6, 212, 18, 4);

          // 右半：外部查證視窗
          ctx.fillStyle = "#f2f8f5";
          ctx.strokeStyle = "#3e7656";
          ctx.lineWidth = 1.8;
          drawRoundRect(256, 16, 252, 228, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#3e7656";
          drawRoundRect(256, 16, 252, 28, 8);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.font = "900 12px 'Noto Sans TC', sans-serif";
          ctx.fillText("✓ 新分頁外部查證（橫向閱讀）", 266, 34);

          const sources = [
            { color: "#244d61", bg: "#eaf2f6", text: item.wiki },
            { color: "#3e7656", bg: "#e5f3eb", text: item.gov },
            { color: "#8a5a19", bg: "#f8f1e1", text: item.paper },
            { color: "#6a4c93", bg: "#f2edf8", text: item.forum }
          ];

          sources.forEach((src, i) => {
            const sy = 50 + i * 47;
            ctx.fillStyle = src.bg;
            ctx.strokeStyle = src.color;
            ctx.lineWidth = 1.2;
            drawRoundRect(264, sy, 236, 42, 6);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#1d2329";
            ctx.font = "bold 10.5px 'Noto Sans TC', sans-serif";
            wrapText(src.text, 271, sy + 16, 222, 15, 2);
          });

          setCanvasStatus("已開啟橫向閱讀：透過維基、權威機關、論文與討論區快速揭穿假消息！");
        }
      };

      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn" id="btnLatToggle">開啟橫向閱讀查證</button>
          <button class="canvas-mini-btn accent-btn" id="btnLatRandom">🎲 隨機題目</button>
        </div>
      `;

      const toggleBtn = document.getElementById("btnLatToggle");
      toggleBtn.addEventListener("click", () => {
        isOpen = !isOpen;
        sfx.click();
        toggleBtn.textContent = isOpen ? "關閉橫向閱讀（回到原頁）" : "開啟橫向閱讀查證";
        toggleBtn.classList.toggle("active", isOpen);
        render();
      });

      document.getElementById("btnLatRandom").addEventListener("click", () => {
        sfx.click();
        lIdx = pickRandomIndex(cases.length, lIdx);
        render();
      });

      render();
    }

    // 8. 辛普森悖論：直條圖 + 兩狀態切換 + 樣本佔比圓餅圖 + 換題同步更新生活例子
    else if (type === "simpson") {
      const cases = learningData.simpsonParadox || [];
      let sIdx = 0;
      let mode = "total";

      const updateExample = () => {
        const item = cases[sIdx];
        if (item) {
          m2ModalExample.textContent = `【${item.title}】${item.insight}`;
        }
      };

      const render = () => {
        clearCanvas();
        const item = cases[sIdx];
        if (!item) return;

        const a1Pct = Math.round((item.a1[0] / item.a1[1]) * 100);
        const a2Pct = Math.round((item.a2[0] / item.a2[1]) * 100);
        const b1Pct = Math.round((item.b1[0] / item.b1[1]) * 100);
        const b2Pct = Math.round((item.b2[0] / item.b2[1]) * 100);

        const aTotPct = Math.round(((item.a1[0] + item.a2[0]) / (item.a1[1] + item.a2[1])) * 100);
        const bTotPct = Math.round(((item.b1[0] + item.b2[0]) / (item.b1[1] + item.b2[1])) * 100);

        // 左側：直條圖區域
        ctx.fillStyle = "#1d2329";
        ctx.font = "900 13.5px 'Noto Sans TC', sans-serif";
        ctx.fillText(
          mode === "total" ? `合併總計：${item.labelB} 看起來贏了！` : `分組檢視：每組其實都是 ${item.labelA} 贏！`,
          16,
          24
        );

        const baseY = 216;
        const maxH = 148;
        ctx.strokeStyle = "#d9d5cc";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(16, baseY);
        ctx.lineTo(318, baseY);
        ctx.stroke();

        if (mode === "total") {
          const ha = (aTotPct / 100) * maxH;
          const hb = (bTotPct / 100) * maxH;

          ctx.fillStyle = "#c45535";
          ctx.fillRect(64, baseY - ha, 68, ha);
          ctx.fillStyle = "#244d61";
          ctx.fillRect(194, baseY - hb, 68, hb);

          ctx.textAlign = "center";
          ctx.fillStyle = "#1d2329";
          ctx.font = "900 13px 'Noto Sans TC', sans-serif";
          ctx.fillText(`${aTotPct}%`, 98, baseY - ha - 8);
          ctx.fillText(`${bTotPct}%`, 228, baseY - hb - 8);
          ctx.fillText(item.labelA, 98, baseY + 20);
          ctx.fillText(item.labelB, 228, baseY + 20);
        } else {
          const bars = [
            { x: 34, pct: a1Pct, color: "#c45535", tag: item.labelA },
            { x: 90, pct: b1Pct, color: "#244d61", tag: item.labelB },
            { x: 184, pct: a2Pct, color: "#c45535", tag: item.labelA },
            { x: 240, pct: b2Pct, color: "#244d61", tag: item.labelB }
          ];
          bars.forEach((bar) => {
            const h = (bar.pct / 100) * maxH;
            ctx.fillStyle = bar.color;
            ctx.fillRect(bar.x, baseY - h, 44, h);
            ctx.textAlign = "center";
            ctx.fillStyle = "#1d2329";
            ctx.font = "bold 11.5px 'Noto Sans TC', sans-serif";
            ctx.fillText(`${bar.pct}%`, bar.x + 22, baseY - h - 6);
          });
          ctx.textAlign = "center";
          ctx.fillStyle = "#1d2329";
          ctx.font = "900 12.5px 'Noto Sans TC', sans-serif";
          ctx.fillText(`${item.g1Name} (${item.labelA} > ${item.labelB})`, 84, baseY + 20);
          ctx.fillText(`${item.g2Name} (${item.labelA} > ${item.labelB})`, 234, baseY + 20);
        }

        // 右側分隔線與圓餅圖（呈現各組樣本佔比）
        ctx.strokeStyle = "#e6e1d6";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(332, 16);
        ctx.lineTo(332, 244);
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.fillStyle = "#244d61";
        ctx.font = "900 12.5px 'Noto Sans TC', sans-serif";
        ctx.fillText("樣本佔比（圓餅圖）", 424, 24);

        // 圖例
        ctx.textAlign = "left";
        ctx.font = "bold 11px 'Noto Sans TC', sans-serif";
        ctx.fillStyle = "#e5a15d";
        ctx.fillRect(354, 34, 10, 10);
        ctx.fillStyle = "#1d2329";
        ctx.fillText(item.g1Name, 368, 43);

        ctx.fillStyle = "#6c8c9c";
        ctx.fillRect(430, 34, 10, 10);
        ctx.fillStyle = "#1d2329";
        ctx.fillText(item.g2Name, 444, 43);

        // A 圓餅圖
        drawMiniPie(392, 98, 34, item.a1[1], item.a2[1], "#e5a15d", "#6c8c9c");
        ctx.fillStyle = "#c45535";
        ctx.font = "900 12px 'Noto Sans TC', sans-serif";
        ctx.fillText(item.labelA, 436, 90);
        ctx.fillStyle = "#525960";
        ctx.font = "bold 10.5px 'Noto Sans TC', sans-serif";
        ctx.fillText(`${item.g1Name}:${item.a1[1]}`, 436, 106);
        ctx.fillText(`${item.g2Name}:${item.a2[1]}`, 436, 120);

        // B 圓餅圖
        drawMiniPie(392, 194, 34, item.b1[1], item.b2[1], "#e5a15d", "#6c8c9c");
        ctx.fillStyle = "#244d61";
        ctx.font = "900 12px 'Noto Sans TC', sans-serif";
        ctx.fillText(item.labelB, 436, 186);
        ctx.fillStyle = "#525960";
        ctx.font = "bold 10.5px 'Noto Sans TC', sans-serif";
        ctx.fillText(`${item.g1Name}:${item.b1[1]}`, 436, 202);
        ctx.fillText(`${item.g2Name}:${item.b2[1]}`, 436, 216);

        ctx.textAlign = "left";
        setCanvasStatus(`主題：${item.title}（右側圓餅圖顯示兩邊樣本權重懸殊）`);
      };

      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn active" data-mode="total">合併總計</button>
          <button class="canvas-mini-btn" data-mode="split">分組檢視</button>
          <button class="canvas-mini-btn accent-btn" id="btnSimpRandom">🎲 隨機題目</button>
        </div>
      `;

      canvasControls.querySelectorAll("[data-mode]").forEach((b) => {
        b.addEventListener("click", () => {
          sfx.click();
          canvasControls.querySelectorAll("[data-mode]").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          mode = b.dataset.mode;
          render();
        });
      });

      document.getElementById("btnSimpRandom").addEventListener("click", () => {
        sfx.click();
        sIdx = pickRandomIndex(cases.length, sIdx);
        updateExample();
        render();
      });

      updateExample();
      render();
    }

    // 9. 睡眠者效應：Day 1 -> Day 30 滑桿 + 頭頂三朵雲（左右漸模糊，中間清晰）+ 隨機題目
    else if (type === "sleeper") {
      const cases = learningData.sleeperEffect || [];
      let slIdx = Math.floor(Math.random() * cases.length);
      let day = 1;

      const render = () => {
        clearCanvas();
        const item = cases[slIdx];
        if (!item) return;

        const t = (day - 1) / 29; // 0 ~ 1
        const fadeAlpha = Math.max(0.16, 1 - t * 0.82);
        const blurPx = (t * 4.2).toFixed(1);

        // 左圓：從哪看的（隨天數變模糊淡化）
        ctx.save();
        ctx.globalAlpha = fadeAlpha;
        ctx.filter = `blur(${blurPx}px)`;
        drawCloud(86, 104, 76, 52, "#f7ebe6", "#c45535");
        ctx.textAlign = "center";
        ctx.fillStyle = "#c45535";
        ctx.font = "900 11.5px 'Noto Sans TC', sans-serif";
        ctx.fillText("從哪看的（來源）", 86, 82);
        ctx.fillStyle = "#1d2329";
        ctx.font = "bold 11.5px 'Noto Sans TC', sans-serif";
        wrapText(item.source, 86, 102, 116, 16, 3);
        ctx.restore();

        // 右圓：懷疑結論（隨天數變模糊淡化）
        ctx.save();
        ctx.globalAlpha = fadeAlpha;
        ctx.filter = `blur(${blurPx}px)`;
        drawCloud(434, 104, 76, 52, "#f5eff8", "#7a5195");
        ctx.textAlign = "center";
        ctx.fillStyle = "#7a5195";
        ctx.font = "900 11.5px 'Noto Sans TC', sans-serif";
        ctx.fillText("當時的懷疑結論", 434, 82);
        ctx.fillStyle = "#1d2329";
        ctx.font = "bold 11px 'Noto Sans TC', sans-serif";
        wrapText(item.doubt, 434, 102, 116, 15, 3);
        ctx.restore();

        // 中圓：核心資訊（始終保持清晰）
        ctx.save();
        ctx.globalAlpha = 1;
        ctx.filter = "none";
        drawCloud(260, 74, 88, 52, "#eef6fa", "#244d61");
        ctx.textAlign = "center";
        ctx.fillStyle = "#244d61";
        ctx.font = "900 12px 'Noto Sans TC', sans-serif";
        ctx.fillText("核心資訊（保持清晰）", 260, 52);
        ctx.fillStyle = "#1d2329";
        ctx.font = "900 12.5px 'Noto Sans TC', sans-serif";
        wrapText(item.message, 260, 74, 134, 17, 3);
        ctx.restore();

        // 思考小泡泡連線到下方使用者
        ctx.fillStyle = "#c9dae3";
        ctx.beginPath();
        ctx.arc(260, 146, 5, 0, Math.PI * 2);
        ctx.arc(260, 162, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // 下方使用者
        ctx.fillStyle = "#244d61";
        ctx.beginPath();
        ctx.arc(260, 224, 24, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#f2c6a0";
        ctx.strokeStyle = "#244d61";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(260, 194, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // 天數與狀態標籤
        ctx.textAlign = "center";
        ctx.fillStyle = day >= 18 ? "#b84242" : "#244d61";
        ctx.font = "900 13px 'Noto Sans TC', sans-serif";
        ctx.fillText(
          `Day ${day}：${day >= 18 ? "忘記來源不可信，只記得這件事好像是真的！" : day >= 8 ? "來源與懷疑開始淡忘…" : "剛看到時警覺性高，知道來源不可信"}`,
          260,
          248
        );
        ctx.textAlign = "left";

        setCanvasStatus(`經過天數：Day ${day}（左雲來源與右雲懷疑已模糊 ${Math.round(t * 100)}%）`);
      };

      canvasControls.innerHTML = `
        <div class="canvas-btn-row">
          <button class="canvas-mini-btn accent-btn" id="btnSleepRandom">🎲 隨機題目</button>
        </div>
        <label>
          <span>經過天數：Day <span id="sleepDayVal">1</span></span>
          <input type="range" id="sleepRange" min="1" max="30" step="1" value="1">
        </label>
      `;

      document.getElementById("btnSleepRandom").addEventListener("click", () => {
        sfx.click();
        slIdx = pickRandomIndex(cases.length, slIdx);
        render();
      });

      document.getElementById("sleepRange").addEventListener("input", (e) => {
        day = +e.target.value;
        document.getElementById("sleepDayVal").textContent = day;
        render();
      });

      render();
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