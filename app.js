const board = document.querySelector("#board");
const numbers = document.querySelector("#numbers");
const message = document.querySelector("#message");
const difficulty = document.querySelector("#difficulty");
const timerLabel = document.querySelector("#timer");
const mistakesLabel = document.querySelector("#mistakes");
const notesButton = document.querySelector("#notes");

let puzzle = [];
let solution = [];
let values = [];
let notes = [];
let selected = -1;
let noteMode = false;
let elapsed = 0;
let mistakes = 0;
let checkedErrors = new Set();
let timerId = null;
const variants = { easy: 0, medium: 0, hard: 0 };

function updateTimer() {
  const minutes = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const seconds = String(elapsed % 60).padStart(2, "0");
  timerLabel.textContent = minutes + ":" + seconds;
}

function startTimer() {
  if (timerId) window.clearInterval(timerId);
  elapsed = 0;
  updateTimer();
  timerId = window.setInterval(() => {
    elapsed++;
    updateTimer();
  }, 1000);
}

function start() {
  const level = difficulty.value;
  const variant = variants[level]++ % 9;
  puzzle = SudokuCore.transform(SudokuCore.puzzles[level], variant);
  solution = SudokuCore.solve(puzzle);
  values = puzzle.slice();
  notes = Array.from({ length: 81 }, () => new Set());
  selected = -1;
  noteMode = false;
  mistakes = 0;
  checkedErrors.clear();
  notesButton.setAttribute("aria-pressed", "false");
  notesButton.classList.remove("active");
  notesButton.textContent = "یادداشت";
  mistakesLabel.textContent = "۰";
  message.textContent = "یک خانه را انتخاب کنید و عدد دلخواه را وارد کنید.";
  startTimer();
  render();
}

function sameBox(a, b) {
  return Math.floor(Math.floor(a / 9) / 3) === Math.floor(Math.floor(b / 9) / 3)
    && Math.floor((a % 9) / 3) === Math.floor((b % 9) / 3);
}

function render() {
  board.replaceChildren();
  const selectedValue = selected >= 0 ? values[selected] : 0;

  values.forEach((value, index) => {
    const cell = document.createElement("button");
    const row = Math.floor(index / 9);
    const col = index % 9;
    const related = selected >= 0 && (row === Math.floor(selected / 9) || col === selected % 9 || sameBox(index, selected));
    cell.type = "button";
    cell.className = "cell";
    if (puzzle[index] !== 0) cell.classList.add("given");
    if (related) cell.classList.add("related");
    if (selected === index) cell.classList.add("selected");
    if (selectedValue && value === selectedValue && selected !== index) cell.classList.add("same-value");
    if (checkedErrors.has(index)) cell.classList.add("error");
    cell.setAttribute("role", "gridcell");
    cell.setAttribute("aria-label", "سطر " + (row + 1) + "، ستون " + (col + 1) + "، " + (value || "خالی"));
    cell.setAttribute("aria-pressed", selected === index ? "true" : "false");

    if (value) {
      cell.textContent = String(value);
    } else if (notes[index].size > 0) {
      const noteGrid = document.createElement("span");
      noteGrid.className = "note-grid";
      for (let n = 1; n <= 9; n++) {
        const note = document.createElement("i");
        note.textContent = notes[index].has(n) ? String(n) : "";
        noteGrid.append(note);
      }
      cell.append(noteGrid);
    }
    cell.addEventListener("click", () => {
      selected = index;
      render();
    });
    board.append(cell);
  });
}

function isFixed(index) {
  return puzzle[index] !== 0;
}

function enterNumber(number) {
  if (selected < 0 || isFixed(selected)) return;
  checkedErrors.delete(selected);

  if (noteMode && values[selected] === 0) {
    if (notes[selected].has(number)) notes[selected].delete(number);
    else notes[selected].add(number);
  } else {
    values[selected] = number;
    notes[selected].clear();
    if (values.every((value, index) => value === solution[index])) {
      message.textContent = "آفرین! جدول را کامل و درست حل کردید.";
      if (timerId) window.clearInterval(timerId);
      timerId = null;
    } else {
      message.textContent = "عدد " + number + " ثبت شد.";
    }
  }
  render();
}

function eraseSelected() {
  if (selected < 0 || isFixed(selected)) return;
  values[selected] = 0;
  notes[selected].clear();
  checkedErrors.delete(selected);
  render();
  message.textContent = "خانه‌ی انتخاب‌شده پاک شد.";
}

function checkBoard() {
  checkedErrors.clear();
  for (let index = 0; index < 81; index++) {
    if (values[index] !== 0 && (values[index] !== solution[index] || SudokuCore.hasConflict(values, index))) {
      checkedErrors.add(index);
    }
  }
  if (checkedErrors.size > 0) {
    mistakes++;
    mistakesLabel.textContent = String(mistakes);
    message.textContent = checkedErrors.size + " خانه نیاز به بررسی دوباره دارد.";
  } else if (values.every((value) => value !== 0)) {
    message.textContent = "جدول کامل و صحیح است؛ عالی بود!";
  } else {
    message.textContent = "تا اینجا همه‌ی اعداد واردشده درست هستند.";
  }
  render();
}

function toggleNotes() {
  noteMode = !noteMode;
  notesButton.setAttribute("aria-pressed", String(noteMode));
  notesButton.classList.toggle("active", noteMode);
  message.textContent = noteMode ? "حالت یادداشت روشن است؛ اعداد کاندید را انتخاب کنید." : "حالت یادداشت خاموش شد.";
}

for (let number = 1; number <= 9; number++) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = String(number);
  button.setAttribute("aria-label", "ورود عدد " + number);
  button.addEventListener("click", () => enterNumber(number));
  numbers.append(button);
}

document.querySelector("#new").addEventListener("click", start);
difficulty.addEventListener("change", start);
document.querySelector("#check").addEventListener("click", checkBoard);
document.querySelector("#erase").addEventListener("click", eraseSelected);
notesButton.addEventListener("click", toggleNotes);

document.addEventListener("keydown", (event) => {
  if (/^[1-9]$/.test(event.key)) {
    enterNumber(Number(event.key));
  } else if (event.key === "Backspace" || event.key === "Delete") {
    eraseSelected();
  } else if (event.key.startsWith("Arrow") && selected >= 0) {
    event.preventDefault();
    const offsets = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 };
    const next = selected + offsets[event.key];
    if (next >= 0 && next < 81
      && !(event.key === "ArrowLeft" && selected % 9 === 0)
      && !(event.key === "ArrowRight" && selected % 9 === 8)) {
      selected = next;
      render();
    }
  }
});

start();
