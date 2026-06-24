let categories =
    JSON.parse(localStorage.getItem("categories")) || ["General"];

let notes =
    JSON.parse(localStorage.getItem("notes")) || [];

let selectedCategory = "General";

function renderCategories() {
    const list = document.getElementById("categoryList");
    list.innerHTML = "";

    categories.forEach(category => {
        const li = document.createElement("li");
        li.textContent = category;

        li.onclick = () => {
            selectedCategory = category;
            renderNotes();
        };

        list.appendChild(li);
    });
}

function addCategory() {
    const input = document.getElementById("categoryInput");

    if (input.value.trim() === "") {
        alert("Enter category name");
        return;
    }

    categories.push(input.value.trim());

    localStorage.setItem(
        "categories",
        JSON.stringify(categories)
    );

    input.value = "";

    renderCategories();
}

function formatText(command) {
    document.execCommand(command, false, null);
}

function saveNote() {

    const title =
        document.getElementById("title").value;

    const tags =
        document.getElementById("tags").value;

    const content =
        document.getElementById("editor").innerHTML;

    if (!title || !content) {
        alert("Enter title and note content");
        return;
    }

    notes.push({
        title,
        tags,
        content,
        category: selectedCategory,
        date: new Date().toLocaleString()
    });

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    document.getElementById("title").value = "";
    document.getElementById("tags").value = "";
    document.getElementById("editor").innerHTML = "";

    renderNotes();
}

function renderNotes() {

    const container =
        document.getElementById("notesContainer");

    container.innerHTML = "";

    notes
        .filter(note =>
            note.category === selectedCategory
        )
        .forEach(note => {

            const card =
                document.createElement("div");

            card.className = "note-card";

            card.innerHTML = `
                <h3>${note.title}</h3>
                <div>${note.content}</div>

                <div class="tags">
                    🏷️ ${note.tags}
                </div>

                <div class="category">
                    📁 ${note.category}
                </div>

                <p style="margin-top:8px;color:gray;">
                    ${note.date}
                </p>
            `;

            container.appendChild(card);
        });
}

renderCategories();
renderNotes();