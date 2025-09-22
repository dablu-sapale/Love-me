// The sequence of questions
const questions = [
    "Do you love me? ❤️",
    "Are you sure you don’t love me? 🥺",
    "Please think again, maybe just a little? 😘"
  ];
  
  let qIndex = 0;
  
  const questionEl = document.getElementById("question");
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const loveScreen = document.getElementById("love-screen");
  const container = document.getElementById("question-box");
  
  // --- YES at any time shows the final screen ---
  function showLoveScreen() {
    container.style.display = "none";
    loveScreen.style.display = "flex";
  }
  yesBtn.addEventListener("click", showLoveScreen);
  
  // --- NO goes to the next question ---
  noBtn.addEventListener("click", () => {
    qIndex++;
    if (qIndex < questions.length) {
      questionEl.textContent = questions[qIndex];
  
      // On the last question make NO button run away
      if (qIndex === questions.length - 1) {
        noBtn.addEventListener("mouseover", moveButton);
      }
    }
  });
  
  // Make the No button move randomly so it can't be clicked
  function moveButton() {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
  }
  