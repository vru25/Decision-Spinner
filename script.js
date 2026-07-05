function pickChoice() {
  let input = document.getElementById("choices").value;
  let options = input.split(",");
  options = options.filter(item => item.trim() !== "");
  let total = options.length;
  document.getElementById("count").innerText =
    "Total options: " + total;
  if (total === 0) {
    document.getElementById("result").innerText =
      "Please enter some options.";
    return;
  }
  let randomNumber =
    Math.floor(Math.random() * total);
  let answer = options[randomNumber];
  document.getElementById("result").innerText =
    "✨ You should choose: " + answer.trim();
}