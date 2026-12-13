const messages = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const title = document.getElementById("conversationTitle");
const status = document.getElementById("conversationStatus");
const panel = document.getElementById("personalityPanel");
const backdrop = document.getElementById("backdrop");
const sidebar = document.querySelector(".sidebar");
const conversationList = document.getElementById("conversationList");
const conversationSearch = document.getElementById("conversationSearch");
const conversationSort = document.getElementById("conversationSort");
const attachmentInput = document.getElementById("attachmentInput");
const interactionNotice = document.getElementById("interactionNotice");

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
    return "I’m really sorry you’re carrying this. You deserve support right now. If you might act on it or are in immediate danger, call local emergency services or a crisis line. Are you in a safe place with someone you trust?";
  }
  if (/\b(sad|depressed|anxiety|worried|panic|lonely|overwhelmed)\b/.test(lower)) {
    const replies = {
      Grounded: "That sounds heavy. We don’t need to solve it all at once. What has been weighing on you most today?",
      Emotional: "I’m really glad you told me. It makes sense that this feels so painful and exhausting. You don’t have to carry it alone in this moment.",
      Straightforward: "That sounds difficult. Start by naming the biggest problem in one sentence. Then we can decide the smallest useful next step.",
      Encouraging: "You’re dealing with a lot, and you’re still here talking about it—that matters. Let’s take this one small step at a time."
    };
    return replies[personality];
  }
  if (/\b(school|teacher|class|grade|exam|test)\b/.test(lower)) {
    const replies = {
      Grounded: "Let’s separate what is happening from what you’re telling yourself about it. What’s one specific school situation that feels hardest?",
      Emotional: "School pressure can make everything feel more intense than it should. I’m here with you—what happened that hurt or stressed you most?",
      Straightforward: "What subject or situation is behind most of the stress? Give me the facts, then we’ll build a plan.",
      Encouraging: "You can handle this more than it feels like right now. Which school situation would be most helpful to work through first?"
    };
    return replies[personality];
  }
  if (/\b(friend|friends|friendship)\b/.test(lower)) {
    const replies = {
      Grounded: "Friendship problems are easier to approach with specifics. What happened, and what do you wish had gone differently?",
      Emotional: "That can really hurt, especially when it involves someone you trust. I’m listening—what would it feel like to say out loud?",
      Straightforward: "What is the situation, what boundary do you need, and what conversation has to happen?",
      Encouraging: "It makes sense to feel unsettled when a friendship is uncertain. You deserve respect—want to figure out the next message together?"
    };
    return replies[personality];
  }
  const replies = {
    Grounded: "I hear you. Let’s slow it down: what happened, what are you feeling, and what would a good outcome look like for you?",
    Emotional: "That sounds like a lot to hold. You deserve space to feel it fully—what part of this hurts or matters most?",
    Straightforward: "Here’s the useful thing to do next: tell me exactly what happened and what decision you need help making.",
    Encouraging: "Thanks for opening up. You don’t have to have the perfect words—tell me the main thing you wish could feel easier."
  };
  return replies[personality];
}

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
