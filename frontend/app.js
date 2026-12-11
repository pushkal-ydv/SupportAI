
const API_URL = "http://localhost:5000/api/chat";

const messageInput = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const chatArea = document.getElementById("chatArea");
const welcomeScreen = document.getElementById("welcomeScreen");
const sendBtn = document.getElementById("sendBtn");

let sessionId = localStorage.getItem("supportai_session");

// Add message to chat
function addMessage(role, content) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${role}`;

    const contentDiv = document.createElement("div");
    contentDiv.className = "message-content";
    contentDiv.textContent = content;

    messageDiv.appendChild(contentDiv);
    messages.appendChild(messageDiv);

    chatArea.scrollTop = chatArea.scrollHeight;

    return contentDiv;
}

// Typing indicator
function showTyping() {
    hideTyping();

    const typingDiv = document.createElement("div");
    typingDiv.id = "typingIndicator";
    typingDiv.className = "typing";
    typingDiv.textContent = "SupportAI is thinking...";

    messages.appendChild(typingDiv);
    chatArea.scrollTop = chatArea.scrollHeight;
}

function hideTyping() {
    const typingDiv = document.getElementById("typingIndicator");

    if (typingDiv) {
        typingDiv.remove();
    }
}

// STREAMING CHAT
async function sendMessage() {
    const message = messageInput.value.trim();

    if (!message || sendBtn.disabled) return;

    welcomeScreen.style.display = "none";

    addMessage("user", message);

    messageInput.value = "";
    sendBtn.disabled = true;

    showTyping();

    let assistantDiv = null;
    let assistantContent = "";
    let receivedDone = false;
    let buffer = "";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message,
                sessionId
            })
        });

        if (!response.ok) {
            const errorData = await response.json();

            throw new Error(
                errorData.details ||
                errorData.error ||
                "Server request failed"
            );
        }

        if (!response.body) {
            throw new Error("Streaming is not supported");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        hideTyping();

        while (true) {
            const { value, done } = await reader.read();

            if (done) break;

            buffer += decoder.decode(value, {
                stream: true
            });

            const events = buffer.split("\n\n");
            buffer = events.pop() || "";

            for (const event of events) {
                const dataLine = event
                    .split("\n")
                    .find(line => line.startsWith("data: "));

                if (!dataLine) continue;

                const data = JSON.parse(dataLine.slice(6));

                // Handle errors
                if (data.error) {
                    throw new Error(data.error);
                }

                // Display incoming tokens
                if (data.token) {
                    if (!assistantDiv) {
                        assistantDiv = addMessage("assistant", "");
                    }

                    assistantContent += data.token;
                    assistantDiv.textContent = assistantContent;

                    chatArea.scrollTop = chatArea.scrollHeight;
                }

                // Handle completed response
                if (data.done) {
                    receivedDone = true;

                    if (data.sessionId) {
                        sessionId = data.sessionId;

                        localStorage.setItem(
                            "supportai_session",
                            sessionId
                        );
                    }
                }
            }
        }

        // Process any remaining buffered event
        if (buffer.trim()) {
            const dataLine = buffer
                .split("\n")
                .find(line => line.startsWith("data: "));

            if (dataLine) {
                const data = JSON.parse(dataLine.slice(6));

                if (data.error) {
                    throw new Error(data.error);
                }

                if (data.token) {
                    if (!assistantDiv) {
                        assistantDiv = addMessage("assistant", "");
                    }

                    assistantContent += data.token;
                    assistantDiv.textContent = assistantContent;
                }

                if (data.done) {
                    receivedDone = true;

                    if (data.sessionId) {
                        sessionId = data.sessionId;
                        localStorage.setItem(
                            "supportai_session",
                            sessionId
                        );
                    }
                }
            }
        }

        if (!receivedDone) {
            throw new Error("Streaming ended unexpectedly");
        }

    } catch (error) {
        console.error("Chat error:", error);

        if (assistantDiv) {
            assistantDiv.textContent +=
                "\n\nSorry, the response was interrupted.";
        } else {
            addMessage(
                "assistant",
                "Sorry, I couldn't connect to SupportAI. Please check the backend server."
            );
        }

    } finally {
        hideTyping();
        sendBtn.disabled = false;
        messageInput.focus();
    }
}

// Suggestion buttons
function sendSuggestion(message) {
    messageInput.value = message;
    sendMessage();
}

// New chat
function newChat() {
    sessionId = null;

    localStorage.removeItem("supportai_session");

    messages.innerHTML = "";

    welcomeScreen.style.display = "block";

    messageInput.value = "";
    messageInput.focus();
}

// Enter to send, Shift + Enter for new line
messageInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});
