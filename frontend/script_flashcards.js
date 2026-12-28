const flashcard = document.querySelector(".flashcard")
const back = document.querySelector(".back")
const forward = document.querySelector(".forward")
const flashcard_area = document.querySelector(".flashcard-area")
const flashcard_front = document.querySelector(".flashcard-front")
const flashcard_back = document.querySelector(".flashcard-back")

let current_card = null
let cards = null
let pos = 0

async function flashcards() {
    const file_name = await fetch("../output/bridge.json")
    const file = await file_name.json()

    const content = await fetch(`../output/${file["latest-flashcards"]}_flashcards.json`)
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

flashcards_button.click()