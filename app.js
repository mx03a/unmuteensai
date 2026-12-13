const messages = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const title = document.getElementById("conversationTitle");
const status = document.getElementById("conversationStatus");
const panel = document.getElementById("personalityPanel");
const backdrop = document.getElementById("backdrop");
const sidebar = document.querySelector(".sidebar");

let personality = "Grounded";
let topic = "School";

const topicPrompts = {
  School: "What’s been going on at school lately?",
  Friends: "What has been happening with your friends?",
  Relationships: "What would you like support with in your relationship?",
  Sports: "What’s been happening with sports or your team?",
  Homework: "What part of your homework or schoolwork feels hardest right now?",
  Music: "What’s on your mind about music?",
  "Something else": "What would feel helpful to talk about?"
};

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function addMessage(text, sender) {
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
  event.preventEventDefault?.();
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";
  input.style.height = "40px";
  const typing = addTyping();
  window.setTimeout(() => {
    typing.remove();
    addMessage(makeReply(text), "assistant");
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
    addMessage(topicPrompts[topic], "assistant");
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
  });
});

document.getElementById("newChat").addEventListener("click", () => {
  messages.querySelectorAll(".message-row").forEach((row) => row.remove());
  addMessage(topicPrompts[topic], "assistant");
  sidebar.classList.remove("open");
  backdrop.classList.remove("open");
});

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
