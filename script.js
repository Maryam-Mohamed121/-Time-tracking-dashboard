const buttons = document.querySelectorAll(".change-time-btn");
const cards = document.querySelectorAll(".outer-card");
// an empty array to store tha data into it
let timeData = [];
let currentPeriod = "daily";
// fetch data from json file
fetch("data.json")
  .then((res) => res.json())
  .then((data) => {
    timeData = data;
    updateUI();
  });

function updateUI() {
  cards.forEach((card) => {
    const title = card.dataset.title;
    const dataItem = timeData.find((item) => item.title === title);

    const current = dataItem.timeframes[currentPeriod].current;
    const previous = dataItem.timeframes[currentPeriod].previous;

    card.querySelector(".hours").textContent = `${current}hrs`;

    const label =
      currentPeriod === "daily"
        ? "Yesterday"
        : currentPeriod === "weekly"
        ? "Last Week"
        : "Last Month";

    card.querySelector(".previous").textContent = `${label} - ${previous}hrs`;
  });
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentPeriod = btn.textContent.toLowerCase();
    updateUI();
  });
});
