function current() {
  let date = new Date();
  let hour = date.getHours();
  let minute = date.getMinutes();
  let second = date.getSeconds();
  let session = "AM";

  if (hour == 0) {
    hour = 12;
  }
  if (hour > 12) {
    hour = hour - 12;
    session = "PM";
  }

  // Add leading zero
  hour = (hour < 10) ? "0" + hour : hour;
  minute = (minute < 10) ? "0" + minute : minute;
  second = (second < 10) ? "0" + second : second;

  let time = hour + ":" + minute + ":" + second + " " + session;
  document.getElementById("dabba").innerText = time;

  setTimeout(current, 1000);
}

// Dark/Light mode toggle
function toggleMode() {
  document.body.classList.toggle("night");
}

current();
