const notes_button = document.querySelector(".notes")
const quiz_button = document.querySelector(".quiz")
const flashcards_button = document.querySelector(".flashcards")
const buttons = document.querySelectorAll(".button")
const coming_soon = document.querySelector(".coming-soon")

let lastClicked = null

buttons.forEach(button => {button.addEventListener("click", function(){

    if (lastClicked) {
        lastClicked.classList.remove("selected")
    }

    button.classList.add("selected");
    lastClicked = button

    if ((lastClicked) == flashcards_button) {
        if (flashcard_area.classList.contains("hidden")) {
            flashcard_area.classList.remove("hidden")
        }
        coming_soon.classList.add("hidden")
    }

    else {
        flashcard_area.classList.add("hidden")
        coming_soon.classList.remove("hidden")
    }
})})

coming_soon.classList.add("hidden")