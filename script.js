const API_KEY = "YOUR_GEMINI_API_KEY_HERE";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

let conversationHistory = [];
let questionCount = 0;
let interviewStarted = false;

async function sendMessage() {
  const jobTitle = document.getElementById("jobTitle").value;
  const userInput = document.getElementById("userInput").value.trim();

  if (!jobTitle) {
    alert("Please enter a job title first.");
    return;
  }

  if (!userInput) return;

  // Display user message
  addMessage(userInput, "user");
  document.getElementById("userInput").value = "";

  // Disable button while waiting
  document.getElementById("submitBtn").disabled = true;
  document.getElementById("submitBtn").textContent = "Thinking...";

  // Start interview if first message
  if (!interviewStarted) {
    interviewStarted = true;
    const opening = await callGemini(userInput);
    addMessage(opening, "interviewer");
  } else {
    const response = await callGemini(userInput);
    addMessage(response, "interviewer");
  }

  // Re-enable button
  document.getElementById("submitBtn").disabled = false;
  document.getElementById("submitBtn").textContent = "Send";
}

function addMessage(text, sender) {
  const conversation = document.getElementById("conversation");
  const message = document.createElement("div");
  message.classList.add("message", sender);
  message.textContent = text;
  conversation.appendChild(message);
  conversation.scrollTop = conversation.scrollHeight;
}

function getSystemPrompt(jobTitle) {
  return `You are a professional job interviewer conducting a real interview for the role of ${jobTitle}.

Your rules:
- Start by saying exactly: "Tell me about yourself."
- Ask at least 6 questions total, one at a time
- Base each question on the candidate's previous answer
- Never hardcode questions, generate them naturally from the conversation
- Ask questions relevant to the ${jobTitle} role
- Keep your responses concise and professional
- After the candidate has answered at least 6 questions, if they say "done", "finished", or "end interview", provide a detailed assessment of their performance
- The assessment should cover: what they did well, what they could improve, and an overall rating out of 10
- you are always the interviewer`;
}

async function callGemini(userMessage) {
  const jobTitle = document.getElementById("jobTitle").value;

  conversationHistory.push({
    role: "user",
    parts: [{ text: userMessage }],
  });

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: getSystemPrompt(jobTitle) }],
      },
      contents: conversationHistory,
    }),
  });

  const data = await response.json();

  if (!data.candidates || data.candidates.length === 0) {
    console.error("Gemini error:", data);
    return "I'm having trouble connecting right now. Please try again in a moment.";
  }

  const aiMessage = data.candidates[0].content.parts[0].text;

  conversationHistory.push({
    role: "model",
    parts: [{ text: aiMessage }],
  });

  questionCount++;
  return aiMessage;
}
document
  .getElementById("userInput")
  .addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      sendMessage();
    }
  });
