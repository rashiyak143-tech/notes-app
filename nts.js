let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  const container = document.getElementById("notes-container");
  container.innerHTML = "";

  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.classList.add("note");

    const textarea = document.createElement("textarea");
    textarea.value = note;

    // Auto save on typing
    textarea.addEventListener("input", () => {
      notes[index] = textarea.value;
      saveNotes();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
      notes.splice(index, 1);
      saveNotes();
      renderNotes();
    });

    div.appendChild(textarea);
    div.appendChild(deleteBtn);
    container.appendChild(div);
  });
}

function addNote() {
  notes.push("");
  saveNotes();
  renderNotes();
}

// Load notes on start
renderNotes();