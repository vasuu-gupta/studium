const quiz_area = document.querySelector(".quiz-area")
const question = document.querySelector(".question")
const answers = document.querySelectorAll("[class*='answer-']")
const quiz_forward = document.querySelector(".quiz-forward")
const quiz_back = document.querySelector(".quiz-back")
const check_answer = document.querySelector(".check-answer")

let quiz_pos = 0
let questions = null
let answer_bank = null
let selected_answer = null

async function load_quiz() {
    const file_name = await fetch("../output/bridge.json")
    const file = await file_name.json()
    
    const content = await fetch(`../output/${file["latest-quiz"]}_quiz.json`)
    questions = await content.json()

    load_question()
}

function load_question() {
    question.textContent = (`${quiz_pos + 1}. ${questions[quiz_pos]["question"]}`)

    answer_bank = (questions[quiz_pos]["options"])
    let i = 0
    answers.forEach(answer => {
        answer.textContent = answer_bank[i]
        i++
    })
}

quiz_back.addEventListener("click", function() {
    quiz_pos = quiz_pos - 1
    if (questions[quiz_pos] == null) {
        quiz_pos = (questions.length) - 1
    }

    load_question()
})

quiz_forward.addEventListener("click", function() {
    quiz_pos = quiz_pos + 1

    if (questions[quiz_pos] == null) {
        quiz_pos = 0
    }

    load_question()
})

answers.forEach(answer => {
    answer.addEventListener("click", function() {
        selected_answer = answer.textContent
    })
})

check_answer.addEventListener("click", function() {
    if (selected_answer == null) {
        console.log("please pick smt u imbicile")
    }

    else {
        if (selected_answer == answer_bank[questions[quiz_pos]["answer"]]) {
            console.log("correct")
            console.log(questions[quiz_pos]["explanation"])
        }
        else {
            console.log("wrong")
            console.log(questions[quiz_pos]["explanation"])
        }
    }
})

load_quiz()