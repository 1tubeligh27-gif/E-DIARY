
const PAGE = document.getElementById("DIARY-INTERFACE");
const MAIN = document.getElementById("questioning")
const Diaary = document.getElementById("DIARY")
function gotodiary() {
    PAGE.style.display = "block";
    MAIN.style.display="none"
}

Diaary.addEventListener("click", gotodiary);

const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
});
document.getElementById("TODAYSDATE").textContent = currentDate;