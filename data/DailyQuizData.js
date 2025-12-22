// 每日測驗的4個問題
export const dailyQuestions = [
  {
    id: 1,
    question: "早上醒來，你最想先解決哪件事？",
    image: require('../assets/daily_quiz_q1.png'),
    options: [
      { text: "A. 檢查今日 To-do List，規劃效率路線。", value: 1000 },
      { text: "B. 先把手機設成勿擾，享受片刻安寧。", value: 2000 },
      { text: "C. 刷一則搞笑影片，讓腦袋徹底清空。", value: 3000 }
    ]
  },
  {
    id: 2,
    question: "假如今天只能穿一種顏色，你會選？",
    image: require('../assets/daily_quiz_q2.png'),
    options: [
      { text: "A. 亮黃/螢光色系，自帶 Spotlight 登場。", value: 100 },
      { text: "B. 米白/大地色系，舒適又耐看。", value: 200 },
      { text: "C. 深藍/墨綠色系，沉穩低調但有質感。", value: 300 }
    ]
  },
  {
    id: 3,
    question: "午餐後，你最無法忍受哪個情況？",
    image: require('../assets/daily_quiz_q3.png'),
    options: [
      { text: "A. 必須回覆訊息，但訊息量堆積如山。", value: 10 },
      { text: "B. 飯後血糖飆升，但下午有個重要會議。", value: 20 },
      { text: "C. 待辦事項突然增加，但咖啡因已經失效。", value: 30 }
    ]
  },
  {
    id: 4,
    question: "結束一天，\n你希望以什麼聲音作為背景？",
    image: require('../assets/daily_quiz_q4.png'),
    options: [
      { text: "A. 窗外的雨聲或風聲，帶點微涼的愜意。", value: 1 },
      { text: "B. 電視劇或綜藝節目的聲音，熱鬧又放鬆。", value: 2 },
      { text: "C. 完全的寂靜，只聽得見自己的呼吸聲。", value: 3 },
    ],
  },
];

// 81種飲品完整資料庫 (ID: 1111-3333)
export const beverages = {
  1111: { id: 1111, name: "紅心芭樂青茶", shop: "五桐號", description: "陽光充電的你，別再假裝養生。這杯清爽甜度，給你完美偽裝！" },
  1112: { id: 1112, name: "鳳梨翡翠", shop: "M13U", description: "高效啟動的你，清爽到欠揍！用鳳梨的酸甜衝擊，快速開機。" },
  1113: { id: 1113, name: "柚見愛芽", shop: "八曜和茶", description: "高效率也要優雅。這杯內建日光浴，讓你邊嗨公邊假裝度假。" },
  1121: { id: 1121, name: "粒粒奇異果", shop: "M13U", description: "效率派也要甜蜜！別讓無聊毀了你，奇異果粒給你豐富收藏。" },
  1122: { id: 1122, name: "甘蔗玉露", shop: "大苦", description: "中等壓力，你該被甜度餵笑了！讓甘蔗的甜，比還顧更重要。" },
  1123: { id: 1123, name: "翡翠綠茶", shop: "GUIJI", description: "單純安全感。你的清新灑脫已開啟，用純粹的茶延續它。" },
  1131: { id: 1131, name: "巨峰葡萄青", shop: "GUIJI", description: "超忙警報！帶著皇冠去跑腿吧，這份甜蜜給你衝刺電力。" },
  1132: { id: 1132, name: "葡萄柚綠茶", shop: "M13U", description: "高壓下需要清爽！生活酸甜，用這杯平衡你的厭世心。" },
  1133: { id: 1133, name: "荔枝烏龍", shop: "GUIJI", description: "忙碌也不能丟了氣質！這杯優雅，讓你在工作間隙偷個懶。" },
  
  1211: { id: 1211, name: "綠豆沙牛奶", shop: "五桐號", description: "溫和啟動？別騙人，你內心的巨嬰需要懷舊的甜蜜安撫。" },
  1212: { id: 1212, name: "檸檬愛玉", shop: "八曜和茶", description: "溫柔陪伴日，但嘴巴很挑。讓愛玉的滑溜感治癒你。" },
  1213: { id: 1213, name: "玉露青茶", shop: "大苦", description: "佛系暖機。別想太多，簡單就是高級，給你最穩的安全感。" },
  1221: { id: 1221, name: "蘋果醋青茶", shop: "大苦", description: "中度壓力下，你需要糖形果園，偷偷給自己甜蜜安撫。" },
  1222: { id: 1222, name: "蜂蜜綠茶", shop: "50嵐", description: "溫和平衡。蜂蜜的甜，剛好讓你說出今天的客套話。" },
  1223: { id: 1223, name: "四季青茶", shop: "50嵐", description: "溫和啟動，尋求經典。無聊又可靠，就像你那樣。" },
  1231: { id: 1231, name: "燕麥蔓越莓優酪乳", shop: "GUIJI", description: "輕鬆日，但腸胃有意見。用甜蜜優酪乳優雅處理它。" },
  1232: { id: 1232, name: "百香果綠茶", shop: "茶湯會", description: "溫和但精力過剩！讓百香果的酸甜，把多餘的能量釋放掉。" },
  1233: { id: 1233, name: "翠玉綠茶", shop: "GUIJI", description: "溫和淨化日。別裝了，只是想喝杯冰涼的純茶。" },
  
  1311: { id: 1311, name: "柚香鐵醒烏龍", shop: "八曜和茶", description: "超忙戰士需要甜蜜。柚香能讓你假裝在度假，快充！" },
  1312: { id: 1312, name: "檸檬春烏龍", shop: "得正", description: "高壓下內心戲很多。讓酸甜衝擊，幫你快速清醒。" },
  1313: { id: 1313, name: "輕焙烏龍", shop: "得正", description: "忙碌中的哲學家。這份純淨，給你穩穩的安全感。" },
  1321: { id: 1321, name: "莓果紅茶", shop: "五桐號", description: "超忙戰士也需要少女心！這份甜蜜，是給你的快速安撫。" },
  1322: { id: 1322, name: "紅柚翡翠", shop: "GUIJI", description: "高壓下碰念不斷？用紅柚清爽的口感，室住嘴巴！" },
  1323: { id: 1323, name: "春日烏龍", shop: "得正", description: "忙碌中保持單純！經典純茶，就是你穩定的靠山。" },
  1331: { id: 1331, name: "芋泥波波飲", shop: "五桐號", description: "超忙讓你缺乏安全感？用芋泥的厚重感來擁抱你。" },
  1332: { id: 1332, name: "青梅春烏龍", shop: "得正", description: "高壓下你是戲精！用酸甜，快速切換到清醒模式。" },
  1333: { id: 1333, name: "焙煎烏龍", shop: "得正", description: "超忙但慢半拍？讓這份溫和的焙火香，給你安全感。" },
  
  2111: { id: 2111, name: "龍雲酪四季春", shop: "大苦", description: "想重啟又追求高效。別裝了，奶蓋才是你的本體！" },
  2112: { id: 2112, name: "葡萄柚多多", shop: "50嵐", description: "高效啟動的幼稚鬼。酸甜衝擊，給你清醒的巴掌！" },
  2113: { id: 2113, name: "芝士奶蓋春烏龍", shop: "得正", description: "高效率下的濃郁執念。奶蓋就是你的信仰，別想逃。" },
  2121: { id: 2121, name: "冰淇淋紅茶", shop: "50嵐", description: "溫和啟動只是藉口！承認吧，你只是想偷吃冰淇淋。" },
  2122: { id: 2122, name: "洛神酸梅飲", shop: "茶湯會", description: "溫和平衡日。瞬氣比酸度強？讓它幫你排毒。" },
  2123: { id: 2123, name: "鶴壽酪紅玉", shop: "大苦", description: "溫和陪伴日。雲朵收藏家，奶蓋溫柔包裹你的厭世。" },
  2131: { id: 2131, name: "宇治抹茶拿鐵", shop: "五桐號", description: "超忙假文青。抹茶甜味，是安撫你焦慮的唯一解藥。" },
  2132: { id: 2132, name: "檸檬青茶", shop: "M13U", description: "超忙但找不到電源。你需要清爽的巴掌叫醒你！" },
  2133: { id: 2133, name: "芝士奶蓋黑烏龍", shop: "得正", description: "高壓下濃郁就是正義。這層厚奶蓋，讓你瞬間安靜。" },
  
  2211: { id: 2211, name: "楊枝甘露", shop: "五桐號", description: "溫和啟動但渴望逃跑！讓熱帶風情，成為你的目的地。" },
  2212: { id: 2212, name: "經典多多", shop: "M13U", description: "溫和陪伴日。巨嬰警報！再給你一次當屁孩的機會。" },
  2213: { id: 2213, name: "鶴壽酪紅玉", shop: "大苦", description: "溫和平衡日，需要雲朵。讓奶蓋給你厚實的陪伴。" },
  2221: { id: 2221, name: "可可碎冰歐蕾", shop: "M13U", description: "徹底放鬆。逃避可恥但有用！可可的甜麻痺你的煩惱。" },
  2222: { id: 2222, name: "檸檬多多", shop: "八曜和茶", description: "放鬆也要清醒。酸甜組合，解決你的內憂外患。" },
  2223: { id: 2223, name: "芝士奶蓋紅茶", shop: "GUIJI", description: "放鬆中的矛盾體。一半清醒一半沉淪，這杯懂你。" },
  2231: { id: 2231, name: "奶蓋春日青茶", shop: "茶湯會", description: "超忙中的陸龜誘惑。別掙扎了，奶蓋就是你的安撫劑。" },
  2232: { id: 2232, name: "葡萄柚多多", shop: "50嵐", description: "忙碌中也要清爽！老屁孩，讓酸甜衝擊你的大腦。" },
  2233: { id: 2233, name: "桂花烏龍", shop: "八曜和茶", description: "超忙的氣質娘。嗑上優雅，內心渴望被甜度拯救。" },
  
  2311: { id: 2311, name: "鶴壽酪四季春", shop: "大苦", description: "徹底放鬆的你，需要甜蜜安撫。奶蓋就是你的救贖。" },
  2312: { id: 2312, name: "檸檬愛玉", shop: "八曜和茶", description: "徹底放鬆但嗑很挑。愛玉滑溜感，給你清爽喚醒。" },
  2313: { id: 2313, name: "芝士奶蓋黑烏龍", shop: "得正", description: "放鬆日需要安全感。濃郁就是正義，給你穩穩的信仰。" },
  2321: { id: 2321, name: "焦糖奶茶", shop: "五桐號", description: "徹底放鬆？人生夠苦了，焦糖是今天唯一的支柱。" },
  2322: { id: 2322, name: "金桔檸檬", shop: "茶湯會", description: "放鬆中找清醒。內心醃爆，讓金桔來個大掃除了。" },
  2323: { id: 2323, name: "鶴壽酪紅玉", shop: "大苦", description: "徹底放鬆的奶蓋執念。給你最厚實的雲朵擁抱。" },
  2331: { id: 2331, name: "生椰抹茶奶霜", shop: "五桐號", description: "超忙假裝度假。用甜蜜奶霜，逃到你的熱帶烏嶼。" },
  2332: { id: 2332, name: "葡萄柚多多", shop: "M13U", description: "高壓下的甜心。第二次酸甜警報！清爽地犯挨戰。" },
  2333: { id: 2333, name: "830奶蓋烏龍", shop: "八曜和茶", description: "超忙需要防彈背心。重量級奶蓋給你安全感。" },
  
  3111: { id: 3111, name: "珍珠奶茶", shop: "五桐號", description: "極速啟動的老古板。別掙扎了，經典甜度就是你的安全牌。" },
  3112: { id: 3112, name: "經典五桐茶", shop: "五桐號", description: "高效率的哲學家。你的腦袋還在開機，平靜就是啟動方式。" },
  3113: { id: 3113, name: "紅茶鮮奶", shop: "得正", description: "極速但愛鮮奶。口味極簡，給你最純粹的愛。" },
  3121: { id: 3121, name: "紅茶拿鐵", shop: "50嵐", description: "溫和啟動的雜揉人。這份甜蜜，是今天對你最好的溺愛。" },
  3122: { id: 3122, name: "烏龍拿鐵", shop: "五桐號", description: "溫和啟動的優雅人。讓你假裝在喝咖啡，優雅地暖機。" },
  3123: { id: 3123, name: "極品紅茶", shop: "GUIJI", description: "溫和啟動的懷舊人。這杯紅茶，是你的時光機。" },
  3131: { id: 3131, name: "焦糖拿鐵", shop: "茶湯會", description: "超忙但渴望溺愛。焦糖就是你的救贖，今天甜到底！" },
  3132: { id: 3132, name: "蜜香鮮柚拿鐵", shop: "茶湯會", description: "高壓下的液態按摩師。用清爽蜜香，讓你快速清醒。" },
  3133: { id: 3133, name: "觀音拿鐵/珍珠", shop: "茶湯會", description: "超忙奶茶控。假裝清心算盜，但心裡偷放了珍珠。" },
  
  3211: { id: 3211, name: "醇厚黑糖牛奶", shop: "五桐號", description: "溫和啟動的巨嬰。黑糖的醇厚，阻止世界毀滅！" },
  3212: { id: 3212, name: "文山青茶", shop: "M13U", description: "溫和陪伴的藝術家。安靜的茶，符合你慢活的步調。" },
  3213: { id: 3213, name: "經典五桐茶", shop: "五桐號", description: "溫和暖機的哲學家。別再想了，簡單就是你的安全感。" },
  3221: { id: 3221, name: "碎銀普洱奶茶", shop: "GUIJI", description: "溫和的奶茶癌者。用普洱，偽裝你的成熟靈魂。" },
  3222: { id: 3222, name: "熟成奶茶", shop: "大苦", description: "溫和平衡日。懶得思考？選它，不會錯。" },
  3223: { id: 3223, name: "焙煎紅烏龍", shop: "八曜和茶", description: "溫和的文藝青年。內心電影開始，需要溫熟陪伴。" },
  3231: { id: 3231, name: "珍珠鮮乳", shop: "M13U", description: "超忙碎念狂。用珍珠Q彈的口感，塞住嘴巴！" },
  3232: { id: 3232, name: "紅心芭樂鮮乳", shop: "M13U", description: "高壓假裝養生。芭樂的維他命，抵銷你的罪惡感。" },
  3233: { id: 3233, name: "珍珠奶茶", shop: "五桐號", description: "超忙老古板。承認吧，你就是戒不掉經典。" },
  
  3311: { id: 3311, name: "芝麻鮮奶茶", shop: "五桐號", description: "徹底放鬆的孤獨者。芝麻給你最踏實的擁抱。" },
  3312: { id: 3312, name: "冬露", shop: "八曜和茶", description: "放鬆的叛逆者。拒絕咖啡因，用甜度過一天。" },
  3313: { id: 3313, name: "鐵觀音", shop: "得正", description: "徹底放鬆的大師。給你孤獨但清醒的早晨。" },
  3321: { id: 3321, name: "830奶蓋紅茶", shop: "八曜和茶", description: "超忙需要防彈背心。厚重奶蓋，給你安全感。" },
  3322: { id: 3322, name: "波霸奶茶", shop: "50嵐", description: "超忙逃兵。讓甜蜜波霸，喚醒你的大腦！" },
  3323: { id: 3323, name: "珍珠奶茶", shop: "得正", description: "超忙到龜工。選最不費力的經典，給你安全感。" },
  3331: { id: 3331, name: "深焙烤茶拿鐵", shop: "八曜和茶", description: "超忙內向人。烤茶的深度，療癒你深層的渴望。" },
  3332: { id: 3332, name: "古早味紅茶", shop: "M13U", description: "超忙懷舊人。懷舊開開啟動，給你一口清醒。" },
  3333: { id: 3333, name: "醇厚普洱奶茶", shop: "茶湯會", description: "超忙奶茶癌者。用最醇厚的普洱，壓制你的渴望。" }
};

// 根據選擇計算飲品ID
export function calculateBeverageId(answers) {
  // answers = [1000/2000/3000, 100/200/300, 10/20/30, 1/2/3]
  const id = answers.reduce((sum, value) => sum + value, 0);
  return id;
}

// 根據ID獲取飲品資訊
export function getBeverageById(id) {
  return beverages[id] || { 
    id, 
    name: "未知飲品", 
    shop: "神秘店家", 
    description: "這是專屬於你的獨特推薦！" 
  };
}
