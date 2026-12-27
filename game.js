"use strict";

const simple = "Present Simple";
const continuous = "Present Continuous";
const affirmative = "Утверждение (+)";
const negative = "Отрицание (−)";
const question = "Вопрос (?)";
const affirmativeRule = "В утверждениях Present Simple с I, you, we, they и подлежащим во множественном числе берём глагол без окончания. С he, she, it и подлежащим в 3-м лице единственного числа добавляем -s или -es, а в глаголах типа carry меняем -y на -ies.";
const doRule = "В вопросах и отрицаниях Present Simple с I, you, we, they и подлежащим во множественном числе используем do / don’t. С he, she, it и подлежащим в 3-м лице единственного числа используем does / doesn’t. После этих форм глагол идёт без окончания -s.";

const situations = [
  ["Mia", "skate", "skates", "skating", "on the lake", "every Saturday", "right now"],
  ["the twins", "build", "builds", "building", "a snow fort", "every winter", "at the moment"],
  ["Ben", "feed", "feeds", "feeding", "the birds", "every morning", "right now"],
  ["we", "drink", "drinks", "drinking", "hot chocolate", "every Friday", "now"],
  ["I", "wear", "wears", "wearing", "a woolly hat", "every winter", "at the moment"],
  ["Leo", "carry", "carries", "carrying", "firewood", "every evening", "right now"],
  ["the children", "make", "makes", "making", "paper snowflakes", "every December", "now"],
  ["Nora", "watch", "watches", "watching", "the skiers", "every Sunday", "at the moment"],
  ["they", "play", "plays", "playing", "ice hockey", "on Mondays", "right now"],
  ["Dad", "clear", "clears", "clearing", "the path", "every morning", "now"],
  ["you", "take", "takes", "taking", "photos of the snow", "every winter", "at the moment"],
  ["the dog", "run", "runs", "running", "in the snow", "every afternoon", "right now"]
];

const errors = [
  [simple, "Nora usually wears mittens.", true, null, "Nora = she, поэтому wear → wears."],
  [continuous, "Look! The dog is running in the snow.", true],
  [simple, "Does Mia skates every Saturday?", false, "Does Mia skate every Saturday?"],
  [continuous, "They making a snow fort right now.", false, "They are making a snow fort right now."],
  [simple, "Ben doesn't feed the birds on Sundays.", true],
  [continuous, "Is she wearing a woolly hat now?", true],
  [simple, "We plays ice hockey every Friday.", false, "We play ice hockey every Friday.", "С we используем play без -s."],
  [continuous, "I'm not drinking hot chocolate at the moment.", true],
  [simple, "Do you watch the skiers on Sundays?", true],
  [continuous, "Listen! The children is singing.", false, "Listen! The children are singing."],
  [simple, "Dad don't clear the path every morning.", false, "Dad doesn't clear the path every morning."],
  [continuous, "Are the twins build a snowman now?", false, "Are the twins building a snowman now?"],
  [simple, "The twins don't ski on Mondays.", true],
  [continuous, "We aren't skating at the moment.", true],
  [simple, "She go sledding every weekend.", false, "She goes sledding every weekend.", "С she глагол go получает -es: go → goes."],
  [continuous, "He isn't wear a scarf right now.", false, "He isn't wearing a scarf right now."]
];

const habits = [
  ["go ice skating", "Who do you go with?", "never / sometimes / twice a month"],
  ["drink hot chocolate", "What do you put in it?", "usually / once a week / every weekend"],
  ["wear gloves in winter", "What colour are they?", "always / often / hardly ever"],
  ["build a snowman", "What do you use for its nose?", "sometimes / once a year / never"],
  ["watch films on cold evenings", "What films do you like?", "often / every Friday / sometimes"],
  ["go sledding", "Where do you go?", "never / sometimes / every winter"],
  ["take photos of snow", "What do you take photos of?", "often / sometimes / hardly ever"],
  ["play outside in winter", "What do you play?", "every weekend / often / never"],
  ["help clear snow", "Who do you help?", "usually / sometimes / never"],
  ["bake cookies in winter", "What kind do you bake?", "once a month / often / never"],
  ["feed birds in winter", "What do you give them?", "every morning / sometimes / never"],
  ["meet friends after school in winter", "Where do you meet?", "every Friday / often / sometimes"]
];

const scenes = [
  ["⛸️ 🧣", "Mia is skating. She is wearing a scarf.", "What is Mia doing? What is she wearing?"],
  ["🧒 🧒 ⛄", "The children are building a snowman.", "What are the children doing? Are they skating?"],
  ["👦 ☕ 📖", "Ben is drinking hot chocolate. He is reading a book.", "What is Ben drinking? What is he reading?"],
  ["🐕 🏃 ❄️", "The dog is running in the snow.", "What is the dog doing? Is it sleeping?"],
  ["👧 📸 🌲", "Nora is taking a photo of a tree.", "What is Nora doing? Is she taking a photo of a snowman?"],
  ["👨 🧹 ❄️", "Dad is clearing snow.", "What is Dad doing? Is he making a snowman?"],
  ["🧑‍🍳 🍪", "The baker is making cookies.", "What is the baker making? Is the baker making soup?"],
  ["🧒 🛷 ❄️", "The child is riding a sled.", "What is the child doing? Is the child skiing?"],
  ["👦 🎧 🛋️", "Leo is listening to music.", "What is Leo doing? Is he playing outside?"],
  ["👧 ✂️ ❄️", "Mia is cutting out a paper snowflake.", "What is Mia making? Is she drawing a tree?"],
  ["👦 🥕 ⛄", "The boy is putting a carrot on the snowman.", "What is the boy doing? Is he eating the carrot?"],
  ["👧 🏒 🥅", "Nora is playing ice hockey.", "What sport is Nora playing? Is she reading a book?"]
];

const personal = [
  [simple, "What do you usually wear on snowy days?", "Tell us what you wear and name one thing you never wear in winter.", "Try: I usually wear ... / I never wear ..."],
  [continuous, "Who is sitting near you right now?", "Say what that person is doing.", "Try: They are sitting next to me. They are ...ing."],
  [simple, "What do people in your town do when it snows?", "Name two things they usually do.", "Try: People usually ... when it snows."],
  [simple, "Do you listen to winter songs every year?", "Give a short answer and say when you usually listen to them.", "Try: Yes, I do. / No, I don't."],
  [simple, "What kind of books do you read on cold evenings?", "Tell us how often you read them.", "Try: I often read ... / I read ... once a week."],
  [simple, "Does anyone in your family make warm snacks in winter?", "Say who makes them and what they usually make.", "Try: My ... usually makes ... / Nobody in my family makes ..."]
];
const markers = [
  ["every day", simple], ["usually", simple], ["often", simple], ["on Mondays", simple],
  ["sometimes", simple], ["twice a week", simple], ["never", simple], ["every winter", simple],
  ["right now", continuous], ["at the moment", continuous], ["Look!", continuous],
  ["Listen!", continuous], ["now", continuous]
];

function capital(text) {
  return text[0].toUpperCase() + text.slice(1);
}

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function forms(row) {
  const [subject, base, third, ing, object, frequency, current] = row;
  const plural = ["the twins", "we", "the children", "they", "you"].includes(subject);
  const usesDoes = !plural && subject !== "I";
  const doWord = usesDoes ? "does" : "do";
  const be = subject === "I" ? "am" : plural ? "are" : "is";
  const name = capital(subject);
  return [
    { type: affirmative, habit: name + " " + (usesDoes ? third : base), live: name + " " + be + " " + ing,
      wrongHabit: name + " " + (usesDoes ? base : third), wrongLive: name + " " + ing },
    { type: negative, habit: name + " " + doWord + " not " + base, live: name + " " + be + " not " + ing,
      wrongHabit: name + " " + (usesDoes ? "do" : "does") + " not " + base, wrongLive: name + " " + be + " not " + base },
    { type: question, habit: capital(doWord) + " " + subject + " " + base, live: capital(be) + " " + subject + " " + ing,
      wrongHabit: capital(usesDoes ? "do" : "does") + " " + subject + " " + base, wrongLive: capital(be) + " " + subject + " " + base }
  ].map(form => ({...form, subject, base, third, usesDoes, object, frequency, current, end: form.type === question ? "?" : "."}));
}

function sentence(form, key, time) {
  return form[key] + " " + form.object + " " + time + form.end;
}

function simpleFormHint(form) {
  if (form.type !== affirmative) return doRule;
  const example = form.usesDoes ?
    "Здесь «" + form.subject + "» — 3-е лицо единственного числа: " + form.base + " → " + form.third + "." :
    "Здесь с «" + form.subject + "» используем " + form.base + " без -s.";
  return example + " " + affirmativeRule;
}

function choice(prompt, answer, options, explanation, label = "") {
  return { kind: "choice", prompt, answer, options, explanation, label };
}

function practice(isSimple) {
  return situations.map((row, i) => {
    const form = forms(row)[i % 3];
    const time = isSimple ? form.frequency : form.current;
    const answer = sentence(form, isSimple ? "habit" : "live", time);
    const wrong = sentence(form, isSimple ? "wrongHabit" : "wrongLive", time);
    const other = sentence(form, isSimple ? "live" : "habit", time);
    const item = choice("Выбери правильное предложение", answer, [answer, wrong, other],
      "В этом задании “" + time + "” указывает на " + (isSimple ? "привычку." : "действие в процессе."), form.type);
    return {...item, formHint:isSimple ? simpleFormHint(form) : ""};
  });
}

const rounds = [
  { name:"Signal Words", description:"Определи время по маркеру",
    items:markers.map(([marker, tense]) => choice(marker, tense, [simple, continuous],
      tense === simple ? "В этих заданиях маркер указывает на регулярность." : "В этих заданиях маркер указывает на действие в процессе.", "Маркеры времени")) },
  { name:simple, description:"Привычки · + / − / ?", items:practice(true) },
  { name:continuous, description:"Действия сейчас · + / − / ?", items:practice(false) },
  { name:"Habit or Now?", description:"Выбери время по контексту",
    items:situations.flatMap((row, i) => {
      const form = forms(row)[(i + 1) % 3];
      return [true, false].map(habit => {
        const time = habit ? form.frequency : form.current;
        const answer = sentence(form, habit ? "habit" : "live", time);
        const item = choice("Какая фраза подходит по смыслу?", answer, [answer, sentence(form, habit ? "live" : "habit", time)],
          habit ? "Это регулярное действие." : "Здесь речь о действии в процессе.",
          (habit ? "Зимняя привычка" : "Действие сейчас") + " · " + form.type);
        return {...item, formHint:habit ? simpleFormHint(form) : ""};
      });
    }) },
  { name:"Correct or Wrong?", boxes:true, description:"Найди ошибку и сверь исправление",
    items:errors.map(([tense, text, correct, fix, example]) => {
      const expected = fix || text;
      const item = choice(text, correct ? "Correct" : "Wrong", ["Correct", "Wrong"], expected, tense);
      const formHint = example ? example + " " + affirmativeRule :
        tense === simple && /^(?:Do|Does) |\b(?:don't|doesn't)\b/.test(expected) ? doRule : "";
      return {...item, formHint};
    }) },
  { name:"Build a Sentence", description:"Собери фразу из слов · + / − / ?",
    items:situations.flatMap((row, i) => {
      const form = forms(row)[(i + 2) % 3];
      return [true, false].map(habit => {
        const answer = sentence(form, habit ? "habit" : "live", habit ? form.frequency : form.current);
        return {kind:"build", prompt:"Расставь слова по порядку", answer, formHint:habit ? simpleFormHint(form) : "",
          label:(habit ? simple : continuous) + " · " + form.type};
      });
    }) },
  { name:"Speaking", description:"Winter habits & actions in progress",
    items:habits.map(([action, followup, hint]) => ({kind:"speak", prompt:"How often do you " + action + "?",
      followup, hint:"Try: " + hint, label:simple})) },
  { name:"What’s Happening?", description:"Спикинг · опиши зимнюю сценку",
    items:[
      ...scenes.map(([scene, hint, prompt]) => ({kind:"speak", scene, prompt, hint, label:continuous})),
      ...personal.map(([label, prompt, followup, hint]) => ({kind:"speak", prompt, followup, hint, label}))
    ] }
];

const speakingIndex = 6;
const oldSpeakingIndex = 7;
const oldBoardIndex = 8;
const menuRounds = rounds.slice(0, oldSpeakingIndex);

function mixedSpeakingCards() {
  return [speakingIndex, oldSpeakingIndex].flatMap(index =>
    rounds[index].items.map((item, card) => ({...item, id:index + "/" + card})));
}

function mixSpeaking(cards, previous = []) {
  const decks = [simple, continuous].map(tense => shuffle(cards.filter(card => card.label === tense)));
  const mixed = [];
  let last = previous.length ? [simple, continuous].indexOf(previous.at(-1).label) : -1;
  let run = 0;
  for (let i = previous.length - 1; i >= 0 && previous[i].label === [simple, continuous][last]; i--) run++;
  while (decks[0].length + decks[1].length) {
    const available = shuffle([0, 1]).filter(index => decks[index].length);
    const feasible = available.find(index => {
      const streak = index === last ? run + 1 : 1;
      const same = decks[index].length - 1;
      const other = decks[1 - index].length;
      return streak <= 2 && same <= 2 * other + 2 - streak && other <= 2 * (same + 1);
    });
    const index = feasible ?? available.find(candidate => candidate !== last || run < 2) ?? available[0];
    run = index === last ? run + 1 : 1;
    last = index;
    mixed.push(decks[index].pop());
  }
  return mixed;
}

function mergeSpeakingProgress(player) {
  delete player.rounds[oldBoardIndex];
  const habits = player.rounds[speakingIndex];
  const actions = player.rounds[oldSpeakingIndex];
  if (!actions && (!habits || habits.session.mixedSpeaking === 2)) return;
  const snapshots = [habits, actions].filter(Boolean);
  const seen = new Set(snapshots.flatMap(saved => saved.session.order.map(item => item.id)));
  const played = snapshots.flatMap(saved => saved.session.order.slice(0, saved.session.index));
  const latest = new Map(mixedSpeakingCards().map(item => [item.id, item]));
  const pending = snapshots.flatMap(saved => saved.session.order.slice(saved.session.index))
    .map(item => latest.get(item.id) ?? item);
  const newCards = mixedSpeakingCards().filter(item => !seen.has(item.id));
  player.rounds[speakingIndex] = {
    session:{roundIndex:speakingIndex, order:[...played, ...mixSpeaking([...pending, ...newCards], played)],
      index:played.length, score:played.length, misses:[], review:false, locked:false, mixedSpeaking:2},
    screen:"card", selectedIds:[], tokens:[]
  };
  delete player.rounds[oldSpeakingIndex];
}
const cover = document.querySelector("#cover");
const home = document.querySelector("#home");
const play = document.querySelector("#play");
const roundList = document.querySelector("#rounds");
let completed = new Set();
let session;
let selected = [];
let tokens = [];
let menuPage = 0;
let screen = "menu";

const storageKey = "winter-grammar-club-players-v1";
const guest = {id:"guest", name:"Гость", completed:[], rounds:{}};
let roster = {active:"guest", players:[guest]};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved?.players?.length && saved.players.some(player => player.id === saved.active)) roster = saved;
} catch {
  // The game can still run when browser storage is unavailable.
}
function activePlayer() {
  return roster.players.find(player => player.id === roster.active);
}
completed = new Set(activePlayer().completed);

for (const player of roster.players) mergeSpeakingProgress(player);

function storeProgress() {
  activePlayer().completed = [...completed];
  if (session) {
    const savedRounds = activePlayer().rounds;
    if (screen === "result") {
      delete savedRounds[session.roundIndex];
      if (!session.review) {
        activePlayer().scores ??= {};
        activePlayer().scores[session.roundIndex] = session.score + "/" + session.order.length;
      }
    } else {
      savedRounds[session.roundIndex] = JSON.parse(JSON.stringify({session, screen, selectedIds:selected.map(token => token.id), tokens}));
    }
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(roster));
    return true;
  } catch {
    return false;
  }
}

function html(value) {
  const entities = {"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"};
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

function updateTotal() {
  document.querySelector("#total").textContent = "Snowflakes: " + completed.size;
}

function renderHome() {
  storeProgress();
  session = null;
  screen = "menu";
  cover.hidden = true;
  play.hidden = true;
  home.hidden = false;
  renderMenuPage();
}

function menuPageSize() {
  if (innerWidth <= 530) return innerHeight <= 520 ? 2 : 3;
  if (innerWidth <= 820) return innerHeight <= 580 ? 2 : 4;
  return innerHeight <= 570 ? 4 : menuRounds.length;
}

function renderMenuPage() {
  document.querySelector("#player-label").textContent = "Игрок: " + activePlayer().name;
  const size = menuPageSize();
  const pageCount = Math.ceil(menuRounds.length / size);
  menuPage = Math.min(menuPage, pageCount - 1);
  const offset = menuPage * size;
  document.querySelector("#menu-pages").hidden = pageCount === 1;
  document.querySelector("#menu-prev").disabled = menuPage === 0;
  document.querySelector("#menu-next").disabled = menuPage === pageCount - 1;
  document.querySelector("#menu-page").textContent = (menuPage + 1) + " / " + pageCount;
  roundList.innerHTML = menuRounds.slice(offset, offset + size).map((round, i) => '<button class="tile" data-round="' + (offset + i) + '">' +
    '<span class="icon" aria-hidden="true" ' + atlasPosition(offset + i, 4, 2) + '></span><strong>' + html(round.name) +
    '</strong><span>' + html(round.description) + '</span><small>' +
    (offset + i === speakingIndex ? mixedSpeakingCards().length + ' cards' + (activePlayer().rounds[speakingIndex] ? ' · Continue' : '') :
      round.items.length + ' карточек' + (activePlayer().rounds[offset + i] ? ' · Продолжить' : activePlayer().scores?.[offset + i] ? ' · ' + activePlayer().scores[offset + i] : '')) +
    '</small></button>').join("");
}

function openRound(roundIndex) {
  const saved = activePlayer().rounds[roundIndex];
  if (!saved) {
    start(roundIndex);
    return;
  }
  session = saved.session;
  home.hidden = true;
  play.hidden = false;
  if (saved.screen !== "card") {
    renderRound();
    return;
  }
  const locked = session.locked;
  const lastAnswer = session.lastAnswer;
  renderCard();
  tokens = saved.tokens;
  selected = saved.selectedIds.map(id => tokens.find(token => token.id === id)).filter(Boolean);
  if (session.order[session.index].kind === "build") renderTokens();
  if (locked) grade(lastAnswer, false);
}

function returnToMenu() {
  const index = session?.roundIndex;
  if (index !== undefined) menuPage = Math.floor(index / menuPageSize());
  renderHome();
  if (index !== undefined) roundList.querySelector('[data-round="' + index + '"]')?.focus();
}

function start(roundIndex) {
  const order = roundIndex === speakingIndex ? mixSpeaking(mixedSpeakingCards()) :
    shuffle(rounds[roundIndex].items.map((item, index) => ({...item, id:roundIndex + "/" + index})));
  session = { roundIndex, order, index:0, score:0, misses:[], review:false, locked:false, mixedSpeaking:roundIndex === speakingIndex ? 2 : 0 };
  home.hidden = true;
  play.hidden = false;
  renderRound();
}

function focusTitle() {
  play.querySelector("h2").focus();
}

function renderRound() {
  if (rounds[session.roundIndex].boxes) renderBoxes();
  else renderCard();
}

function atlasPosition(index, columns, rows) {
  const x = (index % columns) / (columns - 1) * 100;
  const y = Math.floor(index / columns) / (rows - 1) * 100;
  return 'style="--scene-x:' + x + '%;--scene-y:' + y + '%"';
}

function renderBoxes() {
  screen = "boxes";
  play.innerHTML = '<div class="row"><button class="plain" data-act="home">← Все раунды</button><span class="muted">' +
    session.index + ' / ' + session.order.length + '</span></div><h2 tabindex="-1">Correct or Wrong?</h2>' +
    '<p class="muted">Открой коробку. Если фраза с ошибкой, сначала попробуй исправить её вслух.</p><div class="boxes">' +
    session.order.map((item, index) => ({ index, open:index < session.index, number:Number(item.id.split("/")[1]) + 1 }))
      .sort((a, b) => a.number - b.number).map(({index, open, number}) => {
      const colorIndex = (number - 1 + Math.floor((number - 1) / 4)) % 4;
      const spriteIndex = colorIndex + (open ? 4 : 0);
      return '<button type="button" class="gift-box" data-box="' + index + '" aria-label="Подарок ' + number +
        (open ? ', открыт" disabled' : ', закрыт"') + ' ' + atlasPosition(spriteIndex, 4, 2) + '>' +
        '<span class="gift-art" aria-hidden="true"></span><span class="gift-tag" aria-hidden="true">' +
        (open ? '✓ ' : '') + number + '</span></button>';
    }).join("") + '</div>';
  focusTitle();
}

function sceneArtwork(scene) {
  const index = scenes.findIndex(([symbols]) => scene === symbols);
  if (index === -1) return '<div class="scene-caption">' + html(scene) + '</div>';
  return '<div class="scene-art" role="img" aria-label="Winter speaking scene ' + (index + 1) +
    ': ' + html(scene) + '" ' + atlasPosition(index, 4, 3) + '></div>';
}

function renderCard() {
  screen = "card";
  const item = session.order[session.index];
  session.locked = false;
  selected = [];
  tokens = item.kind === "build" ? shuffle(item.answer.split(" ").map((word, id) => ({word, id}))) : [];
  const content = item.kind === "choice" ? '<div class="choices">' + shuffle(item.options).map(option =>
    '<button class="choice" data-choice="' + html(option) + '">' + html(option) + '</button>').join("") + '</div>' :
    item.kind === "build" ? '<div class="tokens answer" id="answer" aria-label="Твой ответ"></div><div class="tokens" id="bank" aria-label="Слова"></div>' :
    '<details class="hint"><summary>Подсказка</summary><p>' + html(item.hint) + '</p></details>';
  play.innerHTML = '<div class="row"><button class="plain" data-act="home">← Все раунды</button><span class="muted">' +
    html(rounds[session.roundIndex].name) + ' · ' + (session.index + 1) + ' / ' + session.order.length + '</span></div>' +
    '<progress class="progress" aria-label="Прогресс раунда" value="' + session.index + '" max="' + session.order.length + '"></progress>' +
    '<div class="prompt-layout' + (item.scene ? ' has-scene' : '') + '"><div class="prompt-copy">' +
    '<p class="eyebrow">' + html(item.label) + '</p>' +
    '<h2 tabindex="-1">' + html(item.prompt) + '</h2>' + (item.followup ? '<p>' + html(item.followup) + '</p>' : '') +
    (item.kind === "speak" ? '<p class="muted">Ответь вслух полным предложением. Затем поменяйтесь ролями.</p>' : '') + '</div>' + (item.scene ? sceneArtwork(item.scene) : '') + '</div>' + content +
    '<div id="feedback" aria-live="polite"></div><div class="row"><button class="primary" data-act="' +
    (item.kind === "speak" ? 'spoken">Ответили ✓' : item.kind === "build" ? 'check" disabled>Проверить' : 'next" hidden>Дальше') +
    '</button></div>';
  if (item.kind === "build") renderTokens();
  focusTitle();
}

function renderTokens(focusId) {
  const chip = token => '<button class="chip" data-token="' + token.id + '"' +
    (session.locked ? ' disabled' : '') + '>' + html(token.word) + '</button>';
  play.querySelector("#answer").innerHTML = selected.map(chip).join("") ||
    '<span class="muted">Нажимай на слова, чтобы собрать предложение.</span>';
  play.querySelector("#bank").innerHTML = tokens.filter(token => !selected.includes(token)).map(chip).join("");
  const check = play.querySelector('[data-act="check"]');
  if (check) check.disabled = selected.length !== tokens.length;
  if (focusId !== undefined) play.querySelector('[data-token="' + focusId + '"]')?.focus();
}

function record(correct) {
  const item = session.order[session.index];
  if (correct) {
    session.score++;
    completed.add(item.id);
    updateTotal();
  } else {
    session.misses.push(item);
  }
}

function grade(answer, count = true) {
  if (session.locked) return;
  const item = session.order[session.index];
  const correct = answer === item.answer;
  session.locked = true;
  session.lastAnswer = answer;
  if (count) record(correct);
  for (const button of play.querySelectorAll("[data-choice]")) {
    button.disabled = true;
    if (button.dataset.choice === item.answer) button.classList.add("good");
    else if (button.dataset.choice === answer) button.classList.add("bad");
  }
  if (item.kind === "build") renderTokens();
  const sourceCard = rounds[session.roundIndex].items[Number(item.id?.split("/")[1])];
  const formHint = sourceCard?.formHint ?? item.formHint;
  const grammarHint = formHint ? "<br>" + html(formHint) : "";
  play.querySelector("#feedback").innerHTML = '<p class="feedback"><b>' + (correct ? "Верно! ❄" : "Правильный ответ") +
    '</b><br>' + html(item.answer) + (item.explanation ? '<br>' + html(item.explanation) : '') + grammarHint + '</p>';
  const next = play.querySelector(".primary");
  next.dataset.act = "next";
  next.disabled = false;
  next.hidden = false;
  next.textContent = session.index + 1 === session.order.length ? "Результат" : "Дальше";
  next.focus();
}

function advance() {
  session.index++;
  if (session.index < session.order.length) {
    renderRound();
    return;
  }
  screen = "result";
  const speaking = session.order[0].kind === "speak";
  play.innerHTML = '<p class="eyebrow">' + html(rounds[session.roundIndex].name) + '</p>' +
    '<h2 tabindex="-1">' + (session.review ? 'Повтор завершён' : 'Раунд завершён') + '</h2><p>' +
    (speaking ? 'Карточек проговорено: ' : 'Правильных ответов: ') + session.score + ' / ' + session.order.length +
    '</p><div class="row"><button class="plain" data-act="home">← Все раунды</button>' +
    (session.misses.length ? '<button class="primary" data-act="review">Повторить ошибки (' + session.misses.length + ')</button>' : '') +
    '<button class="plain" data-act="restart">Сыграть заново</button></div>';
  focusTitle();
}

roundList.addEventListener("click", event => {
  const button = event.target.closest("[data-round]");
  if (button) {
    const index = Number(button.dataset.round);
    openRound(index);
    storeProgress();
  }
});

play.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (!session) return;
  if (button.dataset.choice !== undefined) grade(button.dataset.choice);
  if (button.dataset.token !== undefined && !session.locked) {
    const token = tokens.find(entry => entry.id === Number(button.dataset.token));
    selected = selected.includes(token) ? selected.filter(entry => entry !== token) : [...selected, token];
    renderTokens(token.id);
  }
  if (button.dataset.box !== undefined) {
    const index = Number(button.dataset.box);
    const current = session.index;
    [session.order[current], session.order[index]] = [session.order[index], session.order[current]];
    renderCard();
  }
  switch (button.dataset.act) {
    case "home":
      returnToMenu();
      break;
    case "check":
      if (selected.length === tokens.length) grade(selected.map(token => token.word).join(" "));
      break;
    case "next":
      if (session.locked) advance();
      break;
    case "spoken":
      record(true);
      advance();
      break;
    case "restart":
      start(session.roundIndex);
      break;
    case "review":
      session = {...session, order:shuffle(session.misses), index:0, score:0, misses:[], review:true};
      renderRound();
      break;
  }
  storeProgress();
});

document.querySelector("#task-count").textContent =
  menuRounds.length + " раундов · " + rounds.reduce((count, round) => count + round.items.length, 0) + " заданий";
updateTotal();
storeProgress();
window.addEventListener("resize", () => {
  if (!home.hidden) renderMenuPage();
});
for (const [id, step] of [["#menu-prev", -1], ["#menu-next", 1]]) {
  document.querySelector(id).addEventListener("click", () => {
    menuPage += step;
    renderMenuPage();
    roundList.querySelector("button")?.focus();
  });
}
document.querySelector("#open-grammar").addEventListener("click", () => {
  document.querySelector("#grammar").showModal();
});



const profileDialog = document.querySelector("#profiles");
const playerList = document.querySelector("#player-list");
const playerStatus = document.querySelector("#player-status");
const resetPrompt = document.querySelector("#confirm-reset");

function renderProfiles() {
  playerList.innerHTML = roster.players.map(player => {
    const unfinished = Object.keys(player.rounds).length;
    return '<option value="' + html(player.id) + '">' + html(player.name) +
      (unfinished ? ' · незавершённых раундов: ' + unfinished : '') + '</option>';
  }).join("");
  playerList.value = roster.active;
  const player = activePlayer();
  playerStatus.textContent = player.name + " · Снежинки: " + completed.size;
  resetPrompt.hidden = true;
}

function selectPlayer(id) {
  storeProgress();
  session = null;
  roster.active = id;
  completed = new Set(activePlayer().completed);
  updateTotal();
  renderHome();
  renderProfiles();
}

document.querySelector("#global-menu").addEventListener("click", returnToMenu);
document.querySelector("#play-cover").addEventListener("click", () => {
  renderHome();
  roundList.querySelector("button")?.focus({preventScroll:true});
});
document.querySelector("#open-profiles").addEventListener("click", () => {
  storeProgress();
  renderProfiles();
  profileDialog.showModal();
});
playerList.addEventListener("change", () => {
  selectPlayer(playerList.value);
  profileDialog.close();
});
document.querySelector("#player-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#player-name");
  const name = input.value.trim();
  if (!name) {
    input.focus();
    return;
  }
  const id = globalThis.crypto?.randomUUID?.() || String(Date.now());
  roster.players.push({id, name, completed:[], rounds:{}});
  selectPlayer(id);
  input.value = "";
  profileDialog.close();
});
document.querySelector("#save-player").addEventListener("click", () => {
  const saved = storeProgress();
  renderProfiles();
  playerStatus.textContent = saved ? "Результат сохранён в этом браузере." : "Браузер не разрешил сохранить результат.";
});
document.querySelector("#reset-player").addEventListener("click", () => {
  resetPrompt.hidden = false;
  document.querySelector("#cancel-reset").focus();
});
document.querySelector("#cancel-reset").addEventListener("click", () => {
  resetPrompt.hidden = true;
  document.querySelector("#reset-player").focus();
});
document.querySelector("#apply-reset").addEventListener("click", () => {
  session = null;
  completed.clear();
  activePlayer().rounds = {};
  activePlayer().scores = {};
  updateTotal();
  renderHome();
  renderProfiles();
  playerStatus.textContent = "Результат сброшен.";
  document.querySelector("#reset-player").focus();
});

const fullscreen = document.querySelector("#fullscreen");
if (document.fullscreenEnabled) {
  fullscreen.hidden = false;
  document.addEventListener("fullscreenchange", () => {
    fullscreen.textContent = document.fullscreenElement ? "⛶ Exit full screen" : "⛶ Full screen";
  });
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      fullscreen.textContent = "⛶ Try again";
    }
  });
}
