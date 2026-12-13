const messages = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const title = document.getElementById("conversationTitle");
const status = document.getElementById("conversationStatus");
const panel = document.getElementById("personalityPanel");
const backdrop = document.getElementById("backdrop");
const sidebar = document.querySelector(".sidebar");
const chatContainer = document.querySelector(".chat");
const conversationList = document.getElementById("conversationList");
const conversationSearch = document.getElementById("conversationSearch");
const conversationSort = document.getElementById("conversationSort");
const attachmentInput = document.getElementById("attachmentInput");
const interactionNotice = document.getElementById("interactionNotice");
const chatTab = document.getElementById("chatTab");
const musicTab = document.getElementById("musicTab");
const musicView = document.getElementById("musicView");
const musicForm = document.getElementById("musicForm");
const moodInput = document.getElementById("moodInput");
const genreSelect = document.getElementById("genreSelect");
const musicResults = document.getElementById("musicResults");

let personality = "Grounded";
let topic = "School";
let selectedAttachment = null;
let noticeTimeout;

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

function addTyping() {
  const row = document.createElement("div");
  row.className = "message-row assistant typing";
  row.innerHTML = `<div class="assistant-avatar">u</div><div class="bubble-wrap"><div class="bubble"><i></i><i></i><i></i></div></div>`;
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
  return row;
}

function makeReply(text) {
  const lower = text.toLowerCase();
  if (/\b(suicide|kill myself|hurt myself|self-harm|end my life)\b/.test(lower)) {
    return "That sounds really heavy, and I’m glad you told me. If you feel like you might hurt yourself or you’re in immediate danger, please get near a trusted adult now and contact local emergency services or a crisis line. Are you somewhere safe right now?";
  }
  if (/\b(sad|depressed|anxiety|worried|panic|lonely|overwhelmed)\b/.test(lower)) {
    const replies = {
      Grounded: "Oh, that sounds like a lot to carry. Want to tell me what happened today?",
      Emotional: "That really does sound painful. I’m glad you told me—you don’t have to make it sound okay here.",
      Straightforward: "I’m sorry it’s hitting this hard. Do you want to vent, or would it help to figure out one next step?",
      Encouraging: "Oof, that’s a lot. You don’t have to sort it all out at once. What’s one small thing that might help right now?"
    };
    return replies[personality];
  }
  if (/\b(school|teacher|class|grade|exam|test)\b/.test(lower)) {
    const replies = {
      Grounded: "Oof, school pressure can pile up fast. What happened today that stuck with you?",
      Emotional: "That sounds so frustrating. You deserved a little more support with that—what part is bothering you most?",
      Straightforward: "That sounds stressful. What’s the deadline or situation we need to deal with first?",
      Encouraging: "It makes sense that this feels big right now. We can take it one piece at a time—what’s first on your mind?"
    };
    return replies[personality];
  }
  if (/\b(friend|friends|friendship)\b/.test(lower)) {
    const replies = {
      Grounded: "Ouch, friend stuff can get confusing quickly. What happened between you two?",
      Emotional: "That would sting, especially coming from a friend. Do you want to tell me what they said or did?",
      Straightforward: "That sounds messy. What do you want to happen next, and what’s in your control?",
      Encouraging: "Friendship bumps can make you second-guess everything. You’re not wrong for feeling off—what happened?"
    };
    return replies[personality];
  }
  const replies = {
    Grounded: "I’m with you. What part of this is taking up the most space in your head right now?",
    Emotional: "Thanks for trusting me with it. You don’t need perfect words—start wherever it feels easiest.",
    Straightforward: "Okay, let’s untangle it together. What happened first?",
    Encouraging: "I’m glad you reached out. Even a small step counts—what would feel a tiny bit easier right now?"
  };
  return replies[personality];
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
  const showMusic = view === "music";
  chatContainer.classList.toggle("music-mode", showMusic);
  messages.hidden = showMusic;
  musicView.hidden = !showMusic;
  chatTab.classList.toggle("active", !showMusic);
  musicTab.classList.toggle("active", showMusic);
  chatTab.setAttribute("aria-pressed", String(!showMusic));
  musicTab.setAttribute("aria-pressed", String(showMusic));
  title.textContent = showMusic ? "Music finder" : topic;
  status.textContent = showMusic ? "Find a soundtrack for right now" : "Your support companion";
}

chatTab.addEventListener("click", () => switchView("chat"));
musicTab.addEventListener("click", () => switchView("music"));
musicForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showMusicRecommendations(moodInput.value.trim(), genreSelect.value);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const typedMessage = input.value.trim();
  const text = [typedMessage, selectedAttachment && `📎 ${selectedAttachment.name}`]
    .filter(Boolean)
    .join("\n");
  if (!text) return;

  addMessage(text, "user");
  const replyTopic = topic;
  const reply = makeReply(typedMessage || "I attached a file");
  input.value = "";
  input.style.height = "40px";
  selectedAttachment = null;
  attachmentInput.value = "";
  const typing = addTyping();
  window.setTimeout(() => {
    typing.remove();
    if (topic === replyTopic) {
      addMessage(reply, "assistant");
    } else {
      const history = conversationHistory.get(replyTopic) ?? [];
      history.push({ text: reply, sender: "assistant" });
      conversationHistory.set(replyTopic, history);
      updateConversationPreview(reply, replyTopic);
    }
  }, 650);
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
  if (selectedAttachment) showNotice(`Attached ${selectedAttachment.name}`);
});

document.getElementById("emojiButton").addEventListener("click", () => {
  const emoji = "🙂";
  const start = input.selectionStart;
  const end = input.selectionEnd;
  input.value = `${input.value.slice(0, start)}${emoji}${input.value.slice(end)}`;
  input.focus();
  input.setSelectionRange(start + emoji.length, start + emoji.length);
  input.dispatchEvent(new Event("input"));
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
