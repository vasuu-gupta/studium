const notes_button = document.querySelector(".notes")
const quiz_button = document.querySelector(".quiz")
const flashcards_button = document.querySelector(".flashcards")
const buttons = document.querySelectorAll(".button")
const flashcard = document.querySelector(".flashcard")
const back = document.querySelector(".back")
const forward = document.querySelector(".forward")
const coming_soon = document.querySelector(".coming-soon")
const flashcard_area = document.querySelector(".flashcard-area")
const flashcard_front = document.querySelector(".flashcard-front")
const flashcard_back = document.querySelector(".flashcard-back")

let lastClicked = null
let current_card = null
let cards = null
let pos = 0

async function flashcards() {
    const file_name = await fetch("../output/bridge.json")
    const file = await file_name.json()
    const content = await fetch(`../output/${file["latest"]}_flashcards.json`)
    cards = await content.json()

    update_card()
}

function update_card() {
    current_card = cards[pos]
    flashcard_front.textContent = current_card["front"]
    flashcard_back.textContent = current_card["back"]
    if (flashcard.classList.contains("flipped")) {
        flashcard.classList.remove("flipped")
    }
}

flashcards()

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


flashcard.addEventListener("click", function(){
    flashcard.classList.toggle("flipped")
    
})

back.addEventListener("click", function() {
    pos = pos - 1
    if (cards[pos] == null) {
        pos = (cards.length) - 1
    }

    update_card()
})

forward.addEventListener("click", function() {
    pos = pos + 1

    if (cards[pos] == null) {
        pos = 0
    }

    update_card()
})

coming_soon.classList.add("hidden")

flashcards_button.click()