let keyEvent = [];
const events = document.querySelectorAll(".event");
window.addEventListener("keydown", (e) => {
    keyEvent = [e.key, e.keyCode, e.code];
    events.forEach((element, idx) => {
        element.textContent = keyEvent[idx];
    });
});
