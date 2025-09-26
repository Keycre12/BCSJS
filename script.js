function showInput() {
  let program = document.getElementById("programSelect").value;
  let inputSection = document.getElementById("inputSection");
  inputSection.innerHTML = "";

  if (program === "if") {
    inputSection.innerHTML = `
      <label>Enter Age:</label><br>
      <input type="number" id="ageInput">
    `;
  } else if (program === "ifelse") {
    inputSection.innerHTML = `
      <label>Enter a Number:</label><br>
      <input type="number" id="numInput">
    `;
  } else if (program === "nested") {
    inputSection.innerHTML = `
      <label>Enter Score:</label><br>
      <input type="number" id="scoreInput">
    `;
  }
}

function runProgram() {
  let program = document.getElementById("programSelect").value;

  if (program === "if") {
    checkAge();
  } else if (program === "ifelse") {
    checkEvenOdd();
  } else if (program === "nested") {
    checkScore();
  }
}

function checkAge() {
  let age = document.getElementById("ageInput").value;

  if (age >= 18) {
    document.getElementById("result").innerText = "You are an adult! 🎉";
  }

  if (age < 18) {
    document.getElementById("result").innerText = "You are a minor! 🥺";
  }
}

function checkEvenOdd() {
  let num = document.getElementById("numInput").value;
  num = Number(num);

  if (num % 2 === 0) {
    document.getElementById("result").innerText = "The number is even!";
  } else {
    document.getElementById("result").innerText = "The number is odd!";
  }
}

function checkScore() {
  let score = document.getElementById("scoreInput").value;
  score = Number(score);

  if (score >= 90) {
    document.getElementById("result").innerText = "Excellent! 😁🎉";
  } else if (score >= 80) {
    document.getElementById("result").innerText = "Good! 😊";
  } else if (score >= 70) {
    document.getElementById("result").innerText = "Fair! 😢";
  } else {
    document.getElementById("result").innerText = "Failed! 😭";
  }
}
