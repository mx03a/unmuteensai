const messages = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const title = document.getElementById("conversationTitle");
const status = document.getElementById("conversationStatus");
const panel = document.getElementById("personalityPanel");
const backdrop = document.getElementById("backdrop");
const sidebar = document.querySelector(".sidebar");
const languageSelect = document.getElementById("languageSelect");
const chatContainer = document.querySelector(".chat");
const conversationList = document.getElementById("conversationList");
const conversationSearch = document.getElementById("conversationSearch");
const conversationSort = document.getElementById("conversationSort");
const attachmentInput = document.getElementById("attachmentInput");
const interactionNotice = document.getElementById("interactionNotice");
const inboxNav = document.getElementById("inboxNav");
const musicNav = document.getElementById("musicNav");
const diaryNav = document.getElementById("diaryNav");
const moodNav = document.getElementById("moodNav");
const musicView = document.getElementById("musicView");
const diaryView = document.getElementById("diaryView");
const moodView = document.getElementById("moodView");
const inboxTheme = document.getElementById("inboxTheme");
const appShell = document.querySelector(".app-shell");
const musicForm = document.getElementById("musicForm");
const moodInput = document.getElementById("moodInput");
const genreSelect = document.getElementById("genreSelect");
const musicResults = document.getElementById("musicResults");
const diaryForm = document.getElementById("diaryForm");
const diaryFeeling = document.getElementById("diaryFeeling");
const diaryText = document.getElementById("diaryText");
const diaryHistory = document.getElementById("diaryHistory");
const moodForm = document.getElementById("moodForm");
const moodFeeling = document.getElementById("moodFeeling");
const moodEnergy = document.getElementById("moodEnergy");
const moodStress = document.getElementById("moodStress");
const moodNote = document.getElementById("moodNote");
const moodHistory = document.getElementById("moodHistory");
const chatPrivacyNote = document.getElementById("chatPrivacyNote");
const emojiButton = document.getElementById("emojiButton");
const emojiPicker = document.getElementById("emojiPicker");
const emojiSearch = document.getElementById("emojiSearch");
const emojiTone = document.getElementById("emojiTone");
const emojiCategoriesElement = document.getElementById("emojiCategories");
const emojiGrid = document.getElementById("emojiGrid");
const accountButton = document.getElementById("accountButton");
const accountDialog = document.getElementById("accountDialog");
const accountForm = document.getElementById("accountForm");
const accountTitle = document.getElementById("accountTitle");
const accountMessage = document.getElementById("accountMessage");
const accountEmail = document.getElementById("accountEmail");
const accountEmailLabel = document.getElementById("accountEmailLabel");
const accountPassword = document.getElementById("accountPassword");
const accountPasswordLabel = document.getElementById("accountPasswordLabel");
const accountSubmit = document.getElementById("accountSubmit");
const accountModeToggle = document.getElementById("accountModeToggle");
const accountUsageElement = document.getElementById("accountUsage");
const accountSignOut = document.getElementById("accountSignOut");

let personality = "Grounded";
let language = languageSelect.value;
let topic = "School";
let selectedAttachment = null;
let noticeTimeout;
let activeEmojiCategory = "smileys";
let recentEmojis = [];
let chatBusy = false;
let accountSession = null;
let accountMode = "signin";
let accountUsage = null;
let accountBusy = false;

const publicConfig = window.UNMUTEENS_CONFIG ?? {};
const chatApiUrl = typeof publicConfig.chatApiUrl === "string" ? publicConfig.chatApiUrl.trim().replace(/\/+$/, "") : "";
const supabaseUrl = typeof publicConfig.supabaseUrl === "string" ? publicConfig.supabaseUrl.trim().replace(/\/+$/, "") : "";
const supabaseAnonKey = typeof publicConfig.supabaseAnonKey === "string" ? publicConfig.supabaseAnonKey.trim() : "";
const hasAccountConfig = Boolean(chatApiUrl && supabaseUrl && supabaseAnonKey);
const hasPartialAccountConfig = Boolean(chatApiUrl || supabaseUrl || supabaseAnonKey);
const accountStorageKey = "unmuteens-account-session";
chatPrivacyNote.textContent = hasAccountConfig
  ? "Messages and attached photos go to Cloudflare AI for replies and aren’t saved in this app’s server database. Avoid identifying details."
  : "Offline demo · messages stay in this browser session. Connect AI services for real conversations.";

const emojiCategories = [
  {
    id: "smileys",
    label: "Smileys",
    icon: "😀",
    items: [
      ["😀", "grinning face"], ["😃", "smiling face with big eyes"], ["😄", "smiling face"], ["😁", "beaming face"], ["😆", "grinning squinting face"], ["😅", "smiling face with sweat"], ["🤣", "rolling on the floor laughing"], ["😂", "face with tears of joy"], ["🙂", "slightly smiling face"], ["🙃", "upside down face"], ["😉", "winking face"], ["😊", "smiling face with smiling eyes"], ["😇", "smiling face with halo"], ["🥰", "smiling face with hearts"], ["😍", "heart eyes"], ["🤩", "star struck"], ["😘", "face blowing a kiss"], ["😋", "face savoring food"], ["😛", "face with tongue"], ["😜", "winking face with tongue"], ["🤪", "zany face"], ["😎", "sunglasses face"], ["🥳", "partying face"], ["😭", "loudly crying face"], ["🥹", "face holding back tears"], ["😢", "crying face"], ["☹️", "frowning face"], ["🙁", "slightly frowning face"], ["😕", "confused face"], ["😔", "pensive face"], ["😞", "disappointed face"], ["😣", "persevering face"], ["😖", "confounded face"], ["😫", "tired face"], ["😩", "weary face"], ["🥺", "pleading face"], ["😟", "worried face"], ["😥", "sad but relieved face"], ["😰", "anxious face with sweat"], ["😨", "fearful face"], ["😱", "face screaming in fear"], ["😤", "face with steam from nose"], ["😠", "angry face"], ["😡", "enraged face"], ["🤯", "exploding head"], ["😳", "flushed face"], ["🥵", "hot face"], ["🥶", "cold face"], ["😶", "face without mouth"], ["🤔", "thinking face"], ["🫡", "saluting face"], ["🤫", "shushing face"], ["🤗", "hugging face"], ["🤭", "face with hand over mouth"], ["🫢", "face with open eyes and hand over mouth"], ["🫣", "face with peeking eye"], ["😴", "sleeping face"], ["🥱", "yawning face"], ["🤒", "face with thermometer"], ["🤕", "face with head bandage"], ["🤧", "sneezing face"], ["😷", "face with medical mask"], ["🤮", "face vomiting"], ["👻", "ghost"], ["💀", "skull"], ["🤖", "robot"]
    ]
  },
  {
    id: "people",
    label: "People",
    icon: "👋",
    items: [
      ["👋", "waving hand", true], ["🤚", "raised back of hand", true], ["🖐️", "hand with fingers splayed", true], ["✋", "raised hand", true], ["🖖", "vulcan salute", true], ["👌", "OK hand", true], ["🤌", "pinched fingers", true], ["🤏", "pinching hand", true], ["✌️", "victory hand", true], ["🤞", "crossed fingers", true], ["🤟", "love you gesture", true], ["🤘", "sign of the horns", true], ["🤙", "call me hand", true], ["👈", "backhand index pointing left", true], ["👉", "backhand index pointing right", true], ["👆", "backhand index pointing up", true], ["👇", "backhand index pointing down", true], ["☝️", "index pointing up", true], ["👍", "thumbs up", true], ["👎", "thumbs down", true], ["✊", "raised fist", true], ["👊", "oncoming fist", true], ["👏", "clapping hands", true], ["🙌", "raising hands", true], ["🫶", "heart hands", true], ["🙏", "folded hands", true], ["💪", "flexed biceps", true], ["🦵", "leg", true], ["🦶", "foot", true], ["👶", "baby", true], ["🧒", "child", true], ["👦", "boy", true], ["👧", "girl", true], ["🧑", "person", true], ["👨", "man", true], ["👩", "woman", true], ["🧔", "person with beard", true], ["🧓", "older person", true], ["👴", "old man", true], ["👵", "old woman", true], ["🧘", "person in lotus position", true], ["🧍", "person standing", true], ["🧎", "person kneeling", true], ["🏃", "person running", true], ["🚶", "person walking", true], ["💃", "woman dancing", true], ["🕺", "man dancing", true], ["🧑‍🎤", "singer"], ["🧑‍🎨", "artist"], ["🧑‍🍳", "cook"], ["🧑‍🎓", "student"], ["🧑‍🚀", "astronaut"]
    ]
  },
  {
    id: "animals",
    label: "Animals",
    icon: "🐻",
    items: [
      ["🐶", "dog face"], ["🐱", "cat face"], ["🐭", "mouse face"], ["🐹", "hamster"], ["🐰", "rabbit face"], ["🦊", "fox"], ["🐻", "bear"], ["🐼", "panda"], ["🐨", "koala"], ["🐯", "tiger face"], ["🦁", "lion"], ["🐮", "cow face"], ["🐷", "pig face"], ["🐸", "frog"], ["🐵", "monkey face"], ["🙈", "see no evil monkey"], ["🙉", "hear no evil monkey"], ["🙊", "speak no evil monkey"], ["🐔", "chicken"], ["🐧", "penguin"], ["🐦", "bird"], ["🦆", "duck"], ["🦉", "owl"], ["🦄", "unicorn"], ["🐝", "honeybee"], ["🦋", "butterfly"], ["🐌", "snail"], ["🐞", "lady beetle"], ["🐢", "turtle"], ["🐍", "snake"], ["🦖", "T-Rex"], ["🐙", "octopus"], ["🦀", "crab"], ["🐬", "dolphin"], ["🐳", "spouting whale"], ["🦈", "shark"], ["🐟", "fish"], ["🦭", "seal"], ["🐾", "paw prints"], ["🌸", "cherry blossom"], ["🌻", "sunflower"], ["🌈", "rainbow"], ["🌙", "crescent moon"], ["⭐", "star"], ["✨", "sparkles"]
    ]
  },
  {
    id: "food",
    label: "Food",
    icon: "🍕",
    items: [
      ["🍏", "green apple"], ["🍎", "red apple"], ["🍐", "pear"], ["🍊", "orange"], ["🍋", "lemon"], ["🍌", "banana"], ["🍉", "watermelon"], ["🍇", "grapes"], ["🍓", "strawberry"], ["🫐", "blueberries"], ["🍒", "cherries"], ["🍑", "peach"], ["🥭", "mango"], ["🍍", "pineapple"], ["🥑", "avocado"], ["🍕", "pizza"], ["🍔", "hamburger"], ["🍟", "french fries"], ["🌭", "hot dog"], ["🍿", "popcorn"], ["🥗", "green salad"], ["🍜", "steaming bowl"], ["🍣", "sushi"], ["🍩", "doughnut"], ["🍪", "cookie"], ["🎂", "birthday cake"], ["🍫", "chocolate bar"], ["🍦", "soft ice cream"], ["🧋", "bubble tea"], ["☕", "hot beverage"], ["🧃", "beverage box"], ["🥤", "cup with straw"]
    ]
  },
  {
    id: "activities",
    label: "Activities",
    icon: "⚽",
    items: [
      ["⚽", "soccer ball"], ["🏀", "basketball"], ["🏈", "american football"], ["⚾", "baseball"], ["🎾", "tennis"], ["🏐", "volleyball"], ["🏉", "rugby football"], ["🥏", "flying disc"], ["🎱", "pool 8 ball"], ["🏓", "ping pong"], ["🏸", "badminton"], ["🥊", "boxing glove"], ["⛸️", "ice skate"], ["🎣", "fishing pole"], ["🎮", "video game"], ["🕹️", "joystick"], ["🎲", "game die"], ["♟️", "chess pawn"], ["🎯", "bullseye"], ["🎨", "artist palette"], ["🎭", "performing arts"], ["🎤", "microphone"], ["🎧", "headphone"], ["🎸", "guitar"], ["🎹", "musical keyboard"], ["🎬", "clapper board"], ["🎼", "musical score"], ["🎹", "piano"], ["🏆", "trophy"], ["🥇", "gold medal"], ["🎉", "party popper"], ["🎊", "confetti ball"]
    ]
  },
  {
    id: "travel",
    label: "Travel",
    icon: "🚗",
    items: [
      ["🚗", "car"], ["🚕", "taxi"], ["🚌", "bus"], ["🚎", "trolleybus"], ["🏎️", "racing car"], ["🚓", "police car"], ["🚑", "ambulance"], ["🚒", "fire engine"], ["🚲", "bicycle"], ["🛴", "kick scooter"], ["🚂", "locomotive"], ["✈️", "airplane"], ["🚀", "rocket"], ["🛸", "flying saucer"], ["🚁", "helicopter"], ["⛵", "sailboat"], ["🚢", "ship"], ["🏠", "house"], ["🏫", "school"], ["🏥", "hospital"], ["🏖️", "beach with umbrella"], ["⛰️", "mountain"], ["🏕️", "camping"], ["🌋", "volcano"], ["🗽", "statue of liberty"], ["🗼", "tokyo tower"], ["🌍", "globe europe africa"], ["🌎", "globe americas"], ["🧳", "luggage"], ["🗺️", "world map"]
    ]
  },
  {
    id: "symbols",
    label: "Symbols",
    icon: "💖",
    items: [
      ["❤️", "red heart"], ["🧡", "orange heart"], ["💛", "yellow heart"], ["💚", "green heart"], ["💙", "blue heart"], ["💜", "purple heart"], ["🖤", "black heart"], ["🤍", "white heart"], ["🤎", "brown heart"], ["💔", "broken heart"], ["💕", "two hearts"], ["💞", "revolving hearts"], ["💓", "beating heart"], ["💗", "growing heart"], ["💖", "sparkling heart"], ["💘", "heart with arrow"], ["💝", "heart with ribbon"], ["💟", "heart decoration"], ["❣️", "heart exclamation"], ["💌", "love letter"], ["💬", "speech balloon"], ["💭", "thought balloon"], ["💯", "hundred points"], ["✅", "check mark button"], ["❌", "cross mark"], ["⚠️", "warning"], ["♻️", "recycling symbol"], ["☮️", "peace symbol"], ["🔔", "bell"], ["🎵", "musical note"], ["🔒", "locked"], ["🔑", "key"]
    ]
  }
];

try {
  const savedRecentEmojis = JSON.parse(localStorage.getItem("unmuteens-recent-emojis") ?? "[]");
  if (Array.isArray(savedRecentEmojis)) {
    recentEmojis = savedRecentEmojis
      .filter((item) => item && typeof item.emoji === "string" && typeof item.label === "string")
      .slice(0, 24);
  }
} catch (error) {
  console.error("Unable to load recent emojis", error);
}

function getEmojiTone(baseEmoji, supportsSkinTone) {
  return supportsSkinTone && emojiTone.value ? `${baseEmoji}${emojiTone.value}` : baseEmoji;
}

function renderEmojiCategories() {
  emojiCategoriesElement.replaceChildren();
  const recentCategory = {
    id: "recent",
    label: "Recently used",
    icon: "◷",
    items: recentEmojis.map(({ emoji, label }) => [emoji, label, false])
  };
  [recentCategory, ...emojiCategories].forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "emoji-category";
    button.textContent = category.icon;
    button.title = category.label;
    button.setAttribute("aria-label", category.label);
    button.setAttribute("aria-pressed", String(category.id === activeEmojiCategory));
    button.addEventListener("click", () => {
      activeEmojiCategory = category.id;
      emojiSearch.value = "";
      renderEmojiPicker();
    });
    emojiCategoriesElement.append(button);
  });
}

function renderEmojiPicker() {
  const query = emojiSearch.value.trim().toLowerCase();
  const category = emojiCategories.find((item) => item.id === activeEmojiCategory);
  const recentCategory = {
    id: "recent",
    items: recentEmojis.map(({ emoji, label }) => [emoji, label, false])
  };
  const entries = query
    ? emojiCategories.flatMap((item) => item.items)
      .filter(([, label]) => label.toLowerCase().includes(query))
    : activeEmojiCategory === "recent"
      ? recentCategory.items
      : category?.items ?? [];

  renderEmojiCategories();
  emojiGrid.replaceChildren();
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "emoji-empty";
    empty.textContent = query ? "No emoji found. Try another search." : "Your recently used emoji will show up here.";
    emojiGrid.append(empty);
    return;
  }

  entries.forEach(([baseEmoji, label, supportsSkinTone = false]) => {
    const emoji = getEmojiTone(baseEmoji, supportsSkinTone);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "emoji-choice";
    button.textContent = emoji;
    button.title = label;
    button.setAttribute("aria-label", `${label}: ${emoji}`);
    button.addEventListener("click", () => insertEmoji(emoji, label));
    emojiGrid.append(button);
  });
}

function insertEmoji(emoji, label) {
  const start = input.selectionStart;
  const end = input.selectionEnd;
  input.value = `${input.value.slice(0, start)}${emoji}${input.value.slice(end)}`;
  input.focus();
  const cursor = start + emoji.length;
  input.setSelectionRange(cursor, cursor);
  input.dispatchEvent(new Event("input", { bubbles: true }));

  recentEmojis = [{ emoji, label }, ...recentEmojis.filter((item) => item.emoji !== emoji)].slice(0, 24);
  try {
    localStorage.setItem("unmuteens-recent-emojis", JSON.stringify(recentEmojis));
  } catch (error) {
    console.error("Unable to save recent emojis", error);
  }
  renderEmojiPicker();
  emojiPicker.hidden = true;
  emojiButton.setAttribute("aria-expanded", "false");
}

renderEmojiPicker();

const topicPrompts = {
  School: "What’s been going on at school lately?",
  Friends: "What has been happening with your friends?",
  Relationships: "What would you like support with in your relationship?",
  Sports: "What’s been happening with sports or your team?",
  Homework: "What part of your homework or schoolwork feels hardest right now?",
  Music: "What’s on your mind about music?",
  "Something else": "What would feel helpful to talk about?"
};

const conversationHistory = new Map([
  ["School", [{ sender: "assistant", text: "Hey. I’m here to listen, no judgment and no pressure.\n\nWhat’s been going on at school lately?" }]]
]);

const musicTracks = [
  { title: "Sweet Disposition", artist: "The Temper Trap", genre: "Indie", moods: ["lift", "focus"], reason: "A bright build that feels open and hopeful." },
  { title: "Bloom", artist: "The Paper Kites", genre: "Indie", moods: ["calm", "reflective"], reason: "Soft vocals for a slower moment." },
  { title: "Dog Days Are Over", artist: "Florence + The Machine", genre: "Indie", moods: ["lift"], reason: "Big, cathartic energy when you need a release." },
  { title: "Good as Hell", artist: "Lizzo", genre: "Pop", moods: ["lift"], reason: "A confident, feel-good reset." },
  { title: "Levitating", artist: "Dua Lipa", genre: "Pop", moods: ["lift", "focus"], reason: "Upbeat and easy to move along to." },
  { title: "Put Your Records On", artist: "Corinne Bailey Rae", genre: "Pop", moods: ["calm", "lift"], reason: "Warm and gentle without feeling sleepy." },
  { title: "Good Day", artist: "Nappy Roots", genre: "Hip-hop", moods: ["lift"], reason: "An easygoing pick with a positive outlook." },
  { title: "The Light", artist: "Common", genre: "Hip-hop", moods: ["reflective", "calm"], reason: "Thoughtful and steady for a reflective mood." },
  { title: "Alright", artist: "Kendrick Lamar", genre: "Hip-hop", moods: ["lift", "focus"], reason: "An energizing track with a resilient feel." },
  { title: "Good Days", artist: "SZA", genre: "R&B", moods: ["reflective", "calm"], reason: "Dreamy, honest, and unhurried." },
  { title: "Golden", artist: "Jill Scott", genre: "R&B", moods: ["lift"], reason: "A bright reminder to make room for yourself." },
  { title: "Get You", artist: "Daniel Caesar", genre: "R&B", moods: ["calm", "reflective"], reason: "Smooth and mellow for winding down." },
  { title: "Float On", artist: "Modest Mouse", genre: "Rock", moods: ["lift"], reason: "A scruffy, hopeful reminder that hard days pass." },
  { title: "Here Comes the Sun", artist: "The Beatles", genre: "Rock", moods: ["calm", "lift"], reason: "A familiar, gentle lift." },
  { title: "Everlong", artist: "Foo Fighters", genre: "Rock", moods: ["focus", "reflective"], reason: "A big, absorbing sound to sit with." },
  { title: "A Moment Apart", artist: "ODESZA", genre: "Electronic", moods: ["focus", "calm"], reason: "Cinematic and spacious for a clear head." },
  { title: "Sun Models", artist: "ODESZA", genre: "Electronic", moods: ["lift", "calm"], reason: "Light, sunny production with an easy pulse." },
  { title: "Innerbloom", artist: "RÜFÜS DU SOL", genre: "Electronic", moods: ["reflective", "focus"], reason: "A slow-building track for getting lost in a thought." },
  { title: "affection", artist: "Jinsang", genre: "Lo-fi", moods: ["focus", "calm"], reason: "Low-key instrumental beats for settling in." },
  { title: "biscuit", artist: "Lukrembo", genre: "Lo-fi", moods: ["calm", "focus"], reason: "Soft and simple background music." },
  { title: "snowman", artist: "WYS", genre: "Lo-fi", moods: ["focus", "reflective"], reason: "A mellow instrumental for a quiet reset." },
  { title: "Banana Pancakes", artist: "Jack Johnson", genre: "Acoustic", moods: ["calm", "lift"], reason: "A cozy, unhurried listen." },
  { title: "Rivers and Roads", artist: "The Head and the Heart", genre: "Acoustic", moods: ["reflective"], reason: "A heartfelt song for letting a feeling land." },
  { title: "Keep Your Head Up", artist: "Ben Howard", genre: "Acoustic", moods: ["lift", "reflective"], reason: "Gentle encouragement with a sing-along feel." }
];

const localizedReplies = {
  ko: {
    crisis: "정말 힘든 일을 겪고 있는 것 같아. 말해줘서 고마워. 지금 스스로를 다치게 할 것 같거나 당장 위험하다면, 믿을 수 있는 어른 곁으로 가서 지역 응급 서비스나 위기 상담 전화에 연락해 줘. 지금 안전한 곳에 있어?",
    distress: {
      Grounded: "아, 그걸 혼자 감당하느라 정말 버거웠겠다. 오늘 무슨 일이 있었는지 말해줄래?",
      Emotional: "정말 마음 아팠겠다. 말해줘서 고마워. 여기서는 괜찮은 척하지 않아도 돼.",
      Straightforward: "이렇게 힘든 상황이라니 속상하다. 지금은 털어놓고 싶어, 아니면 다음에 할 일을 같이 정리해 볼까?",
      Encouraging: "와, 정말 많은 걸 견디고 있네. 한 번에 다 해결하지 않아도 돼. 지금 조금이라도 도움이 될 만한 게 있을까?"
    },
    school: {
      Grounded: "학교 일은 금방 쌓일 수 있지. 오늘 계속 마음에 남는 일이 뭐였어?",
      Emotional: "정말 답답했겠다. 너한테 조금 더 도움이 필요했을 것 같아. 어떤 부분이 제일 속상해?",
      Straightforward: "스트레스가 크겠다. 먼저 해결해야 할 일정이나 상황이 뭐야?",
      Encouraging: "지금 크게 느껴지는 게 당연해. 하나씩 해보자—가장 먼저 떠오르는 게 뭐야?"
    },
    friends: {
      Grounded: "친구 문제는 금방 복잡해질 수 있어. 너희 사이에 무슨 일이 있었어?",
      Emotional: "친구에게 그런 일을 겪으면 정말 속상하지. 무슨 말을 들었거나 어떤 일이 있었는지 얘기해 줄래?",
      Straightforward: "상황이 복잡하겠다. 다음에 어떻게 되길 바라며, 네가 지금 할 수 있는 건 뭐야?",
      Encouraging: "친구 사이가 흔들리면 모든 걸 다시 생각하게 되지. 그렇게 느끼는 건 당연해—무슨 일이 있었어?"
    },
    general: {
      Grounded: "네 얘기 듣고 있어. 지금 머릿속에서 가장 크게 자리 잡은 게 뭐야?",
      Emotional: "나를 믿고 말해줘서 고마워. 완벽하게 설명하지 않아도 돼—편한 데서부터 시작하자.",
      Straightforward: "좋아, 같이 하나씩 풀어보자. 처음에 무슨 일이 있었어?",
      Encouraging: "말해줘서 고마워. 작은 한 걸음도 의미 있어—지금 조금이라도 편해지려면 뭐가 도움이 될까?"
    }
  },
  ja: {
    crisis: "本当に大変な思いをしているんだね。話してくれてありがとう。自分を傷つけそうだったり、今すぐ危険があったりするなら、信頼できる大人のそばに行って、地域の緊急窓口や危機相談窓口に連絡してね。今、安全な場所にいる？",
    distress: {
      Grounded: "ひとりで抱えるにはかなり重かったね。今日、何があったのか話してくれる？",
      Emotional: "本当につらかったね。話してくれてありがとう。ここでは平気なふりをしなくていいよ。",
      Straightforward: "そこまでしんどいのはつらいね。まず話を聞いてほしい？それとも次にできることを一緒に考える？",
      Encouraging: "それは大変だったね。一度に全部解決しなくて大丈夫。今、少しでも助けになりそうなことはある？"
    },
    school: {
      Grounded: "学校のことって、すぐ積み重なるよね。今日ずっと気になっていることは何？",
      Emotional: "それは悔しかったね。もっと支えてほしかったよね。何がいちばん引っかかってる？",
      Straightforward: "ストレスが大きそうだね。まず対応が必要な予定や問題は何？",
      Encouraging: "今それが大きく感じるのも無理ないよ。一つずつで大丈夫—まず何が思い浮かぶ？"
    },
    friends: {
      Grounded: "友達のことって、すぐ複雑になるよね。二人の間で何があったの？",
      Emotional: "友達にそんなことをされたら傷つくよね。何を言われたのか、何があったのか話してみる？",
      Straightforward: "ややこしい状況だね。どうなってほしい？今、自分でできることは何だろう？",
      Encouraging: "友達関係が揺らぐと、何もかも不安になるよね。そう感じるのは自然だよ—何があった？"
    },
    general: {
      Grounded: "ちゃんと聞いてるよ。今、頭の中でいちばん大きくなっていることは何？",
      Emotional: "話してくれてありがとう。うまく説明しなくても大丈夫—話しやすいところからでいいよ。",
      Straightforward: "一緒に整理してみよう。まず何があったの？",
      Encouraging: "話してくれてうれしいよ。小さな一歩でも大切だよ—今、少し楽になるには何が役立ちそう？"
    }
  },
  zh: {
    crisis: "听起来你正在经历很难熬的事情，谢谢你愿意告诉我。如果你觉得自己可能会伤害自己，或正处于紧急危险中，请立刻去找一位你信任的大人，并联系当地急救服务或危机热线。你现在在安全的地方吗？",
    distress: {
      Grounded: "一个人扛着这些一定很不容易。愿意说说今天发生了什么吗？",
      Emotional: "这真的很让人难受。谢谢你告诉我，在这里你不用假装自己没事。",
      Straightforward: "听起来你现在真的很难受。你想先倾诉一下，还是一起想想下一步怎么做？",
      Encouraging: "哎，这确实是很多事。你不用一次解决所有问题。现在有什么小事能让你稍微好受一点吗？"
    },
    school: {
      Grounded: "学校的事很容易一件接一件。今天有什么事一直留在你心里？",
      Emotional: "那一定很让人沮丧。你本来值得多一些支持——最让你难受的是哪一部分？",
      Straightforward: "听起来压力不小。眼下最需要处理的截止日期或情况是什么？",
      Encouraging: "你现在觉得事情很大，这很正常。我们可以一步一步来——你最先想到的是什么？"
    },
    friends: {
      Grounded: "朋友之间的事很容易变复杂。你们之间发生什么了？",
      Emotional: "朋友这样对你，真的会很受伤。愿意告诉我对方说了什么或做了什么吗？",
      Straightforward: "听起来挺棘手的。你希望接下来怎样？现在有什么是你能决定的？",
      Encouraging: "友情有波动时，很容易开始怀疑一切。你有这样的感受很正常——发生什么了？"
    },
    general: {
      Grounded: "我在听。现在最占据你思绪的是什么？",
      Emotional: "谢谢你愿意相信我。你不需要组织好语言，从最容易说的地方开始就好。",
      Straightforward: "我们一起理一理。最开始发生了什么？",
      Encouraging: "很高兴你愿意说出来。再小的一步也很重要——现在有什么能让你轻松一点？"
    }
  }
};

const localizedAdvice = {
  ko: {
    distress: "지금은 천천히 숨을 몇 번 쉬고, 믿을 수 있는 사람에게 힘든 하루라고 알려줘도 좋아.",
    school: "먼저 해야 할 일을 적고, 가장 작은 것부터 10분만 해보자. 필요하면 선생님이나 믿을 수 있는 어른에게 도움을 요청해도 괜찮아.",
    friends: "안전하다고 느껴지면 “그때 나는 ___하게 느꼈어”라고 말하고 차분히 이야기해 보자.",
    general: "오늘 네가 바꿀 수 있는 작은 일 하나와 도움을 청할 수 있는 사람 한 명을 떠올려 보자."
  },
  ja: {
    distress: "まずゆっくり何度か息をして、信頼できる人に「今日はつらい」と伝えてみてもいいよ。",
    school: "まずやることを書き出して、一番小さなものを10分だけやってみよう。必要なら先生や信頼できる大人に相談してね。",
    friends: "安全だと感じるなら、「あのとき、私は___と感じた」と伝えて、落ち着いて話し合ってみよう。",
    general: "今日、自分で変えられる小さなことを一つ、助けを頼める人を一人考えてみよう。"
  },
  zh: {
    distress: "现在可以先慢慢深呼吸几次，也可以告诉一个你信任的人：今天过得很难。",
    school: "先把要做的事写下来，从最小的一项开始做10分钟。需要的话，可以向老师或信任的大人求助。",
    friends: "如果你觉得安全，可以试着说：“那件事让我觉得___”，然后找个平静的时候聊聊。",
    general: "想一想今天有哪一件小事是你能掌控的，以及可以向谁求助。"
  }
};

const englishFollowUps = {
  distress: [
    "Another option: name what you’re feeling, then ask yourself what might make it even one point easier. You could also text someone you trust.",
    "If everything feels loud right now, take a short break somewhere calm and try a few slow breaths. You don’t have to solve it all at once.",
    "Try grounding yourself by noticing five things you see, four things you feel, and three things you hear. If this keeps weighing on you, tell a trusted person."
  ],
  school: [
    "Try breaking the assignment into three tiny steps and doing only the first one for 10 minutes. If a deadline feels impossible, ask your teacher what options you have.",
    "Put your next deadlines in order, then start with the one that matters soonest. A classmate, teacher, or trusted adult can help you make a plan.",
    "Instead of tackling everything, choose one specific question to ask your teacher or classmate. Getting unstuck on one part is progress."
  ],
  friends: [
    "Before replying, think about what you want to happen next. If it feels safe, send a calm message about how the situation affected you.",
    "You could write down what happened and what you wish your friend understood. That can make a conversation feel clearer when you’re both calm.",
    "If this keeps happening or you feel unsafe, involve a trusted adult—you shouldn’t have to manage it alone."
  ],
  general: [
    "A useful next step is to separate what you can control from what you can’t, then choose one small action for today.",
    "You could talk it through with someone you trust and ask for the kind of help you want—listening, advice, or help making a plan.",
    "Try writing down the next small thing you can do, even if it’s just taking a break or asking someone to sit with you."
  ]
};

const localizedFollowUps = {
  ko: {
    distress: ["다른 방법으로는, 지금 느끼는 감정을 말로 적고 조금이라도 나아지게 할 수 있는 일을 하나 골라 보자. 믿을 수 있는 사람에게 문자해도 좋아.", "마음이 너무 복잡하면 잠깐 조용한 곳에서 쉬고 천천히 숨을 쉬어 보자. 한 번에 전부 해결할 필요는 없어."],
    school: ["과제를 아주 작은 세 단계로 나누고 첫 단계만 10분 해보자. 마감이 어렵다면 선생님께 가능한 방법을 물어봐도 좋아.", "가까운 마감부터 정리하고 하나씩 시작해 보자. 친구나 선생님, 믿을 수 있는 어른에게 계획을 같이 세워 달라고 해도 돼."],
    friends: ["답장하기 전에 네가 바라는 결과가 뭔지 생각해 보자. 안전하다고 느껴지면 차분하게 네 마음을 전해도 좋아.", "무슨 일이 있었는지와 친구가 알아줬으면 하는 점을 적어 보면 대화가 더 쉬워질 수 있어."],
    general: ["네가 바꿀 수 있는 것과 없는 것을 나눠 보고, 오늘 할 수 있는 작은 일 하나를 골라 보자.", "믿을 수 있는 사람에게 이야기하고, 그냥 들어주길 바라는지 계획을 같이 세우길 바라는지 말해도 좋아."]
  },
  ja: {
    distress: ["別の方法として、今の気持ちに名前をつけて、少し楽になることを一つ考えてみよう。信頼できる人にメッセージしてもいいよ。", "頭の中がいっぱいなら、静かな場所で少し休んでゆっくり息をしてみて。一度に全部解決しなくて大丈夫。"],
    school: ["課題を小さな三つの段階に分けて、最初の一つだけ10分やってみよう。締め切りが厳しそうなら先生に相談してね。", "近い締め切りから整理して、一つずつ取り組もう。友達や先生、信頼できる大人に計画を手伝ってもらってもいいよ。"],
    friends: ["返事をする前に、どうなってほしいか考えてみよう。安全だと感じるなら、落ち着いて自分の気持ちを伝えてみて。", "何があったか、相手に分かってほしいことを書き出すと、話し合いやすくなるよ。"],
    general: ["自分で変えられることと変えられないことを分けて、今日できる小さな行動を一つ選んでみよう。", "信頼できる人に話して、ただ聞いてほしいのか、一緒に計画を立てたいのか伝えてみてもいいよ。"]
  },
  zh: {
    distress: ["也可以试着给现在的感受起个名字，再想一件能让情况稍微好一点的事。给信任的人发条消息也可以。", "如果脑子里很乱，先去安静的地方休息一下，慢慢呼吸。你不需要一次解决所有事情。"],
    school: ["把作业拆成三个很小的步骤，只做第一步10分钟。如果截止时间让你很担心，可以问老师有没有别的安排。", "先按截止时间整理任务，一件一件来。也可以请同学、老师或信任的大人一起帮你计划。"],
    friends: ["回复之前，先想想你希望事情接下来怎样。如果你觉得安全，可以平静地告诉对方这件事让你有什么感受。", "把发生的事和你希望朋友理解的内容写下来，之后沟通可能会更容易。"],
    general: ["试着分清哪些事是你能决定的，然后为今天选一个很小的行动。", "找一个你信任的人聊聊，也可以告诉对方你希望他们倾听，还是陪你一起想办法。"]
  }
};

const availableThemes = new Set(["gray", "ocean", "lavender", "sage"]);
const savedTheme = localStorage.getItem("unmuteens-inbox-theme");
if (availableThemes.has(savedTheme)) {
  document.documentElement.dataset.theme = savedTheme;
  inboxTheme.value = savedTheme;
}

inboxTheme.addEventListener("change", () => {
  document.documentElement.dataset.theme = inboxTheme.value;
  localStorage.setItem("unmuteens-inbox-theme", inboxTheme.value);
});

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function renderMessage(text, sender) {
  const row = document.createElement("div");
  row.className = `message-row ${sender}`;

  if (sender === "assistant") {
    row.innerHTML = `
      <div class="assistant-avatar">u</div>
      <div class="bubble-wrap">
        <div class="bubble">${escapeHtml(text).replace(/\n/g, "<br>")}</div>
        <time>Now</time>
      </div>`;
  } else {
    row.innerHTML = `
      <div class="bubble-wrap">
        <div class="bubble">${escapeHtml(text).replace(/\n/g, "<br>")}</div>
        <time>Now</time>
      </div>`;
  }
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function updateConversationPreview(text, conversationTopic = topic) {
  const button = Array.from(conversationList.querySelectorAll(".topic"))
    .find((item) => item.dataset.topic === conversationTopic);
  if (!button) return;
  button.dataset.preview = text;
  button.dataset.order = String(Date.now());
  button.querySelector(".conversation-copy small").textContent = text;
  button.querySelector("time").textContent = "Now";
  sortConversations();
}

function addMessage(text, sender) {
  const history = conversationHistory.get(topic) ?? [];
  history.push({ text, sender });
  conversationHistory.set(topic, history);
  renderMessage(text, sender);
  updateConversationPreview(text);
}

function renderConversation() {
  messages.querySelectorAll(".message-row").forEach((row) => row.remove());
  const history = conversationHistory.get(topic) ?? [];
  history.forEach(({ text, sender }) => renderMessage(text, sender));
}

function sortConversations() {
  const buttons = Array.from(conversationList.querySelectorAll(".topic"));
  buttons.sort((a, b) => conversationSort.value === "az"
    ? a.dataset.topic.localeCompare(b.dataset.topic)
    : Number(b.dataset.order ?? 0) - Number(a.dataset.order ?? 0));
  buttons.forEach((button) => conversationList.appendChild(button));
}

function showNotice(message) {
  interactionNotice.textContent = message;
  interactionNotice.classList.add("visible");
  window.clearTimeout(noticeTimeout);
  noticeTimeout = window.setTimeout(() => interactionNotice.classList.remove("visible"), 2600);
}

function setAccountMessage(message, isError = false) {
  accountMessage.textContent = message;
  accountMessage.classList.toggle("error", isError);
}

function updateChatStatus() {
  if (!hasAccountConfig) {
    status.textContent = "Offline preview · AI setup needed";
  } else if (accountSession) {
    const remaining = accountUsage?.aiRepliesRemaining;
    status.textContent = Number.isInteger(remaining)
      ? `AI companion · ${remaining} free replies today`
      : "AI companion · daily free limit";
  } else {
    status.textContent = "Sign in to chat · 10 free AI replies daily";
  }
}

function updateAccountUI() {
  accountButton.textContent = accountSession ? "Account" : hasAccountConfig ? "Sign in" : "Setup";
  accountSignOut.hidden = !accountSession;
  accountUsageElement.hidden = !accountSession;
  accountEmailLabel.hidden = !hasAccountConfig && !accountSession;
  accountPasswordLabel.hidden = !hasAccountConfig || Boolean(accountSession);
  accountEmail.disabled = Boolean(accountSession);
  accountPassword.hidden = Boolean(accountSession);
  accountSubmit.hidden = !hasAccountConfig || Boolean(accountSession);
  accountModeToggle.hidden = !hasAccountConfig || Boolean(accountSession);
  if (accountSession) {
    accountTitle.textContent = "Your account";
    accountEmail.value = accountSession.user?.email ?? "";
    accountUsageElement.textContent = accountUsage
      ? `${accountUsage.aiRepliesRemaining} of 10 free AI replies left today · ${accountUsage.photoUploadsRemaining} of 3 photo uploads left this week.`
      : "Loading your free usage allowance…";
  } else {
    accountTitle.textContent = !hasAccountConfig
      ? "Connect chat services"
      : accountMode === "signup" ? "Create an account" : "Sign in to chat";
    accountSubmit.textContent = accountMode === "signup" ? "Create account" : "Sign in";
    accountModeToggle.textContent = accountMode === "signup" ? "Already have an account? Sign in" : "New here? Create an account";
    accountEmail.value = "";
    accountPassword.value = "";
  }
  updateChatStatus();
}

async function parseJsonResponse(response) {
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error("invalid_response");
  }
  if (!response.ok) {
    const error = new Error(payload.code ?? payload.error ?? payload.msg ?? "request_failed");
    error.usage = payload.usage;
    throw error;
  }
  return payload;
}

async function supabaseAuthRequest(path, { body, token } = {}) {
  const headers = {
    apikey: supabaseAnonKey,
    "Content-Type": "application/json"
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${supabaseUrl}/auth/v1/${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body ?? {})
  });
  if (response.status === 204) return null;
  return parseJsonResponse(response);
}

function persistAccountSession(session) {
  if (!session?.access_token || !session?.refresh_token) throw new Error("missing_session");
  const expiresAt = session.expires_at
    ? session.expires_at * 1000
    : Date.now() + (session.expires_in ?? 3600) * 1000;
  accountSession = {
    access_token: session.access_token,
    refresh_token: session.refresh_token,
    expires_at: expiresAt,
    user: session.user
  };
  localStorage.setItem(accountStorageKey, JSON.stringify(accountSession));
  updateAccountUI();
}

function readAuthCallback() {
  const callback = new URLSearchParams(window.location.hash.slice(1));
  const accessToken = callback.get("access_token");
  const refreshToken = callback.get("refresh_token");
  if (!accessToken || !refreshToken) return false;

  const expiresIn = Number(callback.get("expires_in")) || 3600;
  persistAccountSession({
    access_token: accessToken,
    refresh_token: refreshToken,
    expires_in: expiresIn
  });
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  return true;
}

async function refreshAccountSession() {
  if (!accountSession?.refresh_token) throw new Error("session_expired");
  const refreshed = await supabaseAuthRequest("token?grant_type=refresh_token", {
    body: { refresh_token: accountSession.refresh_token }
  });
  persistAccountSession(refreshed);
}

async function chatServiceRequest(path, { method = "GET", body } = {}) {
  if (!accountSession?.access_token) throw new Error("sign_in_required");
  if (accountSession.expires_at <= Date.now() + 30000) await refreshAccountSession();

  const request = () => fetch(`${chatApiUrl}/api/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${accountSession.access_token}`,
      ...(body ? { "Content-Type": "application/json" } : {})
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });

  let response = await request();
  if (response.status === 401 && accountSession.refresh_token) {
    await refreshAccountSession();
    response = await request();
  }
  return parseJsonResponse(response);
}

async function refreshAccountUsage() {
  accountUsage = await chatServiceRequest("usage");
  updateAccountUI();
}

function describeAuthError(error) {
  const code = error instanceof Error ? error.message : "";
  if (code === "invalid_credentials") return "That email or password doesn’t match. Try again.";
  if (code === "email_not_confirmed") return "Please confirm your email before signing in.";
  if (code === "weak_password") return "Choose a stronger password with at least 8 characters.";
  if (code === "user_already_exists") return "An account with that email already exists. Try signing in.";
  if (code === "daily_limit_reached") return "You’ve used today’s 10 free AI replies. Your allowance resets tomorrow; premium isn’t set up yet.";
  if (code === "weekly_photo_limit_reached") return "You’ve used this week’s 3 free photo uploads. The allowance resets next week.";
  if (code === "rate_limited") return "Too many requests right now. Please wait a minute and try again.";
  if (code === "ai_unavailable" || code === "empty_ai_response") return "The AI service is temporarily unavailable. Your reply wasn’t generated; please try again.";
  if (code === "invalid_photo") return "That photo couldn’t be read. Choose a JPG, PNG, or WebP under 5 MB.";
  if (code === "service_not_configured" || code === "usage_unavailable") return "The chat service isn’t fully set up yet. Please try again later.";
  if (!hasAccountConfig) return "Account and AI setup isn’t finished yet. Real AI chat will be available after setup.";
  return "Couldn’t connect to the account or chat service. Please check the setup and try again.";
}

function openAccountDialog() {
  setAccountMessage(hasAccountConfig
    ? accountSession ? "Your account and free usage allowance." : "Sign in for 10 free AI replies per day and 3 photo uploads per week."
    : "Accounts and real AI replies aren’t connected yet. Setup instructions are in cloudflare/SETUP.md.");
  updateAccountUI();
  if (!accountDialog.open) accountDialog.showModal();
}

async function restoreAccountSession() {
  try {
    readAuthCallback();
    const saved = localStorage.getItem(accountStorageKey);
    if (!saved) {
      updateAccountUI();
      return;
    }
    accountSession = JSON.parse(saved);
    if (!accountSession?.access_token || !accountSession?.refresh_token) {
      throw new Error("invalid_session");
    }
    if (accountSession.expires_at <= Date.now() + 30000) await refreshAccountSession();
    if (!accountSession.user?.email && supabaseUrl && supabaseAnonKey) {
      const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${accountSession.access_token}`
        }
      });
      if (!response.ok) throw new Error("session_expired");
      accountSession.user = await response.json();
      localStorage.setItem(accountStorageKey, JSON.stringify(accountSession));
    }
    await refreshAccountUsage();
  } catch (error) {
    console.error("Unable to restore account session", error);
    accountSession = null;
    accountUsage = null;
    localStorage.removeItem(accountStorageKey);
    updateAccountUI();
  }
}

accountButton.addEventListener("click", openAccountDialog);
document.getElementById("closeAccount").addEventListener("click", () => accountDialog.close());
accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) accountDialog.close();
});

accountModeToggle.addEventListener("click", () => {
  accountMode = accountMode === "signin" ? "signup" : "signin";
  setAccountMessage(accountMode === "signup"
    ? "Create an account for 10 free AI replies per day and 3 photo uploads per week."
    : "Sign in to use your daily AI replies.");
  updateAccountUI();
});

accountForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!hasAccountConfig) {
    setAccountMessage(describeAuthError(new Error("not_configured")), true);
    return;
  }
  if (accountBusy) return;
  accountBusy = true;
  accountSubmit.disabled = true;
  setAccountMessage(accountMode === "signup" ? "Creating your account…" : "Signing in…");
  try {
    const path = accountMode === "signup" ? "signup" : "token?grant_type=password";
    const session = await supabaseAuthRequest(path, {
      body: { email: accountEmail.value.trim(), password: accountPassword.value }
    });
    if (!session.access_token) {
      setAccountMessage("Check your email for a confirmation link, then return here to sign in.");
      return;
    }
    persistAccountSession(session);
    await refreshAccountUsage();
    accountDialog.close();
    showNotice("You’re signed in. Your daily AI reply allowance is ready.");
  } catch (error) {
    console.error("Account request failed", error);
    setAccountMessage(describeAuthError(error), true);
  } finally {
    accountBusy = false;
    accountSubmit.disabled = false;
  }
});

accountSignOut.addEventListener("click", async () => {
  if (accountSession?.access_token && supabaseUrl && supabaseAnonKey) {
    try {
      await supabaseAuthRequest("logout", { token: accountSession.access_token });
    } catch (error) {
      console.error("Remote sign out failed", error);
    }
  }
  accountSession = null;
  accountUsage = null;
  localStorage.removeItem(accountStorageKey);
  accountMode = "signin";
  updateAccountUI();
  setAccountMessage("You’ve signed out.");
});

updateAccountUI();
restoreAccountSession();

function loadSavedEntries(key, label) {
  try {
    const saved = localStorage.getItem(key);
    const entries = saved ? JSON.parse(saved) : [];
    if (!Array.isArray(entries) || entries.some((entry) => !entry || typeof entry !== "object" || typeof entry.createdAt !== "string")) {
      throw new TypeError(`Invalid ${label} history format`);
    }
    return { entries, readable: true };
  } catch (error) {
    console.error(`Unable to load ${label} history`, error);
    showNotice(`Couldn't load saved ${label} history from this browser.`);
    return { entries: [], readable: false };
  }
}

function saveEntries(key, entries, label) {
  try {
    localStorage.setItem(key, JSON.stringify(entries));
    return true;
  } catch (error) {
    console.error(`Unable to save ${label} history`, error);
    showNotice(`Couldn't save your ${label}. Check your browser storage and try again.`);
    return false;
  }
}

const diaryHistoryState = loadSavedEntries("unmuteens-diary-history", "diary");
const moodHistoryState = loadSavedEntries("unmuteens-mood-history", "mood");

function formatEntryDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleString();
}

function renderDiaryHistory() {
  if (!diaryHistoryState.entries.length) {
    diaryHistory.innerHTML = '<p class="history-empty">Your saved diary entries will appear here.</p>';
    return;
  }
  diaryHistory.innerHTML = diaryHistoryState.entries.map((entry) => `
    <article class="history-card">
      <div class="history-meta">
        ${entry.feeling ? `<span class="history-tag">${escapeHtml(entry.feeling)}</span>` : ""}
        <time>${escapeHtml(formatEntryDate(entry.createdAt))}</time>
      </div>
      <p class="history-entry-text">${escapeHtml(entry.text ?? "").replace(/\n/g, "<br>")}</p>
    </article>`).join("");
}

function renderMoodHistory() {
  if (!moodHistoryState.entries.length) {
    moodHistory.innerHTML = '<p class="history-empty">Your check-ins will appear here.</p>';
    return;
  }
  moodHistory.innerHTML = moodHistoryState.entries.map((entry) => {
    const surveyDetails = [
      entry.energy && `Energy: ${escapeHtml(entry.energy)}/5`,
      entry.stress && `Stress: ${escapeHtml(entry.stress)}/5`,
      entry.note && escapeHtml(entry.note)
    ].filter(Boolean);
    return `
      <article class="history-card">
        <div class="history-meta">
          <span class="history-tag">${escapeHtml(entry.feeling ?? "Mood check-in")}</span>
          <time>${escapeHtml(formatEntryDate(entry.createdAt))}</time>
        </div>
        ${surveyDetails.length ? `<p class="history-survey">${surveyDetails.join(" · ")}</p>` : ""}
      </article>`;
  }).join("");
}

renderDiaryHistory();
renderMoodHistory();

function getReplyCategory(text) {
  const lower = text.toLowerCase();
  if (/\b(suicide|kill myself|hurt myself|self-harm|end my life)\b|자살|죽고\s?싶|자해|自殺|死にたい|自分を傷つけ|自杀|想死|自残|伤害自己/.test(lower)) return "crisis";
  if (/\b(sad|depressed|anxiety|worried|panic|lonely|overwhelmed)\b|슬프|우울|불안|걱정|공황|외롭|벅차|悲し|落ち込|不安|心配|寂し|孤独|つら|难过|抑郁|焦虑|担心|恐慌|孤独|压力大/.test(lower)) return "distress";
  if (/\b(school|teacher|class|grade|exam|test|homework)\b|학교|선생님|수업|시험|숙제|성적|学校|先生|授業|試験|宿題|成績|老师|课堂|考试|作业|成绩/.test(lower)) return "school";
  if (/\b(friend|friends|friendship)\b|친구|우정|友達|友情|友人|朋友/.test(lower)) return "friends";
  return "general";
}

function addTyping() {
  const row = document.createElement("div");
  row.className = "message-row assistant typing";
  row.innerHTML = `<div class="assistant-avatar">u</div><div class="bubble-wrap"><div class="bubble"><i></i><i></i><i></i></div></div>`;
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
  return row;
}

function makeReply(text) {
  const category = getReplyCategory(text);
  const previousAssistantReplies = (conversationHistory.get(topic) ?? [])
    .filter((message) => message.sender === "assistant").length;

  if (category === "crisis") {
    return language === "en" ? "That sounds really heavy, and I’m glad you told me. If you feel like you might hurt yourself or you’re in immediate danger, please get near a trusted adult now and contact local emergency services or a crisis line. Are you somewhere safe right now?" : localizedReplies[language].crisis;
  }

  if (previousAssistantReplies > 1) {
    const followUps = language === "en" ? englishFollowUps : localizedFollowUps[language];
    const options = followUps[category];
    return options[(previousAssistantReplies - 2) % options.length];
  }

  if (language !== "en") {
    return `${localizedReplies[language][category][personality]}\n\n${localizedAdvice[language][category]}`;
  }

  const lower = text.toLowerCase();
  if (/\b(sad|depressed|anxiety|worried|panic|lonely|overwhelmed)\b/.test(lower)) {
    const replies = {
      Grounded: "Oh, that sounds like a lot to carry. Want to tell me what happened today?",
      Emotional: "That really does sound painful. I’m glad you told me—you don’t have to make it sound okay here.",
      Straightforward: "I’m sorry it’s hitting this hard. Do you want to vent, or would it help to figure out one next step?",
      Encouraging: "Oof, that’s a lot. You don’t have to sort it all out at once. What’s one small thing that might help right now?"
    };
    return `${replies[personality]}\n\nFor right now, try taking one slow breath and telling someone you trust that you’re having a hard time.`;
  }
  if (/\b(school|teacher|class|grade|exam|test)\b/.test(lower)) {
    const replies = {
      Grounded: "Oof, school pressure can pile up fast. What happened today that stuck with you?",
      Emotional: "That sounds so frustrating. You deserved a little more support with that—what part is bothering you most?",
      Straightforward: "That sounds stressful. What’s the deadline or situation we need to deal with first?",
      Encouraging: "It makes sense that this feels big right now. We can take it one piece at a time—what’s first on your mind?"
    };
    return `${replies[personality]}\n\nA small first step: write down the next deadline, then pick one task you can work on for 10 minutes. If you’re stuck, ask a teacher or trusted adult for help.`;
  }
  if (/\b(friend|friends|friendship)\b/.test(lower)) {
    const replies = {
      Grounded: "Ouch, friend stuff can get confusing quickly. What happened between you two?",
      Emotional: "That would sting, especially coming from a friend. Do you want to tell me what they said or did?",
      Straightforward: "That sounds messy. What do you want to happen next, and what’s in your control?",
      Encouraging: "Friendship bumps can make you second-guess everything. You’re not wrong for feeling off—what happened?"
    };
    return `${replies[personality]}\n\nIf it feels safe, you could say, “I felt ___ when ___ happened,” and ask to talk it through when you’re both calm.`;
  }
  const replies = {
    Grounded: "I’m with you. What part of this is taking up the most space in your head right now?",
    Emotional: "Thanks for trusting me with it. You don’t need perfect words—start wherever it feels easiest.",
    Straightforward: "Okay, let’s untangle it together. What happened first?",
    Encouraging: "I’m glad you reached out. Even a small step counts—what would feel a tiny bit easier right now?"
  };
  return `${replies[personality]}\n\nTry naming one small thing you can control today, and one person you could ask for support.`;
}

function getMoodCategory(mood) {
  const lower = mood.toLowerCase();
  if (/\b(focus|focused|study|studying|concentrate|productive|work)\b/.test(lower)) return "focus";
  if (/\b(calm|relax|relaxed|stress|stressed|anxious|anxiety|overwhelmed|tired|peaceful)\b/.test(lower)) return "calm";
  if (/\b(happy|hopeful|excited|upbeat|energetic|motivated|good|great|joyful)\b/.test(lower)) return "lift";
  return "reflective";
}

function showMusicRecommendations(mood, genre) {
  const moodCategory = getMoodCategory(mood);
  const recommendations = musicTracks
    .filter((track) => track.genre === genre)
    .sort((a, b) => Number(b.moods.includes(moodCategory)) - Number(a.moods.includes(moodCategory)))
    .slice(0, 3);

  musicResults.innerHTML = `
    <h3 class="music-results-heading">Picks for “${escapeHtml(mood)}” · ${escapeHtml(genre)}</h3>
    ${recommendations.map((track) => {
      const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${track.title} ${track.artist}`)}`;
      const reason = track.moods.includes(moodCategory)
        ? track.reason
        : `A different ${genre} sound to explore.`;
      return `
        <article class="music-card">
          <span class="music-card-tag">${escapeHtml(track.genre)}</span>
          <h3>${escapeHtml(track.title)}</h3>
          <p>${escapeHtml(track.artist)}</p>
          <p class="music-reason">${escapeHtml(reason)}</p>
          <a href="${searchUrl}" target="_blank" rel="noopener noreferrer">Find this track</a>
        </article>`;
    }).join("")}`;
}

function switchView(view) {
  const isChat = view === "chat";
  const views = {
    chat: messages,
    music: musicView,
    diary: diaryView,
    mood: moodView
  };
  const navigation = {
    chat: inboxNav,
    music: musicNav,
    diary: diaryNav,
    mood: moodNav
  };
  const headers = {
    music: ["Music finder", "Find a soundtrack for right now"],
    diary: ["Diary", "Saved on this device"],
    mood: ["Mood tracker", "Your personal check-in history"]
  };

  Object.entries(views).forEach(([name, element]) => {
    element.hidden = name !== view;
  });
  Object.entries(navigation).forEach(([name, button]) => {
    button.classList.toggle("active", name === view);
    button.setAttribute("aria-pressed", String(name === view));
  });
  chatContainer.classList.toggle("tool-mode", !isChat);
  appShell.classList.toggle("tool-mode", !isChat);
  title.textContent = isChat ? topic : headers[view][0];
  status.textContent = isChat ? "Your support companion" : headers[view][1];
  sidebar.classList.remove("open");
  backdrop.classList.remove("open");
}

inboxNav.addEventListener("click", () => switchView("chat"));
musicNav.addEventListener("click", () => switchView("music"));
diaryNav.addEventListener("click", () => switchView("diary"));
moodNav.addEventListener("click", () => switchView("mood"));
musicForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showMusicRecommendations(moodInput.value.trim(), genreSelect.value);
});

diaryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!diaryHistoryState.readable) {
    showNotice("Diary history couldn't be read, so nothing was changed.");
    return;
  }
  const entry = {
    createdAt: new Date().toISOString(),
    feeling: diaryFeeling.value,
    text: diaryText.value.trim()
  };
  const updatedEntries = [entry, ...diaryHistoryState.entries];
  if (!saveEntries("unmuteens-diary-history", updatedEntries, "diary entry")) return;
  diaryHistoryState.entries = updatedEntries;
  renderDiaryHistory();
  diaryForm.reset();
  showNotice("Diary entry saved on this device.");
});

moodForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!moodHistoryState.readable) {
    showNotice("Mood history couldn't be read, so nothing was changed.");
    return;
  }
  const entry = {
    createdAt: new Date().toISOString(),
    feeling: moodFeeling.value,
    energy: moodEnergy.value,
    stress: moodStress.value,
    note: moodNote.value.trim()
  };
  const updatedEntries = [entry, ...moodHistoryState.entries];
  if (!saveEntries("unmuteens-mood-history", updatedEntries, "mood check-in")) return;
  moodHistoryState.entries = updatedEntries;
  renderMoodHistory();
  moodForm.reset();
  showNotice("Mood check-in saved on this device.");
});

const replyPlaceholders = {
  en: "Write what’s on your mind…",
  ko: "마음속 이야기를 적어 보세요…",
  ja: "今の気持ちを書いてください…",
  zh: "写下你现在的想法…"
};
const languageNotices = {
  en: "I’ll reply in English.",
  ko: "한국어로 답할게요.",
  ja: "日本語で返信するね。",
  zh: "我会用中文回复。"
};

languageSelect.addEventListener("change", () => {
  language = languageSelect.value;
  input.placeholder = replyPlaceholders[language];
  showNotice(languageNotices[language]);
});

async function fileToBase64(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (chatBusy) return;
  const typedMessage = input.value.trim();
  if (selectedAttachment && selectedAttachment.size > 5_000_000) {
    showNotice("Photos must be smaller than 5 MB.");
    return;
  }
  const messageContent = typedMessage || (selectedAttachment ? "Please look at this photo and help me understand it." : "");
  const text = [typedMessage, selectedAttachment && "📷 Photo attached"]
    .filter(Boolean)
    .join("\n");
  if (!text) return;

  if (!hasAccountConfig && !hasPartialAccountConfig) {
    addMessage(text, "user");
    const reply = makeReply(messageContent);
    input.value = "";
    input.style.height = "40px";
    selectedAttachment = null;
    attachmentInput.value = "";
    const typing = addTyping();
    showNotice("Offline demo replies · connect the account and AI services for real conversations.");
    window.setTimeout(() => {
      typing.remove();
      addMessage(reply, "assistant");
    }, 650);
    return;
  }
  if (!hasAccountConfig) {
    showNotice("Account setup is incomplete. Check chat-config.js and cloudflare/SETUP.md.");
    return;
  }
  if (!accountSession) {
    showNotice("Sign in to start your AI chat.");
    openAccountDialog();
    return;
  }

  chatBusy = true;
  document.getElementById("sendButton").disabled = true;
  addMessage(text, "user");
  const replyTopic = topic;
  const history = (conversationHistory.get(replyTopic) ?? []).slice(-12).map(({ text: messageText, sender }) => ({
    role: sender === "assistant" ? "assistant" : "user",
    content: sender === "user" && selectedAttachment && messageText.endsWith("📷 Photo attached")
      ? messageContent
      : messageText
  }));
  const typing = addTyping();
  input.value = "";
  input.style.height = "40px";
  try {
    const photo = selectedAttachment ? {
      mimeType: selectedAttachment.type,
      data: await fileToBase64(selectedAttachment)
    } : null;
    const response = await chatServiceRequest("chat", {
      method: "POST",
      body: {
        messages: history,
        photo,
        language,
        topic: replyTopic,
        personality
      }
    });
    typing.remove();
    if (response.usage) {
      accountUsage = response.usage;
      updateAccountUI();
    }
    selectedAttachment = null;
    attachmentInput.value = "";
    if (topic === replyTopic) {
      addMessage(response.reply, "assistant");
    } else {
      const history = conversationHistory.get(replyTopic) ?? [];
      history.push({ text: response.reply, sender: "assistant" });
      conversationHistory.set(replyTopic, history);
      updateConversationPreview(response.reply, replyTopic);
    }
  } catch (error) {
    console.error("Chat request failed", error);
    typing.remove();
    if (error.usage) {
      accountUsage = error.usage;
      updateAccountUI();
    }
    const currentHistory = conversationHistory.get(replyTopic) ?? [];
    if (currentHistory.at(-1)?.sender === "user") currentHistory.pop();
    conversationHistory.set(replyTopic, currentHistory);
    const priorMessage = currentHistory.at(-1)?.text ?? topicPrompts[replyTopic];
    updateConversationPreview(priorMessage, replyTopic);
    if (topic === replyTopic) renderConversation();
    input.value = typedMessage;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    showNotice(describeAuthError(error));
    if (error.message === "unauthorized") {
      accountSession = null;
      accountUsage = null;
      localStorage.removeItem(accountStorageKey);
      updateAccountUI();
      openAccountDialog();
    }
  } finally {
    chatBusy = false;
    document.getElementById("sendButton").disabled = false;
  }
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

input.addEventListener("input", () => {
  input.style.height = "40px";
  input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
});

document.querySelectorAll(".topic").forEach((button) => {
  button.addEventListener("click", () => {
    switchView("chat");
    document.querySelector(".topic.active")?.classList.remove("active");
    button.classList.add("active");
    topic = button.dataset.topic;
    title.textContent = topic;
    status.textContent = "Your support companion";
    if (!conversationHistory.has(topic)) {
      conversationHistory.set(topic, [{ text: topicPrompts[topic], sender: "assistant" }]);
    }
    renderConversation();
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
  });
});

document.getElementById("newChat").addEventListener("click", () => {
  switchView("chat");
  conversationHistory.set(topic, [{ text: topicPrompts[topic], sender: "assistant" }]);
  renderConversation();
  updateConversationPreview(topicPrompts[topic]);
  sidebar.classList.remove("open");
  backdrop.classList.remove("open");
});

document.querySelector(".add-button").addEventListener("click", () => attachmentInput.click());
attachmentInput.addEventListener("change", () => {
  selectedAttachment = attachmentInput.files?.[0] ?? null;
  if (!selectedAttachment) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(selectedAttachment.type)) {
    selectedAttachment = null;
    attachmentInput.value = "";
    showNotice("Choose a JPG, PNG, or WebP photo.");
    return;
  }
  if (selectedAttachment.size > 5_000_000) {
    selectedAttachment = null;
    attachmentInput.value = "";
    showNotice("Photos must be smaller than 5 MB.");
    return;
  }
  showNotice("Photo ready · the weekly upload limit is checked when you send.");
});

emojiButton.addEventListener("click", () => {
  const isOpening = emojiPicker.hidden;
  emojiPicker.hidden = !isOpening;
  emojiButton.setAttribute("aria-expanded", String(isOpening));
  if (isOpening) {
    emojiSearch.value = "";
    activeEmojiCategory = "smileys";
    renderEmojiPicker();
    emojiSearch.focus();
  }
});

emojiSearch.addEventListener("input", renderEmojiPicker);
emojiTone.addEventListener("change", renderEmojiPicker);

document.addEventListener("click", (event) => {
  const clickPath = event.composedPath();
  if (!emojiPicker.hidden && !clickPath.includes(emojiPicker) && !clickPath.includes(emojiButton)) {
    emojiPicker.hidden = true;
    emojiButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !emojiPicker.hidden) {
    emojiPicker.hidden = true;
    emojiButton.setAttribute("aria-expanded", "false");
    emojiButton.focus();
  }
});

document.getElementById("viewProfile").addEventListener("click", openPanel);
document.getElementById("videoCallButton").addEventListener("click", () => {
  showNotice("Video calls aren’t available in this preview.");
});
document.getElementById("voiceCallButton").addEventListener("click", () => {
  showNotice("Voice calls aren’t available in this preview.");
});

conversationSearch.addEventListener("input", () => {
  const query = conversationSearch.value.trim().toLowerCase();
  conversationList.querySelectorAll(".topic").forEach((button) => {
    button.hidden = !`${button.dataset.topic} ${button.dataset.preview}`.toLowerCase().includes(query);
  });
});

conversationSort.addEventListener("change", sortConversations);

conversationList.querySelectorAll(".topic").forEach((button, index) => {
  button.dataset.order = String(1000 - index);
});
sortConversations();
renderConversation();

function openPanel() {
  panel.classList.add("open");
  backdrop.classList.add("open");
}
function closePanel() {
  panel.classList.remove("open");
  backdrop.classList.remove("open");
  sidebar.classList.remove("open");
}

document.getElementById("personalityButton").addEventListener("click", openPanel);
document.getElementById("closePanel").addEventListener("click", closePanel);
backdrop.addEventListener("click", closePanel);

document.querySelectorAll(".personality-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelector(".personality-card.active")?.classList.remove("active");
    card.classList.add("active");
    personality = card.dataset.personality;
    document.getElementById("personalityName").textContent = personality;
    document.getElementById("personalityOrb").textContent = card.dataset.letter;
    window.setTimeout(closePanel, 180);
  });
});

document.getElementById("mobileMenu").addEventListener("click", () => {
  sidebar.classList.add("open");
  backdrop.classList.add("open");
});
