const CUSTOM_CATEGORY_STORAGE_KEY = "imposter.customCategories.v2";
const USED_WORDS_STORAGE_KEY = "imposter.usedWords.v2";
const SAME_PLAYER_WEIGHT = 0.5;

const categorySelect = document.getElementById("categorySelect");
const playerCountInput = document.getElementById("playerCount");
const imposterCountInput = document.getElementById("imposterCount");
const categoryToggle = document.getElementById("categoryToggle");
const hintToggle = document.getElementById("hintToggle");
const customCategoryToggle = document.getElementById("customCategoryToggle");
const resetWordsButton = document.getElementById("resetWords");
const startRoundButton = document.getElementById("startRound");
const restartRoundButton = document.getElementById("restartRound");
const reshuffleRolesButton = document.getElementById("reshuffleRoles");
const backToSettingsButton = document.getElementById("backToSettings");
const revealButton = document.getElementById("revealButton");
const hideButton = document.getElementById("hideButton");
const setupScreen = document.getElementById("setupScreen");
const gameScreen = document.getElementById("gameScreen");
const hiddenView = document.getElementById("hiddenView");
const revealView = document.getElementById("revealView");
const completeView = document.getElementById("completeView");
const playerPrompt = document.getElementById("playerPrompt");
const roleHeadline = document.getElementById("roleHeadline");
const roleDetails = document.getElementById("roleDetails");
const roundStatus = document.getElementById("roundStatus");
const setupMessage = document.getElementById("setupMessage");
const customCategoryDisabledNote = document.getElementById("customCategoryDisabledNote");
const customCategoryNameInput = document.getElementById("customCategoryName");
const wordEntryInput = document.getElementById("wordEntryInput");
const addWordButton = document.getElementById("addWordButton");
const wordChipList = document.getElementById("wordChipList");
const saveCategoryButton = document.getElementById("saveCategory");
const clearCategoryButton = document.getElementById("clearCategory");
const customCategoryList = document.getElementById("customCategoryList");

const BUILT_IN_CATEGORIES = {
  "NBA Players": [
    { word: "LeBron James", hint: "A high school phenom from Akron" },
    { word: "Stephen Curry", hint: "Changed where shooters pull up" },
    { word: "Kevin Durant", hint: "A seven-footer's reach with a guard's jumper" },
    { word: "Giannis Antetokounmpo", hint: "Long strides from Athens to Milwaukee" },
    { word: "Nikola Jokić", hint: "A passing big man who loves horses" },
    { word: "Luka Dončić", hint: "Played in Madrid before Dallas" },
    { word: "Shai Gilgeous-Alexander", hint: "A Canadian with a silky change of pace" },
    { word: "Victor Wembanyama", hint: "A towering talent from France" },
    { word: "Anthony Edwards", hint: "Minnesota's high-flying guard" },
    { word: "Jayson Tatum", hint: "A St. Louis native who wore green" },
    { word: "Jaylen Brown", hint: "A Finals MVP with a love of chess" },
    { word: "Jalen Brunson", hint: "A lefty who lit up the Garden" },
    { word: "Cade Cunningham", hint: "A top pick for Detroit" },
    { word: "Tyrese Maxey", hint: "A speedy guard in Philadelphia" },
    { word: "Donovan Mitchell", hint: "A dunk contest winner who played in Utah" },
    { word: "Devin Booker", hint: "Dropped 70 in Boston" },
    { word: "Ja Morant", hint: "An explosive leaper from Murray State" },
    { word: "Zion Williamson", hint: "Powerful lefty from Duke" },
    { word: "Trae Young", hint: "A deep shooter who silenced the Garden" },
    { word: "LaMelo Ball", hint: "Youngest of three basketball brothers" },
    { word: "Joel Embiid", hint: "A big man born in Cameroon" },
    { word: "Anthony Davis", hint: "An unmistakable brow" },
    { word: "Damian Lillard", hint: "Check your watch in the fourth quarter" },
    { word: "Jimmy Butler", hint: "Playoff runs and expensive coffee" },
    { word: "Kawhi Leonard", hint: "Huge hands and a quiet demeanor" },
    { word: "James Harden", hint: "A step-back and a signature beard" },
    { word: "Russell Westbrook", hint: "Triple-doubles and loud outfits" },
    { word: "Kyrie Irving", hint: "A tricky handle and a big shot in 2016" },
    { word: "Klay Thompson", hint: "Scored 37 in a quarter" },
    { word: "Draymond Green", hint: "A vocal defender from Michigan State" },
    { word: "Chris Paul", hint: "A point guard who ran Lob City" },
    { word: "Paul George", hint: "Broke out in Indiana" },
    { word: "Bam Adebayo", hint: "A Miami big who can switch onto guards" },
    { word: "Tyrese Haliburton", hint: "An unusual jumper and flashy passes" },
    { word: "Paolo Banchero", hint: "A top pick for Orlando" },
    { word: "Jalen Williams", hint: "A versatile wing from Santa Clara" },
    { word: "Chet Holmgren", hint: "A lanky shot blocker from Gonzaga" },
    { word: "Jamal Murray", hint: "A Canadian guard known for Denver playoff runs" },
    { word: "Karl-Anthony Towns", hint: "A big who won the three-point contest" },
    { word: "Rudy Gobert", hint: "A French rim protector" },
    { word: "Domantas Sabonis", hint: "A rebounding big with a famous Lithuanian dad" },
    { word: "Alperen Şengün", hint: "A creative post player from Turkey" },
    { word: "Jalen Green", hint: "A high-flying guard from the G League Ignite" },
    { word: "Scottie Barnes", hint: "A Rookie of the Year in Toronto" },
    { word: "De'Aaron Fox", hint: "A fast left-handed guard drafted by Sacramento" },
    { word: "Derrick White", hint: "A guard known for chase-down blocks in Boston" },
    { word: "Austin Reaves", hint: "Went undrafted before playing in Los Angeles" },
    { word: "Franz Wagner", hint: "One of two German brothers in Orlando" },
    { word: "Cooper Flagg", hint: "A top draft pick from Maine" },
    { word: "Darius Garland", hint: "A Cleveland guard from Vanderbilt" },
    { word: "Michael Jordan", hint: "Six rings and a famous sneaker line" },
    { word: "Kobe Bryant", hint: "Two jersey numbers retired by the same team" },
    { word: "Shaquille O'Neal", hint: "Backboards were in danger" },
    { word: "Magic Johnson", hint: "A tall point guard from the Showtime era" },
    { word: "Larry Bird", hint: "A sharpshooter from French Lick" },
    { word: "Kareem Abdul-Jabbar", hint: "A hook shot nobody could reach" },
    { word: "Wilt Chamberlain", hint: "A photo holding a three-digit number" },
    { word: "Bill Russell", hint: "More rings than fingers" },
    { word: "Tim Duncan", hint: "A former swimmer from the Virgin Islands" },
    { word: "Dirk Nowitzki", hint: "A one-legged fadeaway from Germany" },
    { word: "Dwyane Wade", hint: "A Miami guard who wore number three" },
    { word: "Allen Iverson", hint: "A crossover and a famous practice interview" },
    { word: "Vince Carter", hint: "Flew over a seven-footer at the Olympics" },
    { word: "Tracy McGrady", hint: "Scored 13 points in 33 seconds" },
    { word: "Yao Ming", hint: "A towering center from Shanghai" },
    { word: "Hakeem Olajuwon", hint: "Footwork honed playing soccer in Nigeria" },
    { word: "Charles Barkley", hint: "An undersized rebounder turned TV analyst" },
    { word: "Dennis Rodman", hint: "Colorful hair and relentless rebounding" },
    { word: "Scottie Pippen", hint: "Chicago's versatile number 33" },
    { word: "Kevin Garnett", hint: "A fiery big man who moved from Minnesota to Boston" },
    { word: "Paul Pierce", hint: "A Celtics scorer known for telling it straight" },
    { word: "Ray Allen", hint: "A corner three saved Miami in 2013" },
    { word: "Steve Nash", hint: "A Canadian playmaker in a fast Phoenix offense" },
    { word: "Jason Kidd", hint: "Won a title in Dallas before coaching there" },
    { word: "Carmelo Anthony", hint: "A scoring star out of Syracuse" },
    { word: "Derrick Rose", hint: "The youngest MVP in league history" },
    { word: "Blake Griffin", hint: "Jumped over a car" },
    { word: "Dwight Howard", hint: "Wore a cape in the dunk contest" },
    { word: "Tony Parker", hint: "A French guard with a signature floater" },
    { word: "Manu Ginóbili", hint: "A lefty from Argentina who popularized the Eurostep" },
    { word: "Pau Gasol", hint: "A Spanish big who won twice in Los Angeles" },
    { word: "Marc Gasol", hint: "A Spanish center who won in Toronto" },
    { word: "Chris Bosh", hint: "Left Toronto to join a famous trio" },
    { word: "Reggie Miller", hint: "A sharpshooter who taunted Spike Lee" },
    { word: "Patrick Ewing", hint: "A Georgetown big man who became a New York icon" },
    { word: "David Robinson", hint: "Served in the Navy before playing in San Antonio" },
    { word: "John Stockton", hint: "Short shorts and an assist record" },
    { word: "Karl Malone", hint: "The finisher in Utah's pick and roll" },
    { word: "Isiah Thomas", hint: "Led Detroit's Bad Boys" },
    { word: "Julius Erving", hint: "Soared from the ABA to Philadelphia" },
    { word: "Oscar Robertson", hint: "A triple-double pioneer in Cincinnati" },
    { word: "Jerry West", hint: "A Lakers guard linked to a famous silhouette" },
    { word: "Moses Malone", hint: "A relentless offensive rebounder in Philadelphia" },
    { word: "Dominique Wilkins", hint: "Atlanta's spectacular windmill dunker" },
    { word: "Clyde Drexler", hint: "Glided from Portland to a title in Houston" },
    { word: "Steve Kerr", hint: "A Bulls shooter turned Warriors coach" },
    { word: "Jeremy Lin", hint: "An unexpected sensation in New York" },
    { word: "Rajon Rondo", hint: "A crafty passer who won in Boston and Los Angeles" },
    { word: "Ben Wallace", hint: "Undrafted defensive star with an iconic afro" },
    { word: "Dikembe Mutombo", hint: "A finger wag after a block" },
  ],
  Food: [
    { word: "Pizza", hint: "Cheesy, triangular slices" },
    { word: "Sushi", hint: "Rice rolled with seaweed" },
    { word: "Taco", hint: "Folded and filled tortilla" },
    { word: "Pancakes", hint: "Breakfast stack with syrup" },
    { word: "Guacamole", hint: "Creamy avocado dip" },
    { word: "Burger", hint: "Layered bun and patty" },
  ],
  Animals: [
    { word: "Elephant", hint: "Massive, with a trunk" },
    { word: "Penguin", hint: "Flightless bird in tuxedo" },
    { word: "Kangaroo", hint: "Jumps with a pouch" },
    { word: "Giraffe", hint: "Very long neck" },
    { word: "Dolphin", hint: "Smart ocean acrobat" },
    { word: "Octopus", hint: "Eight-armed sea creature" },
  ],
  Travel: [
    { word: "Passport", hint: "Tiny booklet for borders" },
    { word: "Suitcase", hint: "Rolling travel companion" },
    { word: "Compass", hint: "Points you north" },
    { word: "Hostel", hint: "Budget traveler bed" },
    { word: "Ticket", hint: "Admits you aboard" },
    { word: "Airport", hint: "Flights arrive and depart" },
  ],
  Sports: [
    { word: "Basketball", hint: "Orange ball, tall hoop" },
    { word: "Tennis", hint: "Rackets and a net" },
    { word: "Soccer", hint: "World's most played game" },
    { word: "Hockey", hint: "Ice, sticks, and puck" },
    { word: "Volleyball", hint: "Bump, set, spike" },
    { word: "Cricket", hint: "Bat, wicket, and overs" },
  ],
  Movies: [
    { word: "Director", hint: "Calls action" },
    { word: "Popcorn", hint: "Buttery theater snack" },
    { word: "Trailer", hint: "Preview before the film" },
    { word: "Credits", hint: "Roll at the end" },
    { word: "Sequel", hint: "Next installment" },
    { word: "Premiere", hint: "First public screening" },
  ],
  "CS:GO": [
    { word: "Dust2", hint: "Classic map" },
    { word: "AWP", hint: "Sniper rifle" },
    { word: "Clutch", hint: "Winning alone" },
    { word: "Eco", hint: "Low-money round" },
    { word: "Bombsite", hint: "Plant location" },
    { word: "Flashbang", hint: "Temporary blind grenade" },
  ],
};

const customDialog = document.getElementById("customDialog");
const progress = document.getElementById("progress");
const answer = document.getElementById("answer");
const tiles = {
  random: ["random", "#473373"],
  "NBA Players": ["nba", "#64362b"],
  Food: ["food", "#564122"],
  Animals: ["animals", "#592e4e"],
  Travel: ["travel", "#254978"],
  Sports: ["sports", "#285458"],
  Movies: ["movies", "#632b42"],
  "CS:GO": ["csgo", "#3b532d"],
};

const state = {
  playerCount: 6,
  imposterCount: 1,
  currentPlayer: 1,
  imposterIndices: [],
  selection: "random",
  category: "",
  word: "",
  hint: "",
  showCategoryToImposter: true,
  showHintToImposter: false,
  roundReady: false,
  customCategoryEnabled: true,
  customCategories: loadCustomCategories(),
  usedWords: loadUsedWords(),
  draftEntries: [],
};

function normalizeText(value) {
  return String(value || "").trim();
}

function setMessage(message, isError = false) {
  const target = customDialog.open ? document.getElementById("customMessage") : setupMessage;
  target.textContent = message;
  target.classList.toggle("message-error", isError);
}

function icon(id) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", "#" + id);
  svg.setAttribute("aria-hidden", "true");
  svg.append(use);
  return svg;
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function normalizeEntries(entries) {
  const seen = new Set();
  const normalized = [];

  entries.forEach((entry) => {
    if (!entry || typeof entry !== "object") {
      return;
    }

    const word = normalizeText(entry.word);
    const hint = normalizeText(entry.hint);
    if (!word) {
      return;
    }

    const key = word.toLowerCase();
    if (seen.has(key)) {
      return;
    }

    seen.add(key);
    normalized.push({ word, hint });
  });

  return normalized;
}

function isBuiltInCategory(name) {
  const target = normalizeText(name).toLowerCase();
  return Object.keys(BUILT_IN_CATEGORIES).some(
    (categoryName) => categoryName.toLowerCase() === target
  );
}

function loadCustomCategories() {
  try {
    const raw = localStorage.getItem(CUSTOM_CATEGORY_STORAGE_KEY);
    if (!raw) {
      return Object.create(null);
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return Object.create(null);
    }

    const categories = Object.create(null);
    Object.entries(parsed).forEach(([name, entries]) => {
      const categoryName = normalizeText(name);
      if (!categoryName || !Array.isArray(entries)) {
        return;
      }

      const normalized = normalizeEntries(entries);
      if (normalized.length > 1) {
        // Preserve existing lists when a new built-in has the same name.
        let key = categoryName;
        while (isBuiltInCategory(key) || key === "random" || categories[key]) {
          key += " (custom)";
        }
        categories[key] = normalized;
      }
    });

    return categories;
  } catch (error) {
    console.warn("[Debug] Failed loading custom categories:", error);
    return Object.create(null);
  }
}

function saveCustomCategories(categories) {
  try {
    localStorage.setItem(CUSTOM_CATEGORY_STORAGE_KEY, JSON.stringify(categories));
    state.customCategories = categories;
    return true;
  } catch (error) {
    console.warn("[Debug] Failed saving custom categories:", error);
    setMessage("Could not save categories in this browser.", true);
    return false;
  }
}

function loadUsedWords() {
  try {
    const raw = localStorage.getItem(USED_WORDS_STORAGE_KEY);
    if (!raw) {
      return Object.create(null);
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return Object.create(null);
    }

    const normalized = Object.create(null);
    Object.entries(parsed).forEach(([categoryKey, words]) => {
      if (!Array.isArray(words)) {
        return;
      }

      const uniqueWords = Array.from(
        new Set(words.map((word) => normalizeText(word).toLowerCase()).filter(Boolean))
      );

      if (uniqueWords.length > 0) {
        normalized[normalizeText(categoryKey).toLowerCase()] = uniqueWords;
      }
    });

    return normalized;
  } catch (error) {
    console.warn("[Debug] Failed loading used words:", error);
    return Object.create(null);
  }
}

function saveUsedWords() {
  try {
    localStorage.setItem(USED_WORDS_STORAGE_KEY, JSON.stringify(state.usedWords));
  } catch (error) {
    console.warn("[Debug] Failed saving used words:", error);
  }
}

function getCategoryBank() {
  return state.customCategoryEnabled
    ? { ...BUILT_IN_CATEGORIES, ...state.customCategories }
    : BUILT_IN_CATEGORIES;
}

function selectCategory(name) {
  state.selection = name;
  for (const tile of categorySelect.children) {
    tile.setAttribute("aria-pressed", String(tile.value === name));
  }
}

function refreshCategoryOptions(selected = state.selection) {
  const names = ["random", ...Object.keys(getCategoryBank())];
  categorySelect.replaceChildren();
  for (const name of names) {
    const button = document.createElement("button");
    button.className = "tile";
    button.value = name;
    const [image, tint] = Object.hasOwn(tiles, name) ? tiles[name] : ["custom"];
    if (tint) button.style.setProperty("--tint", tint);
    const art = new Image();
    art.src = "icons/" + image + ".svg";
    art.alt = "";
    button.append(art, name === "random" ? "Random" : name, icon("check"));
    button.addEventListener("click", () => selectCategory(name));
    categorySelect.append(button);
  }
  selectCategory(names.includes(selected) ? selected : "random");
}

function syncImposterCountBounds() {
  if (playerCountInput.validity.valid) {
    imposterCountInput.max = Math.min(3, playerCountInput.valueAsNumber - 1);
    if (imposterCountInput.valueAsNumber > Number(imposterCountInput.max)) {
      imposterCountInput.value = imposterCountInput.max;
    }
  }
  for (const input of [playerCountInput, imposterCountInput]) {
    input.previousElementSibling.disabled = input.valueAsNumber <= Number(input.min);
    input.nextElementSibling.disabled = input.valueAsNumber >= Number(input.max);
  }
}

function tokenizeByDelimitersWithQuotes(rawText) {
  const tokens = [];
  let currentToken = "";
  let quoteChar = "";

  for (const char of String(rawText || "").replace(/[\u201c\u201d]/g, '"')) {
    const isQuote = char === '"' || char === "'";
    const isDelimiter = /[\s,;]+/.test(char);

    if (isQuote) {
      if (!quoteChar && !currentToken) {
        quoteChar = char;
        continue;
      }
      if (quoteChar === char) {
        quoteChar = "";
        continue;
      }
    }

    if (!quoteChar && isDelimiter) {
      const cleaned = normalizeText(currentToken);
      if (cleaned) {
        tokens.push(cleaned);
      }
      currentToken = "";
      continue;
    }

    currentToken += char;
  }

  const trailing = normalizeText(currentToken);
  if (trailing) {
    tokens.push(trailing);
  }

  return tokens;
}

function parseEntryToken(token) {
  const trimmed = normalizeText(token);
  if (!trimmed) {
    return null;
  }

  const separators = ["|", "=>"];
  for (const separator of separators) {
    const separatorIndex = trimmed.indexOf(separator);
    if (separatorIndex > 0) {
      return {
        word: trimmed.slice(0, separatorIndex),
        hint: trimmed.slice(separatorIndex + separator.length),
      };
    }
  }

  return { word: trimmed, hint: "" };
}

function parseEntriesFromRaw(rawText) {
  return tokenizeByDelimitersWithQuotes(rawText)
    .map((token) => parseEntryToken(token))
    .filter(Boolean);
}

function renderDraftEntries() {
  wordChipList.innerHTML = "";

  if (state.draftEntries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "chip-empty";
    empty.textContent = "No words added yet.";
    wordChipList.appendChild(empty);
    return;
  }

  state.draftEntries.forEach((entry, index) => {
    const chip = document.createElement("div");
    chip.className = "chip";

    const label = document.createElement("span");
    label.className = "chip-text";
    label.textContent = entry.hint ? `${entry.word} (${entry.hint})` : entry.word;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "chip-remove";
    removeButton.dataset.removeIndex = String(index);
    removeButton.setAttribute("aria-label", "Remove " + entry.word);
    removeButton.append(icon("close"));

    chip.appendChild(label);
    chip.appendChild(removeButton);
    wordChipList.appendChild(chip);
  });
}

function addDraftEntriesFromRaw(rawText) {
  const parsedEntries = parseEntriesFromRaw(rawText);
  if (parsedEntries.length === 0) {
    return 0;
  }

  const previousLength = state.draftEntries.length;
  state.draftEntries = normalizeEntries(state.draftEntries.concat(parsedEntries));
  renderDraftEntries();
  return state.draftEntries.length - previousLength;
}

function clearDraftBuilder() {
  customCategoryNameInput.value = "";
  wordEntryInput.value = "";
  state.draftEntries = [];
  renderDraftEntries();
  setMessage("");
}

function renderCustomCategoryList() {
  customCategoryList.innerHTML = "";
  const categoryNames = Object.keys(state.customCategories);

  if (categoryNames.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted small";
    empty.textContent = "No custom categories saved yet.";
    customCategoryList.appendChild(empty);
    return;
  }

  categoryNames.forEach((categoryName) => {
    const entries = state.customCategories[categoryName];

    const row = document.createElement("div");
    row.className = "saved-category-item";

    const info = document.createElement("div");
    info.className = "saved-category-info";

    const title = document.createElement("strong");
    title.textContent = categoryName;

    const meta = document.createElement("p");
    meta.className = "muted small";
    meta.textContent = `${entries.length} words`;

    info.appendChild(title);
    info.appendChild(meta);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "ghost danger";
    deleteButton.dataset.deleteCategory = categoryName;
    deleteButton.textContent = "Delete";

    row.appendChild(info);
    row.appendChild(deleteButton);
    customCategoryList.appendChild(row);
  });
}

function updateCustomCategoryVisibility() {
  state.customCategoryEnabled = customCategoryToggle.checked;
  customCategoryDisabledNote.hidden = state.customCategoryEnabled;
  refreshCategoryOptions();
}

function pickCategory() {
  return state.selection === "random"
    ? randomItem(Object.keys(getCategoryBank()))
    : state.selection;
}

function pickWord(categoryName) {
  const bank = getCategoryBank();
  const entries = bank[categoryName] || [];
  if (entries.length === 0) {
    return null;
  }

  const usedKey = categoryName.toLowerCase();
  const usedWords = new Set((state.usedWords[usedKey] || []).map((word) => word.toLowerCase()));

  let candidates = entries.filter((entry) => !usedWords.has(entry.word.toLowerCase()));
  if (candidates.length === 0) {
    state.usedWords[usedKey] = [];
    candidates = entries;
  }

  const pickedEntry = randomItem(candidates);
  const nextUsedWords = new Set(state.usedWords[usedKey] || []);
  nextUsedWords.add(pickedEntry.word.toLowerCase());
  state.usedWords[usedKey] = Array.from(nextUsedWords);
  saveUsedWords();

  return {
    word: pickedEntry.word,
    hint: pickedEntry.hint,
  };
}

function pickImposterIndices(playerCount, imposterCount, previousImposters) {
  const pool = [];

  for (let player = 1; player <= playerCount; player += 1) {
    pool.push({
      player,
      weight: previousImposters.includes(player) ? SAME_PLAYER_WEIGHT : 1,
    });
  }

  const result = [];
  while (result.length < imposterCount && pool.length > 0) {
    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
    let roll = Math.random() * totalWeight;
    let selectedIndex = pool.length - 1;

    for (let index = 0; index < pool.length; index += 1) {
      roll -= pool[index].weight;
      if (roll < 0) {
        selectedIndex = index;
        break;
      }
    }

    result.push(pool[selectedIndex].player);
    pool.splice(selectedIndex, 1);
  }

  return result.sort((a, b) => a - b);
}

function showCard(card) {
  for (const view of [hiddenView, revealView, completeView]) {
    view.hidden = view !== card;
  }
  window.scrollTo(0, 0);
  card.querySelector("button, summary").focus({ preventScroll: true });
}

function syncHiddenView() {
  playerPrompt.textContent = "Player " + state.currentPlayer;
  roundStatus.textContent = `Player ${state.currentPlayer} of ${state.playerCount}`;
  progress.replaceChildren();
  for (let i = 1; i <= state.playerCount; i++) {
    const segment = document.createElement("span");
    segment.classList.toggle("active", i <= state.currentPlayer);
    progress.append(segment);
  }
  showCard(hiddenView);
}

function clearRole() {
  roleHeadline.textContent = "";
  roleDetails.replaceChildren();
  document.getElementById("roleIcon").replaceChildren();
  revealView.classList.remove("imposter");
}

function showSetupScreen() {
  clearRole();
  state.roundReady = false;
  answer.open = false;
  gameScreen.hidden = true;
  setupScreen.hidden = false;
  window.scrollTo(0, 0);
  startRoundButton.focus({ preventScroll: true });
}

function addDetail(label, value, className = "") {
  const row = document.createElement("div");
  const caption = document.createElement("small");
  const text = document.createElement("strong");
  caption.textContent = label;
  text.textContent = value;
  text.className = className;
  row.append(caption, text);
  roleDetails.append(row);
}

function revealRole() {
  if (!state.roundReady || hiddenView.hidden) return;
  const isImposter = state.imposterIndices.includes(state.currentPlayer);
  revealView.classList.toggle("imposter", isImposter);
  document.getElementById("roleIcon").replaceChildren(icon(isImposter ? "mask" : "people").firstChild);
  if (isImposter) {
    roleHeadline.textContent = state.imposterCount === 1 ? "You are the Imposter" : "You are an Imposter";
    if (state.showCategoryToImposter) addDetail("Category", state.category);
    if (state.showHintToImposter && state.hint) addDetail("Hint", state.hint);
  } else {
    roleHeadline.textContent = "You are a Crewmate";
    addDetail("Secret word", state.word, "secret-word-value");
  }
  const lastPlayer = state.currentPlayer === state.playerCount;
  document.getElementById("handoff").textContent = lastPlayer
    ? "Read silently, then hide your role."
    : "Read silently, then hide and pass.";
  hideButton.textContent = lastPlayer ? "Hide and finish" : "Hide and pass";
  showCard(revealView);
}

function hideRole() {
  clearRole();
  if (state.currentPlayer === state.playerCount) {
    roundStatus.textContent = "Discussion";
    showCard(completeView);
    return;
  }
  state.currentPlayer++;
  syncHiddenView();
}

function startRound({ reuseWord = false } = {}) {
  const playerCount = Number(playerCountInput.value);
  if (!Number.isInteger(playerCount) || playerCount < 3 || playerCount > 12) {
    setMessage("Player count must be between 3 and 12.", true);
    return;
  }

  syncImposterCountBounds();
  const imposterCount = Number(imposterCountInput.value);
  if (!Number.isInteger(imposterCount) || imposterCount < 1 || imposterCount >= playerCount) {
    setMessage("Imposter count must be at least 1 and less than player count.", true);
    return;
  }

  const shouldReuseWord = reuseWord && state.word && state.category;
  const previousImposters = state.imposterIndices.slice();
  state.playerCount = playerCount;
  state.imposterCount = imposterCount;
  state.currentPlayer = 1;
  state.showCategoryToImposter = categoryToggle.checked;
  state.showHintToImposter = hintToggle.checked;

  if (!shouldReuseWord) {
    const pickedCategory = pickCategory();
    if (!pickedCategory) {
      setMessage("No categories available. Enable categories and try again.", true);
      return;
    }

    const pickedWord = pickWord(pickedCategory);
    if (!pickedWord) {
      setMessage("That category has no words. Pick another category.", true);
      return;
    }

    state.category = pickedCategory;
    state.word = pickedWord.word;
    state.hint = pickedWord.hint;
  }

  state.imposterIndices = pickImposterIndices(playerCount, imposterCount, previousImposters);
  state.roundReady = true;

  setMessage("");
  answer.open = false;
  answer.querySelector("p").textContent = "";
  setupScreen.hidden = true;
  gameScreen.hidden = false;
  syncHiddenView();
}

function saveCustomCategory() {
  if (normalizeText(wordEntryInput.value)) {
    addDraftEntriesFromRaw(wordEntryInput.value);
    wordEntryInput.value = "";
  }

  const categoryName = normalizeText(customCategoryNameInput.value);
  if (!categoryName) {
    setMessage("Enter a category name.", true);
    return;
  }

  if (isBuiltInCategory(categoryName) || categoryName.toLowerCase() === "random") {
    setMessage("That name is reserved by a built-in category.", true);
    return;
  }

  if (state.draftEntries.length < 2) {
    setMessage("Add at least 2 words before saving.", true);
    return;
  }

  const categories = Object.assign(Object.create(null), state.customCategories);
  const oldName = Object.keys(categories).find(name => name.toLowerCase() === categoryName.toLowerCase());
  if (oldName) delete categories[oldName];
  categories[categoryName] = normalizeEntries(state.draftEntries);
  if (!saveCustomCategories(categories)) return;

  customCategoryToggle.checked = true;
  state.selection = categoryName;
  updateCustomCategoryVisibility();
  renderCustomCategoryList();
  clearDraftBuilder();
  customDialog.close();
  setMessage("Saved " + categoryName + ".");
}

function deleteCustomCategory(name) {
  const categories = Object.assign(Object.create(null), state.customCategories);
  delete categories[name];
  if (!saveCustomCategories(categories)) return;
  refreshCategoryOptions();
  renderCustomCategoryList();
  setMessage("");
}

function resetUsedWords() {
  state.usedWords = Object.create(null);
  saveUsedWords();
  document.getElementById("resetStatus").textContent = "Used-word history cleared.";
}

function setupDialogs() {
  for (const dialog of document.querySelectorAll("dialog")) {
    const close = document.createElement("button");
    close.className = "icon";
    close.setAttribute("aria-label", "Close");
    close.append(icon("close"));
    close.addEventListener("click", () => dialog.close());
    dialog.querySelector("header").append(close);
    dialog.addEventListener("close", () => {
      const status = dialog.querySelector('[role="status"]');
      if (status) status.textContent = "";
    });
  }
  for (const button of document.querySelectorAll("[data-open]")) {
    button.addEventListener("click", () => document.getElementById(button.dataset.open).showModal());
  }
  const exitDialog = document.getElementById("exitDialog");
  exitDialog.querySelector("[data-close]").addEventListener("click", () => exitDialog.close());
  document.getElementById("endRound").addEventListener("click", () => {
    exitDialog.close();
    showSetupScreen();
  });
}

function setupCounters() {
  for (const input of [playerCountInput, imposterCountInput]) {
    input.required = true;
    input.addEventListener("input", syncImposterCountBounds);
    input.addEventListener("change", () => {
      const count = Math.round(input.valueAsNumber || Number(input.min));
      input.value = Math.max(input.min, Math.min(input.max, count));
      syncImposterCountBounds();
    });
  }
  for (const button of document.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => {
      const input = button.parentElement.querySelector("input");
      input.stepUp(Number(button.dataset.step));
      syncImposterCountBounds();
    });
  }
  syncImposterCountBounds();
}

function attachHandlers() {
  startRoundButton.addEventListener("click", () => startRound());
  revealButton.addEventListener("click", revealRole);
  hideButton.addEventListener("click", hideRole);
  restartRoundButton.addEventListener("click", () => startRound());
  reshuffleRolesButton.addEventListener("click", () => startRound({ reuseWord: true }));
  backToSettingsButton.addEventListener("click", showSetupScreen);

  customCategoryToggle.addEventListener("change", updateCustomCategoryVisibility);
  resetWordsButton.addEventListener("click", resetUsedWords);

  answer.addEventListener("toggle", () => {
    const players = state.imposterIndices.map(n => "Player " + n).join(", ");
    answer.querySelector("summary").textContent = answer.open ? "Hide answer" : "Reveal the answer";
    answer.querySelector("p").textContent = answer.open
      ? `${state.word} · ${state.imposterCount === 1 ? "Imposter" : "Imposters"}: ${players}`
      : "";
  });

  function addWords() {
    const count = addDraftEntriesFromRaw(wordEntryInput.value);
    wordEntryInput.value = "";
    setMessage(count ? "" : "Enter a new word to add.", !count);
    wordEntryInput.focus();
  }

  addWordButton.addEventListener("click", addWords);
  wordEntryInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing && !event.shiftKey) {
      event.preventDefault();
      addWords();
    }
  });

  wordChipList.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const removeButton = target ? target.closest("button[data-remove-index]") : null;
    if (!removeButton) {
      return;
    }

    const index = Number(removeButton.dataset.removeIndex);
    if (Number.isNaN(index)) {
      return;
    }

    state.draftEntries.splice(index, 1);
    renderDraftEntries();
  });

  saveCategoryButton.addEventListener("click", saveCustomCategory);
  clearCategoryButton.addEventListener("click", clearDraftBuilder);

  customCategoryList.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const deleteButton = target ? target.closest("button[data-delete-category]") : null;
    if (!deleteButton) {
      return;
    }

    deleteCustomCategory(deleteButton.dataset.deleteCategory);
  });
}

setupDialogs();
setupCounters();
renderDraftEntries();
renderCustomCategoryList();
updateCustomCategoryVisibility();
attachHandlers();
