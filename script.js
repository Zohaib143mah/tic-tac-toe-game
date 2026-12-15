
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetBtn");
let newGameBtn = document.querySelector(".newBtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true;

const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const resetGame = () => {
  turn0 = true;
  enableBoxes();
  msgContainer.classList.add("hide");
  msg.style.color = "";
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {

    if (!turn0 || box.disabled) return;

    box.innerText = "O";
    box.style.color = "green";
    box.disabled = true;
    turn0 = false;

    checkWinner();

    // ⭐ NEW CODE: Check if game is still running
    if ([...boxes].every(box => !box.disabled)) return;
    if (msgContainer.classList.contains("hide") === false) return;

    // ⭐ NEW CODE: Computer's random move
    computerMove();

  });
});

// ⭐ NEW CODE: Computer Move Function
const computerMove = () => {

  // ⭐ Find all empty boxes
  let emptyBoxes = [...boxes].filter(
    (box) => box.innerText === ""
  );

  // ⭐ Select a random empty box
  if (emptyBoxes.length === 0) return;

  let randomIndex = Math.floor(
    Math.random() * emptyBoxes.length
  );

  let randomBox = emptyBoxes[randomIndex];

  // ⭐ Computer plays X
  randomBox.innerText = "X";
  randomBox.style.color = "red";
  randomBox.disabled = true;

  // ⭐ Check computer's winner
  checkWinner();

  turn0 = true;
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const showWinner = (winner) => {
  msg.innerText = `Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winpatterns) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        showWinner(pos1val);
        return;
      }
    }
  }

  checkDraw();
};

function checkDraw() {
  let isDraw = [...boxes].every(box => box.innerText !== "");

  if (isDraw) {
    msg.innerText = "Match is Draw!";
    msg.style.color = "red";
    msgContainer.classList.remove("hide");
    disableBoxes();
  }
}

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
