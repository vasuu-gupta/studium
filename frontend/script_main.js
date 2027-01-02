const notes_button = document.querySelector(".notes-button")
const quiz_button = document.querySelector(".quiz-button")
const flashcards_button = document.querySelector(".flashcards-button")
const buttons = [notes_button, flashcards_button, quiz_button]
const dark_mode = document.querySelector(".dark-mode-toggle")

flashcard_area.classList.add("hidden")
notes_area.classList.add("hidden")
quiz_area.classList.add("hidden")

let lastClicked = null

if (localStorage.getItem("last_clicked")) {

    if (localStorage.getItem("last_clicked") == "f") {
        flashcard_area.classList.remove("hidden")
        lastClicked = flashcards_button
        flashcards_button.classList.add("selected")
    }

    else if (localStorage.getItem("last_clicked") == "n") {
        notes_area.classList.remove("hidden")
        lastClicked = notes_button
        notes_button.classList.add("selected")
    }

    else if (localStorage.getItem("last_clicked") == "q") {
        quiz_area.classList.remove("hidden")
        lastClicked = quiz_button
        quiz_button.classList.add("selected")
    }
}

buttons.forEach(button => {button.addEventListener("click", function(){

    window.scrollTo(0, 0)
    flashcard_area.classList.add("hidden")
    notes_area.classList.add("hidden")
    quiz_area.classList.add("hidden")

    if (lastClicked) {
        lastClicked.classList.remove("selected")
    }

    button.classList.add("selected");
    lastClicked = button

    if ((lastClicked) == flashcards_button) {
        flashcard_area.classList.remove("hidden")
        localStorage.setItem("last_clicked", "f")
    }

    else if (lastClicked == notes_button) {
        notes_area.classList.remove("hidden")
        localStorage.setItem("last_clicked", "n")
    }

    else {
        quiz_area.classList.remove("hidden")
        localStorage.setItem("last_clicked", "q")
    }
})})

dark_mode.addEventListener("click", function() {
    if (dark_mode.classList.contains("toggled")) {
        dark_mode.classList.remove("toggled")
        localStorage.setItem("theme", "light")
    }

    else {
        dark_mode.classList.add("toggled")
        localStorage.setItem("theme", "dark")
    }
})