// 共通の仮想データ。waiting は今の便に乗れずに待っている人数。
const routes = [
  { id: "A", waiting: 12, minutes: 10 },
  { id: "B", waiting: 5, minutes: 40 },
];

const labels = {
  ja: {
    source: "交通シミュレーション · 仮想データ", title: "臨時バスをどこに出す？",
    question: "今すぐバスを1台出せます。あなたならどちらの路線を選びますか？",
    route: "路線", waiting: "待っている人数", next: "次の便まで",
    assumption: "臨時バスには、その路線で待つ全員がすぐに乗れます。もう一方の路線では、全員が次の便に乗れます。",
    chooseA: "Aに出す", chooseB: "Bに出す", results: "2つの増便案を比べる", picked: "選んだ路線",
    board: "すぐに乗れる人数", saved: "短縮できる待ち時間の合計",
    person: "人", minute: "分", personMinute: "人・分",
    formula: "短縮できる待ち時間の合計 ＝ すぐに乗れる人数 × 次の便までの分数",
    interval: "Bの次の便まで", discuss: "相手の通学経験を聞いて、時間を変えてみましょう。もう一度選ぶなら、どちらですか？",
  },
  ko: {
    source: "교통 시뮬레이션 · 가상 데이터", title: "어느 노선에 임시 버스를 보낼까요?",
    question: "지금 버스 한 대를 보낼 수 있습니다. 어느 노선을 선택하시겠어요?",
    route: "노선", waiting: "기다리는 승객 수", next: "다음 버스까지",
    assumption: "선택한 노선에서 기다리는 승객은 모두 임시 버스에 바로 탈 수 있습니다. 다른 노선의 승객은 모두 다음 버스에 탈 수 있습니다.",
    chooseA: "A에 배차", chooseB: "B에 배차", results: "두 배차안 비교", picked: "선택한 노선",
    board: "바로 탈 수 있는 승객 수", saved: "줄어드는 총 대기 시간",
    person: "명", minute: "분", personMinute: "인·분",
    formula: "줄어드는 총 대기 시간 = 바로 탈 수 있는 승객 수 × 다음 버스까지 남은 시간(분)",
    interval: "B 노선의 다음 버스까지", discuss: "상대방의 통학 경험을 듣고 시간을 바꿔 보세요. 다시 선택한다면 어느 노선인가요?",
  },
  en: {
    source: "Transit simulation · Fictional data", title: "Where would you send one extra bus?",
    question: "One bus can leave right now. Which route would you choose?",
    route: "Route", waiting: "People waiting", next: "Until the next bus",
    assumption: "Everyone waiting on the chosen route can board the extra bus immediately. Everyone on the other route can board its next scheduled bus.",
    chooseA: "Send to A", chooseB: "Send to B", results: "Compare both choices", picked: "Your route",
    board: "People boarding now", saved: "Total waiting time saved",
    person: " people", minute: " min", personMinute: " person-min",
    formula: "Total waiting time saved = people boarding now × minutes until the next bus.",
    interval: "Time until the next bus on B", discuss: "Ask your partner about their commute and change the wait. Which route would you choose now?",
  },
};

const language = document.querySelector("#language");
const interval = document.querySelector("#interval");
interval.value = routes[1].minutes;
let chosen = "";

function render() {
  const t = labels[language.value];
  document.documentElement.lang = language.value;
  document.title = t.title;
  for (const element of document.querySelectorAll("[data-text]")) {
    element.textContent = t[element.dataset.text];
  }

  const inputs = document.querySelector("#routes");
  const effects = document.querySelector("#effects");
  inputs.replaceChildren();
  effects.replaceChildren();
  for (const route of routes) {
    const minutes = route.id === "B" ? Number(interval.value) : route.minutes;
    const people = route.waiting + t.person;
    const badge = '<th scope="row"><span class="badge ' + route.id.toLowerCase() + '">' + route.id + '</span></th>';
    inputs.insertRow().innerHTML = badge + '<td>' + people + '</td><td>' + minutes + t.minute + '</td>';
    const saved = route.waiting * minutes;
    effects.insertRow().innerHTML = badge + '<td>' + people + '</td><td>' + saved + t.personMinute + '</td>';
    document.querySelector("#choose" + route.id).setAttribute("aria-pressed", String(chosen === route.id));
  }

  document.querySelector("#comparison").hidden = !chosen;
  document.querySelector("#selection").textContent = t.picked + " · " + chosen;
  document.querySelector("#intervalValue").value = interval.value + t.minute;
  interval.setAttribute("aria-valuetext", interval.value + t.minute);
}

for (const route of routes) {
  document.querySelector("#choose" + route.id).onclick = () => {
    chosen = route.id;
    render();
  };
}
language.onchange = render;
interval.oninput = render;
render();
