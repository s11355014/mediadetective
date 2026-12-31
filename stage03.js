(() => {
  const STORAGE_KEY = "media_detective_state_v2_3";
  const DEV_MODE_KEY = "media_detective_dev_mode";

  // 內建備援題庫（與 tools.json 結構完全同步，防止 file:// 讀檔失敗）
  const FALLBACK_TOOLS_DATA = {
    meta: {
      name: "媒體偵探 第3站工具實戰題庫",
      version: "1.0",
      structure: "每項工具皆包含 1 題封面示範題 (isCover: true) + 5 題隨機演練題 (isCover: false)，共 6 題"
    },
    terms: {
      "橫向閱讀": "不要一直停留在同一個可疑網頁往下滑，而是開新分頁搜尋「別人怎麼評價這個來源」。",
      "原始出處": "圖片、數據或引述最早被發布的來源，用來確認它是不是被截圖改寫或移花接木。",
      "DOI": "數位物件識別碼（Digital Object Identifier），就像學術論文的永久身分證字號，輸入就能找到原始研究。",
      "樣本數": "參與實驗的人數或動物數量。樣本數太小（例如只有十幾人）的結論通常不能直接套用到所有人。",
      "同儕審查": "論文正式發表前，由同領域其他獨立專家嚴格檢查研究方法與數據是否合理的把關機制。",
      "相關性與因果關係": "兩件事同時發生（相關性）不代表 A 導致 B（因果關係），例如冰淇淋銷量與溺水人數都在夏天上升，但吃冰不會導致溺水。"
    },
    sift: [
      {
        id: "sift_cover",
        isCover: true,
        tag: "封面示範題",
        headline: "【緊急快訊】下週起自來水將全面加氯 5 倍，快買濾水器自救！",
        steps: [
          {
            code: "S",
            name: "Stop 停下來",
            prompt: "看到這則訊息讓你有點緊張，第一步該做什麼？",
            options: [
              { text: "立刻轉發到家族群組提醒大家搶購濾水器", ok: false, msg: "急著轉發正好落入情緒操弄陷阱！" },
              { text: "先停下來深呼吸，察覺標題用「緊急、5倍、自救」在製造恐慌", ok: true, msg: "答對！先克制情緒衝動，才能啟動理性查證。" },
              { text: "直接點進貼文下方的團購連結看價格", ok: false, msg: "這很可能就是業配或詐騙導購連結。" }
            ]
          },
          {
            code: "I",
            name: "Investigate 查來源",
            prompt: "點開發文粉專「生活健康小百科」，發現它昨天剛創立、沒有聯絡方式且全在賣濾水器。你的判斷是？",
            options: [
              { text: "這個帳號具明顯商業動機且缺乏公信力，先高度保留", ok: true, msg: "正確！調查來源背景能快速過濾免洗廣告帳號。" },
              { text: "既然有 500 個讚，應該是熱心網友分享", ok: false, msg: "按讚數可以買或靠恐慌衝高，不能代表真實性。" },
              { text: "粉專名稱聽起來很專業，應該可信", ok: false, msg: "任何人都能取名為「小百科」或「健康資訊網」。" }
            ]
          },
          {
            code: "F",
            name: "Find 找更好的報導",
            prompt: "開新分頁搜尋「自來水 加氯 5倍」，下列哪個來源最值得優先參考？",
            options: [
              { text: "另一個內容農場網站的相同複製貼文", ok: false, msg: "互相抄襲的農場文不能算交叉查證。" },
              { text: "台灣自來水公司官網公告與事實查核中心報告", ok: true, msg: "答對！優先查找權威主管機關與獨立事實查核報告。" },
              { text: "匿名的論壇留言「我朋友說好像是真的」", ok: false, msg: "未具名傳聞無法作為有效證據。" }
            ]
          },
          {
            code: "T",
            name: "Trace 溯源原始脈絡",
            prompt: "你找到自來水公司原始公告，發現其實是「颱風豪雨期間維持正常安全餘氯標準」。這代表？",
            options: [
              { text: "原貼文把例行水質說明扭曲成「加氯 5 倍」來賣商品", ok: true, msg: "完美溯源！你已成功用 SIFT 四步驟拆穿假消息！" },
              { text: "公告字太多，還是相信原本的簡短貼文好了", ok: false, msg: "省略脈絡正是假消息最常見的手法。" },
              { text: "雖然是假的，但買個濾水器也沒差就轉發吧", ok: false, msg: "轉發不實訊息會繼續造成他人恐慌。" }
            ]
          }
        ]
      },
      {
        id: "sift_01",
        isCover: false,
        tag: "實戰題 01",
        headline: "震驚！下月起超商全面取消微波服務，上班族崩潰！",
        steps: [
          {
            code: "S",
            name: "Stop 停下來",
            prompt: "滑到這則短影音標題讓你很錯愕，第一步應該？",
            options: [
              { text: "先停下來，注意到「震驚、全面、崩潰」屬於典型誘餌字眼", ok: true, msg: "答對！辨識情緒誘餌是查證的第一道防線。" },
              { text: "立刻截圖發限動抱怨超商太不方便", ok: false, msg: "未查證就跟著抱怨，反而幫忙擴散謠言。" },
              { text: "在留言區跟其他網友一起開罵", ok: false, msg: "情緒留言會推高演算法觸及率。" }
            ]
          },
          {
            code: "I",
            name: "Investigate 查來源",
            prompt: "檢查發布帳號，發現它平常專門搬運誇張剪輯影片且沒有記者署名。你應該？",
            options: [
              { text: "把它當成新聞媒體直接採信", ok: false, msg: "搬運型影音帳號通常不會進行事實查核。" },
              { text: "判斷為低可信度來源，不輕信其單方面說法", ok: true, msg: "正確！查明發文者屬性就能避開大半農場影音。" },
              { text: "看影片畫質很清楚就相信", ok: false, msg: "影片製作精良與內容真實無關。" }
            ]
          },
          {
            code: "F",
            name: "Find 找更好的報導",
            prompt: "搜尋關鍵字後，哪一個查證結果最可靠？",
            options: [
              { text: "各大超商官方聲明與主流媒體求證報導", ok: true, msg: "答對！官方聲明與多家主流媒體的求證最具參考價值。" },
              { text: "同一支短影音在別的平台的轉載", ok: false, msg: "同一來源重複出現不等於多個證據。" },
              { text: "留言區某網友說「我樓下那間昨天微波爐壞了」", ok: false, msg: "單一門市機器故障不能推論成全面取消。" }
            ]
          },
          {
            code: "T",
            name: "Trace 溯源原始脈絡",
            prompt: "追查原始新聞，原來是「國外某地區部分門市試行自助微波區」，被剪輯成台灣全面取消。結論是？",
            options: [
              { text: "這是典型的「移花接木＋誇大標題」不實訊息", ok: true, msg: "漂亮！透過溯源找回原始脈絡，真相一目了然！" },
              { text: "代表台灣遲早也會取消，先傳出去提醒大家", ok: false, msg: "將未發生的猜測當成既定事實傳播會誤導他人。" },
              { text: "國外跟台灣差不多，不算假消息", ok: false, msg: "錯置地點與制度會徹底改變事件原意。" }
            ]
          }
        ]
      },
      {
        id: "sift_02",
        isCover: false,
        tag: "實戰題 02",
        headline: "銀行內部流出！明日起 ATM 領錢超過 5000 元將加收 10% 手續費！",
        steps: [
          {
            code: "S",
            name: "Stop 停下來",
            prompt: "看到這則訊息說「明日起加收 10%」，感覺很急迫，第一步該做什麼？",
            options: [
              { text: "立刻衝去超商把帳戶裡的現金全部領出來", ok: false, msg: "製造時間緊迫感是謠言與詐騙最常用的手段。" },
              { text: "先冷靜暫停，思考重大金融收費制度不可能只靠社群私下流出", ok: true, msg: "答對！重大金融政策必有正式預告與公告期。" },
              { text: "趕快轉傳給爸媽叫他們今天去領錢", ok: false, msg: "未查證就轉傳只會引發不必要的恐慌。" }
            ]
          },
          {
            code: "I",
            name: "Investigate 查來源",
            prompt: "貼文來自名為「財經暗黑內幕」的匿名帳號，沒有附上任何銀行公文或網址。你的判斷是？",
            options: [
              { text: "匿名帳號無從課責且缺乏證據，可信度極低", ok: true, msg: "正確！越是宣稱「內部流出」卻不具名，越要提高警覺。" },
              { text: "因為是內部消息才不能具名，所以一定很真實", ok: false, msg: "「內部消息」常被用來掩飾沒有證據的事實。" },
              { text: "追蹤人數超過一萬人就代表沒問題", ok: false, msg: "高流量帳號也可能為了騙點擊而散布假消息。" }
            ]
          },
          {
            code: "F",
            name: "Find 找更好的報導",
            prompt: "開啟新分頁查詢「ATM 領錢 10% 手續費」，應優先查看哪個管道？",
            options: [
              { text: "金管會、銀行公會官網公告與正規財經媒體", ok: true, msg: "答對！金融規範變動一定會出現在主管機關與銀行官網。" },
              { text: "其他社群社團裡的截圖轉發", ok: false, msg: "截圖來源單一且容易造假。" },
              { text: "某網紅開直播順口提到的八卦", ok: false, msg: "未經查核的口頭轉述不能當作政策依據。" }
            ]
          },
          {
            code: "T",
            name: "Trace 溯源原始脈絡",
            prompt: "查證後發現，原來是某國為打擊黑市推出的特定大額外幣提領稅，與台灣台幣 ATM 完全無關。這說明？",
            options: [
              { text: "原貼文故意隱去國家與條件，製造本地金融恐慌", ok: true, msg: "完全正確！溯源能立刻揭穿「張冠李戴」的假財經消息。" },
              { text: "既然別國有這規定，台灣貼文就不算錯", ok: false, msg: "省略適用國家與幣別會造成嚴重誤導。" },
              { text: "還是先領一筆現金放家裡比較安全", ok: false, msg: "沒必要因為已證實的謠言而做出恐慌行為。" }
            ]
          }
        ]
      },
      {
        id: "sift_03",
        isCover: false,
        tag: "實戰題 03",
        headline: "【食安警報】知名大廠鮮乳驗出重金屬，點擊下方連結登記領 2000 元補償！",
        steps: [
          {
            code: "S",
            name: "Stop 停下來",
            prompt: "看到「重金屬」又說「點擊領 2000 元補償」，第一步應該？",
            options: [
              { text: "先停下來，警覺「恐慌＋給錢＋附連結」極可能是釣魚詐騙", ok: true, msg: "答對！同時觸發恐懼與貪小便宜是典型詐騙話術。" },
              { text: "趕快點進連結輸入銀行帳號領補償金", ok: false, msg: "隨意點擊不明連結並輸入個資非常危險！" },
              { text: "先把家裡鮮奶倒掉再點連結填資料", ok: false, msg: "還沒查證真偽就點擊可疑連結風險極高。" }
            ]
          },
          {
            code: "I",
            name: "Investigate 查來源",
            prompt: "仔細看這則貼文的網址是 tw-milk-refund-free.xyz，而非品牌官網。這代表？",
            options: [
              { text: "這是偽造的可疑網域，幾乎可以確定是釣魚網站", ok: true, msg: "正確！檢查網址網域是識破假官方網站的關鍵技巧。" },
              { text: "品牌為了活動臨時申請短網址很正常", ok: false, msg: "正規企業不會用免費怪異網域要求填寫銀行個資。" },
              { text: "網頁上有放品牌 Logo 就代表是官方", ok: false, msg: "Logo 圖片任何人都能輕鬆複製貼上。" }
            ]
          },
          {
            code: "F",
            name: "Find 找更好的報導",
            prompt: "想確認該鮮乳到底有沒有食安問題，應該去哪裡查？",
            options: [
              { text: "食藥署「食品藥物消費者專區」與該品牌正式官網", ok: true, msg: "答對！重大下架與檢驗異常一定會公告於食藥署與品牌官網。" },
              { text: "點進貼文連結裡的「線上客服」詢問", ok: false, msg: "假網站的客服就是詐騙集團本人！" },
              { text: "看貼文底下留言「我剛領到了！」", ok: false, msg: "詐騙貼文下方常安排大量假帳號留言取信於人。" }
            ]
          },
          {
            code: "T",
            name: "Trace 溯源原始脈絡",
            prompt: "你在 165 反詐騙官網與品牌粉專看到澄清：「此為盜用商標的釣魚簡訊與貼文，鮮乳檢驗皆合格」。結論是？",
            options: [
              { text: "確認為假食安真釣魚詐騙，絕不點擊並可檢舉", ok: true, msg: "太棒了！SIFT 不只幫你防假新聞，更能幫你守住荷包！" },
              { text: "雖然可能是詐騙，但試試看填個假資料沒關係", ok: false, msg: "不要隨意點擊釣魚網站，避免裝置遭植入惡意程式。" },
              { text: "轉傳給朋友問他們有沒有領到", ok: false, msg: "轉傳詐騙連結可能會害不知情的朋友受騙。" }
            ]
          }
        ]
      },
      {
        id: "sift_04",
        isCover: false,
        tag: "實戰題 04",
        headline: "教育部突襲宣布：明年起全面取消寒暑假，學生全年無休！",
        steps: [
          {
            code: "S",
            name: "Stop 停下來",
            prompt: "班群裡有人轉貼這張截圖引發大家哀號，你第一步該做什麼？",
            options: [
              { text: "先停下來，不跟著起鬨，先對「全面取消寒暑假」保持懷疑", ok: true, msg: "答對！越誇張、越讓人崩潰的政策傳聞，越要先冷靜。" },
              { text: "立刻轉貼到限動寫「太誇張了吧」", ok: false, msg: "未查證就轉貼只會讓假截圖越傳越廣。" },
              { text: "直接打電話去學校抗議", ok: false, msg: "先花 30 秒查證就能避免鬧笑話。" }
            ]
          },
          {
            code: "I",
            name: "Investigate 查來源",
            prompt: "放大截圖後發現左下角寫著「愚人節惡搞新聞產生器」，且字體排版和正規新聞不同。你的判斷是？",
            options: [
              { text: "這是明顯的惡搞改圖，不具任何新聞可信度", ok: true, msg: "正確！檢查圖片角落浮水印與來源是很好的調查習慣。" },
              { text: "可能是記者不小心套錯模板", ok: false, msg: "正規新聞台不會使用惡搞新聞產生器。" },
              { text: "班上好幾個同學都在傳，應該是真的", ok: false, msg: "多人轉傳只代表「同溫層傳播快」，不代表真實。" }
            ]
          },
          {
            code: "F",
            name: "Find 找更好的報導",
            prompt: "為了向同學證明這是假的，哪個查證來源最有說服力？",
            options: [
              { text: "教育部官網「最新消息」與各縣市學年度行事曆公告", ok: true, msg: "答對！直接貼上官方行事曆公告最有公信力。" },
              { text: "另一個同學說「我覺得應該是假的」", ok: false, msg: "個人感覺無法作為客觀查證證據。" },
              { text: "去問算命網站明年會不會放假", ok: false, msg: "請找主管機關的公開資料。" }
            ]
          },
          {
            code: "T",
            name: "Trace 溯源原始脈絡",
            prompt: "查出原來是某論壇網友在 4 月 1 日做的惡搞圖，過了半年被人裁掉日期重新流傳。你應該？",
            options: [
              { text: "在班群溫和附上官方行事曆澄清，終結謠言流傳", ok: true, msg: "完美示範！當個冷靜又專業的媒體偵探！" },
              { text: "反正很好笑，繼續拿去騙別班同學", ok: false, msg: "刻意散播去脈絡的惡搞圖容易造成他人困擾。" },
              { text: "把日期再裁小一點讓圖片更像真的", ok: false, msg: "這會變成蓄意製造假訊息喔！" }
            ]
          }
        ]
      },
      {
        id: "sift_05",
        isCover: false,
        tag: "實戰題 05",
        headline: "氣象權威緊急警告：下週霸王級寒流襲台，台北平地將降雪 30 公分！",
        steps: [
          {
            code: "S",
            name: "Stop 停下來",
            prompt: "看到「台北平地降雪 30 公分」這麼極端的預報，第一步應該？",
            options: [
              { text: "先停下來，察覺這種極端數字很可能是誇大標題", ok: true, msg: "答對！遇到極端天氣傳言，先暫停別急著信。" },
              { text: "馬上把下週所有行程取消並囤積三週份泡麵", ok: false, msg: "還沒看過正式預報就恐慌囤貨太衝動了。" },
              { text: "立刻轉發到群組約大家去台北街頭堆雪人", ok: false, msg: "先查證再約比較不會撲空喔！" }
            ]
          },
          {
            code: "I",
            name: "Investigate 查來源",
            prompt: "文章署名只寫「某氣象權威」，沒有姓名、沒有任職單位，發在充滿彈出廣告的農場網站。你認為？",
            options: [
              { text: "匿名「權威」加上農場網站，屬於典型流量標題黨", ok: true, msg: "正確！真正具公信力的專家報導都會具名並標示單位。" },
              { text: "網站都敢寫「權威」了，應該很準", ok: false, msg: "「專家說」、「權威警告」卻不給名字是最常見的農場套路。" },
              { text: "文章配了一張雪景照，看起來很逼真", ok: false, msg: "配圖隨時可以從圖庫找，不能證明預報為真。" }
            ]
          },
          {
            code: "F",
            name: "Find 找更好的報導",
            prompt: "想看最準確的一週氣溫與降雪機率，應該查哪裡？",
            options: [
              { text: "中央氣象署官網與官方預報員說明", ok: true, msg: "答對！氣象署是台灣最權威的天氣預報來源。" },
              { text: "網路社團裡的素人「看雲預測」貼文", ok: false, msg: "缺乏科學數值模式依據，誤差極大。" },
              { text: "同樣把標題寫得更聳動的影音頻道", ok: false, msg: "這只會讓你掉進同溫層的誇大迴圈。" }
            ]
          },
          {
            code: "T",
            name: "Trace 溯源原始脈絡",
            prompt: "查證氣象署預報，下週確實有強烈大陸冷氣團，但平地低溫約 10 度，僅 3000 公尺以上高山有零星降雪機率。結論是？",
            options: [
              { text: "農場文把「高山零星降雪」誇大成「平地降雪 30 公分」騙點擊", ok: true, msg: "精準溯源！辨別「有真有假、過度誇大」的資訊正是 SIFT 的強項！" },
              { text: "反正都是會變冷，說平地積雪 30 公分也沒差", ok: false, msg: "誇大災情或天氣數據會誤導民眾防寒與交通判斷。" },
              { text: "氣象署可能算錯了，還是相信 30 公分比較保險", ok: false, msg: "缺乏依據的農場文不應凌駕於專業氣象觀測之上。" }
            ]
          }
        ]
      }
    ],
    reverseImage: [
      {
        id: "img_cover",
        isCover: true,
        tag: "封面示範題",
        account: "@奇景快報 · 2 小時前",
        caption: "太誇張！今天傍晚在台南外海拍到「七彩火龍捲」，快分享給朋友看！",
        svg: "<svg viewBox='0 0 240 150' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='g_cov' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#2b3a67'/><stop offset='60%' stop-color='#c45535'/><stop offset='100%' stop-color='#f3c85b'/></linearGradient></defs><rect width='240' height='150' fill='url(#g_cov)'/><path d='M110 20 Q145 60 120 120 Q105 70 135 20 Z' fill='rgba(255,235,170,0.85)'/><rect y='118' width='240' height='32' fill='#1b263b'/><text x='120' y='138' fill='#fff' font-size='11' font-weight='bold' text-anchor='middle'>網傳「今日外海火龍捲」配圖</text></svg>",
        results: [
          { year: "2026", site: "社群農場粉專", title: "震撼！今日台灣外海罕見天象曝光", ok: false },
          { year: "2019", site: "澳洲氣象攝影年鑑", title: "2019 年澳洲內陸夕陽塵捲風得獎作品（攝影：M. Reid）", ok: true },
          { year: "2024", site: "匿名貼圖論壇", title: "分享一張很帥的手機桌布", ok: false }
        ],
        explain: "透過反向圖片搜尋可發現，這張照片早在 2019 年就發表於澳洲氣象攝影比賽，屬於典型的「舊圖重發＋錯置地點」。"
      },
      {
        id: "img_01",
        isCover: false,
        tag: "實戰題 01",
        account: "@在地爆料王 · 35 分鐘前",
        caption: "剛剛下大雨，市區地下道直接淹到快滅頂，大家千萬別經過！",
        svg: "<svg viewBox='0 0 240 150' xmlns='http://www.w3.org/2000/svg'><rect width='240' height='150' fill='#4f6d7a'/><rect x='20' y='25' width='200' height='65' rx='6' fill='#2c3e50'/><path d='M0 95 Q60 80 120 95 T240 95 L240 150 L0 150 Z' fill='#244d61'/><rect x='82' y='74' width='76' height='26' rx='8' fill='#c45535'/><text x='120' y='134' fill='#fff' font-size='11' font-weight='bold' text-anchor='middle'>網傳「剛剛淹水現場」配圖</text></svg>",
        results: [
          { year: "2021", site: "新聞資料庫圖庫", title: "2021 年 8 月颱風豪雨造成某市地下道積水畫面", ok: true },
          { year: "2026", site: "短影音剪輯帳號", title: "暴雨來襲！全台災情總整理", ok: false },
          { year: "2023", site: "汽車維修部落格", title: "泡水車處理三大步驟", ok: false }
        ],
        explain: "比對最早發布年份後發現，該照片是 2021 年颱風新聞的歷史資料照，並非今天發生的即時災情。"
      },
      {
        id: "img_02",
        isCover: false,
        tag: "實戰題 02",
        account: "@科技新知站 · 1 小時前",
        caption: "太神了！日本已正式量產「透明飛行機車」，年底開賣只要 10 萬元！",
        svg: "<svg viewBox='0 0 240 150' xmlns='http://www.w3.org/2000/svg'><rect width='240' height='150' fill='#1d2329'/><ellipse cx='120' cy='86' rx='74' ry='26' fill='none' stroke='#f3c85b' stroke-width='3' stroke-dasharray='6 4'/><circle cx='80' cy='95' r='18' fill='none' stroke='#64dfdf' stroke-width='3'/><circle cx='160' cy='95' r='18' fill='none' stroke='#64dfdf' stroke-width='3'/><text x='120' y='42' fill='#f3c85b' font-size='12' font-weight='bold' text-anchor='middle'>CONCEPT 3D RENDER</text><text x='120' y='136' fill='#fff' font-size='11' font-weight='bold' text-anchor='middle'>網傳「年底開賣飛行機車」</text></svg>",
        results: [
          { year: "2026", site: "一頁式購物廣告", title: "早鳥預購限量 50 台！", ok: false },
          { year: "2025", site: "AI 設計作品集網站", title: "個人創作：用 AI 工具生成的未來概念機車概念圖", ok: true },
          { year: "2026", site: "社群轉發貼文", title: "未來真的來了！！", ok: false }
        ],
        explain: "原圖來自設計師的 AI 概念圖作品集，根本不是量產商品，常被拿來當作一頁式詐騙廣告的誘餌。"
      },
      {
        id: "img_03",
        isCover: false,
        tag: "實戰題 03",
        account: "@生態奇聞錄 · 4 小時前",
        caption: "全球首見！陽明山清晨驚見野生「粉紅色企鵝」群聚散步！",
        svg: "<svg viewBox='0 0 240 150' xmlns='http://www.w3.org/2000/svg'><rect width='240' height='150' fill='#cfe3dc'/><polygon points='0,120 75,45 150,120' fill='#5c806e'/><polygon points='110,120 185,55 240,120' fill='#466858'/><rect y='118' width='240' height='32' fill='#2f483d'/><ellipse cx='100' cy='102' rx='11' ry='18' fill='#f284a8'/><ellipse cx='132' cy='105' rx='10' ry='15' fill='#f284a8'/><text x='120' y='138' fill='#fff' font-size='11' font-weight='bold' text-anchor='middle'>網傳「陽明山野生粉紅企鵝」</text></svg>",
        results: [
          { year: "2026", site: "內容農場部落格", title: "太夢幻！台灣山區出現稀有變種動物", ok: false },
          { year: "2024", site: "數位合成藝術展官網", title: "超現實修圖競賽入圍作品：《粉紅南極》（數位合成）", ok: true },
          { year: "2025", site: "迷因梗圖分享網", title: "這隻企鵝是不是喝太多草莓牛奶", ok: false }
        ],
        explain: "原圖是 2024 年數位合成藝術競賽的創作作品，並非真實野生動物，更不可能出現在台灣山區。"
      },
      {
        id: "img_04",
        isCover: false,
        tag: "實戰題 04",
        account: "@交通突發中心 · 20 分鐘前",
        caption: "快訊！高鐵站大廳昨晚天花板突然大面積坍塌，現場一片混亂！",
        svg: "<svg viewBox='0 0 240 150' xmlns='http://www.w3.org/2000/svg'><rect width='240' height='150' fill='#d6d1c7'/><rect x='15' y='15' width='210' height='30' fill='#525960'/><polygon points='70,45 140,45 170,110 95,110' fill='#8c331b' opacity='0.85'/><line x1='50' y1='45' x2='50' y2='115' stroke='#343b42' stroke-width='4'/><line x1='190' y1='45' x2='190' y2='115' stroke='#343b42' stroke-width='4'/><rect y='118' width='240' height='32' fill='#1d2329'/><text x='120' y='138' fill='#fff' font-size='11' font-weight='bold' text-anchor='middle'>網傳「昨晚車站天花板坍塌」</text></svg>",
        results: [
          { year: "2018", site: "國際通訊社新聞檔案", title: "2018 年國外某機場擴建工地鷹架倒塌事故現場", ok: true },
          { year: "2026", site: "匿名群組轉發截圖", title: "剛收到的照片，搭車要小心！", ok: false },
          { year: "2022", site: "建築安全教材網站", title: "工地施工架設安全檢核案例", ok: false }
        ],
        explain: "這張圖實際上是 2018 年國外機場工地意外的新聞照，被惡意移花接木成台灣高鐵站昨晚發生的事故。"
      },
      {
        id: "img_05",
        isCover: false,
        tag: "實戰題 05",
        account: "@逛街雷達站 · 50 分鐘前",
        caption: "千萬別去！知名百貨今天週年慶擠爆發生推擠踩踏，門口全塞死！",
        svg: "<svg viewBox='0 0 240 150' xmlns='http://www.w3.org/2000/svg'><rect width='240' height='150' fill='#2b3440'/><circle cx='50' cy='90' r='12' fill='#e5a15d'/><circle cx='78' cy='86' r='12' fill='#c45535'/><circle cx='106' cy='92' r='12' fill='#f3c85b'/><circle cx='134' cy='88' r='12' fill='#e5a15d'/><circle cx='162' cy='90' r='12' fill='#c45535'/><circle cx='190' cy='86' r='12' fill='#f3c85b'/><rect y='118' width='240' height='32' fill='#151a20'/><text x='120' y='138' fill='#fff' font-size='11' font-weight='bold' text-anchor='middle'>網傳「今日百貨擠爆現場」</text></svg>",
        results: [
          { year: "2026", site: "地方社團匿名貼文", title: "人多到可怕，大家快改道", ok: false },
          { year: "2023", site: "旅遊資訊文章", title: "跨年人潮疏散攻略", ok: false },
          { year: "2016", site: "海外大型媒體攝影庫", title: "2016 年海外跨年露天演唱會散場擁擠畫面", ok: true }
        ],
        explain: "反向搜尋可追溯到 2016 年海外跨年演唱會的散場新聞照，發文者挪用舊人潮圖誇大百貨公司現場狀況。"
      }
    ],
    doiLookup: [
      {
        id: "doi_cover",
        isCover: true,
        tag: "封面示範題",
        headline: "最新科學證實！每天喝兩杯黑巧克力奶昔，記憶力暴增 80%！",
        doi: "10.1038/s41598-024-88210-x",
        paper: {
          title: "Short-Term Cocoa Flavanol Intake in Aged Mice",
          journal: "Journal of Experimental Nutrition (2024)",
          subject: "24 隻高齡實驗鼠",
          sample: "n = 24（小樣本）",
          limit: "僅測試 7 天迷宮反應，尚未進行人體臨床試驗"
        },
        question: "比對原始論文摘要後，這則農場報導最主要的誤導點是什麼？",
        options: [
          { text: "把「24 隻老鼠的短期動物實驗」直接誇大成人類記憶力暴增 80%", ok: true, msg: "完全正確！動物實驗與小樣本結果不能直接推論到人體效果。" },
          { text: "論文發表於 2024 年，年份太舊沒有參考價值", ok: false, msg: "2024 年並不算舊，真正問題在於實驗對象與結論被過度誇大。" },
          { text: "因為論文標題是英文的，所以內容一定造假", ok: false, msg: "國際期刊多以英文發表，語言不是判斷真偽的依據。" }
        ]
      },
      {
        id: "doi_01",
        isCover: false,
        tag: "實戰題 01",
        headline: "醫學界震撼！每天只睡 4 小時的人，工作效率反而比常人高 3 倍！",
        doi: "10.1016/j.sleep.2023.09.014",
        paper: {
          title: "Self-Reported Productivity in Short-Term Sleep Restriction",
          journal: "Sleep Behavior Reports (2023)",
          subject: "15 名大學生自填問卷",
          sample: "n = 15（無對照組）",
          limit: "僅追蹤 2 天且受試者主觀感覺良好，實際測驗錯誤率反而上升 35%"
        },
        question: "這篇報導刻意隱藏了原始研究中的哪一項關鍵事實？",
        options: [
          { text: "樣本僅 15 人且為自填問卷，實際測驗錯誤率反而大幅上升", ok: true, msg: "精準抓錯！農場文只擷取片面資訊，刻意隱瞞樣本極小與錯誤率上升。" },
          { text: "這份研究沒有給受試者喝咖啡", ok: false, msg: "這不是研究摘要指出的核心限制。" },
          { text: "大學生不適合參與任何睡眠研究", ok: false, msg: "問題在於樣本太小、無對照組且忽略了實際錯誤率上升。" }
        ]
      },
      {
        id: "doi_02",
        isCover: false,
        tag: "實戰題 02",
        headline: "專家警告：天天吃白飯會讓大腦萎縮，改吃某牌代餐才能保命！",
        doi: "10.1093/nutrit/nuad042",
        paper: {
          title: "Dietary Patterns and Glycemic Load: An Observational Review",
          journal: "Nutrition Review Quarterly (2023)",
          subject: "飲食習慣觀察型文獻回顧",
          sample: "觀察性統計（非因果）",
          limit: "僅探討高精緻澱粉與血糖波動之「相關性」，並未指出吃白飯會導致腦萎縮，且由某代餐品牌贊助部分經費"
        },
        question: "閱讀論文限制後，為何不能輕信這則警告？",
        options: [
          { text: "研究僅是相關性探討且有商業贊助背景，並未證實白飯會讓腦萎縮", ok: true, msg: "答對！區分「相關性 vs. 因果關係」並留意贊助來源，是查證研究必備能力。" },
          { text: "因為這是文獻回顧，所以一定完全錯誤", ok: false, msg: "文獻回顧本身不是錯，錯在報導把相關性扭曲成恐嚇性因果結論。" },
          { text: "白飯熱量高，所以標題講的其實沒錯", ok: false, msg: "原始論文並未得出「白飯導致大腦萎縮」的結論。" }
        ]
      },
      {
        id: "doi_03",
        isCover: false,
        tag: "實戰題 03",
        headline: "懶人救星！研究證明每晚喝紅酒，一週就能燃脂 5 公斤不用運動！",
        doi: "10.1016/j.cellmet.2022.11.008",
        paper: {
          title: "High-Dose Resveratrol Exposure in Isolated Adipocytes",
          journal: "Cellular Metabolism Letters (2022)",
          subject: "培養皿離體脂肪細胞",
          sample: "體外細胞實驗（in vitro）",
          limit: "使用極高濃度白藜蘆醇萃取物直接作用於培養皿細胞，相當於人類一天喝下 800 瓶紅酒，未證實飲酒能減重"
        },
        question: "比對原始研究後，標題最誇張的錯誤在哪裡？",
        options: [
          { text: "原研究是培養皿高濃度萃取物實驗，與人類喝紅酒減重完全是兩回事", ok: true, msg: "答對！體外細胞實驗的劑量常遠超人體可攝取範圍，不能直接當成飲食建議。" },
          { text: "紅酒太貴了，一般人買不起", ok: false, msg: "價格不是科學查證的核心錯誤。" },
          { text: "這篇論文發表在細胞期刊，代表絕對可以減脂", ok: false, msg: "細胞實驗成功距離人體有效還有非常遙遠的距離。" }
        ]
      },
      {
        id: "doi_04",
        isCover: false,
        tag: "實戰題 04",
        headline: "家長必看！每天聽古典音樂 10 分鐘，孩子智商永久提升 15 分！",
        doi: "10.1037/edu0000712",
        paper: {
          title: "Brief Spatial Task Performance Following Music Listening",
          journal: "Educational Psychology Notes (2023)",
          subject: "36 名高中生",
          sample: "n = 36",
          limit: "受試者聽完輕快音樂後在紙筆空間折疊測驗表現略佳，但效果僅持續約 15 分鐘，並未觀察到長期智商改變"
        },
        question: "原始論文與報導標題之間最大的落差是什麼？",
        options: [
          { text: "原研究僅觀察到 15 分鐘的短暫空間測驗表現變化，並非「永久提升智商」", ok: true, msg: "完全命中！把短期單項測驗表現誇大成「永久提升智商」是常見科普誤導。" },
          { text: "36 名高中生都討厭聽古典音樂", ok: false, msg: "論文並未這樣說，重點在於效果的「持續時間」與「測驗範圍」被嚴重誇大。" },
          { text: "空間折疊測驗就等於完整的智商測驗", ok: false, msg: "單一短暫空間任務無法代表整體智商永久提升。" }
        ]
      },
      {
        id: "doi_05",
        isCover: false,
        tag: "實戰題 05",
        headline: "醫界推薦！每天玩這款益智手遊 30 分鐘，保證 100% 預防失智症！",
        doi: "10.1001/jamaneuro.2024.1904",
        paper: {
          title: "Cognitive Game Score Progression in Healthy Adults",
          journal: "Applied Cognitive Aging (2024)",
          subject: "60 名健康成年人（40–55 歲）",
          sample: "n = 60（追蹤 4 週）",
          limit: "受試者玩該款遊戲的分數確實進步，但未證實能遷移至日常生活記憶力或預防失智症；研究經費由該手遊開發商全額資助"
        },
        question: "根據原始論文資訊，為何不應相信「保證 100% 預防失智症」的宣稱？",
        options: [
          { text: "研究只追蹤 4 週且僅證明「玩遊戲變熟練」，並未證實能預防失智，且具廠商資助利益衝突", ok: true, msg: "答對！看懂「研究限制」與「經費來源（利益衝突）」，就不會被商業軟文牽著走！" },
          { text: "因為受試者只有 40 到 55 歲，所以遊戲一定不好玩", ok: false, msg: "關鍵不在好不好玩，而在於研究根本沒有證實能預防失智症。" },
          { text: "只要有 DOI 編號就代表廣告宣稱完全屬實", ok: false, msg: "有 DOI 只代表論文存在，仍必須核對內文是否真的支持廣告說法！" }
        ]
      }
    ]
  };

  let toolsData = FALLBACK_TOOLS_DATA;

  // 優先動態載入 tools.json
  fetch("./tools.json")
    .then((res) => (res.ok ? res.json() : Promise.reject()))
    .then((data) => {
      if (data && typeof data === "object") {
        toolsData = {
          ...FALLBACK_TOOLS_DATA,
          ...data,
          terms: { ...FALLBACK_TOOLS_DATA.terms, ...(data.terms || {}) }
        };
      }
    })
    .catch(() => {
      toolsData = FALLBACK_TOOLS_DATA;
    });

  // 跨頁共用狀態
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
  let siftAdvanceTimer = null;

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
  function playTone(freq, dur = 0.08, type = "sine") {
    if (!state.sfxEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  const sfx = {
    click: () => playTone(520, 0.06, "triangle"),
    ok: () => {
      playTone(523.25, 0.09, "sine");
      setTimeout(() => playTone(659.25, 0.12, "sine"), 80);
    },
    err: () => {
      playTone(210, 0.13, "sawtooth");
      setTimeout(() => playTone(170, 0.15, "sawtooth"), 100);
    }
  };

  // ===== DOM 參照 =====
  const views = document.querySelectorAll(".view");
  const modal = document.getElementById("toolModal");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const optionsModal = document.getElementById("optionsModal");
  const toggleMusic = document.getElementById("toggleMusic");
  const toggleSfx = document.getElementById("toggleSfx");
  const devBadge = document.getElementById("devBadge");
  const devToast = document.getElementById("devToast");
  const termToast = document.getElementById("termToast");
  const btnFinishM3 = document.getElementById("btnFinishM3");

  let devToastTimer = null;
  function showToast(msg) {
    devToast.textContent = msg;
    devToast.classList.remove("hidden");
    clearTimeout(devToastTimer);
    devToastTimer = setTimeout(() => devToast.classList.add("hidden"), 2200);
  }

  let termToastTimer = null;
  document.addEventListener("click", (e) => {
    const tip = e.target.closest(".term-tip");
    if (!tip) return;
    sfx.click();
    const key = tip.dataset.term;
    const desc = (toolsData.terms && toolsData.terms[key]) || "";
    if (!desc) return;
    termToast.innerHTML = `<strong>📖 ${key}：</strong>${desc}`;
    termToast.classList.remove("hidden");
    clearTimeout(termToastTimer);
    termToastTimer = setTimeout(() => termToast.classList.add("hidden"), 4500);
  });

  function switchView(targetId) {
    views.forEach((v) => v.classList.remove("active"));
    const next = document.getElementById(targetId);
    if (next) {
      next.classList.add("active");
      next.scrollTop = 0;
    }
  }

  function clearSiftTimer() {
    if (siftAdvanceTimer) {
      clearTimeout(siftAdvanceTimer);
      siftAdvanceTimer = null;
    }
  }

  function closeToolModal() {
    clearSiftTimer();
    modal.classList.add("hidden");
  }

  function findCoverIndex(list) {
    const idx = list.findIndex((item) => item && item.isCover);
    return idx >= 0 ? idx : 0;
  }

  function pickOther(len, cur) {
    if (len <= 1) return 0;
    let n = cur;
    while (n === cur) n = Math.floor(Math.random() * len);
    return n;
  }

  function renderTagBadge(item) {
    if (!item || !item.tag) return "";
    return `<span class="tag-pill ${item.isCover ? "cover" : ""}">${item.tag}</span>`;
  }

  // ===== 進度管理 =====
  const TOOL_KEYS = ["sift", "image", "doi"];

  function updateProgress() {
    const doneCount = TOOL_KEYS.filter((k) => state.m3Mastered.includes(k)).length;
    document.getElementById("m3ProgressText").textContent = `實戰訓練進度：${doneCount} / ${TOOL_KEYS.length}`;
    document.getElementById("m3ProgressFill").style.width = `${Math.round((doneCount / TOOL_KEYS.length) * 100)}%`;

    TOOL_KEYS.forEach((k) => {
      const isDone = state.m3Mastered.includes(k);
      document.getElementById(`card-${k}`).classList.toggle("mastered", isDone);
      document.getElementById(`badge-${k}`).textContent = isDone ? "已掌握 ✓" : "尚未演練";
    });

    btnFinishM3.classList.toggle("hidden", !(devMode || doneCount >= TOOL_KEYS.length));
  }

  function markMastered(key) {
    if (!state.m3Mastered.includes(key)) {
      state.m3Mastered.push(key);
      saveState();
      updateProgress();
    }
  }

  btnFinishM3.addEventListener("click", () => {
    state.progress.m3 = true;
    saveState();
    sfx.ok();
    setTimeout(() => {
      window.location.href = "seclect.html";
    }, 220);
  });

  // ===== 模組 1：SIFT 四步驟 =====
  let siftCaseIdx = null;
  function openSiftModal() {
    const cases = toolsData.sift || [];
    if (!cases.length) return;
    if (siftCaseIdx === null || siftCaseIdx >= cases.length) {
      siftCaseIdx = findCoverIndex(cases);
    }

    modalEyebrow.textContent = "工具 01 · 通用查證流程";
    modalTitle.textContent = "SIFT 四步驟查證法";

    let stepIdx = 0;

    function render() {
      clearSiftTimer();
      const c = cases[siftCaseIdx];
      const isFinished = stepIdx >= c.steps.length;
      const st = !isFinished ? c.steps[stepIdx] : null;

      modalBody.innerHTML = `
        <div class="teach-box">
          <h3>核心口訣（結合 <span class="term-tip" data-term="橫向閱讀">橫向閱讀</span> 與 <span class="term-tip" data-term="原始出處">原始出處</span> 查核）</h3>
          <div class="sift-mini-grid">
            <div class="sift-pill"><strong>S · Stop</strong>先停下來別急著轉</div>
            <div class="sift-pill"><strong>I · Investigate</strong>調查發文來源背景</div>
            <div class="sift-pill"><strong>F · Find</strong>找更可信的報導</div>
            <div class="sift-pill"><strong>T · Trace</strong>溯源到原始脈絡</div>
          </div>
        </div>

        <div class="lab-box">
          <div class="lab-head">
            <h3>實戰闖關：依序集滿 S-I-F-T 四枚印章</h3>
            <button class="mini-btn accent" id="btnSiftRand">🎲 隨機題目</button>
          </div>
          <div class="stamp-row">
            ${c.steps.map((s, i) => `
              <div class="stamp ${i < stepIdx ? "done" : i === stepIdx ? "current" : ""}">
                ${i < stepIdx ? "✓ " : ""}${s.code} · ${s.name.split(" ")[1]}
              </div>
            `).join("")}
          </div>

          <div class="case-banner">
            <div class="case-head-row">
              <span class="case-label">可疑訊息</span>
              ${renderTagBadge(c)}
            </div>
            <div class="case-text">${c.headline}</div>
          </div>

          ${isFinished ? `
            <div class="feedback-box ok">🎉 恭喜集滿 SIFT 四枚印章！你已掌握這套通用的查證流程。</div>
            <div class="modal-done-row">
              <button class="game-btn btn-success" id="btnSiftDoneClose">完成並返回</button>
            </div>
          ` : `
            <div class="prompt-title">
              步驟 ${stepIdx + 1}/4（${st.name}）：${st.prompt}
            </div>
            <div class="option-list" id="siftOptions"></div>
            <div id="siftFeedback"></div>
          `}
        </div>
      `;

      document.getElementById("btnSiftRand").addEventListener("click", () => {
        sfx.click();
        clearSiftTimer();
        siftCaseIdx = pickOther(cases.length, siftCaseIdx);
        stepIdx = 0;
        render();
        modalBody.scrollTop = 0;
      });

      if (isFinished) {
        markMastered("sift");
        document.getElementById("btnSiftDoneClose").addEventListener("click", () => {
          sfx.click();
          closeToolModal();
        });
        return;
      }

      const optWrap = document.getElementById("siftOptions");
      const fbWrap = document.getElementById("siftFeedback");
      st.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.textContent = opt.text;
        btn.addEventListener("click", () => {
          if (opt.ok) {
            sfx.ok();
            btn.classList.add("correct");
            optWrap.querySelectorAll("button").forEach((b) => { b.disabled = true; });
            fbWrap.innerHTML = `<div class="feedback-box ok">✓ ${opt.msg}</div>`;
            siftAdvanceTimer = setTimeout(() => {
              siftAdvanceTimer = null;
              stepIdx++;
              render();
            }, 900);
          } else {
            sfx.err();
            btn.classList.add("wrong");
            fbWrap.innerHTML = `<div class="feedback-box err">✕ ${opt.msg}</div>`;
          }
        });
        optWrap.appendChild(btn);
      });
    }

    render();
    modal.classList.remove("hidden");
    modalBody.scrollTop = 0;
  }

  // ===== 模組 2：反向圖片搜尋 =====
  let imgCaseIdx = null;
  function openImageModal() {
    const cases = toolsData.reverseImage || [];
    if (!cases.length) return;
    if (imgCaseIdx === null || imgCaseIdx >= cases.length) {
      imgCaseIdx = findCoverIndex(cases);
    }

    modalEyebrow.textContent = "工具 02 · 視覺溯源";
    modalTitle.textContent = "反向圖片搜尋";

    let searched = false;
    let solved = false;

    function render() {
      const c = cases[imgCaseIdx];
      modalBody.innerHTML = `
        <div class="teach-box">
          <h3>常見圖片三大陷阱（查證重點：年份、地點與 <span class="term-tip" data-term="原始出處">原始出處</span>）</h3>
          <div class="trap-grid">
            <div class="trap-pill"><strong>1. 舊圖重發</strong>把幾年前的災害或活動照說成今天發生。</div>
            <div class="trap-pill"><strong>2. 移花接木</strong>把國外的照片套上本地地名重新編故事。</div>
            <div class="trap-pill"><strong>3. AI 概念圖</strong>把繪圖或 AI 創作偽裝成真實商品或新聞現場。</div>
          </div>
        </div>

        <div class="lab-box">
          <div class="lab-head">
            <h3>模擬以圖搜圖：找出這張圖的真正來源</h3>
            <button class="mini-btn accent" id="btnImgRand">🎲 隨機題目</button>
          </div>

          <div class="social-post">
            <div class="post-img-box">${c.svg}</div>
            <div>
              <div class="post-meta">
                <span>${c.account}</span>
                ${renderTagBadge(c)}
              </div>
              <div class="post-caption">${c.caption}</div>
              <button class="game-btn btn-primary" id="btnRunReverse" ${searched ? "disabled" : ""}>
                ${searched ? "✓ 已顯示反向搜尋結果" : "🔍 執行反向圖片搜尋"}
              </button>
            </div>
          </div>

          ${searched ? `
            <div class="prompt-title sm">請從以下歷史搜圖結果中，點選出最早的「原始出處」：</div>
            <div class="search-results" id="imgResults"></div>
            <div id="imgFeedback"></div>
          ` : ""}
        </div>
      `;

      document.getElementById("btnImgRand").addEventListener("click", () => {
        sfx.click();
        imgCaseIdx = pickOther(cases.length, imgCaseIdx);
        searched = false;
        solved = false;
        render();
        modalBody.scrollTop = 0;
      });

      const runBtn = document.getElementById("btnRunReverse");
      if (runBtn && !searched) {
        runBtn.addEventListener("click", () => {
          sfx.click();
          searched = true;
          render();
        });
      }

      if (searched) {
        const resWrap = document.getElementById("imgResults");
        const fbWrap = document.getElementById("imgFeedback");
        c.results.forEach((r) => {
          const item = document.createElement("button");
          item.className = "search-item";
          item.innerHTML = `
            <div class="search-year">${r.year} 年</div>
            <div>
              <div class="search-title">${r.title}</div>
              <div class="search-site">來源網站：${r.site}</div>
            </div>
          `;
          item.addEventListener("click", () => {
            if (solved) return;
            if (r.ok) {
              sfx.ok();
              solved = true;
              item.classList.add("correct");
              resWrap.querySelectorAll("button").forEach((b) => { b.disabled = true; });
              markMastered("image");
              fbWrap.innerHTML = `
                <div class="feedback-box ok">✓ 查證成功！${c.explain}</div>
                <div class="modal-done-row">
                  <button class="game-btn btn-success" id="btnImgDoneClose">完成並返回</button>
                </div>
              `;
              document.getElementById("btnImgDoneClose").addEventListener("click", () => {
                sfx.click();
                closeToolModal();
              });
            } else {
              sfx.err();
              item.classList.add("wrong");
              fbWrap.innerHTML = `<div class="feedback-box err">✕ 這只是較晚期的轉載或二次加工頁面，請找發布年份最早且具公信力的原始出處！</div>`;
            }
          });
          resWrap.appendChild(item);
        });
      }
    }

    render();
    modal.classList.remove("hidden");
    modalBody.scrollTop = 0;
  }

  // ===== 模組 3：DOI 原始研究查詢 =====
  let doiCaseIdx = null;
  function openDoiModal() {
    const cases = toolsData.doiLookup || [];
    if (!cases.length) return;
    if (doiCaseIdx === null || doiCaseIdx >= cases.length) {
      doiCaseIdx = findCoverIndex(cases);
    }

    modalEyebrow.textContent = "工具 03 · 科學與數據查核";
    modalTitle.textContent = "DOI 原始研究查詢";

    let queried = false;
    let solved = false;

    function render() {
      const c = cases[doiCaseIdx];
      modalBody.innerHTML = `
        <div class="teach-box">
          <h3>破解「最新研究指出」話術</h3>
          <p>遇到引用科學研究的貼文，先尋找它的 <span class="term-tip" data-term="DOI">DOI</span> 編號查回經過 <span class="term-tip" data-term="同儕審查">同儕審查</span> 的原始論文，重點檢查：<strong>實驗對象（人還是老鼠？）</strong>、<strong><span class="term-tip" data-term="樣本數">樣本數</span>大小</strong>、<strong>研究限制</strong>，以及是否混淆了 <span class="term-tip" data-term="相關性與因果關係">相關性與因果關係</span>。</p>
        </div>

        <div class="lab-box">
          <div class="lab-head">
            <h3>模擬論文查證：調出原始摘要並抓出誤導點</h3>
            <button class="mini-btn accent" id="btnDoiRand">🎲 隨機題目</button>
          </div>

          <div class="case-banner">
            <div class="case-head-row">
              <span class="case-label">誇大科普／健康報導標題</span>
              ${renderTagBadge(c)}
            </div>
            <div class="case-text">${c.headline}</div>
            <div class="doi-bar">
              <div class="doi-code">DOI: ${c.doi}</div>
              <button class="game-btn btn-primary" id="btnQueryDoi" ${queried ? "disabled" : ""}>
                ${queried ? "✓ 已調出原始論文" : "🔎 代入 DOI 查詢原始論文"}
              </button>
            </div>
          </div>

          ${queried ? `
            <div class="paper-card">
              <h4>📄 ${c.paper.title}</h4>
              <div class="paper-journal">期刊出處：${c.paper.journal}</div>
              <div class="paper-specs">
                <div class="spec-item"><span>實驗對象</span><strong>${c.paper.subject}</strong></div>
                <div class="spec-item"><span>樣本規模</span><strong>${c.paper.sample}</strong></div>
                <div class="spec-item"><span>關鍵限制</span><strong>${c.paper.limit}</strong></div>
              </div>
            </div>

            <div class="prompt-title">${c.question}</div>
            <div class="option-list" id="doiOptions"></div>
            <div id="doiFeedback"></div>
          ` : ""}
        </div>
      `;

      document.getElementById("btnDoiRand").addEventListener("click", () => {
        sfx.click();
        doiCaseIdx = pickOther(cases.length, doiCaseIdx);
        queried = false;
        solved = false;
        render();
        modalBody.scrollTop = 0;
      });

      const qBtn = document.getElementById("btnQueryDoi");
      if (qBtn && !queried) {
        qBtn.addEventListener("click", () => {
          sfx.click();
          queried = true;
          render();
        });
      }

      if (queried) {
        const optWrap = document.getElementById("doiOptions");
        const fbWrap = document.getElementById("doiFeedback");
        c.options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.className = "choice-btn";
          btn.textContent = opt.text;
          btn.addEventListener("click", () => {
            if (solved) return;
            if (opt.ok) {
              sfx.ok();
              solved = true;
              btn.classList.add("correct");
              optWrap.querySelectorAll("button").forEach((b) => { b.disabled = true; });
              markMastered("doi");
              fbWrap.innerHTML = `
                <div class="feedback-box ok">✓ ${opt.msg}</div>
                <div class="modal-done-row">
                  <button class="game-btn btn-success" id="btnDoiDoneClose">完成並返回</button>
                </div>
              `;
              document.getElementById("btnDoiDoneClose").addEventListener("click", () => {
                sfx.click();
                closeToolModal();
              });
            } else {
              sfx.err();
              btn.classList.add("wrong");
              fbWrap.innerHTML = `<div class="feedback-box err">✕ ${opt.msg}</div>`;
            }
          });
          optWrap.appendChild(btn);
        });
      }
    }

    render();
    modal.classList.remove("hidden");
    modalBody.scrollTop = 0;
  }

  // ===== 綁定三張訓練卡與彈窗關閉 =====
  document.getElementById("card-sift").addEventListener("click", () => { sfx.click(); openSiftModal(); });
  document.getElementById("card-image").addEventListener("click", () => { sfx.click(); openImageModal(); });
  document.getElementById("card-doi").addEventListener("click", () => { sfx.click(); openDoiModal(); });

  document.getElementById("btnCloseModal").addEventListener("click", () => {
    sfx.click();
    closeToolModal();
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      sfx.click();
      closeToolModal();
    }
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
      updateProgress();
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
    clearSiftTimer();
    state.progress = { m1: false, m2: false, m3: false };
    state.m1Read = [];
    state.m2Learned = [];
    state.m3Mastered = [];
    saveState();
    sfx.err();
    updateProgress();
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
    switchView("view-m3");
  });

  function syncUI() {
    loadState();
    loadDevMode();
    devBadge.classList.toggle("hidden", !devMode);
    toggleMusic.checked = state.musicEnabled;
    toggleSfx.checked = state.sfxEnabled;
    updateProgress();
  }

  // 初始化與瀏覽器上一頁返回同步
  syncUI();
  window.addEventListener("pageshow", syncUI);
})();