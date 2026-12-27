const questions = [
  {
    section: "結晶構造解析",
    subtitle: "〜あなたの結晶構造を解析します〜",
    text: "はじめての取り組みに対してあなたは？",
    choices: [
      "とりあえず動き、やりながら考える",
      "大まかに自分の方法を決め、試してみる",
      "情報を集め、計画を立ててから動く"
    ]
  },
  {
    section: "結晶構造解析",
    subtitle: "〜あなたの結晶構造を解析します〜",
    text: "質問①のやり方でうまくいかなくなった時は？",
    choices: [
      "状況に合わせてやり方を大きく変える",
      "基本方針は残して必要な部分は調整",
      "改善点を考え、できるだけ自分のやり方を維持する"
    ]
  },
  {
    section: "磁化測定",
    subtitle: "〜外部磁場に対する応答を測定します〜",
    text: "あなたは周囲の人や環境から影響を？",
    choices: ["受けやすい", "ほどほどに受ける", "あまり受けない"]
  },
  {
    section: "磁化測定",
    subtitle: "〜外部磁場に対する応答を測定します〜",
    text: "かなり嫌なことがあった後は？",
    choices: [
      "割とすぐに立ち直る",
      "しばらく落ち込むが時間と共に薄れる",
      "なかなか立ち直れず、その後の人生に影響する"
    ]
  },
  {
    section: "合金形成解析",
    subtitle: "〜他の元素と合金を形成しやすいかどうかを解析します〜",
    text: "初対面の人と話すのは？",
    choices: ["得意、むしろ歓迎", "得意ではないが話せる", "苦手、できれば避けたい"]
  },
  {
    section: "合金形成解析",
    subtitle: "〜他の元素と合金を形成しやすいかどうかを解析します〜",
    text: "グループを作るなら？",
    choices: ["誰とでも協力できる", "気の合う人とだけ組みたい", "そもそも1人の方が楽"]
  },
  {
    section: "相分析",
    subtitle: "〜温度や圧力などの環境の変化に対して相変態がどう起こるのかを調べます〜",
    text: "新しい環境には？",
    choices: ["すぐ慣れる", "少し時間かかる", "慣れるまで苦労する"]
  },
  {
    section: "相分析",
    subtitle: "〜温度や圧力などの環境の変化に対して相変態がどう起こるのかを調べます〜",
    text: "急な予定変更は？",
    choices: ["むしろ楽しめる", "驚きはするがなんとか対応できる", "あまり好きではない、やめて欲しい"]
  },
  {
    section: "耐熱解析",
    subtitle: "〜あなたの融点を調べます〜",
    text: "あなたの勉強スタイルは？",
    choices: ["長時間集中", "短時間やって少し休む", "集中力続かない"]
  },
  {
    section: "機械特性調査",
    subtitle: "〜外部からの負荷に対する応答を調べます〜",
    text: "何かに挑戦しているとき、困難にぶつかると？",
    choices: ["最後まで諦めずに続ける", "一旦保留し、続けるべきか考える", "諦めて別のことに切り替える"]
  }
];

const normalProfiles = {
  Fe: ["AB", "AA,AB", "AA", "AA,AB,BA", "B", "B"],
  Al: ["AC", "BA", "AB,BA", "BC,CB", "B,C", "B,C"],
  Cu: ["AC", "C?", "AA", "CC,BC", "B,C", "B"],
  Ti: ["BA,CA,BB", "BA", "AA", "AA,AB,BA", "A,B", "A"],
  Ni: ["AC", "AA", "AA", "BC,CB", "A,B", "A,B"],
  Cr: ["BC,BB", "BB,BC", "AB,BA", "BC,CB", "A,B", "A,B"],
  Mn: ["BA", "A?,B?", "AB,BA", "AA", "B,C", "B,C"],
  In: ["AB", "BC", "BC,CB", "BC,CB", "C", "C"],
  Ag: ["AC", "CB", "BC,CB", "CC,BC", "B,C", "A,B"],
  Au: ["AC", "CA", "BC,CB", "CC,BC", "B,C", "B,C"],
  W: ["BC,BB", "BA", "AB,BA", "CC,BC", "A", "A"],
  Si: ["AC,AB", "CC", "AB,BA", "BB", "A,B", "A,B,C"],
  Zn: ["AA", "CA", "AB,BA", "BB", "B,C", "B,C"],
  Co: ["CA,AA", "AC,AB", "AA", "AB,BA", "A,B", "A,B"],
  Ga: ["CA", "B?", "BC,CB", "AB,BA", "C", "C"],
  Pt: ["AC", "BA", "AB,BA", "CC,BC", "A,B", "A,B"]
};

const rareProfiles = {
  Nd: ["CB", "AC", "CC", "CC", "B", "C"],
  Sm: ["CB", "AB", "CC", "CB", "B", "C"],
  Eu: ["BC", "AB", "AC", "AC", "C", "C"],
  Gd: ["CA", "AA", "CC", "AC", "A", "C"],
  Tb: ["CB", "AA", "CC", "AA", "A", "A"],
  Dy: ["CB", "AA", "CC", "CC", "A", "A"],
  Ho: ["CC", "AA", "CA", "CA", "B", "B"],
  Yb: ["AA", "CC", "AC", "CA", "C", "C"]
};

const rareNames = {
  Nd: "Neodymium", Sm: "Samarium", Eu: "Europium", Gd: "Gadolinium",
  Tb: "Terbium", Dy: "Dysprosium", Ho: "Holmium", Yb: "Ytterbium"
};

const normalOrder = Object.keys(normalProfiles);
const rareOrder = Object.keys(rareProfiles);
const resultImages = Object.fromEntries([...normalOrder.map(e => [e, `images/${e}.jpeg`]), ...rareOrder.map(e => [e, `images/${e}.webp`])]);

function expandCell(cell) {
  const out = [];
  cell.split(",").map(x => x.trim()).filter(Boolean).forEach(part => {
    let arr = [""];
    for (const ch of part) {
      if (ch === "?") arr = arr.flatMap(prefix => ["A","B","C"].map(x => prefix + x));
      else arr = arr.map(prefix => prefix + ch);
    }
    out.push(...arr);
  });
  return [...new Set(out)];
}

function cartesian(arrays) {
  return arrays.reduce((acc, cur) => acc.flatMap(a => cur.map(c => [...a, c])), [[]]);
}

function buildPatterns(profile) {
  return cartesian(profile.map(expandCell)).map(parts => parts.join(""));
}

const normalPatterns = Object.fromEntries(normalOrder.map(e => [e, buildPatterns(normalProfiles[e])]));
const rarePatterns = Object.fromEntries(rareOrder.map(e => [e, buildPatterns(rareProfiles[e])]));

function similarity(answer, pattern) {
  let score = 0;
  for (let i = 0; i < 10; i++) if (answer[i] === pattern[i]) score++;
  return score;
}

// Ver.15: hard eligibility conditions and exclusive rare-earth classification.
const normalRequired={W:{9:"A",10:"A"},Ga:{9:"C"},In:{9:"C"},Ti:{10:"A"},Fe:{3:"A"},Ni:{3:"A"},Co:{3:"A"}};
const rareRequired={Nd:{3:"A",4:"C",6:"C"},Sm:{3:"A",4:"B",6:"C"},Eu:{5:"A",6:"C"},Gd:{3:"A",4:"A",6:"C"},Tb:{4:"A",7:"A",10:"A"},Dy:{4:"A",7:"C",10:"A"},Ho:{5:"C",6:"A"},Yb:{3:"C",4:"C"}};
const rareCount={Nd:103,Sm:92,Eu:23,Gd:90,Tb:44,Dy:65,Ho:38,Yb:120};
const rareDetails={
  "Nd": {
    "number": 60,
    "tag": "独自の世界を育む思索家",
    "material": "Nd–Fe–B系永久磁石の主要元素。純金属は空気中で酸化しやすく、室温では二重六方最密構造（DHCP）をとります。",
    "personality": "周囲の環境から影響を受けやすく、経験を深く受け止める傾向があります。一人の時間を大切にし、自分なりの考えや価値観を育てるタイプです。",
    "source": "https://periodic-table.rsc.org/element/60/neodymium/"
  },
  "Sm": {
    "number": 62,
    "tag": "マイペースで好奇心溢れる研究家",
    "material": "Sm–Co系永久磁石の主要元素。高温でも磁気特性を維持しやすい磁石に利用され、室温の純金属はSm型構造をとります。",
    "personality": "周囲の影響を受けやすくても、無理に周囲に合わせず、徐々に気持ちを整理する傾向があります。自分のペースで好きなことを突き詰めるタイプです。",
    "source": "https://periodic-table.rsc.org/element/62/Samarium"
  },
  "Eu": {
    "number": 63,
    "tag": "自分色に輝くアーティスト",
    "material": "蛍光体の発光中心として活躍。Eu³⁺は赤色発光を示し、表示材料に利用されます。",
    "personality": "初対面でも楽しく交流できる一方、一人の時間も好む傾向があります。自分自身の個性を大切にするタイプです。",
    "source": "https://periodic-table.rsc.org/element/63/europium"
  },
  "Gd": {
    "number": 64,
    "tag": "偏見や常識に囚われない自由人",
    "material": "Gd³⁺は4f⁷の半充填状態で全軌道角運動量L=0。単イオン磁気異方性が小さく、等方的な磁気モーメントを扱う研究に適しています。純金属は約293 Kで強磁性・常磁性の転移を示します。",
    "personality": "周囲からの影響を受けやすい一方、特定の考え方や価値観に固執しない傾向があります。さまざまな考え方を柔軟に受け入れるタイプです。",
    "source": "https://www.helmholtz-berlin.de/media/media/angebote/bibliothek/Examensarbeiten-Master/hzb-b-36-diss-toth.pdf#page=23"
  },
  "Tb": {
    "number": 65,
    "tag": "未知に挑み続ける冒険家",
    "material": "Tb–Dy–Fe系合金は大きな磁歪を示し、磁場による寸法変化を利用する機能材料に使われます。純金属Tbは室温で常磁性、低温で磁気秩序を示します。",
    "personality": "環境への適応が早く、嫌なことを引きずりにくい一方、決めた目標を簡単には諦めない傾向があります。変化を受け入れながら挑戦を続けるタイプです。",
    "source": "https://api.drum.lib.umd.edu/server/api/core/bitstreams/4f42e50c-cd80-4c32-b23e-fbd5ee31d19a/content#page=39"
  },
  "Dy": {
    "number": 66,
    "tag": "揺るがない軸をもつ鉄壁の信念家",
    "material": "Nd系永久磁石に添加することで、高温での減磁に対する抵抗を高めるために利用されます。",
    "personality": "環境に慣れるまでに時間を要する一方、気持ちの切り替えは早い傾向があります。一度決めた目標には粘り強く取り組むタイプです。",
    "source": "https://periodic-table.rsc.org/element/66/dysprosium"
  },
  "Ho": {
    "number": 67,
    "tag": "暗躍する有能なエージェント",
    "material": "非常に大きな磁気モーメントを持つ希土類元素。Ho³⁺の自由イオンの理論有効磁気モーメントは約10.6 μBで、純金属は室温で常磁性です。",
    "personality": "初対面での会話には慎重でも、共通の目的があれば相手を選ばず協力する傾向があります。言葉よりも行動を通じて信頼関係を築くタイプです。",
    "source": "https://periodic-table.rsc.org/element/67/Holmium"
  },
  "Yb": {
    "number": 70,
    "tag": "思慮深き革命家",
    "material": "特殊な電子状態を持ち、2価と3価で磁性が異なります。常圧の純金属はFCC構造で、局在4f磁気モーメントを持ちません。Au–Al–Yb系準結晶では量子臨界現象が報告されています。",
    "personality": "周囲の意見に左右されにくく、自身の考えを大切にする傾向があります。経験したことを深く受け止め、新たな可能性を見出すタイプです。",
    "source": "https://arxiv.org/abs/1210.3160"
  }
};
function rankGroup(answer, order, patterns, required={}) {
  const scored = order.filter(element => Object.entries(required[element] || {}).every(([q,v])=>answer[Number(q)-1]===v)).map(element => ({
    element,
    score: Math.max(...patterns[element].map(p => similarity(answer, p)))
  }));
  const max = Math.max(-1,...scored.map(x => x.score));
  return { max, winners: scored.filter(x => x.score === max).map(x => x.element), scored };
}
function classifyAnswer(answer) {
  const normal=rankGroup(answer,normalOrder,normalPatterns,normalRequired);
  const rare=rankGroup(answer,rareOrder,rarePatterns,rareRequired);
  const isRare=normal.max<=5 && rare.max>=5 && rare.winners.length===1;
  const group=isRare?rare:normal;
  return {answer,normal,rare,isRare,element:group.winners[0],score:group.max};
}
function rarityText(element){return (rareCount[element]/59049*100).toFixed(3)+"%";}

let current = 0;
let answers = Array(10).fill(null);

const screens = [...document.querySelectorAll(".screen")];
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const analysisScreen = document.getElementById("analysisScreen");
const resultScreen = document.getElementById("resultScreen");
const sectionName = document.getElementById("sectionName");
const sectionSubtitle = document.getElementById("sectionSubtitle");
const questionText = document.getElementById("questionText");
const questionNumber = document.getElementById("questionNumber");
const questionCount = document.getElementById("questionCount");
const progressBar = document.getElementById("progressBar");
const choices = document.getElementById("choices");
const backBtn = document.getElementById("backBtn");

function showScreen(target) {
  screens.forEach(s => s.classList.toggle("active", s === target));
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderQuestion() {
  const q = questions[current];
  sectionName.textContent = q.section;
  document.getElementById("equipmentName").textContent = ["SmartLab / XRD","SmartLab / XRD","MPMS / MAGNETOMETRY","MPMS / MAGNETOMETRY","SEM-EDS / MICROANALYSIS","SEM-EDS / MICROANALYSIS","SmartLab / XRD","SmartLab / XRD","THERMAL PROPERTIES","MECHANICAL PROPERTIES"][current];
  sectionSubtitle.textContent = q.subtitle;
  questionNumber.textContent = `Q${current + 1}`;
  questionText.textContent = q.text;
  questionCount.textContent = `${current + 1} / 10`;
  progressBar.style.width = `${(current + 1) * 10}%`;
  backBtn.style.visibility = current === 0 ? "hidden" : "visible";
  choices.innerHTML = "";
  q.choices.forEach((label, i) => {
    const key = ["A", "B", "C"][i];
    const btn = document.createElement("button");
    btn.className = "choice-btn" + (answers[current] === key ? " selected" : "");
    btn.innerHTML = `<span class="choice-key">${key}</span><span>${label}</span>`;
    btn.addEventListener("click", () => selectAnswer(key));
    choices.appendChild(btn);
  });
}

function selectAnswer(key) {
  answers[current] = key;
  if (current < 9) {
    current++;
    renderQuestion();
  } else {
    beginAnalysis();
  }
}

function beginAnalysis() {
  const answer = answers.join("");
  const result=classifyAnswer(answer);
  const {isRare}=result;

  showScreen(analysisScreen);
  const labels = [
    "結晶構造を解析しています",
    "磁化応答を測定しています",
    "合金形成能を解析しています",
    "相安定性を解析しています",
    "耐熱・機械特性を照合しています",
    isRare ? "希土類領域を追加解析しています" : "元素データベースと照合しています"
  ];
  let step = 0;
  const labelEl = document.getElementById("analysisLabel");
  const bar = document.getElementById("analysisProgress");
  labelEl.textContent = labels[0];
  bar.style.width = "8%";
  const timer = setInterval(() => {
    step++;
    if (step >= labels.length) {
      clearInterval(timer);
      setTimeout(() => showResult(result), 350);
      return;
    }
    labelEl.textContent = labels[step];
    bar.style.width = `${Math.round(((step + 1) / labels.length) * 100)}%`;
  }, 420);
}

const japaneseNames = {Fe:"鉄",Al:"アルミニウム",Cu:"銅",Ti:"チタン",Ni:"ニッケル",Cr:"クロム",Mn:"マンガン",In:"インジウム",Ag:"銀",Au:"金",W:"タングステン",Si:"ケイ素",Zn:"亜鉛",Co:"コバルト",Ga:"ガリウム",Pt:"白金",Nd:"ネオジム",Sm:"サマリウム",Eu:"ユウロピウム",Gd:"ガドリニウム",Tb:"テルビウム",Dy:"ジスプロシウム",Ho:"ホルミウム",Yb:"イッテルビウム"};
function showResult(result) {
  const group = result.isRare ? result.rare : result.normal;
  const winners = group.winners;
  const multi = winners.length > 1;
  showScreen(resultScreen);
  resultScreen.classList.toggle("rare-mode", result.isRare);
  const reveal = document.getElementById("rareReveal");
  reveal.classList.toggle("hidden", !result.isRare);
  reveal.classList.remove("celebrate");
  if(result.isRare) { void reveal.offsetWidth; reveal.classList.add("celebrate"); }
  const detail=result.isRare?rareDetails[winners[0]]:null;
  shareText = `金属元素タイプ診断：${winners.join("–")}（${winners.map(e=>japaneseNames[e]).join("・")}）\n一致度 ${group.max*10}%${result.isRare ? " / 希土類元素発見！\n"+detail.tag+"\n全回答パターン中の出現率 "+rarityText(winners[0]) : ""}\n${location.protocol.startsWith("http") ? location.href.split(/[?#]/)[0] : ""}`;
  document.getElementById("shareStatus").textContent = "";
  document.getElementById("resultElement").textContent = winners.join("–");
  document.getElementById("resultTitle").textContent = `あなたは${winners.map(e=>japaneseNames[e]).join("・")}！`;
  document.getElementById("resultClass").textContent = (result.isRare ? "希土類・" : "") + (multi ? "複合元素型" : "単一元素型");
  document.getElementById("resultScore").textContent = `${group.max*10}%（${group.max}/10）`;
  document.getElementById("resultHint").textContent = multi ? "最高一致度の元素が複数検出されました。元素を選択して詳細を確認できます。" : "最も近い元素が検出されました。";
  document.getElementById("doctorComment").textContent = multi ? "どうやら君は複数の元素の特性を兼ね備えているようじゃ！" : result.isRare ? "希土類領域まで解析した結果、この元素が見つかったぞ！" : "解析完了じゃ！ 君に近い元素の特徴を見てみよう。";
  document.getElementById("rareBadge").classList.toggle("hidden", !result.isRare);
  const rareDetail=document.getElementById("rareDetail");
  rareDetail.classList.toggle("hidden",!detail);
  if(detail){
    document.getElementById("rareTagline").textContent=detail.tag;
    document.getElementById("rareMaterial").textContent=detail.material;
    document.getElementById("rarePersonality").textContent=detail.personality;
    document.getElementById("rareOccurrence").textContent=rarityText(winners[0]);
    document.getElementById("rareOccurrenceCount").textContent=rareCount[winners[0]]+" / 59,049 通り";
    document.getElementById("rareSource").href=detail.source;
    document.getElementById("rareAtomic").textContent=String(detail.number);
  }
  const tabs = document.getElementById("elementTabs");
  tabs.replaceChildren();
  function select(element) {
    document.getElementById("scienceTitle").textContent = `${element} / ${japaneseNames[element]}の科学`;
    document.getElementById("scienceFact").textContent = rareDetails[element]?.material || scienceFacts[element];
    for(const btn of tabs.children) btn.setAttribute("aria-pressed", String(btn.dataset.element === element));
    const image = document.getElementById("resultImage");
    const rare = document.getElementById("rarePlaceholder");
    image.onerror = () => { image.classList.add("hidden"); if(result.isRare)rare.classList.remove("hidden"); };
    document.getElementById("rareSymbol").textContent = element;
    document.getElementById("rareName").textContent = rareNames[element] || japaneseNames[element];
    image.alt = `${element}タイプの診断結果`;
    rare.classList.add("hidden"); image.classList.remove("hidden");
    image.src = resultImages[element];
  }
  for(const element of winners) {
    const btn = document.createElement("button"); btn.type="button"; btn.dataset.element=element;
    btn.innerHTML=`<strong>${element}</strong><span>${japaneseNames[element]}</span><small>${group.max*10}%</small>`;
    btn.addEventListener("click",()=>select(element)); tabs.appendChild(btn);
  }
  select(winners[0]);
  if(typeof window.prepareShareCard==="function") window.prepareShareCard({ winners, score: group.max, isRare: result.isRare, names: japaneseNames, rarity: detail?rarityText(winners[0]):null, tagline: detail?.tag });
  else {document.getElementById("shareCardPending").textContent="画像生成プログラムが読み込まれていません。";document.getElementById("imageShareStatus").textContent="share-card.js をアップロードしてページを再読み込みしてください。テキスト共有は利用できます。";}
  const sorted = [...group.scored].sort((a,b)=>b.score-a.score);
  const cutoff = sorted[Math.min(2,sorted.length-1)].score;
  const rows = document.getElementById("rankingRows"); rows.replaceChildren();
  document.getElementById("rankingNote").textContent = (result.isRare ? "必須条件を満たした希土類候補" : "必須条件を満たした基本元素候補") + "の一致度（3位と同率の候補も表示）";
  for(const item of sorted.filter(x=>x.score>=cutoff)) {
    const rank=1+sorted.filter(x=>x.score>item.score).length;
    const row=document.createElement("div"); row.className="rank-row";
    row.innerHTML=`<span>${rank}位</span><b>${item.element} <small>${japaneseNames[item.element]}</small></b><strong>${item.score*10}%</strong><div class="rank-track"><i style="width:${item.score*10}%"></i></div>`;
    rows.appendChild(row);
  }
}

document.getElementById("startBtn").addEventListener("click", () => {
  current = 0;
  answers = Array(10).fill(null);
  renderQuestion();
  showScreen(quizScreen);
});

backBtn.addEventListener("click", () => {
  if (current > 0) {
    current--;
    renderQuestion();
  }
});

document.getElementById("restartBtn").addEventListener("click", () => {
  current = 0;
  answers = Array(10).fill(null);
  showScreen(startScreen);
});

let shareText = "";
const scienceFacts = {Fe:"室温では体心立方構造をとり、強磁性を示します。鋼の主要元素です。",Al:"面心立方構造をとる軽量金属。表面の酸化皮膜が耐食性に寄与します。",Cu:"面心立方構造をとり、電気伝導性に優れるため配線に使われます。",Ti:"室温では六方最密構造。軽さと強度、耐食性を生かした用途があります。",Ni:"室温で強磁性を示し、耐熱合金などにも利用されます。",Cr:"体心立方構造をとり、ステンレス鋼の耐食性に寄与します。",Mn:"複雑な結晶構造や磁気秩序を示す元素で、鋼や磁性材料の研究に重要です。",In:"融点が約157℃と低く、柔らかい金属です。透明導電膜の原料にもなります。",Ag:"電気伝導性が非常に高い金属で、電子材料にも使われます。",Au:"面心立方構造で展延性が高く、化学的に安定な金属です。",W:"融点が約3422℃と高い金属で、高温材料に使われます。",Si:"ダイヤモンド型構造をとる半導体元素で、金属ではなく半金属に分類されます。",Zn:"六方最密構造をとり、鋼の防食めっきに利用されます。",Co:"室温で強磁性を示し、磁石や耐熱合金に利用されます。",Ga:"融点が約30℃と低く、化合物半導体の原料として重要です。",Pt:"化学的に安定な貴金属で、触媒にも使われます。",Nd:"Nd–Fe–B系永久磁石の主要な希土類元素です。",Sm:"Sm–Co系永久磁石に用いられ、耐熱性が求められる用途にも重要です。",Eu:"ユウロピウムイオンは蛍光体の発光中心として利用されます。",Gd:"大きな4f磁気モーメントを持ち、磁気冷凍材料の研究にも用いられます。",Tb:"磁歪材料や緑色蛍光体などに利用される希土類元素です。",Dy:"永久磁石の高温での保磁力向上に利用されることがあります。",Ho:"大きな磁気モーメントを持ち、磁性材料やレーザー材料の研究に関わります。",Yb:"価数や電子状態が興味深い希土類元素で、光学材料にも利用されます。"};
async function copyResult(){
 const status=document.getElementById("shareStatus");
 status.textContent="結果をコピーしています…";
 try{
  await navigator.clipboard.writeText(shareText);
  status.textContent="コピーしました。";
 }catch(e){
  status.textContent="以下の文章を選択してコピーしてください。";
  const t=document.createElement("textarea");t.value=shareText;t.readOnly=true;status.appendChild(t);t.focus();t.select();
 }
}
document.getElementById("copyBtn").addEventListener("click",copyResult);
document.getElementById("shareBtn").addEventListener("click",async()=>{
 const status=document.getElementById("shareStatus");
 if(/(?:^|[\s;])LINE(?:[\s/;]|$)/i.test(navigator.userAgent || "") || typeof navigator.share!=="function"){await copyResult();return;}
 status.textContent="共有メニューを開いています。";
 try{await navigator.share({title:"金属元素タイプ診断",text:shareText});status.textContent="共有操作が完了しました。";}
 catch(e){if(e.name==="AbortError") status.textContent="共有がキャンセルされたか、共有先を開けませんでした。「結果をコピー」から共有できます。";else await copyResult();}
});
