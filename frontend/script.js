const notes_button = document.querySelector(".notes")
const quiz_button = document.querySelector(".quiz")
const flashcards_button = document.querySelector(".flashcards")
const buttons = document.querySelectorAll(".button")
const flashcard = document.querySelector(".flashcard")

let lastClicked = null
let test = null

async function flashcards() {
    const content = await fetch("../output/iesc107_flashcards.json")
    const cards = await content.json()
    test = cards[0]
    console.log(test)
    flashcard.textContent = (test["front"])
}

flashcards()

notes_button.addEventListener("click", function() {
    console.log("notes")
})

quiz_button.addEventListener("click", function(){
    console.log("quiz")
})

flashcards_button.addEventListener("click", function(){
    console.log("flashcards")
})

buttons.forEach(button => {button.addEventListener("click", function(){

    if (lastClicked) {
        lastClicked.classList.remove("selected")
    }

    button.classList.add("selected");
    lastClicked = button

})})

buttons.forEach(button => button.addEventListener("mouseenter", function(){
    
}))

flashcard.addEventListener("click", function(){

    if (flashcard.textContent == test["front"]) {
        flashcard.textContent = (test["back"])
    } else if (flashcard.textContent == (test["back"])) {
        flashcard.textContent = (test["front"])
    }
    
})

