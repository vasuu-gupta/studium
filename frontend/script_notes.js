const notes_text = document.querySelector(".notes")

async function load_notes() {
    const file_name = await fetch("../output/bridge.json")
    const file = await file_name.json()

    const content = await fetch(`../output/${file["latest-notes"]}_notes.md`)
    notes_text.innerHTML = marked.parse(await content.text())
    
}

load_notes()

notes_button.click()