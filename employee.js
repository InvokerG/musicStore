const socket = new WebSocket(
    "ws://127.0.0.1:8000/ws/chat/"
);

socket.onopen = function () {
    console.log("Employee connected");
};

socket.onmessage = function (event) {
    const data = JSON.parse(event.data);

    const container = document.getElementById("employee-messages");
    const message = document.createElement("p");

    message.textContent = data.message;
    container.appendChild(message);
};

document.getElementById("employee-send").addEventListener("click", () => {
    const input = document.getElementById("employee-input");

    if (input.value.trim() !== "" && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({
            message: input.value
        }));

        input.value = "";
    }
});