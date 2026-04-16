let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = null;

/* SAVE DATA */
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

/* ADD / UPDATE NOTE */
function addNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (!title && !content) return;

  if (editIndex !== null) {
    notes[editIndex] = { title, content };
    editIndex = null;
  } else {
    notes.push({ title, content });
  }

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";

  saveNotes();
  renderNotes();
}

/* SHOW NOTES */
function renderNotes(filter = "") {
  const container = document.getElementById("notes");
  container.innerHTML = "";

  notes
    .filter(n =>
      n.title.toLowerCase().includes(filter.toLowerCase()) ||
      n.content.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach((note, index) => {
      const div = document.createElement("div");
      div.className = "note";

      div.innerHTML = `
        <div class="actions">
          <button onclick="editNote(${index})">✏️</button>
          <button onclick="deleteNote(${index})">🗑️</button>
        </div>
        <h3>${note.title}</h3>
        <p>${note.content}</p>
      `;

      container.appendChild(div);
    });
}

/* DELETE */
function deleteNote(index) {
  notes.splice(index, 1);
  saveNotes();
  renderNotes(document.getElementById("search").value);
}

/* EDIT */
function editNote(index) {
  document.getElementById("title").value = notes[index].title;
  document.getElementById("content").value = notes[index].content;
  editIndex = index;
}

/* DARK MODE */
function toggleDark() {
  document.body.classList.toggle("dark");
}

/* SEARCH */
document.getElementById("search").addEventListener("input", (e) => {
  renderNotes(e.target.value);
});

/* INITIAL LOAD */
renderNotes();