const flashcard = document.querySelector(".flashcard")
const back = document.querySelector(".back")
const forward = document.querySelector(".forward")
const flashcard_area = document.querySelector(".flashcard-area")
const flashcard_front = document.querySelector(".flashcard-front")
const flashcard_back = document.querySelector(".flashcard-back")

let current_card = null
let cards = null
let flashcard_pos = 0

async function load_flashcards() {
    const file_name = await fetch("../output/bridge.json")
    const file = await file_name.json()
    
    const content = await fetch(`../output/${file["latest-flashcards"]}_flashcards.json`)
    cards = await content.json()

    update_card()
}

function update_card() {
    current_card = cards[flashcard_pos]
    flashcard_front.textContent = current_card["front"]
    flashcard_back.textContent = current_card["back"]
    if (flashcard.classList.contains("flipped")) {
        flashcard.classList.remove("flipped")
    }
}

load_flashcards()


flashcard.addEventListener("click", function(){
    flashcard.classList.toggle("flipped")
    
})

back.addEventListener("click", function() {
    flashcard_pos = flashcard_pos - 1
    if (cards[flashcard_pos] == null) {
        flashcard_pos = (cards.length) - 1
    }

    update_card()
})

forward.addEventListener("click", function() {
    flashcard_pos = flashcard_pos + 1

    if (cards[flashcard_pos] == null) {
        flashcard_pos = 0
    }

    update_card()
})