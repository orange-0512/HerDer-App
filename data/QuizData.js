export const questions = [
  {
    id: 1,
    topic: "旅遊",
    question: "Q1. 【旅遊篇】終於要出國玩了！大家正在討論行程，這時候你會...？",
    image: require('../assets/quiz_q1.png'),
    options: [
      { text: "A. 立刻打開 Excel，把每一天的交通、餐廳、備案都查好查滿。", scores: { A: 1, F: 1 } },
      { text: "B. 只有一個大方向（例如：我要去海邊），剩下的到時候看心情隨機應變！", scores: { G: 1, D: 1 } },
      { text: "C. 我通常沒什麼意見，大家開心就好，去哪我都跟。", scores: { I: 1, B: 1 } }
    ]
  },
  {
    id: 2,
    topic: "工作",
    question: "Q2. 【工作篇】主管突然丟了一個超緊急的任務，期限是明天，你會？",
    image: require('../assets/quiz_q2.png'),
    options: [
      { text: "A. 雖然心裡很慌，但還是會先冷靜下來分析，找出最合理的解決方案。", scores: { A: 1, H: 1 } },
      { text: "B. 這是表現的好機會！立刻衝刺，展現我的高效率把它搞定。", scores: { E: 1, G: 1 } },
      { text: "C. 先看看有沒有人可以幫忙，或是問問大家的意見再開始。", scores: { I: 1, D: 1 } }
    ]
  },
  {
    id: 3,
    topic: "社交",
    question: "Q3. 【社交篇】到了一個很多人、但大半都不認識的派對上，你的狀態通常是？",
    image: require('../assets/quiz_q3.png'),
    options: [
      { text: "A. 當然是全場焦點！主動找人聊天，把氣氛炒熱！", scores: { G: 1, C: 1 } },
      { text: "B. 默默找個角落觀察大家，或者只跟認識的一兩個人深入聊天。", scores: { E: 1, D: 1 } },
      { text: "C. 很自然地幫忙拿飲料、照顧落單的人，確保大家都有被照顧到。", scores: { B: 1, A: 1 } }
    ]
  },
  {
    id: 4,
    topic: "衝突",
    question: "Q4. 【衝突篇】發現朋友做了一件很不合理的事（例如遲到還不道歉），你會？",
    image: require('../assets/quiz_q4.png'),
    options: [
      { text: "A. 直接指正他：「你這樣很不尊重人，應該要道歉。」", scores: { H: 1, A: 1 } },
      { text: "B. 雖然心裡不舒服，但為了不破壞氣氛，還是會笑笑帶過。", scores: { I: 1, B: 1 } },
      { text: "C. 心裡會記上一筆，覺得這個人跟我想法不同，之後會慢慢疏遠。", scores: { D: 1, E: 1 } }
    ]
  },
  {
    id: 5,
    topic: "學習",
    question: "Q5. 【學習篇】當妳決定花錢、花時間去學一樣「新東西」（比如外語、健身、或才藝），最大的動力通常是？",
    image: require('../assets/quiz_q5.png'),
    options: [
      { text: "A. 加值與競爭力！這對我的工作或未來很有幫助，能讓我變得更強。", scores: { C: 1, H: 1 } },
      { text: "B. 好奇與樂趣！純粹覺得好像很好玩，想體驗看看不一樣的事物。", scores: { G: 1, D: 1 } },
      { text: "C. 充實與補強！覺得自己還有不足，或是單純想把這件事學好、搞懂原理。", scores: { F: 1, A: 1, E: 1 } }
    ]
  },
  {
    id: 6,
    topic: "購物",
    question: "Q6. 【購物篇】買東西的時候，妳最在意的點是什麼？",
    image: require('../assets/quiz_q6.png'),
    options: [
      { text: "A. CP 值跟實用性，我會研究很久規格，確定真的有用才買。", scores: { E: 1, A: 1 } },
      { text: "B. 「限量」、「獨家」或是設計感！我不想跟別人用一樣的東西。", scores: { D: 1, G: 1 } },
      { text: "C. 只要是大品牌、或是朋友推薦過好用的，買了比較安心。", scores: { F: 1, I: 1 } }
    ]
  },
  {
    id: 7,
    topic: "挫折",
    question: "Q7. 【挫折篇】如果不小心搞砸了一件重要的事，當下的心情是？",
    image: require('../assets/quiz_q7.png'),
    options: [
      { text: "A. 非常自責，覺得自己怎麼會犯這種低級錯誤，一直在腦中檢討。", scores: { A: 1, D: 1 } },
      { text: "B. 趕快想辦法補救！失敗為成功之母，下次改進就好。", scores: { C: 1, G: 1 } },
      { text: "C. 覺得很焦慮，擔心別人會怎麼看我，或是會不會被罵。", scores: { F: 1, B: 1 } }
    ]
  },
  {
    id: 8,
    topic: "休閒",
    question: "Q8. 【休閒篇】終於放假了，最理想的一天是？",
    image: require('../assets/quiz_q8.png'),
    options: [
      { text: "A. 在家耍廢一整天，追劇、睡覺，誰都不要來吵我。", scores: { I: 1, E: 1 } },
      { text: "B. 當然要出門！跟朋友聚餐、看展覽、去沒去過的地方探險。", scores: { C: 1, A: 1 } },
      { text: "C. 做一些有生產力的事，比如健身、整理房間、讀書，充實自己。", scores: { G: 1, B: 1 } }
    ]
  },
  {
    id: 9,
    topic: "決策",
    question: "Q9. 【決策篇】在做人生重大決定（例如轉職、搬家）時，妳最相信？",
    image: require('../assets/quiz_q9.png'),
    options: [
      { text: "A. 我的直覺！只要感覺對了，衝就對了。", scores: { E: 1, F: 1 } },
      { text: "B. 數據與事實！我會列出優缺點分析表，理性評估後再決定。", scores: { B: 1, I: 1 } },
      { text: "C. 身邊人的意見！我會問過家人朋友，確認大家都支持我才敢做。", scores: { H: 1, A: 1 } }
    ]
  },
  {
    id: 10,
    topic: "核心",
    question: "Q10. 【核心題】如果可以用一個詞形容妳，妳希望大家覺得妳是...？",
    image: require('../assets/quiz_q10.png'),
    options: [
      { text: "A. 成功、有影響力、令人崇拜的。", scores: { C: 2, H: 2 } },
      { text: "B. 獨特、有深度、令人難忘的。", scores: { D: 2, E: 2 } },
      { text: "C. 善良、可靠、好相處的。", scores: { I: 2, B: 2 } }
    ]
  }
];

export const results = {
  A: {
    beverage: '經典紅茶拿鐵',
    title: '精準經典控（完美型）',
    description: '嚴謹、講究原則，習慣把事情做到最好，重視品質與細節。',
    statsDescription: '對流程、標準、正確性要求高。\n自動承擔任務，是可靠穩固的存在。\n面對變動時需要時間調整。\n不常外顯情緒，但內心其實很柔軟。',
    image: require('../assets/buddy_a.png'),
    avatar: require('../assets/avatar_a.png'),
    backgroundColor: '#A07856',
    cardColor: '#E8D4C0',
    textColor: '#000000',
    compatible: [
      { name: '冷萃烏龍', color: '#7A8B6F' },
      { name: '黑糖薑茶', color: '#B87750' }
    ],
    incompatible: [
      { name: '百香雙響', color: '#E6B422' },
      { name: '芋香鮮奶', color: '#C8B8D8' }
    ]
  },
  B: {
    beverage: '蜂蜜茉莉綠',
    title: '暖心夥伴（助人型）',
    description: '貼心、溫柔，願意照顧別人，是大家最安心的陪伴。',
    statsDescription: '能準確理解情緒，是天然的療癒源頭。\n柔軟又好相處，與誰都能和諧。\n常把他人放在前面，容易疲憊。\n不擅長說「我其實想要這個」。',
    image: require('../assets/buddy_b.png'),
    avatar: require('../assets/avatar_b.png'),
    backgroundColor: '#C8EF1E',
    cardColor: '#E5F7A0',
    textColor: '#000000',
    compatible: [
      { name: '炙烏龍青茶', color: '#D4D88F' },
      { name: '鐵觀音瑪奇朵', color: '#8B7355' }
    ],
    incompatible: [
      { name: '濃厚紅烏奶', color: '#6B4423' },
      { name: '經典紅茶拿鐵', color: '#A07856' }
    ]
  },
  C: {
    beverage: '鐵觀音瑪奇朵',
    title: '沉穩守軍（謹慎型）',
    description: '行動快速、目標明確，享受突破與達成的爽快感。',
    statsDescription: '能推動任何事情的核心動力。\n喜歡創造成果、挑戰下一個高度。\n比較務實，較少被情緒影響。\n過慢節奏容易讓你煩躁。',
    image: require('../assets/buddy_c.png'),
    avatar: require('../assets/avatar_c.png'),
    backgroundColor: '#8B7355',
    cardColor: '#C4AA8E',
    textColor: '#FFFFFF',
    compatible: [
      { name: '濃厚紅烏奶', color: '#6B4423' },
      { name: '蜂蜜茉莉綠', color: '#C8EF1E' }
    ],
    incompatible: [
      { name: '炙烏龍青茶', color: '#D4D88F' },
      { name: '芋香鮮奶', color: '#C8B8D8' }
    ]
  },
  D: {
    beverage: '芋香鮮奶',
    title: '風味收藏家（自我型）',
    description: '情緒細膩、重視故事感與美感，渴望生活有溫度與靈魂。',
    statsDescription: '對感受的敏銳是你的魅力來源。\n對質感與細節有自己的標準。\n做決定常依直覺或當下情緒。\n情緒起伏較明顯，需要被理解。',
    image: require('../assets/buddy_d.png'),
    avatar: require('../assets/avatar_d.png'),
    backgroundColor: '#C8B8D8',
    cardColor: '#E5DBE8',
    textColor: '#000000',
    compatible: [
      { name: '蜂蜜茉莉綠', color: '#C8EF1E' },
      { name: '炙烏龍青茶', color: '#D4D88F' }
    ],
    incompatible: [
      { name: '濃厚紅烏奶', color: '#6B4423' },
      { name: '鐵觀音瑪奇朵', color: '#8B7355' }
    ]
  },
  E: {
    beverage: '冷萃烏龍',
    title: '冷萃研究員（理智型）',
    description: '邏輯清晰、喜歡深入理解本質，是安靜但深刻的觀察者。',
    statsDescription: '天生擅長整理資訊與理解系統。\n對感興趣的事能深入鑽研。\n喜歡安靜、有空間的環境。\n不常表達情緒，但其實並不冷漠。',
    image: require('../assets/buddy_e.png'),
    avatar: require('../assets/avatar_e.png'),
    backgroundColor: '#7A8B6F',
    cardColor: '#B5C2A8',
    textColor: '#FFFFFF',
    compatible: [
      { name: '經典紅茶拿鐵', color: '#A07856' },
      { name: '黑糖薑茶', color: '#B87750' }
    ],
    incompatible: [
      { name: '百香雙響', color: '#E6B422' },
      { name: '芋香鮮奶', color: '#C8B8D8' }
    ]
  },
  F: {
    beverage: '黑糖薑茶',
    title: '穩派守門員（忠誠型）',
    description: '穩定、可靠、重視承諾，習慣提前思考與準備，是安全感來源。',
    statsDescription: '能讓人安心，是情緒的固定錨點。\n會提前想好風險與備案。\n對突發改變較敏感。\n更喜歡有人陪伴或引導。',
    image: require('../assets/buddy_h_transparent.png'), // Swapped to H
    avatar: require('../assets/avatar_h.png'), // Swapped to H
    backgroundColor: '#B87750',
    cardColor: '#D9A985',
    textColor: '#FFFFFF',
    compatible: [
      { name: '炙烏龍青茶', color: '#D4D88F' },
      { name: '冷萃烏龍', color: '#7A8B6F' }
    ],
    incompatible: [
      { name: '鐵觀音瑪奇朵', color: '#8B7355' },
      { name: '濃厚紅烏奶', color: '#6B4423' }
    ]
  },
  G: {
    beverage: '百香雙響',
    title: '派對氣氛人（樂觀型）',
    description: '活力外放、好奇心強，最擅長創造快樂與熱度。',
    statsDescription: '自帶能量與氣氛，讓環境亮起來。\n點子多、不怕嘗試。\n不喜歡被限制。\n無聊會立刻找出口。',
    image: require('../assets/buddy_f_transparent.png'), // Swapped to F
    avatar: require('../assets/avatar_f.png'), // Swapped to F
    backgroundColor: '#E6B422',
    cardColor: '#F5D976',
    textColor: '#000000',
    compatible: [
      { name: '濃厚紅烏奶', color: '#6B4423' },
      { name: '芋香鮮奶', color: '#C8B8D8' }
    ],
    incompatible: [
      { name: '經典紅茶拿鐵', color: '#A07856' },
      { name: '冷萃烏龍', color: '#7A8B6F' }
    ]
  },
  H: {
    beverage: '濃厚紅烏奶',
    title: '重要領袖（挑戰型）',
    description: '強烈、有存在感、行動果斷，適合帶頭推進事情。',
    statsDescription: '能掌控方向，是天生領導者。\n行動快速、有主見。\n需要被信任後才會展現溫柔面。\n不喜歡拖拖拉拉或模糊不清。',
    image: require('../assets/buddy_g_transparent.png'), // Swapped to G
    avatar: require('../assets/avatar_g.png'), // Swapped to G
    backgroundColor: '#6B4423',
    cardColor: '#9D7053',
    textColor: '#FFFFFF',
    compatible: [
      { name: '鐵觀音瑪奇朵', color: '#8B7355' },
      { name: '百香雙響', color: '#E6B422' }
    ],
    incompatible: [
      { name: '蜂蜜茉莉綠', color: '#C8EF1E' },
      { name: '炙烏龍青茶', color: '#D4D88F' }
    ]
  },
  I: {
    beverage: '炙烏龍青茶',
    title: '愛淡清茶（和平型）',
    description: '隨和、平和、溫柔，追求舒適的節奏與不衝突的環境。',
    statsDescription: '能讓團體氣氛變柔和。\n能接納不同觀點，不急著否定。\n需要有人帶動才能前進。\n喜歡避免衝突，容易猶豫。',
    image: require('../assets/buddy_i_transparent.png'),
    avatar: require('../assets/avatar_i.png'),
    backgroundColor: '#D4D88F',
    cardColor: '#E8EABD',
    textColor: '#000000',
    compatible: [
      { name: '蜂蜜茉莉綠', color: '#C8EF1E' },
      { name: '黑糖薑茶', color: '#B87750' }
    ],
    incompatible: [
      { name: '濃厚紅烏奶', color: '#6B4423' },
      { name: '鐵觀音瑪奇朵', color: '#8B7355' }
    ]
  }
};
