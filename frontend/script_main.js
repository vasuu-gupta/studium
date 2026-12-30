const notes_button = document.querySelector(".notes-button")
const quiz_button = document.querySelector(".quiz-button")
const flashcards_button = document.querySelector(".flashcards-button")
const buttons = [notes_button, flashcards_button, quiz_button]
const coming_soon = document.querySelector(".coming-soon")
const notes = document.querySelector(".notes-area")

let lastClicked = null

buttons.forEach(button => {button.addEventListener("click", function(){

    if (lastClicked) {
        lastClicked.classList.remove("selected")
    }

    button.classList.add("selected");
    lastClicked = button

    flashcard_area.classList.add("hidden")
    notes.classList.add("hidden")
    coming_soon.classList.add("hidden")

    if ((lastClicked) == flashcards_button) {
        flashcard_area.classList.remove("hidden")
    }

    else if (lastClicked == notes_button) {
        notes.classList.remove("hidden")
    }

    else {
        coming_soon.classList.remove("hidden")
    }
})})

coming_soon.classList.add("hidden")
