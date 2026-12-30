var current = "red";
var timer;
function showLight(colour) {
  var red = document.getElementById("red");
  var yellow = document.getElementById("yellow");
  var green = document.getElementById("green");
  var message = document.getElementById("message");

  red.style.backgroundColor = "grey";
  yellow.style.backgroundColor = "grey";
  green.style.backgroundColor = "grey";

  if (colour == "red") {
    red.style.backgroundColor = "red";
    message.innerHTML = "STOP";
    message.style.color = "#dc2626";
  } else if (colour == "yellow") {
    yellow.style.backgroundColor = "gold";
    message.innerHTML = "GET READY";
    message.style.color = "#d97706";
  } else {
    green.style.backgroundColor = "limegreen";
    message.innerHTML = "GO";
    message.style.color = "#059669";
  }

  current = colour;
  clearTimeout(timer);
  if (colour == "yellow") {
    timer = setTimeout(nextLight, 2000); // 2 seconds
  } else {
    timer = setTimeout(nextLight, 5000); // 5 seconds
  }
}
function nextLight() {
  if (current == "red") {
    showLight("yellow");
  } else if (current == "yellow") {
    showLight("green");
  } else {
    showLight("red");
  }
}
showLight("red");
