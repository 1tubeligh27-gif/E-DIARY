const diaryPage = document.getElementById("diary-page");
const introPage = document.getElementById("intro-page");
const openButton = document.getElementById("open-diary-btn");
const oldButton = document.getElementById("old-diaries-btn");
const backButton = document.getElementById("back-btn");
const saveButton = document.getElementById("save-btn");
const topicInput = document.getElementById("topic-input");
const contentInput = document.getElementById("content-input");
const savedBox = document.getElementById("saved-entries");

const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
});
document.getElementById("today-date").textContent = currentDate;

let entries = JSON.parse(localStorage.getItem("Contentt")) || {};

if (entries[currentDate]) {
    topicInput.value = entries[currentDate].topic;
    contentInput.value = entries[currentDate].content;
}

function showPage(name) {
    introPage.hidden = name !== "start";
    diaryPage.hidden = name !== "write";
    saveButton.hidden = name !== "write";
    savedBox.hidden = name !== "old";
    backButton.hidden = name === "start";
}

function viewPastEntries() {
    savedBox.innerHTML = "";
    const dates = Object.keys(entries).sort(function (a, b) {
        return (entries[b].time || Date.parse(b) || 0) - (entries[a].time || Date.parse(a) || 0);
    });

    if (dates.length === 0) {
        savedBox.textContent = "No past entries yet.";
    }

    dates.forEach(function (date) {
        const box = document.createElement("details");
        const title = document.createElement("summary");
        const text = document.createElement("p");
        title.textContent = date + (entries[date].topic ? " - " + entries[date].topic : "");
        text.textContent = entries[date].content;
        text.style.whiteSpace = "pre-wrap";
        box.append(title, text);
        savedBox.append(box);
    });
    showPage("old");
}

function saveDiary(event) {
    event.preventDefault();
    entries[currentDate] = {
        topic: topicInput.value,
        content: contentInput.value,
        time: Date.now()
    };
    localStorage.setItem("Contentt", JSON.stringify(entries));
    alert("Saved!");
}

openButton.addEventListener("click", function () { showPage("write"); });
oldButton.addEventListener("click", viewPastEntries);
backButton.addEventListener("click", function () { showPage("start"); });
saveButton.addEventListener("click", saveDiary);

showPage("start");