let socket;

function connectChat() {
    socket = new WebSocket(
        "ws://127.0.0.1:8000/ws/chat/"
    );

    socket.onopen = function () {
        
        chatMessages.hidden = false;
        chatInputArea.hidden = false;
        minimizeButton.textContent = "−";
        addNotification(
            "You are connected to NEIU Music Store Support."
        );

        document.getElementById("chat-input").disabled = false;
        document.getElementById("chat-send").disabled = false;

        const button = document.getElementById("chat-disconnect");
        button.textContent = "End Chat";
        button.classList.remove("connect");
        button.disabled = false;
    };

    socket.onmessage = function (event) {
        const data = JSON.parse(event.data);

        const container = document.getElementById("chat-messages");
        const message = document.createElement("p");

        message.textContent = data.message;

        if (data.is_mine) {
            message.classList.add("sent");
        } else {
            message.classList.add("received");
        }

        container.appendChild(message);
        container.scrollTop = container.scrollHeight;
    };

    socket.onclose = function (event) {
        addNotification(
            event.code === 1000
                ? "This chat has ended."
                : "Chat connection lost."
        );

        document.getElementById("chat-input").disabled = true;
        document.getElementById("chat-send").disabled = true;

        const button = document.getElementById("chat-disconnect");
        button.textContent = "Connect";
        button.classList.add("connect");
        button.disabled = false;
    };
}

function addNotification(text) {
    const container = document.getElementById("chat-messages");
    const notification = document.createElement("p");

    notification.textContent = text;
    notification.classList.add("chat-ended");

    container.appendChild(notification);
    container.scrollTop = container.scrollHeight;
}

export function sendMessage(message) {
    if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({
            message: message
        }));
    }
}

document.getElementById("chat-disconnect")
    .addEventListener("click", () => {

        if (socket && socket.readyState === WebSocket.OPEN) {
            socket.close(1000);
        } else if (!socket || socket.readyState === WebSocket.CLOSED) {
            connectChat();
        }
    });


const minimizeButton = document.getElementById("chat-minimize");
const chatMessages = document.getElementById("chat-messages");
const chatInputArea = document.querySelector(".chat-input-area");

// Start minimized
chatMessages.hidden = true;
chatInputArea.hidden = true;
minimizeButton.textContent = "+";

// Expand or minimize
minimizeButton.addEventListener("click", () => {

    const isHidden = chatMessages.hidden;

    chatMessages.hidden = !isHidden;
    chatInputArea.hidden = !isHidden;

    minimizeButton.textContent = isHidden ? "−" : "+";
});