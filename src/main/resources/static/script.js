
const API_URL = "/api/chat";

const chatArea = document.getElementById("chatArea");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");

let welcomeScreen = document.querySelector(".welcome");

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}-message`;

    const label = document.createElement("div");
    label.className = "message-label";

    label.textContent =
        sender === "user" ? "YOU" : "TOMATO AI";

    const content = document.createElement("div");
    content.textContent = message;

    messageDiv.appendChild(label);
    messageDiv.appendChild(content);

    chatArea.appendChild(messageDiv);

    chatArea.scrollTop = chatArea.scrollHeight;
}

async function sendMessage(message) {

    const text = message.trim();

    if (!text || sendButton.disabled) return;

    if (welcomeScreen) {
        welcomeScreen.remove();
        welcomeScreen = null;
    }

    addMessage(text, "user");

    messageInput.value = "";
    sendButton.disabled = true;

    const loadingDiv = document.createElement("div");
    loadingDiv.className = "message ai-message";
    loadingDiv.textContent = "Tomato AI is thinking...";

    chatArea.appendChild(loadingDiv);

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "text/plain"
            },

            body: text

        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        // Your Java controller returns a String,
        // so we read the response as plain text.

        const aiReply = await response.text();

        loadingDiv.remove();

        addMessage(aiReply, "ai");

    } catch (error) {

        loadingDiv.textContent =
            "Sorry! Unable to connect with Tomato AI. Please check your backend.";

        console.error("Frontend API Error:", error);

    } finally {

        sendButton.disabled = false;
        messageInput.focus();

    }
}

// Send button
sendButton.addEventListener("click", () => {
    sendMessage(messageInput.value);
});

// Enter key to send
messageInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();
        sendMessage(messageInput.value);

    }

});

// Suggested questions and sidebar categories
document.querySelectorAll("[data-message]").forEach(button => {

    button.addEventListener("click", () => {
        sendMessage(button.dataset.message);
    });

});
