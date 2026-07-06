console.log("script.js linked!");

// Auto-fill the current week's days and dates
const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function getOrdinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function getMondayOfCurrentWeek() {
  const today = new Date();
  const day = today.getDay(); // 0 = Sun, 1 = Mon ...
  const diff = (day === 0) ? -6 : 1 - day; // adjust so Monday = start
  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function fillWeekDates() {
  const monday = getMondayOfCurrentWeek();
  const rows = document.querySelectorAll("tbody tr");

  rows.forEach((row, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    const dayCell = row.querySelector(".day");
    const dateCell = row.querySelector(".date");

    if (dayCell) dayCell.textContent = dayNames[date.getDay()];
    if (dateCell) {
      const month = monthNames[date.getMonth()];
      const dayNum = getOrdinal(date.getDate());
      dateCell.textContent = `${month} ${dayNum}`;
    }
  });
}

fillWeekDates();