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
    { word: "Pizza", hint: "Best shared, often delivered" },
    { word: "Sushi", hint: "Small, neat and often raw" },
    { word: "Taco", hint: "Eat it with a tilted head" },
    { word: "Pancakes", hint: "A lazy weekend morning" },
    { word: "Guacamole", hint: "Green and gone fast at parties" },
    { word: "Burger", hint: "Two hands and a napkin" },
    { word: "Spaghetti", hint: "Hard to eat neatly" },
    { word: "Lasagna", hint: "Built in layers" },
    { word: "Ramen", hint: "Slurping is allowed" },
    { word: "Burrito", hint: "Everything wrapped up" },
    { word: "Hot Dog", hint: "Sold at the ballpark" },
    { word: "French Fries", hint: "A side that gets stolen" },
    { word: "Grilled Cheese", hint: "Goes well with tomato soup" },
    { word: "Mac and Cheese", hint: "A favorite with kids" },
    { word: "Fried Chicken", hint: "Comes in a bucket" },
    { word: "Steak", hint: "How do you want it cooked?" },
    { word: "Meatballs", hint: "Round and often in sauce" },
    { word: "Dumplings", hint: "Steamed or fried little pockets" },
    { word: "Curry", hint: "Can be mild or very hot" },
    { word: "Kebab", hint: "Late night street food" },
    { word: "Omelet", hint: "Folded in a pan" },
    { word: "Bacon", hint: "You can smell it from bed" },
    { word: "Waffles", hint: "Made in a special iron" },
    { word: "Croissant", hint: "Flaky and leaves crumbs" },
    { word: "Bagel", hint: "Boiled before it is baked" },
    { word: "Pretzel", hint: "Twisted and salty" },
    { word: "Donut", hint: "Often comes by the dozen" },
    { word: "Cheesecake", hint: "A rich dessert with a crumb base" },
    { word: "Ice Cream", hint: "Eat it quickly in summer" },
    { word: "Chocolate", hint: "A classic gift" },
    { word: "Brownie", hint: "Corner piece or middle piece?" },
    { word: "Popcorn", hint: "Loud while it cooks" },
    { word: "Salad", hint: "The healthy choice" },
    { word: "Watermelon", hint: "Heavy, sweet and full of water" },
    { word: "Banana", hint: "Comes in its own wrapper" },
    { word: "Pineapple", hint: "Spiky on the outside" },
    { word: "Avocado", hint: "Ripe for about one day" },
    { word: "Strawberry", hint: "Red with seeds on the outside" },
    { word: "Peanut Butter", hint: "Sticks to the roof of your mouth" },
    { word: "Honey", hint: "Sweet and never really goes bad" },
  ],
  Animals: [
    { word: "Elephant", hint: "Said to have a great memory" },
    { word: "Penguin", hint: "Dressed for a formal dinner" },
    { word: "Kangaroo", hint: "A strong pair of legs" },
    { word: "Giraffe", hint: "Gets the leaves nobody else can" },
    { word: "Dolphin", hint: "Clever and playful" },
    { word: "Octopus", hint: "A master of escape" },
    { word: "Lion", hint: "Lives in a pride" },
    { word: "Tiger", hint: "No two have the same pattern" },
    { word: "Polar Bear", hint: "At home in the far north" },
    { word: "Wolf", hint: "Better in a pack" },
    { word: "Fox", hint: "Known for being sly" },
    { word: "Rabbit", hint: "Quick, soft and big ears" },
    { word: "Squirrel", hint: "Saves food for later" },
    { word: "Hedgehog", hint: "Rolls up when scared" },
    { word: "Raccoon", hint: "Goes through your trash" },
    { word: "Beaver", hint: "A builder with big teeth" },
    { word: "Horse", hint: "Sleeps standing up" },
    { word: "Cow", hint: "Spends all day chewing" },
    { word: "Pig", hint: "Smarter than people think" },
    { word: "Goat", hint: "Will eat almost anything" },
    { word: "Dog", hint: "Always happy to see you" },
    { word: "Cat", hint: "Does what it wants" },
    { word: "Gorilla", hint: "Huge, strong and mostly calm" },
    { word: "Sloth", hint: "Never in a hurry" },
    { word: "Koala", hint: "Sleeps most of the day" },
    { word: "Panda", hint: "A picky eater from China" },
    { word: "Zebra", hint: "Stands out in a herd of horses" },
    { word: "Hippo", hint: "More dangerous than it looks" },
    { word: "Camel", hint: "Made for long dry trips" },
    { word: "Crocodile", hint: "Looks like a floating log" },
    { word: "Snake", hint: "Sheds its skin" },
    { word: "Turtle", hint: "Always at home" },
    { word: "Frog", hint: "Starts life looking very different" },
    { word: "Shark", hint: "Has its own scary music" },
    { word: "Whale", hint: "Comes up for air" },
    { word: "Jellyfish", hint: "No brain and no bones" },
    { word: "Owl", hint: "Awake at night" },
    { word: "Parrot", hint: "Repeats what you say" },
    { word: "Flamingo", hint: "Gets its color from its food" },
    { word: "Bat", hint: "Sleeps upside down" },
  ],
  Travel: [
    { word: "Passport", hint: "Nobody likes the photo" },
    { word: "Suitcase", hint: "Always too heavy on the way home" },
    { word: "Backpack", hint: "Everything you need on your shoulders" },
    { word: "Compass", hint: "Useful when you are lost" },
    { word: "Map", hint: "Hard to fold back up" },
    { word: "Hostel", hint: "Cheap and social" },
    { word: "Hotel", hint: "Fresh towels every day" },
    { word: "Airport", hint: "Arrive early, then wait" },
    { word: "Airplane", hint: "Small windows and small meals" },
    { word: "Boarding Pass", hint: "You need it at the gate" },
    { word: "Window Seat", hint: "Great view, hard to get out" },
    { word: "Jet Lag", hint: "Wide awake at the wrong time" },
    { word: "Layover", hint: "Stuck between two places" },
    { word: "Customs", hint: "Anything to declare?" },
    { word: "Travel Pillow", hint: "Worn around the neck" },
    { word: "Cruise Ship", hint: "A floating vacation" },
    { word: "Ferry", hint: "Takes your car across" },
    { word: "Train", hint: "Runs on a schedule" },
    { word: "Subway", hint: "A city under the city" },
    { word: "Taxi", hint: "The meter is running" },
    { word: "Road Trip", hint: "Snacks, music and many hours" },
    { word: "Camping", hint: "A night under the stars" },
    { word: "Beach", hint: "You bring some of it home by accident" },
    { word: "Island", hint: "Water on every side" },
    { word: "Sunscreen", hint: "You always miss a spot" },
    { word: "Camera", hint: "Proof that you were there" },
    { word: "Souvenir", hint: "A small thing for the shelf" },
    { word: "Postcard", hint: "Often arrives after you do" },
    { word: "Tour Guide", hint: "Follow the raised umbrella" },
    { word: "Honeymoon", hint: "A trip for two" },
    { word: "Safari", hint: "Look, but stay in the car" },
    { word: "National Park", hint: "Hiking trails and rangers" },
    { word: "Theme Park", hint: "Long lines for short thrills" },
    { word: "Museum", hint: "Please do not touch" },
    { word: "Eiffel Tower", hint: "Meant to stand for only 20 years" },
    { word: "Pyramids", hint: "Very old and very pointy" },
    { word: "Statue of Liberty", hint: "A gift that arrived in pieces" },
    { word: "Grand Canyon", hint: "Carved by a river" },
    { word: "Great Wall of China", hint: "Thousands of miles long" },
    { word: "Venice", hint: "Boats instead of cars" },
  ],
  Sports: [
    { word: "Basketball", hint: "Being tall helps" },
    { word: "Tennis", hint: "Love means nothing here" },
    { word: "Soccer", hint: "Ninety minutes, plus a bit" },
    { word: "Football", hint: "Four tries to move ten yards" },
    { word: "Baseball", hint: "Three strikes" },
    { word: "Hockey", hint: "Missing teeth are common" },
    { word: "Volleyball", hint: "Three touches per side" },
    { word: "Cricket", hint: "One match can last five days" },
    { word: "Rugby", hint: "Only pass backward" },
    { word: "Golf", hint: "The lowest score wins" },
    { word: "Table Tennis", hint: "Fast, light and played indoors" },
    { word: "Badminton", hint: "There is no ball" },
    { word: "Boxing", hint: "Rounds and a bell" },
    { word: "Wrestling", hint: "Pin your opponent" },
    { word: "Judo", hint: "Throws and colored belts" },
    { word: "Karate", hint: "Kicks, strikes and colored belts" },
    { word: "Fencing", hint: "Masks and very quick feet" },
    { word: "Archery", hint: "Aim for the middle" },
    { word: "Darts", hint: "Often played in a bar" },
    { word: "Bowling", hint: "Rented shoes" },
    { word: "Pool", hint: "Leave the black one for last" },
    { word: "Swimming", hint: "Stay in your lane" },
    { word: "Diving", hint: "A small splash is best" },
    { word: "Surfing", hint: "Waiting for the right one" },
    { word: "Sailing", hint: "You need some wind" },
    { word: "Rowing", hint: "A team facing backward" },
    { word: "Water Polo", hint: "You cannot touch the bottom" },
    { word: "Skiing", hint: "Two of them, all downhill" },
    { word: "Snowboarding", hint: "Both feet strapped in" },
    { word: "Figure Skating", hint: "Spins, jumps and music" },
    { word: "Curling", hint: "Players sweep the floor" },
    { word: "Bobsled", hint: "Push, then jump in" },
    { word: "Gymnastics", hint: "Stick the landing" },
    { word: "Marathon", hint: "26.2 miles" },
    { word: "Pole Vault", hint: "Up and over with some help" },
    { word: "Weightlifting", hint: "Chalk on your hands" },
    { word: "Cycling", hint: "Three weeks around France" },
    { word: "Skateboarding", hint: "Tricks, rails and ramps" },
    { word: "Rock Climbing", hint: "Do not look down" },
    { word: "Formula 1", hint: "Tires changed in seconds" },
  ],
  Movies: [
    { word: "Titanic", hint: "There was room for two" },
    { word: "Jaws", hint: "Stay out of the water" },
    { word: "Star Wars", hint: "A family drama in space" },
    { word: "Jurassic Park", hint: "Bringing them back was a mistake" },
    { word: "The Matrix", hint: "Two pills to choose from" },
    { word: "The Lion King", hint: "Hamlet with fur" },
    { word: "Toy Story", hint: "They move when you leave" },
    { word: "Finding Nemo", hint: "A father crosses the ocean" },
    { word: "Frozen", hint: "Two sisters and a cold winter" },
    { word: "Shrek", hint: "Get out of his swamp" },
    { word: "Avatar", hint: "Tall, blue and far from Earth" },
    { word: "Inception", hint: "How deep can you go?" },
    { word: "Gladiator", hint: "Are you not entertained?" },
    { word: "Rocky", hint: "A boxer runs up the stairs" },
    { word: "Forrest Gump", hint: "A long talk on a bench" },
    { word: "Home Alone", hint: "A family forgets someone" },
    { word: "Back to the Future", hint: "A very special car" },
    { word: "Ghostbusters", hint: "Who you gonna call?" },
    { word: "E.T.", hint: "A visitor wants to phone home" },
    { word: "The Godfather", hint: "An offer you cannot refuse" },
    { word: "The Dark Knight", hint: "Why so serious?" },
    { word: "Spider-Man", hint: "Great power, great responsibility" },
    { word: "The Avengers", hint: "A whole team of heroes" },
    { word: "Harry Potter", hint: "A school with moving stairs" },
    { word: "The Lord of the Rings", hint: "A long walk to a volcano" },
    { word: "Pirates of the Caribbean", hint: "Based on a theme park ride" },
    { word: "Indiana Jones", hint: "A professor who hates snakes" },
    { word: "James Bond", hint: "Shaken, not stirred" },
    { word: "Mission: Impossible", hint: "This message will self-destruct" },
    { word: "Top Gun", hint: "The need for speed" },
    { word: "Fast & Furious", hint: "Cars and family" },
    { word: "The Hunger Games", hint: "A teenager volunteers" },
    { word: "Twilight", hint: "Team Edward or Team Jacob?" },
    { word: "Barbie", hint: "A very pink summer hit" },
    { word: "Oppenheimer", hint: "Three hours about a scientist" },
    { word: "Interstellar", hint: "One hour there is years at home" },
    { word: "King Kong", hint: "A big fan of tall buildings" },
    { word: "The Terminator", hint: "He said he would be back" },
    { word: "Ratatouille", hint: "A tiny chef in Paris" },
    { word: "Up", hint: "A house takes off" },
  ],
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
    { word: "Tyrese Maxey", hint: "A speedy guard drafted by Philadelphia" },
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
    { word: "Franz Wagner", hint: "A German forward drafted by Orlando" },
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
  "CS:GO": [
    { word: "Dust II", hint: "The map everyone knows" },
    { word: "Mirage", hint: "A map set in Morocco" },
    { word: "Inferno", hint: "A map with a banana" },
    { word: "Nuke", hint: "One bombsite above the other" },
    { word: "Overpass", hint: "A map set in Berlin" },
    { word: "Vertigo", hint: "Do not fall off this map" },
    { word: "Ancient", hint: "A map with jungle ruins" },
    { word: "Anubis", hint: "A map set in Egypt" },
    { word: "AK-47", hint: "One tap is enough" },
    { word: "M4A1-S", hint: "The quiet choice for defenders" },
    { word: "AWP", hint: "One shot and very expensive" },
    { word: "Desert Eagle", hint: "A pistol with a big punch" },
    { word: "Glock", hint: "Terrorists start with it" },
    { word: "P90", hint: "Fifty bullets and no aim needed" },
    { word: "Negev", hint: "Endless bullets" },
    { word: "Zeus", hint: "Close range and embarrassing" },
    { word: "Knife", hint: "You run faster with it out" },
    { word: "Flashbang", hint: "Turn away" },
    { word: "Smoke Grenade", hint: "Blocks the view" },
    { word: "Molotov", hint: "Makes people leave a corner" },
    { word: "Decoy", hint: "Sounds like a gun" },
    { word: "Defuse Kit", hint: "Saves five seconds" },
    { word: "C4", hint: "Somebody has to carry it" },
    { word: "Kevlar", hint: "Buy it before the fight" },
    { word: "Bombsite", hint: "There are two on most maps" },
    { word: "Clutch", hint: "Everyone is watching you" },
    { word: "Ace", hint: "All five" },
    { word: "Headshot", hint: "The fastest way to win a duel" },
    { word: "Wallbang", hint: "Cover does not always help" },
    { word: "Spray Control", hint: "Pull down" },
    { word: "Crosshair", hint: "Everyone sets up their own" },
    { word: "Bunny Hop", hint: "Faster than running" },
    { word: "Rush B", hint: "A plan without a plan" },
    { word: "Eco Round", hint: "Save your money" },
    { word: "Force Buy", hint: "Spend it all anyway" },
    { word: "Ninja Defuse", hint: "Nobody saw you do it" },
    { word: "Entry Fragger", hint: "First one through the door" },
    { word: "Global Elite", hint: "The top rank" },
    { word: "Weapon Skin", hint: "Pretty, pricey and no help at all" },
    { word: "Weapon Case", hint: "You need a key" },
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
