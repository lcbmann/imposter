const CUSTOM_CATEGORY_STORAGE_KEY = "imposter.customCategories.v2";
const USED_WORDS_STORAGE_KEY = "imposter.usedWords.v2";
const SETTINGS_STORAGE_KEY = "imposter.settings.v1";
const SAME_PLAYER_WEIGHT = 0.5;
const TAP_GUARD_MS = 450;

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
  Food: [
    { word: "Pizza", hint: "Good for a group" },
    { word: "Sushi", hint: "Some people never try it" },
    { word: "Taco", hint: "Can get messy" },
    { word: "Pancakes", hint: "For a slow morning" },
    { word: "Guacamole", hint: "Gone fast at parties" },
    { word: "Burger", hint: "You need a napkin" },
    { word: "Spaghetti", hint: "Hard to eat neatly" },
    { word: "Lasagna", hint: "Comes out of the oven" },
    { word: "Ramen", hint: "Warms you up" },
    { word: "Burrito", hint: "Very filling" },
    { word: "Hot Dog", hint: "Food for a crowd" },
    { word: "French Fries", hint: "Best when hot" },
    { word: "Grilled Cheese", hint: "Simple comfort food" },
    { word: "Mac and Cheese", hint: "A favorite with kids" },
    { word: "Fried Chicken", hint: "Crispy on the outside" },
    { word: "Steak", hint: "For a special dinner" },
    { word: "Meatballs", hint: "Often in sauce" },
    { word: "Dumplings", hint: "Hard to stop at one" },
    { word: "Curry", hint: "Can be mild or very hot" },
    { word: "Kebab", hint: "Popular late at night" },
    { word: "Omelet", hint: "Ready in a few minutes" },
    { word: "Bacon", hint: "Part of a big breakfast" },
    { word: "Waffles", hint: "Sweet or savory" },
    { word: "Croissant", hint: "Goes well with coffee" },
    { word: "Bagel", hint: "Cut in half first" },
    { word: "Pretzel", hint: "Good with a cold drink" },
    { word: "Donut", hint: "Somebody brings them to work" },
    { word: "Cheesecake", hint: "A rich dessert" },
    { word: "Ice Cream", hint: "Even better in summer" },
    { word: "Chocolate", hint: "A classic gift" },
    { word: "Brownie", hint: "Smells great while baking" },
    { word: "Popcorn", hint: "A snack for sharing" },
    { word: "Salad", hint: "The healthy choice" },
    { word: "Watermelon", hint: "For a hot day" },
    { word: "Banana", hint: "Easy to take along" },
    { word: "Pineapple", hint: "Sweet and a bit sour" },
    { word: "Avocado", hint: "Often seen at brunch" },
    { word: "Strawberry", hint: "Best in season" },
    { word: "Peanut Butter", hint: "Good on bread" },
    { word: "Honey", hint: "Sweet and sticky" },
  ],
  Animals: [
    { word: "Elephant", hint: "Lives in a family group" },
    { word: "Penguin", hint: "A good swimmer" },
    { word: "Kangaroo", hint: "Strong legs" },
    { word: "Giraffe", hint: "Eats only plants" },
    { word: "Dolphin", hint: "Clever and playful" },
    { word: "Octopus", hint: "Smarter than it looks" },
    { word: "Lion", hint: "Rests most of the day" },
    { word: "Tiger", hint: "Likes to be alone" },
    { word: "Polar Bear", hint: "Looks cuter than it is" },
    { word: "Wolf", hint: "Often the bad guy in stories" },
    { word: "Fox", hint: "Sometimes seen near houses" },
    { word: "Rabbit", hint: "Quick and soft" },
    { word: "Squirrel", hint: "Busy all day" },
    { word: "Hedgehog", hint: "Small and careful" },
    { word: "Raccoon", hint: "Active at night" },
    { word: "Beaver", hint: "Lives near water" },
    { word: "Horse", hint: "Has worked with people for ages" },
    { word: "Cow", hint: "Usually seen in a group" },
    { word: "Pig", hint: "Smarter than people think" },
    { word: "Goat", hint: "A good climber" },
    { word: "Dog", hint: "Comes in many sizes" },
    { word: "Cat", hint: "Moves without a sound" },
    { word: "Gorilla", hint: "Strong but mostly calm" },
    { word: "Sloth", hint: "Lives up in the trees" },
    { word: "Koala", hint: "Sleeps a lot" },
    { word: "Panda", hint: "A picky eater" },
    { word: "Zebra", hint: "Stays with the herd" },
    { word: "Hippo", hint: "More dangerous than it looks" },
    { word: "Camel", hint: "Can handle the heat" },
    { word: "Crocodile", hint: "Waits for the right moment" },
    { word: "Snake", hint: "Many people fear it" },
    { word: "Turtle", hint: "Can get very old" },
    { word: "Frog", hint: "Likes wet places" },
    { word: "Shark", hint: "Has a bad reputation" },
    { word: "Whale", hint: "Travels a long way" },
    { word: "Jellyfish", hint: "Better not to touch it" },
    { word: "Owl", hint: "Very good at hunting" },
    { word: "Parrot", hint: "Loud and colorful" },
    { word: "Flamingo", hint: "Stands out in any zoo" },
    { word: "Bat", hint: "Comes out in the dark" },
  ],
  Travel: [
    { word: "Passport", hint: "Check twice that you have it" },
    { word: "Suitcase", hint: "Often too heavy" },
    { word: "Backpack", hint: "Holds more than you think" },
    { word: "Compass", hint: "Useful when you are lost" },
    { word: "Map", hint: "Helps you plan" },
    { word: "Hostel", hint: "You meet other travelers" },
    { word: "Hotel", hint: "You pay by the night" },
    { word: "Airport", hint: "A lot of waiting" },
    { word: "Airplane", hint: "Not much room" },
    { word: "Boarding Pass", hint: "Keep it close" },
    { word: "Window Seat", hint: "Worth asking for" },
    { word: "Jet Lag", hint: "Makes you tired" },
    { word: "Layover", hint: "Nobody looks forward to it" },
    { word: "Customs", hint: "Can take a while" },
    { word: "Travel Pillow", hint: "For a long ride" },
    { word: "Cruise Ship", hint: "Everything in one place" },
    { word: "Ferry", hint: "Shorter than going around" },
    { word: "Train", hint: "Good for looking outside" },
    { word: "Subway", hint: "Busy in the morning" },
    { word: "Taxi", hint: "Door to door" },
    { word: "Road Trip", hint: "Better with friends" },
    { word: "Camping", hint: "Not for everyone" },
    { word: "Beach", hint: "Best in good weather" },
    { word: "Island", hint: "A place to get away" },
    { word: "Sunscreen", hint: "Easy to forget" },
    { word: "Camera", hint: "For the memories" },
    { word: "Souvenir", hint: "Something to bring home" },
    { word: "Postcard", hint: "For somebody at home" },
    { word: "Tour Guide", hint: "Knows the place well" },
    { word: "Honeymoon", hint: "You plan it for months" },
    { word: "Safari", hint: "Get up early for it" },
    { word: "National Park", hint: "Wear good shoes" },
    { word: "Theme Park", hint: "Long lines" },
    { word: "Museum", hint: "Good on a rainy day" },
    { word: "Eiffel Tower", hint: "In a lot of photos" },
    { word: "Pyramids", hint: "Very old" },
    { word: "Statue of Liberty", hint: "A famous landmark" },
    { word: "Grand Canyon", hint: "Better than in the photos" },
    { word: "Great Wall of China", hint: "Took a long time to finish" },
    { word: "Venice", hint: "Very crowded in summer" },
  ],
  Sports: [
    { word: "Basketball", hint: "Being tall helps" },
    { word: "Tennis", hint: "The crowd stays quiet" },
    { word: "Soccer", hint: "Played all over the world" },
    { word: "Football", hint: "A lot of planning" },
    { word: "Baseball", hint: "Takes patience" },
    { word: "Hockey", hint: "It can get rough" },
    { word: "Volleyball", hint: "You need good teammates" },
    { word: "Cricket", hint: "Can take very long" },
    { word: "Rugby", hint: "Dirty clothes" },
    { word: "Golf", hint: "More walking than you think" },
    { word: "Table Tennis", hint: "Fast reactions" },
    { word: "Badminton", hint: "Light on your feet" },
    { word: "Boxing", hint: "One against one" },
    { word: "Wrestling", hint: "Very close contact" },
    { word: "Judo", hint: "Starts with a bow" },
    { word: "Karate", hint: "Takes years to master" },
    { word: "Fencing", hint: "Special clothing needed" },
    { word: "Archery", hint: "A steady hand" },
    { word: "Darts", hint: "Good with friends and a drink" },
    { word: "Bowling", hint: "Fun for a birthday" },
    { word: "Pool", hint: "Angles matter" },
    { word: "Swimming", hint: "Works the whole body" },
    { word: "Diving", hint: "Over in a few seconds" },
    { word: "Surfing", hint: "Wait for the right moment" },
    { word: "Sailing", hint: "Depends on the weather" },
    { word: "Rowing", hint: "A strong back" },
    { word: "Water Polo", hint: "Harder than it looks" },
    { word: "Skiing", hint: "Often a vacation" },
    { word: "Snowboarding", hint: "Falling is part of it" },
    { word: "Figure Skating", hint: "Judges decide" },
    { word: "Curling", hint: "Slow but tense" },
    { word: "Bobsled", hint: "Every hundredth counts" },
    { word: "Gymnastics", hint: "Most start very young" },
    { word: "Marathon", hint: "Mostly in your head" },
    { word: "Pole Vault", hint: "All about technique" },
    { word: "Weightlifting", hint: "Short and intense" },
    { word: "Cycling", hint: "Strong legs" },
    { word: "Skateboarding", hint: "Popular with teenagers" },
    { word: "Rock Climbing", hint: "Think before you move" },
    { word: "Formula 1", hint: "Loud and expensive" },
  ],
  Movies: [
    { word: "Titanic", hint: "Based on something real" },
    { word: "Jaws", hint: "An older thriller" },
    { word: "Star Wars", hint: "A huge fan base" },
    { word: "Jurassic Park", hint: "Science goes too far" },
    { word: "The Matrix", hint: "Makes you question things" },
    { word: "The Lion King", hint: "Songs everyone knows" },
    { word: "Toy Story", hint: "Not only for kids" },
    { word: "Finding Nemo", hint: "A long search" },
    { word: "Frozen", hint: "Kids watch it again and again" },
    { word: "Shrek", hint: "A grumpy hero" },
    { word: "Avatar", hint: "Famous for how it looks" },
    { word: "Inception", hint: "You may need to watch it twice" },
    { word: "Gladiator", hint: "About revenge" },
    { word: "Rocky", hint: "An underdog" },
    { word: "Forrest Gump", hint: "Covers many years" },
    { word: "Home Alone", hint: "A kid is the hero" },
    { word: "Back to the Future", hint: "A classic from the 1980s" },
    { word: "Ghostbusters", hint: "Funny and a little scary" },
    { word: "E.T.", hint: "An unusual friendship" },
    { word: "The Godfather", hint: "All about family" },
    { word: "The Dark Knight", hint: "Remembered for its villain" },
    { word: "Spider-Man", hint: "Played by several actors" },
    { word: "The Avengers", hint: "Many stars in one movie" },
    { word: "Harry Potter", hint: "Started as a book" },
    { word: "The Lord of the Rings", hint: "Very long" },
    { word: "Pirates of the Caribbean", hint: "An adventure with jokes" },
    { word: "Indiana Jones", hint: "A hunt for something valuable" },
    { word: "James Bond", hint: "Travels all over the world" },
    { word: "Mission: Impossible", hint: "Famous for its stunts" },
    { word: "Top Gun", hint: "The sequel took decades" },
    { word: "Fast & Furious", hint: "Lots of sequels" },
    { word: "The Hunger Games", hint: "A fight to survive" },
    { word: "Twilight", hint: "Teenagers loved it" },
    { word: "Barbie", hint: "Everyone talked about it" },
    { word: "Oppenheimer", hint: "Won many awards" },
    { word: "Interstellar", hint: "Bring tissues" },
    { word: "King Kong", hint: "Made more than once" },
    { word: "The Terminator", hint: "Somebody is being chased" },
    { word: "Ratatouille", hint: "A surprising talent" },
    { word: "Up", hint: "An unlikely pair" },
  ],
  "NBA Players": [
    { word: "LeBron James", hint: "Famous before the draft" },
    { word: "Stephen Curry", hint: "Not as tall as most stars" },
    { word: "Kevin Durant", hint: "Changed teams as a star" },
    { word: "Giannis Antetokounmpo", hint: "Born outside the United States" },
    { word: "Nikola Jokić", hint: "A big man who can pass" },
    { word: "Luka Dončić", hint: "Traded as a star" },
    { word: "Shai Gilgeous-Alexander", hint: "Good from midrange" },
    { word: "Victor Wembanyama", hint: "A first overall pick" },
    { word: "Anthony Edwards", hint: "Loves to attack the rim" },
    { word: "Jayson Tatum", hint: "Won a title in his twenties" },
    { word: "Jaylen Brown", hint: "A wing who plays both ends" },
    { word: "Jalen Brunson", hint: "Left-handed" },
    { word: "Cade Cunningham", hint: "A tall guard who runs the offense" },
    { word: "Tyrese Maxey", hint: "Very quick" },
    { word: "Donovan Mitchell", hint: "A guard who can score 50" },
    { word: "Devin Booker", hint: "Known for his jump shot" },
    { word: "Ja Morant", hint: "Famous for his dunks" },
    { word: "Zion Williamson", hint: "Hard to stop near the basket" },
    { word: "Trae Young", hint: "Shoots from very far out" },
    { word: "LaMelo Ball", hint: "A former Rookie of the Year" },
    { word: "Joel Embiid", hint: "A former MVP" },
    { word: "Anthony Davis", hint: "Blocks a lot of shots" },
    { word: "Damian Lillard", hint: "Dangerous in the last minute" },
    { word: "Jimmy Butler", hint: "Better in the playoffs" },
    { word: "Kawhi Leonard", hint: "Does not say much" },
    { word: "James Harden", hint: "Gets a lot of free throws" },
    { word: "Russell Westbrook", hint: "Plays with a lot of energy" },
    { word: "Kyrie Irving", hint: "Great with the ball in his hands" },
    { word: "Klay Thompson", hint: "A dangerous shooter" },
    { word: "Draymond Green", hint: "Likes to talk" },
    { word: "Chris Paul", hint: "A classic point guard" },
    { word: "Paul George", hint: "A tall wing who can shoot" },
    { word: "Bam Adebayo", hint: "Can guard almost anyone" },
    { word: "Tyrese Haliburton", hint: "Looks for the pass" },
    { word: "Paolo Banchero", hint: "Big and good with the ball" },
    { word: "Jalen Williams", hint: "Won a title early in his career" },
    { word: "Chet Holmgren", hint: "Very tall and thin" },
    { word: "Jamal Murray", hint: "Plays his best in big games" },
    { word: "Karl-Anthony Towns", hint: "A big man who can shoot" },
    { word: "Rudy Gobert", hint: "Defense comes first" },
    { word: "Domantas Sabonis", hint: "Always near the rebound" },
    { word: "Alperen Şengün", hint: "Good moves near the basket" },
    { word: "Jalen Green", hint: "A quick first step" },
    { word: "Scottie Barnes", hint: "Does a bit of everything" },
    { word: "De'Aaron Fox", hint: "Hard to catch on the break" },
    { word: "Derrick White", hint: "A guard who defends" },
    { word: "Austin Reaves", hint: "Not a big name on draft night" },
    { word: "Franz Wagner", hint: "A forward who drives" },
    { word: "Cooper Flagg", hint: "Famous as a teenager" },
    { word: "Darius Garland", hint: "A smaller guard" },
    { word: "Michael Jordan", hint: "More than one title" },
    { word: "Kobe Bryant", hint: "Took the hard shots" },
    { word: "Shaquille O'Neal", hint: "Big even for this league" },
    { word: "Magic Johnson", hint: "A star of the 1980s" },
    { word: "Larry Bird", hint: "Could score and pass" },
    { word: "Kareem Abdul-Jabbar", hint: "Played for a very long time" },
    { word: "Wilt Chamberlain", hint: "From a very different era" },
    { word: "Bill Russell", hint: "Played before the three-point line" },
    { word: "Tim Duncan", hint: "One team for his whole career" },
    { word: "Dirk Nowitzki", hint: "Loyal to one city" },
    { word: "Dwyane Wade", hint: "A shooting guard with a ring" },
    { word: "Allen Iverson", hint: "Led the league in scoring" },
    { word: "Vince Carter", hint: "In many highlight videos" },
    { word: "Tracy McGrady", hint: "A scorer from the 2000s" },
    { word: "Yao Ming", hint: "Fans loved him" },
    { word: "Hakeem Olajuwon", hint: "A star center of the 1990s" },
    { word: "Charles Barkley", hint: "Never won a title" },
    { word: "Dennis Rodman", hint: "Did the dirty work" },
    { word: "Scottie Pippen", hint: "Part of a famous duo" },
    { word: "Kevin Garnett", hint: "Full of emotion" },
    { word: "Paul Pierce", hint: "Once a Finals MVP" },
    { word: "Ray Allen", hint: "A smooth jump shot" },
    { word: "Steve Nash", hint: "Won MVP as a guard" },
    { word: "Jason Kidd", hint: "Coached after playing" },
    { word: "Carmelo Anthony", hint: "Could score from anywhere" },
    { word: "Derrick Rose", hint: "Injuries changed his career" },
    { word: "Blake Griffin", hint: "Jumped higher than most" },
    { word: "Dwight Howard", hint: "A very athletic center" },
    { word: "Tony Parker", hint: "Played for a great coach" },
    { word: "Manu Ginóbili", hint: "Won gold at the Olympics" },
    { word: "Pau Gasol", hint: "A skilled big man" },
    { word: "Marc Gasol", hint: "A European big man" },
    { word: "Chris Bosh", hint: "Part of a big three" },
    { word: "Reggie Miller", hint: "Booed in other arenas" },
    { word: "Patrick Ewing", hint: "A big name of the 1990s" },
    { word: "David Robinson", hint: "Had a great teammate" },
    { word: "John Stockton", hint: "Let others do the scoring" },
    { word: "Karl Malone", hint: "Strong and rarely injured" },
    { word: "Isiah Thomas", hint: "A tough leader" },
    { word: "Julius Erving", hint: "Spent a lot of time in the air" },
    { word: "Oscar Robertson", hint: "Filled the whole stat sheet" },
    { word: "Jerry West", hint: "A legend from long ago" },
    { word: "Moses Malone", hint: "A big man of the past" },
    { word: "Dominique Wilkins", hint: "A forward who loved to dunk" },
    { word: "Clyde Drexler", hint: "Fast on the break" },
    { word: "Steve Kerr", hint: "Not the star of his team" },
    { word: "Jeremy Lin", hint: "Remembered for one special run" },
    { word: "Rajon Rondo", hint: "Sees passes others miss" },
    { word: "Ben Wallace", hint: "Not known for scoring" },
    { word: "Dikembe Mutombo", hint: "Hard to score against" },
  ],
  "CS:GO": [
    { word: "Dust II", hint: "A classic map" },
    { word: "Mirage", hint: "Comes up very often" },
    { word: "Inferno", hint: "A map with tight corners" },
    { word: "Nuke", hint: "Not everyone likes this map" },
    { word: "Overpass", hint: "A large map" },
    { word: "Vertigo", hint: "Some players always skip it" },
    { word: "Ancient", hint: "Not one of the oldest maps" },
    { word: "Anubis", hint: "A map with water" },
    { word: "AK-47", hint: "Almost everyone buys it" },
    { word: "M4A1-S", hint: "Only for one side" },
    { word: "AWP", hint: "Not for every round" },
    { word: "Desert Eagle", hint: "Hard to control" },
    { word: "Glock", hint: "You get it for free" },
    { word: "P90", hint: "Popular with beginners" },
    { word: "Negev", hint: "Rare in serious games" },
    { word: "Zeus", hint: "Very short range" },
    { word: "Knife", hint: "Everyone has one" },
    { word: "Flashbang", hint: "Can hurt your own team" },
    { word: "Smoke Grenade", hint: "Buys you time" },
    { word: "Molotov", hint: "Makes people move" },
    { word: "Decoy", hint: "Cheap and often ignored" },
    { word: "Defuse Kit", hint: "Good to have at the end" },
    { word: "C4", hint: "One player has it" },
    { word: "Kevlar", hint: "You notice when it is missing" },
    { word: "Bombsite", hint: "Where many fights happen" },
    { word: "Clutch", hint: "Everyone is watching you" },
    { word: "Ace", hint: "Does not happen often" },
    { word: "Headshot", hint: "Everyone aims for it" },
    { word: "Wallbang", hint: "You need to know the map" },
    { word: "Spray Control", hint: "Takes hours of practice" },
    { word: "Crosshair", hint: "A matter of taste" },
    { word: "Bunny Hop", hint: "Hard to learn" },
    { word: "Rush B", hint: "No time to think" },
    { word: "Eco Round", hint: "Think about the next one" },
    { word: "Force Buy", hint: "A risk with your money" },
    { word: "Ninja Defuse", hint: "Nerves and luck" },
    { word: "Entry Fragger", hint: "Somebody has to do it" },
    { word: "Global Elite", hint: "Few players get there" },
    { word: "Weapon Skin", hint: "Costs real money" },
    { word: "Weapon Case", hint: "Mostly a disappointment" },
  ],
};

const customDialog = document.getElementById("customDialog");
const progress = document.getElementById("progress");
const answer = document.getElementById("answer");
const icons = {
  random: "random",
  Food: "food",
  Animals: "animals",
  Travel: "travel",
  Sports: "sports",
  Movies: "movies",
  "NBA Players": "nba",
  "CS:GO": "csgo",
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
  editingCategory: "",
  cardShownAt: 0,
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

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY)) || {};
    if (Number.isInteger(saved.players) && saved.players >= 3 && saved.players <= 12) {
      playerCountInput.value = saved.players;
    }
    if (Number.isInteger(saved.imposters) && saved.imposters >= 1 && saved.imposters <= 3) {
      imposterCountInput.value = saved.imposters;
    }
    if (typeof saved.category === "string") state.selection = saved.category;
    if (typeof saved.showCategory === "boolean") categoryToggle.checked = saved.showCategory;
    if (typeof saved.showHint === "boolean") hintToggle.checked = saved.showHint;
    if (typeof saved.customEnabled === "boolean") customCategoryToggle.checked = saved.customEnabled;
  } catch (error) {
    console.warn("[Debug] Failed loading settings:", error);
  }
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({
      players: Number(playerCountInput.value),
      imposters: Number(imposterCountInput.value),
      category: state.selection,
      showCategory: categoryToggle.checked,
      showHint: hintToggle.checked,
      customEnabled: customCategoryToggle.checked,
    }));
  } catch (error) {
    console.warn("[Debug] Failed saving settings:", error);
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
  saveSettings();
}

function refreshCategoryOptions(selected = state.selection) {
  const names = ["random", ...Object.keys(getCategoryBank())];
  categorySelect.replaceChildren();
  for (const name of names) {
    const button = document.createElement("button");
    button.className = "tile";
    button.value = name;
    const image = Object.hasOwn(icons, name) ? icons[name] : "custom";
    const art = new Image();
    art.src = "icons/" + image + ".svg?v=4";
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
  saveSettings();
}

function tokenizeByDelimitersWithQuotes(rawText) {
  const tokens = [];
  let currentToken = "";
  let quoteChar = "";
  const text = String(rawText || "").replace(/[\u201c\u201d]/g, '"');
  // With commas or line breaks in the text, spaces belong to the words.
  const delimiters = /[,;\n]/.test(text.replace(/"[^"]*"/g, "")) ? /[,;\n]/ : /[\s,;]/;

  for (const char of text) {
    const isQuote = char === '"' || char === "'";
    const isDelimiter = delimiters.test(char);

    if (isQuote) {
      if (!quoteChar && !currentToken.trim()) {
        quoteChar = char;
        currentToken = "";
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
  state.editingCategory = "";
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

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.dataset.editCategory = categoryName;
    editButton.textContent = "Edit";

    row.appendChild(info);
    row.appendChild(editButton);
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
    candidates = entries.filter((entry) => entry.word !== state.word);
    if (candidates.length === 0) candidates = entries;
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
  state.cardShownAt = performance.now();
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
  // Both roles use the same colors and the same rows, so a glance from the side gives nothing away.
  roleHeadline.textContent = !isImposter
    ? "You are a Crewmate"
    : state.imposterCount === 1 ? "You are the Imposter" : "You are an Imposter";
  addDetail("Secret word", isImposter ? "Unknown" : state.word, "secret-word-value");
  if (state.showCategoryToImposter) addDetail("Category", state.category);
  if (state.showHintToImposter && state.hint) addDetail("Hint", state.hint);
  const lastPlayer = state.currentPlayer === state.playerCount;
  document.getElementById("handoff").textContent = lastPlayer
    ? "Read it, then hide it."
    : "Read it, hide it, pass the phone.";
  hideButton.textContent = lastPlayer ? "Hide and finish" : "Hide and pass";
  showCard(revealView);
}

function hideRole() {
  clearRole();
  if (state.currentPlayer === state.playerCount) {
    roundStatus.textContent = "Discussion";
    document.getElementById("firstPlayer").textContent =
      `Player ${1 + Math.floor(Math.random() * state.playerCount)} starts`;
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
  if (state.editingCategory) delete categories[state.editingCategory];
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

function editCustomCategory(name) {
  state.editingCategory = name;
  state.draftEntries = state.customCategories[name].slice();
  customCategoryNameInput.value = name;
  wordEntryInput.value = "";
  renderDraftEntries();
  setMessage("");
  customDialog.scrollTo(0, 0);
}

function deleteCustomCategory(name) {
  if (state.editingCategory === name) state.editingCategory = "";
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

  categoryToggle.addEventListener("change", saveSettings);
  hintToggle.addEventListener("change", saveSettings);
  customCategoryToggle.addEventListener("change", updateCustomCategoryVisibility);

  // A double tap must not skip a card or show the next player's role.
  gameScreen.addEventListener("click", (event) => {
    if (performance.now() - state.cardShownAt < TAP_GUARD_MS) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);

  // Leaving the app or locking the phone hides an open role.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !gameScreen.hidden && !revealView.hidden) {
      clearRole();
      showCard(hiddenView);
    }
  });
  resetWordsButton.addEventListener("click", resetUsedWords);

  answer.addEventListener("toggle", () => {
    const players = state.imposterIndices.map(n => "Player " + n).join(", ");
    answer.querySelector("summary").textContent = answer.open ? "Hide answer" : "Reveal the answer";
    answer.querySelector("p").textContent = answer.open
      ? `Secret word: ${state.word}\n${state.imposterCount === 1 ? "Imposter" : "Imposters"}: ${players}`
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
    const editButton = target ? target.closest("button[data-edit-category]") : null;
    if (editButton) {
      editCustomCategory(editButton.dataset.editCategory);
      return;
    }

    const deleteButton = target ? target.closest("button[data-delete-category]") : null;
    if (!deleteButton) {
      return;
    }

    if (!deleteButton.dataset.armed) {
      deleteButton.dataset.armed = "true";
      deleteButton.textContent = "Tap again";
      setTimeout(() => {
        delete deleteButton.dataset.armed;
        deleteButton.textContent = "Delete";
      }, 3000);
      return;
    }

    deleteCustomCategory(deleteButton.dataset.deleteCategory);
  });
}

loadSettings();
setupDialogs();
setupCounters();
renderDraftEntries();
renderCustomCategoryList();
updateCustomCategoryVisibility();
attachHandlers();
